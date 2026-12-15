# 词库维护与三仓输入

词汇与语料、词例、释义、注释、来源、借词与文白读、Proto Bizic 对应关系和转写规范在本仓校订。研究依据见 research/，词汇审计记录在 docs/。不在应用仓的取数缓存里改词。翻译实验档案、评测及公开展示由 bizic-translator 维护。语法正文、语法分析、引证顺序和读本模板由 bizic-apps 维护。

## 输入合同

运行 make inputs 获取旧路径所需的输入。构建不执行上游的取数脚本。scripts/inputs.lock.json 记录已审版本，放在现有语言数据作业监听的 scripts/ 下。inputs 各组包含仓名、完整提交、以目标路径为键的上游路径与 SHA-256。views 依次给出模板路径、证据文件及结果摘要。pdfJson 记录 PDF 到旧 JSON 的映射和校验值。任何内容不符应先核对来源，再审查锁变更，不用 main 兜底。设置 BIZIC_SOURCES 为本地三仓的父目录可直接从指定提交读对象。

旧 macOS 稀疏检出和历史译者需要 docs/reference-grammar.md，构建时校验这份兼容输出与应用模板逐字节相同。语法表格、引文及记音块使用 data/grammar-only/*.jsonl 的稳定引用，不推断未标明的作者。旧 grammar-reviewed-data.js 重新编译有差异，保留其现行已发布快照。语法更新需同时审查模板、引证、译释及编译结果，在应用和译者通过测试后更新这里的锁及兼容输出。单独变动模板仓不会给旧 Android 分配版本。

## 词库影子构建

运行 make shadow，或在 make data 后运行 python3 tools/shadow.py。结果只写入被忽略的 build/shadow-摘要/。每条记录的 id 在相应流内唯一。manifest.json 记录数量和 SHA-256。工具核对词条顺序和 ID，重复键或不完整的词条分片会阻止生成。

| 流 | 原始依据和限制 |
| --- | --- |
| entries、forms | 保留规范词 ID，依记音系统与顺序保留 reading。没有明示义项的词仍保留 |
| senses、definitions | 仅拆出明确的 senses 和其中的分语言释义。保留原始见证关联，不把词头合并释义回填给各来源 |
| provenance、sources | 见证以词条和见证 ID 联合定位。保留同一见证多挂接和来源变体，不猜测来源 |
| examples | 原文相同且 ID 相同的完整对象共用一组 links，区分异文，保留挂接次序，不推断义项 |
| relations、decisions | 同音边无向去重，其他相关边保留方向。合并、别名及词形决定保留为已应用的基线 |
| annotations、corrections | 保留编辑注释原记录及 gloss-reviews 的校订和暂缓决定，不自动认领文字作者 |

本阶段没有把影子结果回写成生产主表。顺序号和内容摘要只用于本次快照定位，不作为长期新 ID。全部语料、单义词中未拆分的来源释义、旧版 JS 的校订逻辑及其权利链仍须以原件为准。独立研究和派生内容的逐项归属需要复核。任何按来源撤回须另行验证搜索、候选、静态分片、语法、展示与 Android 全量和增量。不能把这些未过滤的影子文件作为发布包。

## 发布边界

旧站和键盘仍有为兼容打包、校验及既有自动任务保留的实现。不要在这里并行开发应用。生产签名、Gitee、四路 v1 和第一父链版本规则保持原状。先验证 make check-sync、python3 scripts/test-offline-parity.py build/data keyboard/build/platform-reader/learning.zip 以及 python3 keyboard/qa/test_content_delta.py。联合验证时保留锁定提交的可达性，合并前若采用 squash 应先将各锁更新到可长期取得且摘要一致的提交。回退时恢复配套提交与输入锁，已经发出的版本号不能回退。

公开 Git 的历史、外部镜像和已装客户端无法通过删文件召回。新受限原件应单独存放，公开仓仅登记允许公开的出处与制品。不得在 PR 上触发签名和发布。
