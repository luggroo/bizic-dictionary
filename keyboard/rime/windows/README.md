# Windows 独立集成测试

仅用于开发验证。不要把测试 DLL 复制进小狼毫、系统目录或正在使用的 Rime 资料目录。没有安装程序，不需要管理员权限，不改注册表、输入法设置或安全策略。

在 [Native Rime integration](https://github.com/luggroo/bizic-dictionary/actions/workflows/rime-native.yml) 的一次成功运行中选择与系统架构一致的测试归档。优先用 `bizic-win-x64-merged`。另有 `bizic-win-arm64-merged` 以及扩大 C++ 导出面的 `bizic-win-x64-dll`。每个归档解压到单独的新目录，只运行可信的构建。用同次检出的 [bizic-dictionary](https://github.com/luggroo/bizic-dictionary) 源码、Python 3.10+ 和 Node 22+，在源码根目录运行以下命令。示例路径可换成实际解压目录。

```powershell
python -B -X utf8 keyboard/rime/windows/kit.py "D:\Temp\bizic-win-x64-merged"
```

脚本检查 `kit.json` 的二进制清单与 SHA-256，用当前源码中已有的词表在临时目录生成 v2 索引。然后由测试宿主调用真实 librime，检查模块、部署、逐键输入、候选和提交，最后测试损坏及缺失索引。摘要只用来发现混包及损坏。无需下载语言包或启动小狼毫。测试结束时退出临时进程并清理测试资料。移除解压目录即可回退。

源码构建详见[跨平台说明](../native/PLATFORMS.md)和[构建工作流](../../../.github/workflows/rime-native.yml)。使用 [librime 1.18.0](https://github.com/rime/librime/tree/1c0a468e7fff2b2763400abe1e892ed66d08b00e)、Boost 1.92 和上游 MSVC 依赖。归档的 licenses 目录含授权说明，kit.json 记载检出提交。上游客户端和原版引擎则由 [Windows 对照工作流](../../../.github/workflows/windows-rime.yml) 独立取得并验哈希。只有一次性托管跑器执行小狼毫 IPC 和 IMM 编辑框测试。
