import importlib.util
import tempfile
import pathlib
import types
import unittest
import sqlite3

spec=importlib.util.spec_from_file_location('corpus',pathlib.Path(__file__).with_name('noetom-corpus.py'))
m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m)

class CorpusTest(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.root=pathlib.Path(self.tmp.name);self.db=self.root/'public.sqlite'
  self.base=dict(db=str(self.db),kind='tm',source='en',target='it',name='Synthetic',domain='technical',provenance='fixture',license='test only',rights_confirmed=True,delimiter=',')
 def tearDown(self): self.tmp.cleanup()
 def imp(self,text,**kw):
  f=self.root/'input.txt';f.write_text(text,encoding='utf-8');return m.import_data(types.SimpleNamespace(**(self.base|dict(file=str(f))|kw)))
 def query(self,s):return m.query_data(self.db,dict(sourceLang='en',targetLang='it',source=s,domain='technical'))
 def test_import(self):
  tu='<tu><tuv xml:lang="en"><seg>Safety valve</seg></tuv><tuv xml:lang="it"><seg>Valvola di sicurezza</seg></tuv></tu>'
  text='<tmx><body>'+tu+tu+'</body></tmx>';self.assertEqual(self.imp(text)['inserted'],1);self.assertEqual(self.imp(text)['inserted'],0);self.assertEqual(self.query('Safety valve')['matches'][0]['score'],100)
 def test_terms_and_conflict(self):
  self.imp('en,it\nvalve,valvola\n',kind='term');self.assertEqual(self.query('Open the valve')['terms'][0]['target'],'valvola');self.assertEqual(self.query('valveless')['terms'],[])
  for i,t in enumerate(['Valvola','Valvola di sfogo']): self.imp(f'<tmx><body><tu><tuv xml:lang="en"><seg>Valve</seg></tuv><tuv xml:lang="it"><seg>{t}</seg></tuv></tu></body></tmx>',name=f'Test{i}')
  self.assertTrue(self.query('Valve')['conflicting'])
 def test_block_dtd(self):
  with self.assertRaises(ValueError): self.imp('<!DOCTYPE tmx [<!ENTITY x "a">]><tmx/>')
 def test_rights_gate(self):
  with self.assertRaises(ValueError):self.imp('en,it\na,b',kind='term',rights_confirmed=False)
 def test_stream_and_rollback(self):
  tu='<tu><tuv xml:lang="en"><seg>A</seg></tuv><tuv xml:lang="it"><seg>B</seg></tuv></tu>'
  with self.assertRaises(Exception):self.imp('<tmx><body>'+tu)
  with sqlite3.connect(self.db) as db:self.assertEqual(db.execute('select count(*) from pairs').fetchone()[0],0)
if __name__=='__main__':unittest.main(verbosity=2)
