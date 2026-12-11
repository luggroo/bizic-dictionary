# 李启群等《土家语汉语词典》

李启群、冉茂文、鲁美艳、唐生周、田洋编著，商务印书馆，2021 年 12 月第 1 版。ISBN 978-7-100-16337-8。主要调查点为湖南省龙山县他砂乡齐心村。

[勘误词表](https://drive.google.com/file/d/1VDngCDDjw0JOIYIY2J0-024kzALIHJqf/view) · [原书](https://drive.google.com/file/d/1-dENqCR7jWR71qgZkwn1xd84DUN5T1W9/view)

## 来源与登记

`source.tsv.gz` 是勘误表的完整副本。每行的印刷页、页内行号组成永久编号，保留原记音、原文、释义、词性、时态、词源说明和分级。网站采用整条记录的 `priority_tier`。P0、P1 的词头进入词条或例句库，其余等级的结构化词条和例句在 `withheld.json.gz`，格式相同。印刷第 1 页对应 PDF 第 18 页。

词条的 `attestations` 保存出处与原记音，用例同时登记在条目和例句库中，二者共享编号。例句内的波浪号依原书凡例展开为词头，保留展开前的记法。分隔符兼容全角竖线，共用汉译的问答保存在一起。句子和谚语作例句。少数连写的句子按汉释核定，多词组成的亲属称谓仍作词条。

## 拼音和跨来源合并

来源音系见原书附录 546 页起。拼音保留原书声调和词界，页面提供叶式和附标两种写法。凡例第 5 页说明屈折标记有时省略实际音变。导入器依附录转换可确定的韵母，包括将来时的 ɿɪ→eɪ。缺乏明确对应的形式在网页使用 IPA。`spellings.tsv` 收录待核形式和校勘标记，可按分级和页码筛选。

词形比较使用网站的北部词形规则和既有词条所覆盖的 IPA 变体。先比较汉释，再使用随《汉土家语词典》导入的 Chinese Open WordNet 义集。`reviewed-merges.tsv` 记录另行核定的引申义、近义和相关词形。合并保留旧词条链接及新书出处。`merges.tsv` 列出其余同音候选，供逐义比较。

## 复现

1. 从导入前的基线提交 `f608e46` 运行 `make data`，保留 `build/data/prepared/core.json.gz`。更新数据时可用已包含其他来源新审订、尚未加入本书的索引。
2. 在当前检出运行 `node scripts/import-li-qiqun.cjs /path/to/core.json.gz`，重新生成网站档案、保留记录和核对表。
3. 运行 `make data` 和 `node scripts/test-li-qiqun.cjs build/data`。核验覆盖全部来源行、等级、词条及例句编号、所有跨来源合并，以及原书两条谚语的归类。
