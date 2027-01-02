/** Dependency-free exports; strings are serialized as text, never executable formulas. */
const encoder = new TextEncoder();
const xml = (s:string) => s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"}[c]!));
const xmlHead = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
export function tableRows(content:string):string[][] {
  const lines=content.split("\n");
  let best:string[][]=[];
  for(let i=0;i<lines.length;i++){
    const header=lines[i].split("|").map(s=>s.trim());
    if(header.length<3)continue;
    const run=[header];
    while(i+1<lines.length && lines[i+1].split("|").length===header.length){
      run.push(lines[++i].split("|").map(s=>s.trim()));
    }
    if(run.length>best.length)best=run;
  }
  return best.length>1?best:[];
}
export function csvExport(rows:string[][]):string{
 return "\uFEFF"+rows.map(row=>row.map(cell=>'"'+(/^[\s]*[=+\-@\t\r]/.test(cell)?"'"+cell:cell).replace(/"/g,'""')+'"').join(";")).join("\r\n");
}
function zip(files:Record<string,string>):Uint8Array {
 const bytes:number[]=[];const central:number[]=[];
 const u16=(a:number[],v:number)=>a.push(v&255,(v>>>8)&255);
 const u32=(a:number[],v:number)=>{u16(a,v);u16(a,v>>>16);};
 const crc=(data:Uint8Array)=>{let c=0xffffffff;for(const b of data){c^=b;for(let i=0;i<8;i++)c=(c>>>1)^((c&1)?0xedb88320:0);}return (c^0xffffffff)>>>0;};
 const append=(a:number[],b:Uint8Array)=>{for(const x of b)a.push(x);};
 for(const [name,value] of Object.entries(files)){
  const n=encoder.encode(name),data=encoder.encode(value),offset=bytes.length,check=crc(data);
  u32(bytes,0x04034b50);u16(bytes,20);u16(bytes,0x800);u16(bytes,0);u16(bytes,0);u16(bytes,33);u32(bytes,check);u32(bytes,data.length);u32(bytes,data.length);u16(bytes,n.length);u16(bytes,0);append(bytes,n);append(bytes,data);
  u32(central,0x02014b50);u16(central,20);u16(central,20);u16(central,0x800);u16(central,0);u16(central,0);u16(central,33);u32(central,check);u32(central,data.length);u32(central,data.length);u16(central,n.length);u16(central,0);u16(central,0);u16(central,0);u16(central,0);u32(central,0);u32(central,offset);append(central,n);
 }
 const offset=bytes.length;for(const b of central)bytes.push(b);
 u32(bytes,0x06054b50);u16(bytes,0);u16(bytes,0);u16(bytes,Object.keys(files).length);u16(bytes,Object.keys(files).length);u32(bytes,central.length);u32(bytes,offset);u16(bytes,0);return Uint8Array.from(bytes);
}
const relNs="http://schemas.openxmlformats.org/package/2006/relationships";
const officeRel="http://schemas.openxmlformats.org/officeDocument/2006/relationships";
function packageFiles(kind:"word"|"xl",main:string,type:string):Record<string,string>{
 return {"[Content_Types].xml":xmlHead+'<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/'+kind+'/'+main+'" ContentType="'+type+'"/></Types>',
 "_rels/.rels":xmlHead+'<Relationships xmlns="'+relNs+'"><Relationship Id="rId1" Type="'+officeRel+'/officeDocument" Target="'+kind+'/'+main+'"/></Relationships>'};
}
export function docxExport(title:string,content:string):Uint8Array{
 const p=(s:string,bold=false)=>'<w:p><w:pPr><w:spacing w:after="120"/></w:pPr><w:r><w:rPr><w:sz w:val="'+(bold?36:22)+'"/>'+(bold?'<w:b/><w:color w:val="21463B"/>':'')+'</w:rPr><w:t xml:space="preserve">'+xml(s)+'</w:t></w:r></w:p>';
 const table=(rows:string[][])=>'<w:tbl><w:tblPr><w:tblW w:w="0" w:type="auto"/><w:tblBorders><w:bottom w:val="single" w:sz="4" w:color="B5C4BC"/><w:insideH w:val="single" w:sz="4" w:color="D7DED9"/></w:tblBorders></w:tblPr>'+rows.map((row,i)=>'<w:tr>'+(i===0?'<w:trPr><w:tblHeader/></w:trPr>':'')+row.map(cell=>'<w:tc><w:tcPr><w:tcW w:w="0" w:type="auto"/>'+(i===0?'<w:shd w:fill="E4EEE8"/>':'')+'</w:tcPr>'+p(cell)+'</w:tc>').join("")+'</w:tr>').join("")+'</w:tbl>';
 const blocks:string[]=[];const lines=content.split("\n");for(let i=0;i<lines.length;i++){const cells=lines[i].split("|").map(v=>v.trim());if(cells.length>=3&&lines[i+1]?.split("|").length===cells.length){const rows=[cells];while(i+1<lines.length&&lines[i+1].split("|").length===cells.length)rows.push(lines[++i].split("|").map(v=>v.trim()));blocks.push(table(rows));}else blocks.push(p(lines[i]));}
 const files=packageFiles("word","document.xml","application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml");
 files["word/document.xml"]=xmlHead+'<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'+p(title,true)+blocks.join("")+'<w:sectPr><w:pgSz w:w="11906" w:h="16838"/><w:pgMar w:top="1080" w:right="1080" w:bottom="1080" w:left="1080"/></w:sectPr></w:body></w:document>';
 return zip(files);
}
export function xlsxExport(rows:string[][]):Uint8Array{
 const ns="http://schemas.openxmlformats.org/spreadsheetml/2006/main";
 const col=(n:number)=>{let s="";for(n++;n;n=Math.floor((n-1)/26))s=String.fromCharCode(65+(n-1)%26)+s;return s;};
 const files=packageFiles("xl","workbook.xml","application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml");
 files["[Content_Types].xml"]=files["[Content_Types].xml"].replace("</Types>",'<Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>');
 files["xl/workbook.xml"]=xmlHead+'<workbook xmlns="'+ns+'" xmlns:r="'+officeRel+'"><sheets><sheet name="Work" sheetId="1" r:id="rId1"/></sheets></workbook>';
 files["xl/_rels/workbook.xml.rels"]=xmlHead+'<Relationships xmlns="'+relNs+'"><Relationship Id="rId1" Type="'+officeRel+'/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="'+officeRel+'/styles" Target="styles.xml"/></Relationships>';
 files["xl/styles.xml"]=xmlHead+'<styleSheet xmlns="'+ns+'"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><color rgb="FFFFFFFF"/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF21463B"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf><xf fontId="1" fillId="2" borderId="0" xfId="0" applyAlignment="1"><alignment wrapText="1" vertical="top"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
 const width=rows[0].length;
 const cols=rows[0].map((_,i)=>'<col min="'+(i+1)+'" max="'+(i+1)+'" width="'+Math.min(48,Math.max(14,...rows.map(r=>Math.min(48,r[i]?.length||0))))+'" customWidth="1"/>').join("");
 files["xl/worksheets/sheet1.xml"]=xmlHead+'<worksheet xmlns="'+ns+'"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>'+cols+'</cols><sheetData>'+rows.map((row,i)=>'<row r="'+(i+1)+'" ht="'+Math.min(120,Math.max(30,...row.map(c=>Math.ceil(c.length/38)*16)))+'" customHeight="1">'+row.map((cell,j)=>'<c r="'+col(j)+(i+1)+'" t="inlineStr" s="'+(i===0?1:0)+'"><is><t xml:space="preserve">'+xml(cell)+'</t></is></c>').join("")+'</row>').join("")+'</sheetData><autoFilter ref="A1:'+col(width-1)+rows.length+'"/></worksheet>';
 return zip(files);
}
const winAnsi:Record<string,number>={"€":128,"‘":145,"’":146,"“":147,"”":148,"•":149,"–":150,"—":151,"…":133,"œ":156,"Œ":140,"Ÿ":159};
const pdfText=(s:string)=>Array.from(s.replace(/→/g," > ").replace(/✓/g,"[OK]").replace(/□/g,"[ ]").replace(/↔/g," < > ").replace(/[\u202f\u00a0]/g," ")).map(c=>{const code=winAnsi[c]??c.charCodeAt(0);return (code>=32&&code<=255?code:63).toString(16).padStart(2,"0");}).join("");
export function pdfExport(title:string,content:string):Uint8Array {
 const wrap=(s:string,max:number)=>{const a:string[]=[];for(const line of s.split("\n")){let rest=line;while(rest.length>max){let cut=rest.lastIndexOf(" ",max);if(cut<1)cut=max;a.push(rest.slice(0,cut));rest=rest.slice(cut).trimStart();}a.push(rest);}return a;};
 const lines=wrap(content,76),pages:string[][]=[];while(lines.length)pages.push(lines.splice(0,43));
 if(!pages.length)pages.push([]);
 const objects=["<< /Type /Catalog /Pages 2 0 R >>","", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>","<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>"];
 const kids:string[]=[];
 pages.forEach((lines,i)=>{const stream=["0.13 0.27 0.23 rg","BT /F2 15 Tf 45 790 Td",...wrap(title,64).slice(0,2).map((s,j)=>(j?"0 -19 Td ":"")+"<"+pdfText(s)+"> Tj"),"ET","0 0 0 rg","BT /F1 10 Tf 45 733 Td 15 TL",...lines.map(s=>"<"+pdfText(s)+"> Tj T*"),"ET","BT /F1 9 Tf 45 36 Td <"+pdfText("Noemi Tomassetti  |  "+(i+1)+" / "+pages.length)+"> Tj ET"].join("\n");
 const page=objects.length+1,body=page+1;kids.push(page+" 0 R");objects.push("<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents "+body+" 0 R >>","<< /Length "+stream.length+" >>\nstream\n"+stream+"\nendstream");});
 objects[1]="<< /Type /Pages /Count "+pages.length+" /Kids ["+kids.join(" ")+"] >>";
 let output="%PDF-1.4\n";const offsets=[0];objects.forEach((obj,i)=>{offsets.push(output.length);output+=(i+1)+" 0 obj\n"+obj+"\nendobj\n";});const start=output.length;
 output+="xref\n0 "+offsets.length+"\n0000000000 65535 f \n"+offsets.slice(1).map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")+"trailer\n<< /Size "+offsets.length+" /Root 1 0 R >>\nstartxref\n"+start+"\n%%EOF\n";return encoder.encode(output);
}
export function downloadArtifact(bytes:Uint8Array|string,name:string,type:string){
 const blob=new Blob([typeof bytes==="string"?bytes:Uint8Array.from(bytes).buffer],{type});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
