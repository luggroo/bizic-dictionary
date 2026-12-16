// Chapter XI of 保靖县土家语实录. Keep the source's line order, roles and pages.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');
const input = fs.readFileSync(process.argv[2]);
const sha256 = crypto.createHash('sha256').update(input).digest('hex');
if (sha256 !== '3d929b2759d157730eca635dc6eec455ee50353a87e928dac8a10a2153cc71af')
  throw Error('Verify song titles and verse boundaries before replacing the input');
const source = '1oNGfCaarlgK3SAIf0Ga16fdluFNoawBZ';
const file = path.resolve(__dirname,'../site/data.json.gz');
const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(file)));
const rows = input.toString('utf8').trimEnd().split(/\r?\n/);
if (rows.shift().split('\t').join(' ') !== 'song_title verse_no role tujia_hanzi tujia_hanzi_marked ipa cn_translation pdf_page printed_page has_sic')
  throw Error('Unexpected song TSV columns');
const songs = [];
for (const [index,line] of rows.entries()) {
  const fields = line.split('\t');
  const [title,no,role,han,marked,ipa,zh,pdf,page,sic] = fields;
  if (fields.length !== 10 || !title || !han || !ipa || !zh || +pdf !== +page+15 || +page < 177 || +page > 298)
    throw Error('Invalid verse at line ' + (index+2));
  if (+no === 1) {
    const code = String(songs.length+1).padStart(2,'0');
    songs.push({id:'baojing-song-'+code,source,code,title,externalText:true,genre:'山歌',
      dialect:'北部',locations:['保靖碗米坡'],people:[],audio:'',page:+pdf,printedPage:+page,blocks:[]});
  }
  const song = songs.at(-1);
  if (title !== song?.title || +no !== song.blocks.length+1) throw Error('Check song boundary at line '+(index+2));
  const verse = {number:+no,role,hanzi:marked,ipa,zh,page:+page,pdfPage:+pdf};
  if (marked !== han) verse.unmarkedHanzi = han;
  if (sic === '1') verse.uncertain = true;
  // p. 181, 谢 as elsewhere in the welcome songs. 嘿 and 哈衣 retain /xi/.
  if (index+2 === 58) {
    if (!marked.endsWith('谢，') || !ipa.endsWith(' ɕie³⁵')) throw Error('Unexpected welcome verse');
    verse.originalIPA = ipa.replace(/ ɕie³⁵$/u,' xie³⁵');
  }
  song.blocks.push(verse);
  song.lastPrintedPage = +page;
}
if (songs.length !== 55 || rows.length !== 1533) throw Error('Incomplete chapter XI');
for (const song of songs) {
  song.text = song.blocks.flatMap(b=>[b.role,b.ipa,b.hanzi,b.zh,b.originalIPA]).filter(Boolean).join('\n');
}
const isSong = c => c.source === source && c.id.startsWith('baojing-song-');
const start = data.corpus.findIndex(isSong);
data.corpus = data.corpus.filter(c=>!isSong(c));
data.corpus.splice(start < 0 ? data.corpus.length : start,0,...songs);
data.corpusImports = {...data.corpusImports,'baojing-songs':{source,
  url:'https://drive.google.com/file/d/1jt1fjKgjmUcajSQJ03dmT6Y7AxByO9uF/view',sha256,
  songs:songs.length,verses:rows.length}};
fs.writeFileSync(file,zlib.gzipSync(JSON.stringify(data),{level:9}));
console.log(data.corpusImports['baojing-songs']);
