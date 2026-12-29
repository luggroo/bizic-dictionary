# 词库维护手册

## 查一条校订

比如要核对 `w9358`，先看原始记录，再看校订表。下面的命令只读文件。

```sh
python3 - <<'PYEX'
import gzip, json
with gzip.open("site/dictionary.json.gz", "rt", encoding="utf-8") as f:
    word = next(w for w in json.load(f)["words"] if w["id"] == "w9358")
print(word["id"], word["term"], word["attestations"])
with open("site/gloss-reviews.json", encoding="utf-8") as f:
    print(json.load(f)["entries"][word["id"]])
PYEX
```

`w9358` 的校订状态是 `withheld`。[应用校订的脚本](../scripts/apply-gloss-reviews.py)先比对词条 ID、词形和英文原释。暂缓收录的词如果有多条见证，脚本会停下来，等人逐条核对来源。这里的“见证”指某份材料对这个词的一条记录。

改整条词的中文释义时，还要逐条检查它的见证。当前脚本会把这次修改应用到它们的 `zh` 字段，原值保存在 `zhBeforeReview`。若只改一本书的释义，先找到那条来源记录。

- 改释义时，在 [gloss-reviews.json](../site/gloss-reviews.json) 查对应 ID，保留原书文字。词形决定见 [lexical-form-reviews.js](../site/lexical-form-reviews.js)。独立撰写的说明单列在[编辑注释](../site/editorial-notes.js)，注明作者和依据。引文标明书名、页码或调查点。
- 核对多来源记录时，保留各自的读音、释义和地点。新增词形前查词条 ID、别名和原记录 ID。同音词分开查，合并决定另记在[归并组](../site/word-merge-groups.js)。
- 改借词、文白读音和 Proto Bizic 对应关系时，先查 [research](../research/) 和词条来源。改输入法候选表或默认 IPA 时按[同步步骤](input-method-sync.md)重建。
- `make data` 后在 `build/data/` 查词条详情、义项、别名和例句。构建会重写这个目录。提交前检查 `git diff`，把改动留在来源文件和相应校订表里。

## 语法和展示文件

运行 `make inputs`。[版本清单](../scripts/inputs.lock.json)记录 Apps 的语法模板、读本文件和 Translator 的公开译例。每组 `inputs` 指定完整提交、文件路径与 SHA-256。`views` 保存模板与[引文](../data/grammar-only/)合成后的摘要，`pdfJson` 保存从 PDF 恢复旧 JSON 地址所需的信息。设置 `BIZIC_SOURCES` 为三个仓库的父目录，可从本地 Git 对象读取指定提交。

语法分析、章节和引文次序在 [Apps](https://github.com/luggroo/bizic-apps/tree/main/grammar) 修改。这里保留 `docs/reference-grammar.md` 供旧工具读取，构建会比对模板合成结果。现行 `grammar-reviewed-data.js` 与重新编译结果有差异，换表时逐条核对。更新模板或引文后，检查三个仓库的锁文件、合成摘要和原有锚点。翻译实验保存在 [Translator](https://github.com/luggroo/bizic-translator)，网站取用的文件另放在 `showcase/`。

## 十一类数据

`make shadow` 从准备好的词库导出十一份 JSONL，放在 `build/shadow-摘要/`。`manifest.json` 记录行数和 SHA-256。平时还是改上面的来源文件。网站、输入法、翻译工具和 Android 目前都沿用原有格式。

| 文件名（省略 .jsonl） | 内容 |
| --- | --- |
| `entries`、`forms` | 词条 ID、分类、方言和按记音系统排列的读法。没有释义的词也可保留 |
| `senses`、`definitions` | 只拆原数据明确列出的义项，按语言保留释义 |
| `provenance`、`sources` | 用词条 ID 和见证 ID 找原记录，保留来源变体及同一记录的多处引用 |
| `examples` | 同 ID 且内容相同的例句共用链接。异文分列，保留挂接顺序 |
| `relations`、`decisions` | 同音关系去重，其他关系保留方向。归并、别名和词形决定另存 |
| `annotations`、`corrections` | 编辑注释与释义校订分开，保留暂缓决定。作者不详就留空 |

导出程序核对原词条顺序、ID 和分片。部分记录的编号来自顺序或摘要，只适合定位这次导出的内容。未分义的释义、整套语料和旧脚本里的校订仍要回查原文件。

## 坡脚词表校订

《汉土家语词典》的[词汇表](https://drive.google.com/file/d/129i49OLgzuSONFwWnK20mUjMJ5vH86FF/view)保留原始转录和例句。[校订表](../research/han-tujia-errata.tsv)按来源编号逐条列出新旧拼音、音标和校订状态。行号从表头算起，PDF 页码比书页大 32。遇到同形词，核对义项和记音字后再改指定音节。按[导入说明](han-tujia-import.md)重建检索数据、输入法和离线读本。

## 保靖与他砂的词表校订

保靖词表用含表头的行号定位。核对页码、汉义和校订前读音后，在 [校订表](../research/baojing-shilu-errata.tsv) 保留原标音、音节数和存疑标记，更新词表及 [例句清单](../research/baojing-example-selection.json) 的 SHA-256。校订音有一部分由记音汉字推定，原始记录与释义可分别查核。保靖的 iuŋ、uo、uẽ、iẽ 在本站分别写作 iong、o、un、ien。原书第 132 页“洗”保留括号内的异读。缺调或没有可靠拼写的形式保留 IPA。

第十一章山歌自第 177 页起，至第 298 页结束。歌曲按书中标题分为 55 首，1,533 行分别保存音标、记音字和汉译。原书页码与 PDF 页码相差 15 页。第 181 页“谢”据其他迎客歌校订为 ɕie³⁵，保留原读 xie³⁵。“嘿”和“哈衣”保留 xi。

从 Drive 下载[词汇表](https://drive.google.com/file/d/1_DjybJoB4YoBgwMv76QScajQs3lR-3uG/view)和[山歌对照表](https://drive.google.com/file/d/1jt1fjKgjmUcajSQJ03dmT6Y7AxByO9uF/view)后，按顺序执行以下命令。若同时更新[他砂](../research/li-qiqun-2021/README.md)，先导入他砂。

```sh
node scripts/import-baojing-shilu.cjs /path/to/保靖县土家语实录_词汇表.tsv
node scripts/import-baojing-songs.cjs /path/to/保靖县土家语实录_山歌对照表.tsv
make data
node scripts/test-baojing-examples.cjs build/data
node scripts/test-li-qiqun.cjs build/data
```

## 泸溪南部与南北比较专著词表

李敬忠（2000）《泸溪土家语》、向亮《南部土家语研究》及张军（2006）《土家语语音研究》（*A Phonological Study of the Tujia Language*）的核对词表与对照例句保存在 [research/tujia-southern-books](../research/tujia-southern-books/README.md)，原始记音（含《泸溪土家语》中的 `ʕ/ħ` 对立、成音节 `m̩`、各书声调调值及方言点标注）完整保留在 `attestations`。

南部词形按各书转写规则映射为调号拼音与白话字拼音，声韵相同且汉义同源的词条按完全同调及六类系统声调变体归入 `sourceMergeGroups['tujia-books-2026']`，多调词条在 `lexicalToneVariants` 标出底层／连读变调或并列记录形式；向亮与张军表中的北部龙山对照栏仅在与既有龙山词条叶式拼音及汉义完全一致时归并，其余单独保留为专著见证，不改动北部输入法词表。

```sh
python3 scripts/import-tujia-southern-books.py
make data
node scripts/test-tujia-southern-books.cjs build/data
```

## 只有汉字记音的来源

原书用汉字记音时，给这条见证填 `scheme = han-phonetic`。原串中的异体字、空格、标点和夹注照录。书上只记汉字，IPA、拼音和声调就留空。中文释义、借词本字、推荐用字和汉字记音各有用途，分开录。

下面是结构测试用的假数据。“甲・乙”只是用来检查中间的点号能否原样保留。

```json
{"id":"fixture","attestations":[{"id":"r1","source":"s1","scheme":"han-phonetic","term":"甲・乙〔又作丙〕"}]}
```

运行 `python3 tools/test_shadow.py`。导出后在 `forms.notation` 查记音系统，在 `forms.reading` 查原串、`method = source` 和 `attestationIds`。同一见证已有相同读法时只存一次。原书记音冲突时先核对原页。对读音的后续考释另记作者和依据。

这项支持目前限于导出和测试。要在各端展示这类词，仍要验证按原串和 ID 检索、无释义显示、同形分词及无读音时的候选行为。

## 撤回来源

当前构建还没有覆盖所有产品的来源开关。`withheld` 处理单条校订，`make shadow` 导出的内容也未经统一的权限过滤。收到撤回要求时先列出涉及的记录、引用和派生内容，分清原文、改写、独立研究与其他来源。再分别检查网站、搜索、键盘、语法引文、译例、静态分片及 Android 全量和增量。只允许保留词形时，还要验证无释义检索。

受限原件放在单独的受限存储中。公开 Git 历史、镜像、旧安装包和用户设备已有的副本要分别处理。

## 验收

```sh
make check-sync
python3 scripts/test-offline-parity.py build/data keyboard/build/platform-reader/learning.zip
python3 tools/test_inputs.py
python3 tools/test_shadow.py
python3 keyboard/qa/test_content_delta.py
```

见[发布和回退](offline-data-updates.md)及[跨仓兼容检查](translation-skill-contract.md)。

## 北部跨来源词形归并

已核对的北部跨来源归并以 [northern-variant-merges.tsv](../research/northern-variant-merges.tsv)
为审定表，逐对列明保留词条及两条来源记录的原始记音、释义和规则叶式拼写。使用词条级
归并不修改原始见证，也不将同音异义词或单纯同源而不同词形的记录自动归并。
多义词不能作为不同调查义项之间的自动归并桥梁。阳朝原始记音中 ai、ao 的单化不作为归并依据；
同样暂不归并 iao 对 au 的记录。已核对的不归并词对另见
[northern-variant-exclusions.tsv](../research/northern-variant-exclusions.tsv)。新归并采用已有的
`sourceMergeGroups` 构建期机制；来源记录 ID 与旧词条 URL 均由原有别名机制保留。

```sh
python3 scripts/apply-northern-variant-merges.py
python3 scripts/apply-northern-variant-merges.py --check
make data
python3 scripts/test-northern-variant-merges.py build/data
```
