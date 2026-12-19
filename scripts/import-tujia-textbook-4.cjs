// Import all 24 Tujia–Chinese parallel lessons from 《土家语课本》第四册
// into site/data.json.gz while preserving original printed spelling and page numbers.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const zlib = require('node:zlib');

const inputPath = process.argv[2] || path.resolve(__dirname, '../research/tujia-textbook-4/lessons.json');
const input = fs.readFileSync(inputPath);
const sha256 = crypto.createHash('sha256').update(input).digest('hex');
if (sha256 !== '910f8fc02cd80298cd74ef0d4d86d2d1ff42047d790b48f259840ea78788b75d')
  throw Error('Verify lessons.json provenance and alignment before replacing the input');

const sourceId = 'tujia-textbook-4';
const dataFile = path.resolve(__dirname, '../site/data.json.gz');
const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(dataFile)));
const payload = JSON.parse(input.toString('utf8'));
if (!Array.isArray(payload.lessons) || payload.lessons.length !== 24)
  throw Error('Expected exactly 24 lessons');

const sourceRecord = {
  id: sourceId,
  title: '《土家语课本》第四册',
  mime_type: 'application/pdf',
  path: '根目录',
  topics: ['教材与读本', '语料'],
  dialect: '北部',
  locations: ['湘西', '龙山', '永顺'],
  text: '湘西土家族苗族自治州《土家语课本》第四册（BIF ZIX SAR CIX PU REX PUR），湘西自治州民族事务委员会编，青海民族出版社（西宁）。收录第 1–24 课土汉对照课文（印刷第 1–76 页）及编后记（第 77–78 页），采用叶德书《土家语拼音方案》拼写，按原书忠实照录。',
  status: '课文已结构化',
  kind: '书籍',
  grammarScope: 'north',
  dialectBasis: '编后记说明在龙山、永顺两县四校开展双语文教学试点，采用《土家语拼音方案》。',
  classificationBasis: '依书名、编者及编后记记录。',
};

const existingSource = data.sources.findIndex(s => s.id === sourceId);
if (existingSource >= 0) data.sources[existingSource] = sourceRecord;
else data.sources.push(sourceRecord);

const entries = [];
let totalPairs = 0;
let totalTujiaOnly = 0;
let totalStage = 0;
let totalExercises = 0;

for (const lesson of payload.lessons) {
  const num = Number(lesson.lesson);
  if (!Number.isInteger(num) || num < 1 || num > 24) throw Error('Invalid lesson number: ' + lesson.lesson);
  const code = String(num).padStart(2, '0');
  const id = `${sourceId}-${code}`;
  const blocks = lesson.items.map((item, idx) => {
    const page = Number(item.printed_page);
    const pdfPage = Number(item.pdf_page);
    if (!Number.isInteger(page) || !Number.isInteger(pdfPage))
      throw Error(`Invalid page on lesson ${num} item ${idx + 1}`);
    if (item.kind === 'parallel') totalPairs += 1;
    else if (item.kind === 'tujia_only') totalTujiaOnly += 1;
    else if (item.kind === 'stage_direction') totalStage += 1;
    else throw Error('Unexpected item kind: ' + item.kind);
    return {
      number: idx + 1,
      kind: item.kind,
      ye: item.tujia || '',
      zh: item.chinese || '',
      page,
      pdfPage,
    };
  });
  const exercises = (lesson.exercises || []).map(ex => {
    totalExercises += 1;
    return {
      page: Number(ex.printed_page),
      pdfPage: Number(ex.pdf_page),
      text: ex.text,
    };
  });
  const printedPages = lesson.printed_pages.map(Number);
  const pdfPages = lesson.pdf_pages.map(Number);
  const searchLines = [
    lesson.title_tu,
    lesson.title_zh,
    ...blocks.flatMap(b => [b.ye, b.zh]),
    ...exercises.map(ex => ex.text),
  ].filter(Boolean);

  entries.push({
    id,
    source: sourceId,
    code,
    lesson: num,
    title: lesson.title_zh,
    titleTu: lesson.title_tu,
    externalText: true,
    textbookLesson: true,
    genre: '课本课文',
    dialect: '北部',
    locations: ['湘西', '龙山', '永顺'],
    people: [],
    audio: '',
    page: pdfPages[0],
    printedPage: printedPages[0],
    lastPrintedPage: printedPages.at(-1),
    blocks,
    exercises,
    text: searchLines.join('\n'),
  });
}

if (totalPairs !== 603 || totalTujiaOnly !== 15 || totalStage !== 5)
  throw Error(`Unexpected lesson totals: pairs=${totalPairs}, tu_only=${totalTujiaOnly}, stage=${totalStage}`);

const isLesson = c => c.source === sourceId && c.id.startsWith(`${sourceId}-`);
const start = data.corpus.findIndex(isLesson);
data.corpus = data.corpus.filter(c => !isLesson(c));
data.corpus.splice(start < 0 ? data.corpus.length : start, 0, ...entries);

data.corpusImports = {
  ...data.corpusImports,
  [sourceId]: {
    source: sourceId,
    sha256,
    lessons: entries.length,
    pairs: totalPairs,
    tujiaOnlyLines: totalTujiaOnly,
    stageDirections: totalStage,
    exercises: totalExercises,
    printedPages: '1–76',
    note: 'Deduplicated repeated scan of printed p. 40 (kept p043 over p042).',
  },
};

fs.writeFileSync(dataFile, zlib.gzipSync(JSON.stringify(data), { level: 9 }));
console.log(data.corpusImports[sourceId]);
