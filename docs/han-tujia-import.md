# 《汉土家语词典》词汇表导入

田禹顺、田辉《汉土家语词典》（2021年）主要依据坡脚话记音。勘误版 TSV 的 PDF 页码比印刷页码多 32 页。导入保留两套页码、原拼音、原 IPA、汉字记音、义项编号和校勘标记。

## 只校订词目读音

将[校订表](../research/han-tujia-errata.tsv)与校订后的 Drive 词汇表配套使用。每条记录沿用校订前计算的编号。导入程序核对书页、词目、拼音、音标和原始转录，反向还原两个读音字段，检验整个原表的 SHA-256。出现其他变动时停止导入。既有词条分组和例句归属保持不变，同音索引随读音更新。读音文件摘要未变时仅核对原书页图记录，全部相同即返回。

```sh
make data
node scripts/import-han-tujia.cjs /path/to/source.tsv site --errata-only
make lexicon
node scripts/test-han-tujia-import.cjs build/data
```

按[输入法同步说明](input-method-sync.md)更新网页候选表和同步清单，运行 `make check-sync`。在 `dictionarySource` 里，`originalYe` 和 `originalIPA` 对应本次导入的两个字段，`previousYe` 和 `previousIPA` 记录校订前的读音，`text` 保留原始转录。

[原书核对表](../research/han-tujia-page-checks.tsv)中的 `printed_ye`、`printed_ipa` 来自扫描页，写入 `dictionarySource.printedYe` 和 `printedIPA`。省略换行及音节内的排字空白，沿用词表音标字符。核对记录按来源编号关联到具体义项，实际校订的拼音和音标仍以 Drive 词表为准。请勿用 OCR 旧读代替原书印文。

| 书页 | 词目 | 核对结果 |
| --- | --- | --- |
| 1、278 | 阿（搅） | 第 1 页印 af hxaf，两个音标都是 a³⁵。第 278 页“搅”和“搅拌”均支持第二音节 ɣa³⁵。 |
| 29、36 | 悲泣、毙命 | 原书均印 nxief，旧表作 hxef。依勘误校为 hxief，保留原印音标 ɣe³⁵。 |
| 166、378、564 | 废人、抹零、紊 | 原印 khor、ponnf、nar。按同条音标 kho⁵³、phuŋ²¹、thuŋ⁵³ 保留 kuov、pongr、tongv。“紊”的例句也用 tongv。 |
| 214、380 | 归③、谋生 | 原书重复 bor、siv。音标支持首音节分别作 duor、niev，词表已校。 |
| 614 | 徐徐② | 原印 bur bur lir lir。例句和音标均支持 bur lir bur lir。 |
| 639 | 夜 | “拍”保留 pev。“呸”字下注音 phei⁵³，例句“昨夜”作 pur nir peiv，词表已将此义校为 peiv。 |

## 全书导入

用全新主分支数据构建一次 `site/prepared/core.json.gz`，再运行 `node scripts/import-han-tujia.cjs /path/to/source.tsv site`。脚本读取网站已审词形及词界，使用原书给出的音形和义项判断其余词界。原书凡例记录了 55 与 53 的交替。两种声调可为相同释义提供分词证据，显示仍保留这一行的原调。动词、名物化和体貌标记的同音形式须有释义或句法支持。

`boundaryReview` 标记需要核查的候选写法。无独立读音的字头、参见项和暂未解析的行在 `dictionarySourceRows`，可按页码回查。例句附在对应义项的 `examples` 内，含原拼音、归一拼音、汉译和页码。词条详情显示对应义项的例句，随条目的拼音选项切换。分词需要核查的例句可以展开查看原记音。语料索引沿用原有数据。

`scripts/han-tujia-boundary-reviews.json` 记录对照原书词目和释义核定的分词。每行依次给出拼写、适用词目、可选的例句汉译线索，以及仅核定部分词界时使用的 `partial`。同形的 `zef` 可作「报、告」，也可作「口」。例如「报话」写 `sar zef`，同音的「词句」仍须依该义项核定。例句中只核定部分词界时，保留未核查部分的状态。

导入时对每个有读音的记录尝试宾动切分。前后两段须分别有名词和动词旁证，并能对应原词目的释义。体貌助词另行核对。词界证据不足或存在多个切分时，将状态和候选保留在 `boundaryAssessment` 中。词条目录只收录有读音的记录。

坡脚词汇在完全同型、记音相同且释义相容时归入一个语义组。每组保留全部出处、原编号和例句。通过共有义集归并时，整个组须共享一个义集。歧义记录保留独立词条，词条详情可跳转到同音组的其他义项。

汉语词性与近义旁证来自 Bond 与 Wang 的 [Chinese Open WordNet](https://github.com/omwn/omw-data/tree/406bf83b3c507a3d1f26e88252d5d66893fd36bf/wns/cow)，由 OMW 收录（Bond 与 Foster，2013）。`han-tujia-chinese-senses.tsv` 保留与原词表和现有释义相关的词目及义集编号，许可证随文件附上。

同一义项列出多个读音时，`scripts/align-example-variants.cjs` 对照例句中实际出现的完整词形，避免仅按最后一个读音分配。原文以「或」给出多个例句形式时，保留各形式；若它们对应不同词条，同一例句编号可出现在多个词条，但仍只算一条来源记录。匹配不确定的项目保留原状供复核。

少量词头因转写格式缺失而没有独立词条时，可用同书其他词条里的同音同义读音承接例句。逐条例外记录在上述脚本中，原例句编号、原始记音和页码不变；缺失的来源读音仍须补录。

以「不」开头的原书词目如果在谓词后使用 `daf` 或 `tav`，显示拼写用连字符连接否定成分。源记录保留原拼音与 IPA；独立词和前置禁令不受此规则影响。`pov` 在「休、已、止」下的例句均表示停止，这些同形近义词按「停止」归为一条，其否定式按「不停」归为一条。

验证可运行 `node scripts/test-align-example-variants.cjs` 和 `node scripts/test-han-tujia-import.cjs site`。如需校验实际页面载入的数据，重新展开已更新的压缩文件并执行网站的搜索数据构建，再运行同一测试。
