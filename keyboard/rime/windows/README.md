# Windows 独立集成测试

仅用于开发验证。不要把测试 DLL 复制进小狼毫、系统目录或正在使用的 Rime 资料目录。没有安装程序，不需要管理员权限，不改注册表、输入法设置或安全策略。

在 [Native Rime integration](https://github.com/luggroo/bizic-dictionary/actions/workflows/rime-native.yml) 的一次成功运行中选择与系统架构一致的测试归档。优先用 `bizic-win-x64-merged`。另有 `bizic-win-arm64-merged` 以及扩大 C++ 导出面的 `bizic-win-x64-dll`。每个归档解压到单独的新目录，只运行可信的构建。用同次检出的 [bizic-dictionary](https://github.com/luggroo/bizic-dictionary) 源码、Python 3.10+ 和 Node 22+，在源码根目录运行以下命令。示例路径可换成实际解压目录。

```powershell
python -B -X utf8 keyboard/rime/windows/kit.py "D:\Temp\bizic-win-x64-merged"
```

脚本检查 `kit.json` 的二进制清单与 SHA-256，用当前源码中已有的词表在临时目录生成 v2 索引。然后由测试宿主调用真实 librime，检查模块、部署、逐键输入、候选和提交，最后测试损坏及缺失索引。摘要只用来发现混包及损坏。无需下载语言包或启动小狼毫。测试结束时退出临时进程并清理测试资料。移除解压目录即可回退。

源码构建详见[跨平台说明](../native/PLATFORMS.md)和[构建工作流](../../../.github/workflows/rime-native.yml)。使用 [librime 1.18.0](https://github.com/rime/librime/tree/1c0a468e7fff2b2763400abe1e892ed66d08b00e)、Boost 1.92 和上游 MSVC 依赖。归档的 licenses 目录含授权说明，kit.json 记载检出提交。上游客户端和原版引擎则由 [Windows 对照工作流](../../../.github/workflows/windows-rime.yml) 独立取得并验哈希。只有一次性托管跑器执行小狼毫 IPC 和 IMM 编辑框测试。

### IPA 按键时间

x64 合并构建的工作流在同一台临时 Windows 主机上顺序测试合并版 1.18.0 和小狼毫随附的 1.13.1 + Lua。先跑完 IPC、输入法和编辑器正确性检查，再在已预热的同一个服务端、客户端和编辑控件中重复三轮。每轮包含 94 串、597 次组字键及 94 次空格提交。脚本逐次读取控件核对文字，按升序最近上位值输出 P50、P95、P99 微秒。

计时自调用 `ImeProcessKey` 前至它返回并处理完当时已排队的窗口消息，分开记录组字和空格。排除选区设置、等待读回和截图。数据反映包含客户端、进程间通信、引擎和窗口消息的热路径。两组 librime 版本不同，不能将差值全部归因于 C++ 和 Lua，也不能由此推算实际屏幕刷新或首次弹出。

### IPA 多段连续输入

计时完成后，另在这两个客户端配置中逐行输入真实词表，含词间空格、内部连字符和词缀前的连字符。每行只在开头选中上一行文字，中途不挪动光标。每一段都通过小狼毫提交。额外的分隔键若未经输入法消费，交给 Windows 翻译虚拟键。以原始 IPA 为参照，按 Unicode NFD 核对整行，用实际 UTF-16 码元数核对选区折叠点。这部分不混入计时或 94 次固定输入。

### 含中文和空格的路径

在 Wine 10 的英文环境下，使用 MSVC 测试包的 1.18.0 显式 DLL 和 MinGW-w64 探针，先将插件放在 `土家语 test kit`。宽字符绝对路径可加载，在纯 ASCII 的资料目录输入 `nga35n` 加 Tab 可提交 ŋa³⁵ŋ。再把工作目录换成 `试验 profile`，同一 DLL 能加载，部署和组建会话却报 `No Unicode translation`。上游 [资源路径](https://github.com/rime/librime/blob/1.18.0/src/rime/resource.cc)先取绝对路径，[YAML 读取](https://github.com/rime/librime/blob/1.18.0/src/rime/config/config_data.cc)又调用 `file_path.string()`，受进程代码页影响。

实验探针用宽字符环境变量加载 DLL，并以 [manifest](utf8.manifest) 仅对本进程指定 UTF-8 代码页。重新构建探针后，保持两个中文路径不变，142 项固定用例、2,642 次直打和 5,745 种词表输入均通过。Wine 是交叉检查。MSVC CI 另在含中文和空格的目录中构建临时资料，解压目录和资料目录分别验证。本设置不会修改小狼毫、系统语言或用户的区域设置。老版本 Windows 如不支持进程级 UTF-8，可改用单独的 ASCII 临时目录进行这项测试。
