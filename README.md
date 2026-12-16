# Bizic Dictionary · 土家语词库

Bizic Dictionary 是毕兹学堂网站、Android 应用、输入法和翻译工具共用的土家语词库。

[在线查词](https://www.tujia.biz/) · [词库维护手册](docs/content-ownership.md) · [Android 数据包](https://github.com/luggroo/bizic-dictionary/releases/tag/language-data-v1)

本仓库维护词条、例句、原书记音、释义和校订记录，也负责生成、签名和发布 Android 全量包及增量包。

## 改一个词

先找到词条 ID，再看这条词引用了哪些材料。同一个词条可能收了几本书的记录。改某本书的读音时，按那条记录的 ID 和调查点核对原页。

| 要查什么 | 文件 |
| --- | --- |
| 词条和各来源的原始记录 | [dictionary.json.gz](site/dictionary.json.gz) 中的 `words` 和 `attestations` |
| 书目、语料和比较材料 | [data.json.gz](site/data.json.gz) 及 [site](site/) 下的分来源文件 |
| 释义校订、词形和归并 | [释义校订](site/gloss-reviews.json)、[词形审订](site/lexical-form-reviews.js)、[归并组](site/word-merge-groups.js) |
| 编辑注释、借词和地方读音 | [编辑注释](site/editorial-notes.js)、[借词研究](research/loan-phonology/) |
| 输入法候选和记音规则 | [词表与转换检查](docs/input-method-sync.md) |

## 在本地核对

在 Git 克隆的仓库根目录运行。准备 Make、Python 3.10 以上、Node.js 24 和 pnpm 11.25.0。首次构建需要联网。Java 增量测试另需 JDK 17 或 21。

```sh
make data
make check-sync
python3 scripts/test-offline-parity.py build/data keyboard/build/platform-reader/learning.zip
```

`make data` 把处理后的词库写到 `build/data/`。在那里查改过的词，核实原文、释义、别名和例句。需要比较新表结构时运行 `make shadow`，详见[十一类数据](docs/content-ownership.md#十一类数据)。

## 改完后，哪些地方会更新？

- [Android 联网版](docs/offline-data-updates.md)从本仓的 GitHub Release 和 Gitee 镜像取包。工作流按变动路径触发。
- [Bizic Apps](https://github.com/luggroo/bizic-apps) 固定词库提交。网站、离线 APK、桌面和 iOS 输入法随各自的构建和发布更新。参考语法正文也在 Apps。
- [Bizic Translator](https://github.com/luggroo/bizic-translator) 定期从本仓检查并更新静态词典。借词资料、语法引文另有版本清单。

[维护文档](docs/README.md) · [语法引文](data/grammar-only/) · [Kokoro 离线语音](tts/kokoro/)

## Code license

Copyright © 2026 luggroo

The original Bizic Dictionary source code and its software documentation are
licensed under the [GNU General Public License, version 3](LICENSE)
(`GPL-3.0-only`). This grant covers only code and software documentation.
Dictionary data, corpus texts, audio recordings, and third-party materials are
governed by their own applicable rights and terms.
