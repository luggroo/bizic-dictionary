// Import the ten vocabulary chapters of 保靖县土家语实录.
// Input: https://drive.google.com/file/d/1_DjybJoB4YoBgwMv76QScajQs3lR-3uG/view
const fs = require('node:fs');
const crypto = require('node:crypto');
const path = require('node:path');
const zlib = require('node:zlib');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const site = path.join(root, 'site');
const source = '1oNGfCaarlgK3SAIf0Ga16fdluFNoawBZ';
const collection = '保靖县土家语实录';
const selection = JSON.parse(fs.readFileSync(path.join(root, 'research/baojing-example-selection.json'), 'utf8'));
const selectedRows = [...selection.subjectObjectRows, ...selection.otherSentenceRows, ...selection.aspectRows, ...selection.otherInflectedRows];
const sentenceRows = new Set(selectedRows);
if (sentenceRows.size !== selectedRows.length) throw Error('Repeated Baojing example row');
const context = vm.createContext({localStorage:{getItem:()=>null},window:{},document:{addEventListener(){}}});
for (const name of ['ipa-normalize', 'notation-profiles', 'notation-ui']) {
  vm.runInContext(fs.readFileSync(path.join(site, name + '.js'), 'utf8'), context);
}

// Original edition, pp. 300–302, 304–306. The vocabulary also prints ug for uŋ.
const initials = {'tɕʻ':'q','tsʻ':'c','tɕ':'j','ts':'z','pʻ':'p','tʻ':'t','kʻ':'k',
  p:'b',t:'d',k:'g',m:'m',n:'n',l:'l',ŋ:'ng',ȵ:'n',s:'s',z:'r',ɕ:'x',x:'h',ɣ:'hx',j:'y',w:'w','':''};
const finals = {i:'i',u:'u',a:'a',ia:'ia',ua:'ua',o:'o',io:'io',e:'e',ie:'ie',
  ai:'ai',uai:'uai',ei:'ei',uei:'ui',au:'ao',iau:'iao','əu':'ou','iəu':'iu',
  ã:'an',iã:'ian',uã:'uan',ẽ:'en',ĩ:'in',un:'un','uŋ':'ong',ug:'ong','ɿ':'i',
  iuŋ:'iong',uo:'o',uẽ:'un',iẽ:'ien',
  an:'an',ian:'ian',uan:'uan',en:'en',in:'in'};
const tones = {'⁵⁵':'x','³⁵':'f','²¹':'r','⁵³':'v'};
function spelling(unit) {
  const match = unit.match(/^([^⁰¹²³⁴⁵⁶⁷⁸⁹]+)([¹²³⁴⁵⁶⁷⁸⁹⁰]+)$/u);
  if (!match) throw Error('音节或调值不完整（' + unit + '）');
  // Older rows use ʻ for aspiration. Keep the corrected ʰ in the source field.
  const body = match[1].replaceAll('ʰ','ʻ'), tone = match[2];
  if (!tones[tone]) throw Error('调值待核（' + unit + '）');
  const initial = Object.keys(initials).find(key => body.startsWith(key));
  const final = finals[body.slice(initial.length)];
  if (!final) throw Error('声韵拼合待核（' + unit + '）');
  let core = initials[initial] + final;
  if (initial === 'ȵ' && !final.startsWith('i')) core = 'ni' + final;
  core = context.normalizeInitialGlides(core,body);
  core = context.pinyinPalatalCore(context.normalizeNorthernSibilantRime(core));
  return core + tones[tone];
}
const unitsOf = text => text.match(/[^⁰¹²³⁴⁵⁶⁷⁸⁹\s、；，]+[⁰¹²³⁴⁵⁶⁷⁸⁹]*/gu) || [];
function formsOf(row, line) {
  let han = row.tujia_hanzi_marked.split(/[；、]/u);
  let ipa = row.ipa.split(/[；、]/u).map(s=>s.trim());
  // The two clauses of this sentence are separated by a comma in the Han column.
  if (row.headword === '乌鸦喊，要死人') ipa = [ipa.join(' ')];
  // Page 147 prints two four-syllable readings without an IPA separator.
  // The first Han transcription has only three characters.
  if (row.headword === '修一修' && row.printed_page === '147' && ipa.length === 1)
    ipa = row.ipa.split(/(?=lu⁵⁵ɕi²¹liã²¹ti⁵⁵$)/u);
  // Punctuation is not a reliable variant boundary. Keep the undivided
  // gloss on pp. 65, 94 and 124 together (no standalone ‘屠杀三牲’ = /pu³⁵/).
  if ([1467,2122,2788].includes(line)) {
    han = [row.tujia_hanzi_marked];
    ipa = [ipa.join(' ')];
  }
  if (line === 696) han = ['飞蛾','粉末'];
  if (line === 2556) han = ['地','卡兮兰'];
  if (line === 2956) {
    const parallel = text => text.replace(/[（(]([^()（）]+)[）)]$/u,'、$1').split('、');
    han = parallel(row.tujia_hanzi_marked);
    ipa = parallel(row.ipa);
  }
  if (row.headword === '撒雄黄、喷酒') throw Error('各段标音与汉义的对应待核');
  if (ipa.length === 1 && han.length > 1) {
    const units = unitsOf(row.ipa);
    ipa = han.map(h => units.splice(0, [...h.replace(/\{[^}]+\}/gu,'字')].length).join(''));
    if (units.length) throw Error('并列词形的音节边界待核');
  }
  if (han.length !== ipa.length) throw Error('汉字和标音的并列分隔不一致');
  let count = 0;
  const forms = ipa.map((raw,i) => {
    // Some rows have a space between the rime and its superscript tone.
    const joined = raw.replace(/(?<=[\p{L}\p{M}])\s+(?=[¹²³⁴⁵])/gu,'');
    const units = unitsOf(joined);
    const clause = row.headword === '他有眼力，有出路' ? joined.replace('，',' ') : joined;
    if (!units.length || units.join('') !== clause.replace(/\s/gu,''))
      throw Error('音节分隔或调号位置待核（' + raw + '）');
    count += units.length;
    const ye = clause.replace(/\S+/gu, group => unitsOf(group).map(spelling).join(''));
    return {raw, ipa:context.normalizeIPA(joined.replaceAll('ʻ','ʰ')), ye,
      accent:context.yeToAccent(ye), han:han[i]};
  });
  if (count !== Number(row.syllable_count)) throw Error('调号数与原表音节数不符');
  return forms;
}

const input = fs.readFileSync(process.argv[2]);
if (crypto.createHash('sha256').update(input).digest('hex') !== selection.sha256) {
  throw Error('The source TSV changed; review the selected row numbers before importing');
}
const rows = input.toString('utf8').trimEnd().split(/\r?\n/);
const columns = rows.shift().split('\t');
const expected = 'chapter section headword tujia_hanzi tujia_hanzi_marked ipa syllable_count pdf_page printed_page has_sic'.split(' ');
if (columns.join() !== expected.join()) throw Error('Unexpected TSV columns');
const corrections = new Map();
for (const line of fs.readFileSync(path.join(root,'research/baojing-shilu-errata.tsv'),'utf8').trimEnd().split(/\r?\n/).slice(1)) {
  const [n,page,zh,original,ipa,count,sic] = line.split('\t');
  if (corrections.has(+n) || !rows[+n-2]) throw Error('Invalid erratum row ' + n);
  corrections.set(+n,{page,zh,original,ipa,count,sic});
}
const archive = path.join(site, 'dictionary.json.gz');
const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(archive)));
const isWord = w => w.id.startsWith('baojing-shilu-');
const previous = new Map(data.words.filter(isWord).map(w => [w.id,w]));
const words = [], sentences = [];
const metadataPath = path.join(site,'data.json.gz');
const metadata = JSON.parse(zlib.gunzipSync(fs.readFileSync(metadataPath)));
const isSentence = c => c.bookSentence && c.source === source;
// Keep the source block in place when later books have been imported.
function replaceBlock(items, matches, block) {
  const start = items.findIndex(matches);
  const other = items.filter(item => !matches(item));
  other.splice(start < 0 ? other.length : start, 0, ...block);
  return other;
}
const review = [['原表行','章','节','汉义','土家语记音汉字','原标音','原书页','PDF页','has_sic','待核原因']];
let accepted = 0, entries = 0, examples = 0;
rows.forEach((line,i) => {
  const fields = line.split('\t');
  if (fields.length !== columns.length) throw Error('Invalid TSV at line ' + (i+2));
  const r = Object.fromEntries(columns.map((key,k)=>[key,fields[k]]));
  const correction = corrections.get(i+2);
  if (correction && (r.headword !== correction.zh || r.printed_page !== correction.page || r.ipa !== correction.ipa))
    throw Error('Mismatched Baojing correction on row ' + (i+2));
  const originalIPA = correction?.original || r.ipa;
  const reasons = [];
  if (r.has_sic === '1') reasons.push('原表标记存疑');
  if (!r.headword) reasons.push('缺汉义');
  let forms;
  try { forms = formsOf(r,i+2); } catch (e) { reasons.push(e.message); }
  if (reasons.length) {
    review.push([i+2,r.chapter,r.section,r.headword,r.tujia_hanzi_marked,r.ipa,r.printed_page,r.pdf_page,r.has_sic,reasons.join('；')]);
  }
  if (sentenceRows.has(i+2)) {
    if (!r.headword) throw Error('Example has no Chinese gloss: ' + (i+2));
    if (forms && forms.length > 1) throw Error('Review example variants: ' + (i+2));
    const id = 'baojing-shilu-' + String(i+2).padStart(4,'0');
    const spellings = reasons.length ? [] : forms.map(({ye,accent}) => ({ye,accent}));
    sentences.push({id,source,bookSentence:true,code:String(i+2),title:r.headword,
      ipa:r.ipa,originalIPA,hanzi:r.tujia_hanzi_marked,spellings,
      text:[r.tujia_hanzi_marked,r.ipa,r.headword,...spellings.flatMap(s=>[s.ye,s.accent])].join('\n'),
      annotation:reasons.length ? '原表标音待核' : '',sourceRow:i+2,
      sourceRecord:correction ? {...r,ipa:originalIPA,syllable_count:correction.count,has_sic:correction.sic,correctedIPA:r.ipa} : r,
      locations:['保靖碗米坡'],people:[],genre:'例句',dialect:'北部',audio:'',
      page:Number(r.pdf_page),printedPage:Number(r.printed_page)});
    examples++;
    return;
  }
  // Reviewed IPA without a safe spelling: iŋ is absent from the appendix
  // and the last syllable of 一件皮衣 has no printed pitch. Keep both in review.
  const ipaOnly = (i+2 === 554 && r.ipa === 'ɕiŋ²¹mau⁵⁵') ||
                  (i+2 === 2434 && r.ipa === 'tʰa³⁵pʰa⁵⁵ɕi⁵⁵pa²¹la⁵⁵pʰi');
  if (reasons.length && !ipaOnly) return;
  if (ipaOnly) forms = [{raw:r.ipa,ipa:r.ipa,han:r.tujia_hanzi_marked}];
  accepted++;
  for (const [j,f] of forms.entries()) {
    const id = 'baojing-shilu-' + String(i+2).padStart(4,'0') + (j ? '-' + (j+1) : '');
    const locator = r.chapter + '，' + r.section + '，第 ' + r.printed_page + ' 页（PDF 第 ' + r.pdf_page + ' 页），' + f.han;
    const attestation = {id,source,term:f.raw,zh:r.headword,en:'',pos:'',scheme:'IPA',locator,
      dialect:'北部',collection,dictionarySource:{...r,line:i+2}};
    if (correction) {
      attestation.originalTerm = originalIPA;
      attestation.parserCorrection = '据记音汉字及原书对照校订。校订前词表整行标音为 /' + originalIPA + '/。';
    }
    if (i+2 === 2956 && j === 2) attestation.parserCorrection += ' 原书括号内为洗衣服的说法。';
    if (i+2 === 2788) attestation.parserCorrection = '原书分列四个音节，合列一条汉义。各段的释义仍待核对。';
    if (ipaOnly) attestation.parserCorrection += i+2 === 554 ? ' iŋ 的拼写待核。' : ' 末音节缺调。';
    const citation = {profile:'baojing-shilu',attestationIds:[id]};
    const conversion = {...citation,method:'source-converted',ipaForms:[f.ipa]};
    // Preserve independent editorial decisions (e.g. 车头) on unchanged records.
    const old = previous.get(id);
    const unchanged = i+2 !== 3433 && !correction && old && old.attestations[0].term === f.raw &&
      JSON.stringify(old.dictionarySource) === JSON.stringify(attestation.dictionarySource);
    words.push(unchanged ? old : {...attestation,term:f.ipa,location:'保靖',attestations:[attestation],
      sourceIds:[source],dialects:['北部'],collections:[collection],schemes:['IPA'],
      forms:[...new Set([f.ipa,f.raw,f.han])],zhVariants:[r.headword],glosses:[],
      notations:{ipa:[{...citation,text:f.ipa,method:'source'}],
        ye:ipaOnly ? [] : [{...conversion,text:f.ye,accent:f.accent}],
        accent:ipaOnly ? [] : [{...conversion,text:f.accent}],brassett:[]}});
    entries++;
  }
});
if (examples !== sentenceRows.size) throw Error('Some selected example rows were not found');
data.words = replaceBlock(data.words,isWord,words);
metadata.corpus = replaceBlock(metadata.corpus,isSentence,sentences);
const book = metadata.sources.find(s => s.id === source);
book.status = '词条已结构化';
metadata.dictionaryImports[source] = {url:'https://drive.google.com/file/d/1_DjybJoB4YoBgwMv76QScajQs3lR-3uG/view',
  sha256:crypto.createHash('sha256').update(input).digest('hex'),rows:rows.length,
  wordRows:accepted,articles:entries,exampleRows:examples,reviewRows:review.length-1};
fs.writeFileSync(metadataPath,zlib.gzipSync(JSON.stringify(metadata),{level:9}));
fs.writeFileSync(archive,zlib.gzipSync(JSON.stringify(data),{level:9}));
fs.writeFileSync(path.join(root,'research/baojing-shilu-review.tsv'),review.map(line=>line.join('\t')).join('\n')+'\n');
console.log({accepted,entries,examples,held:review.length-1});
