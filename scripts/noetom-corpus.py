#!/usr/bin/env python3
"""Local-only, streaming public corpus importer. No network access or remote calls."""
import argparse
import csv
import json
import re
import sqlite3
import sys
import unicodedata
import xml.etree.ElementTree as ET
from pathlib import Path

LANGS = ('it', 'en', 'fr', 'es')
SCHEMA = '''
PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS resources (
 id INTEGER PRIMARY KEY, name TEXT NOT NULL, kind TEXT NOT NULL,
 source_lang TEXT NOT NULL, target_lang TEXT NOT NULL, domain TEXT NOT NULL,
 provenance TEXT NOT NULL, license TEXT NOT NULL,
 UNIQUE(name,kind,source_lang,target_lang,domain,provenance,license)
);
CREATE TABLE IF NOT EXISTS pairs (
 id INTEGER PRIMARY KEY, resource_id INTEGER NOT NULL REFERENCES resources(id),
 source TEXT NOT NULL, target TEXT NOT NULL, source_norm TEXT NOT NULL,
 UNIQUE(resource_id,source,target)
);
CREATE INDEX IF NOT EXISTS pairs_exact ON pairs(source_norm,resource_id);
CREATE INDEX IF NOT EXISTS resource_lang ON resources(source_lang,target_lang,kind);
CREATE VIRTUAL TABLE IF NOT EXISTS pair_fts USING fts5(source, content='pairs', content_rowid='id');
CREATE TRIGGER IF NOT EXISTS pair_insert AFTER INSERT ON pairs BEGIN
 INSERT INTO pair_fts(rowid,source) VALUES(new.id,new.source);
END;
'''

def norm(s):
    return ' '.join(unicodedata.normalize('NFC', s).casefold().split())

def tokens(s):
    return set(re.findall(r'[^\W_]+', norm(s), flags=re.UNICODE))

def label(tag):
    return tag.rsplit('}', 1)[-1]

def language(s):
    return re.split('[-_]', s.lower())[0]

def safe_xml(path):
    # ElementTree does not fetch external DTDs. Forbid all internal entity declarations,
    # including UTF-16/32 XML: UTF-8 is required for this importer.
    with open(path, encoding='utf-8-sig') as f:
        tail = ''
        while True:
            chunk = f.read(65536)
            if not chunk:
                break
            window = tail + chunk
            if '\x00' in window or re.search(r'<!DOCTYPE|<!ENTITY', window, re.I):
                raise ValueError('XML with DTD/entities or NUL is unsupported; supply a UTF-8 sanitized copy.')
            tail = window[-16:]

def tmx(path, src, dst):
    safe_xml(path)
    stack = []
    with open(path, encoding='utf-8-sig') as f:
        for event, elem in ET.iterparse(f, events=('start', 'end')):
            if event == 'start':
                stack.append(elem)
                if len(stack) == 1 and label(elem.tag) != 'tmx':
                    raise ValueError('Not a TMX document.')
                continue
            if label(elem.tag) == 'tu':
                values = {}
                for tuv in elem:
                    if label(tuv.tag) != 'tuv':
                        continue
                    lang = language(tuv.get('{http://www.w3.org/XML/1998/namespace}lang', tuv.get('lang', '')))
                    seg = next((e for e in tuv if label(e.tag) == 'seg'), None)
                    if lang not in values and seg is not None and not len(seg):
                        values[lang] = seg.text or ''
                yield values.get(src, ''), values.get(dst, '')
                if len(stack) > 1:
                    stack[-2].remove(elem)
                elem.clear()
            stack.pop()

def terms_csv(path, src, dst, delimiter):
    csv.field_size_limit(1024 * 1024)
    with open(path, encoding='utf-8-sig', newline='') as f:
        rows = csv.DictReader(f, delimiter=delimiter, strict=True)
        columns = {language(c.strip()): c for c in rows.fieldnames or []}
        if src not in columns or dst not in columns:
            raise ValueError('CSV requires source and target language-code headings.')
        for row in rows:
            yield row.get(columns[src]) or '', row.get(columns[dst]) or ''

def read_db(path):
    return sqlite3.connect(Path(path).resolve().as_uri() + '?mode=ro', uri=True)

def import_data(a):
    if a.source == a.target or not a.rights_confirmed:
        raise ValueError('Different languages and documented rights confirmation required.')
    meta = (a.name, a.kind, a.source, a.target, a.domain, a.provenance, a.license)
    if any(not x.strip() for x in meta):
        raise ValueError('Resource metadata cannot be empty.')
    db = sqlite3.connect(a.db)
    try:
        db.executescript(SCHEMA)
        inserted = skipped = 0
        with db:
            db.execute('INSERT OR IGNORE INTO resources(name,kind,source_lang,target_lang,domain,provenance,license) VALUES (?,?,?,?,?,?,?)', meta)
            rid = db.execute('SELECT id FROM resources WHERE name=? AND kind=? AND source_lang=? AND target_lang=? AND domain=? AND provenance=? AND license=?', meta).fetchone()[0]
            rows = tmx(a.file, a.source, a.target) if a.kind == 'tm' else terms_csv(a.file, a.source, a.target, a.delimiter)
            for source, target in rows:
                source, target = source.strip(), target.strip()
                if not source or not target or len(source) > 4000 or len(target) > 4000:
                    skipped += 1
                    continue
                cur = db.execute('INSERT OR IGNORE INTO pairs(resource_id,source,target,source_norm) VALUES (?,?,?,?)', (rid, source, target, norm(source)))
                inserted += cur.rowcount
                skipped += 1 - cur.rowcount
            if inserted == 0 and db.execute('SELECT COUNT(*) FROM pairs WHERE resource_id=?', (rid,)).fetchone()[0] == 0:
                raise ValueError('No valid bilingual pairs.')
        return {'inserted': inserted, 'skipped': skipped, 'resourceId': rid}
    finally:
        db.close()

def query_data(path, request):
    a, b = request.get('sourceLang'), request.get('targetLang')
    source, domain = request.get('source'), request.get('domain', '')
    if a not in LANGS or b not in LANGS or a == b or not isinstance(source, str) or not 1 <= len(source) <= 4000 or not isinstance(domain, str) or len(domain) > 150:
        raise ValueError('Invalid query.')
    q, qt = norm(source), tokens(source)
    if not qt:
        return {'matches': [], 'terms': [], 'conflicting': False}
    # A bounded FTS candidate set; exact matches are separately searched without fuzzy approximation.
    expression = ' OR '.join('"' + t.replace('"', '""') + '"' for t in sorted(qt)[:64])
    fields = 'p.id,p.source,p.target,r.name,r.provenance,r.license,r.domain'
    db = read_db(path)
    try:
        base = ' FROM pairs p JOIN resources r ON r.id=p.resource_id WHERE r.source_lang=? AND r.target_lang=? AND r.kind=? '
        exact = db.execute('SELECT '+fields+base+'AND p.source_norm=? ORDER BY CASE WHEN r.domain=? THEN 0 ELSE 1 END,p.id LIMIT 40', (a,b,'tm',q,domain)).fetchall()
        conflicting = db.execute('SELECT COUNT(DISTINCT p.target)'+base+'AND p.source_norm=?', (a,b,'tm',q)).fetchone()[0] > 1
        def fts(kind, limit):
            return db.execute('SELECT '+fields+' FROM pair_fts JOIN pairs p ON p.id=pair_fts.rowid JOIN resources r ON r.id=p.resource_id WHERE pair_fts MATCH ? AND r.source_lang=? AND r.target_lang=? AND r.kind=? ORDER BY bm25(pair_fts),CASE WHEN r.domain=? THEN 0 ELSE 1 END,p.id LIMIT ?', (expression,a,b,kind,domain,limit)).fetchall()
        def evidence(row):
            return dict(zip(('source','target','name','provenance','license','domain'),row[1:]))
        candidates = {row[0]:row for row in exact + fts('tm', 800)}
        matches = []
        for row in candidates.values():
            st = tokens(row[1]); score = 100 if norm(row[1]) == q else min(99,round(200*len(qt & st)/(len(qt)+len(st) or 1)))
            if score >= 35:
                matches.append({**evidence(row), 'score':score})
        matches.sort(key=lambda x:(-x['score'],x['domain']!=domain))
        terms = []
        for row in fts('term', 2000):
            if re.search(r'(?<!\w)'+re.escape(norm(row[1]))+r'(?!\w)', q):
                terms.append(evidence(row))
        terms.sort(key=lambda x:(x['domain']!=domain,-len(x['source'])))
        return {'matches':matches[:6], 'terms':terms[:25], 'conflicting':conflicting}
    finally:
        db.close()

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    sub=parser.add_subparsers(dest='command',required=True)
    imp=sub.add_parser('import'); imp.add_argument('--db',required=True); imp.add_argument('--file',required=True)
    imp.add_argument('--kind',choices=('tm','term'),required=True); imp.add_argument('--source',choices=LANGS,required=True); imp.add_argument('--target',choices=LANGS,required=True)
    for key in ('name','domain','provenance','license'):
        imp.add_argument('--'+key,required=True)
    imp.add_argument('--delimiter',choices=(',', ';', '\t'),default=',');imp.add_argument('--rights-confirmed',action='store_true')
    for cmd in ('query','stats'):
        sub.add_parser(cmd).add_argument('--db',required=True)
    a=parser.parse_args()
    if a.command=='import': result=import_data(a)
    elif a.command=='query':
        raw=sys.stdin.read(100000)
        result=query_data(a.db,json.loads(raw))
    else:
        with read_db(a.db) as db:
            rows=db.execute('SELECT r.name,r.kind,r.source_lang,r.target_lang,r.domain,r.provenance,r.license,COUNT(p.id) FROM resources r LEFT JOIN pairs p ON p.resource_id=r.id GROUP BY r.id ORDER BY r.name').fetchall()
            result={'resources':[dict(zip(('name','kind','sourceLang','targetLang','domain','provenance','license','pairs'),r)) for r in rows]}
    print(json.dumps(result,ensure_ascii=True))

if __name__=='__main__':
    try: main()
    except (ValueError,OSError,sqlite3.Error,ET.ParseError,csv.Error) as e:
        print(json.dumps({'error':str(e)},ensure_ascii=True),file=sys.stderr)
        sys.exit(1)
