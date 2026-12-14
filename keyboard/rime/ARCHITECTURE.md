# Android 与 Rime 共用宾动规则的验证

本次以仓库 efa57e49c6de1cc973791e80e4550976ff4fbd3f 为基线。保留 Android 的 TujiaIme、CandidateEngine、JNI 和原词库格式。试验仅在临时目录生成输入词表，没有修改 APK、线上数据或 C++ 源码。

## 建议采用的结构

1. 由 keyboard/tools/data/ov-frames.tsv 维护词条 ID、汉义、读音及允许的宾语类别。词形从现有北部词表读取。ov_phrases.py 在构建期依照整词记录、检索别名、类别组合生成候选。同一输入下的买卖若有已收录的宾动整词，优先只保留已收录的动宾义。没有整词时按汉义各生成一项。原有同音词继续能选。
2. Rime 构建器把结果写入 Lua 索引，现场只需查表、处理按键和输出。生成组合在简释后显示「‹组›」，原词典没有新增义项。Android 和网页可接同一份规则输出。ov_preview.py 在隔离目录向 words.tsv 添加 kind=phrase，并附加 gloss-pinyin.tsv 检索键。现有 C++ Lexicon::reverseChinese 可以直接加载，适合验证候选覆盖。
3. 正式接入时把生成步骤放在 prepare_keyboard_assets.py 和网页构建分支共同调用的位置，先在基础词表过滤后编译，再随版本化离线包一起发布。不要重复写回词典。需要把来源类型与排序同时传到 Android 和网页，避免组合看起来像词典原文。短语 ID 的预览方案无法把两次选择分别写入历史，正式实现可让 ReverseMatch.words 保存宾、动两个 ID，复用 joined() 和最后一个词的后缀判断。需另测后缀、汉字模式、标调、撤销、模糊音与个人学习。
4. 后续将 Java 的 VerbEndings 与 site/keyboard/verb-endings.js 的规则表、拼写及 IPA 键码提取到统一数据文件，再分别生成两端及 Lua 的表。当前 build.py 仍读取 JS 字面量，网页重构时可能失效。Android 屏幕键盘、滑动选调、手写、光标和权限管理留在 Java。Rime 处理实体键盘和候选菜单。

## 为什么先保留引擎

NativeCore.lookup 在现有 Android 代码中传递词条 ID、选词消费的 UTF-16 长度、手写补全边界、汉字义项及声调上下文。librime 1.13.1 的标准 RimeCandidate 只有 text、comment 和 reserved，直接替换要另建这些字段的传递协议。Android 嵌入 librime 技术上可行，开源项目 Trime 已使用 JNI，但不能从一次查词覆盖测试推断其切换成本或性能收益。现有客户端导入方案也不需要自编译插件。

## 对比与限制

同一组规则产生 122 个不同输入串，159 条带来源的测试记录，其中 51 条词典记录、1 条检索别名和 107 条规则推导。不同词条 ID 可显示成同一候选。调号模式下，Rime 首屏以及 C++ 试验词表的返回列表都包含预期词形和汉义。至少一条目标结果居首的输入在 Rime 上有 120 个，在 C++ 上有 110 个。此处不计同一输入内多个候选的顺序差异。测试集由规则生成，只检验实现及覆盖情况。实际用法需要母语者核实。另有 60 条固定输入用于 0.1.0 与 0.1.2 的实际对比。

C++ 这一步调用 Linux 编译的共享源码，未跑 Android JNI、网页界面或 APK。尚未验证鼠须管、小狼毫和仓输入法的前端。本次 QEMU 图形测试使用 Debian、Fcitx 5、Rime 和 Mousepad。
