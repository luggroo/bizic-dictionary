# 泸溪南部土家语与南北比较专著词表

本目录保存三部土家语专著／学位论文经原书扫描页图复核后的结构化词表与对照例句，由 [scripts/import-tujia-southern-books.py](../../scripts/import-tujia-southern-books.py) 幂等写入 `site/data.json.gz` 与 `site/dictionary.json.gz`。

## 来源与文件清单

1. **李敬忠（2000）《泸溪土家语》**（`luxi-li-2000`，调查点：泸溪县潭溪镇下都、铺竹、波洛寨；重排 OCR PDF：[Drive](https://drive.google.com/file/d/1AaqnluOSJppJ2aZKkkM8WKYsWcV_kLjO/view)，印刷页 + 18 = PDF 页）
   - `luxi-li-2000-vocab.tsv`：分类词汇表 2,135 行（SHA-256 `493e66c0ee6af565b04583860882aa7f00b393eba197e60237e57285395c76b8`）
   - `luxi-li-2000-sentences.tsv`：短句对照表 285 行（SHA-256 `02b9c6feccb0b51c49e8d2052c927c8c70fe799b6afe21c8c94fc95f524f0380`）
2. **向亮《南部土家语研究》**（`nanbu-xiang`，调查点：南部泸溪潭溪镇且己、大陂流、婆罗寨，附北部龙山比较栏；重排 OCR PDF：[Drive](https://drive.google.com/file/d/1aqjmcrjgmJLzIpFsqKlIJ72r0uS1_Hle/view)，印刷页 + 10 = PDF 页）
   - `nanbu-xiang-comparative.tsv`：南北方言比较词汇表 1,135 行（SHA-256 `d0e4f3df08032300cc90b8d19200107493dc8eadbb25d1979f37e972f2d89d9b`）
   - `nanbu-xiang-swadesh.tsv`：斯瓦迪士核心词表 202 行（SHA-256 `f17b9f09f8b0908aaac59085030f04ee35aa08cfe0ca930d8995489874ec485b`）
   - `nanbu-xiang-sentences.tsv`：句式实例对照表 169 行（SHA-256 `4107ceaec382534b447a932a764be2c034d186d43bdebcbceee478b4b0fce594`）
3. **张军（2006）*A Phonological Study of the Tujia Language*（《土家语语音研究》）**（`zhang-jun-2006`，香港科技大学博士论文，调查点：南部泸溪潭溪婆落寨、北部龙山多谷村；重排 OCR PDF：[Drive](https://drive.google.com/file/d/1aIA5xECYEvu2tzi2_kHE90J9tiKCh_L5/view)，印刷页 + 12 = PDF 页）
   - `zhang-jun-2006-vocab.tsv`：双点对照词汇表 2,652 行（SHA-256 `601f5a87502bfb966aab08cc150039c9106439616fdd9744351d2223f2eac420`）

## 转写与同源归并规则

- 原始 IPA（含李敬忠记音中的 `ʕ/ħ`、成音节 `m̩`、鼻化符、送气号及各书调值）原样保存在 `attestations` 与例句 `originalIPA`。
- 南部转写规则定义于 `site/southern-notation.js`，北部比较栏转写规则定义于 `site/notation-ui.js`。
- 南部同源词归并（`sourceMergeGroups['tujia-books-2026']`）覆盖完全同调及六类规则声调交替（平调前 `13 ↔ 21`、双低调 `21+21 → 21+13 / 13+21`、升调连读降调 `35+X → 13+X`、`[24/35] ↔ 13` 归类分歧、词末弱读 `21 ↔ 33`、首音节 `33 ↔ 55` 平调交替），并把同一词表内不同调的对立项排除在外；多调合并词条在 `lexicalToneVariants` 中区分有明确连读方向的 `underlying`/`surface` 与跨文献并列的 `recorded`。
- 北部龙山比较栏仅在叶式拼音完全相同且汉义被既有龙山词条覆盖时并入既有词条，其余同形同义项在两书北部栏之间归并。

## 复现与核验

```sh
python3 scripts/import-tujia-southern-books.py
make data
node scripts/test-tujia-southern-books.cjs build/data
```
