# 杨再彪（2011）小龙热词表

来源：杨再彪《湖南西部四种濒危语言调查》（2011）的小龙热（XL）词汇材料。小龙热为北部土家语调查点。此次从所提供的 960 词拼音表截图转录，拼音采用另行补充的小龙热可逆方案，并非原书作者的拼音。与现有 Zhou 2020 转引的 `zhou-xl` 来源保持区分。

**暂缓发布。** 本目录为词库的待发布研究档案，尚未并入 `site/dictionary.json.gz`、`site/data.json.gz`、搜索索引、键盘候选或离线词库发布。将来公开前须另行批准并核对原书 IPA 列、出处页码、词界与例句。

## 数据

- `pinyin-inline.txt`：按截图的 17 类、原顺序转录汉义和后加拼音，包括异读、括注、未判定标记及勘误箭头。它是此档案的单一人工维护源。
- `source.tsv`：逐条结构化来源，固定编号 `yang2011-xl-0001` 至 `yang2011-xl-0960`，保留源表拼音、勘误前后形式、按拼音逆转的 IPA、类内顺序及校勘状态。类别属于原表主题分类，不自动推定词性。
- `withheld.json.gz`：暂缓公开的结构化词库记录，保留来源见证，未与现有北部其他调查点词条归并。含有词组、语法例和省略式的调查项也原样保存，暂不强行切词。
- `build.py`：在本目录内生成上述两份结构化数据；不修改网站或构建产物。

词条结构与网站其他来源一致：使用 `sourceIds`、`attestations`、`forms`、`positions`、`zhVariants`、`notations.ye`、`notations.ipa` 等通用字段。叶式拼音记录使用独立 `yang2011-xl` profile，`notations.brassett` 和 `notations.accent` 暂为空；未来发布须让读者的显示和索引逻辑识别该 profile，不自动套用龙山的拼音规范化。原来源见证保留截图中提供的拼音，而非把反推音标冒称原书音标。

IPA 字段为从所给拼音方案**逆转的标准化 IPA**，不是逐字逐条从原书版面独立核录的 IPA；不把后加拼音归于杨再彪，也不把勘误自动视为原书校订已定案。

## 特殊拼写

声母浊塞音、浊塞擦音采用双写，ny 区别于 n。鼻化韵 ang/eng/iang/uang 对应 ã/ẽ/iã/uã，保留与 an/en/ian/uan 的实际区别；ong 为 uŋ。齿音后的 i（ɿ）与 ii（i）保留不同读音。uu 对应 ɯ，ee 对应 ə；所有单字调显式标注：55=x、35=f、21=r、53=v。54、22 原样保留。u_uu/uu_u、成音节 ngx 的解释仍带未判定标记，不自动归并，也不套用龙山或南部拼音转换规则。

## 校验

```sh
python3 research/yang-xiaolongre/build.py
python3 research/yang-xiaolongre/build.py --check
python3 -m unittest discover -s research/yang-xiaolongre -p 'test_*.py'
```

共 960 条调查项、17 个主题类；包含前后勘误形式共 670 个不重复拼音音节。检查全部音节可解析、IPA 无映射碰撞，保留 7 条显式勘误和 4 条未判定标记。不代表已经逐字对勘原书。
