# 参考语法里的引文

[Apps 的语法模板](https://github.com/luggroo/bizic-apps/tree/main/grammar)用 `{{evidence:…}}` 引用这里的材料。每行 JSONL 存一段原文，可能是一条例句，也可能是整张表。查词用的词条和例句另存。

`legacyPath`、`legacyLine` 对应 [1ace561](https://github.com/luggroo/bizic-dictionary/tree/1ace561ee01f164c1847a12ce568cb65cd71c6e3) 的文件和行号。核对时保留 Markdown、JSON 和旧读本需要的转义。原文中即使有代码也按文本处理。

改引文时沿用原 ID，附出处。新增引文时取同文件里下一个未使用的编号，在 Apps 模板相应位置填入引用。文件按用途分组。作者或文献未注明的条目，查到出处再补。

更新后分别核对 [Dictionary](../../scripts/inputs.lock.json)、[Apps](https://github.com/luggroo/bizic-apps/blob/main/dictionary.lock.json) 和 [Translator](https://github.com/luggroo/bizic-translator/blob/main/inputs.lock.json) 的输入版本和输出摘要。撤回材料时，另查旧 HTML、译释、表格及其他引用位置。
