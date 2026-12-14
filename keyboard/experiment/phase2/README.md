# 第二阶段实测与迁移建议

**建议以独立 C++17 核心继续迁移，桌面保留标准包和原生插件两条路径，暂不改变发行默认值。** 首选并非处处改善。决定是否切换还要看具体词义、编辑边界、设备学习和升级。Windows 用户目前最容易复现的是原版小狼毫加标准包。需要原生能力的开发者可先测试合并引擎。

分支 `codex/phase2-unified-session` 从 [5169502](https://github.com/luggroo/bizic-dictionary/commit/516950278e4ef8bf2fb2ccf417f973948baab465) 分出。它已包含 [#117 的 7219d2d](https://github.com/luggroo/bizic-dictionary/commit/7219d2d98babecfab77abdd9f57a092643e3d532)、#118 的龙山默认 IPA 和读本刷新。历史差分保留 #117 的输入和判据，旧 Lexicon 取当时相同的 `f099983`。Android 另用三个实际安装包基底验证。没有正式签名、发布、部署、修改系统输入法或合并主线。

## Windows 和 IPA

| 路径 | 编译或生成 | 实际引擎 | 客户端 | 实际编辑框 |
| --- | --- | --- | --- | --- |
| x64 原装小狼毫 0.17.4，标准包 | 通过 | 1.13.1 + Lua 通过 | WeaselServer、IMM 通过 | [普通 3 串、IPA 94 次、插入与选区通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49397238140/job/152037050416) |
| x64 官方 librime，标准包 | 通过 | 1.18.0 + Lua 通过 | 未测 | 未测 |
| x64 合并插件 | MSVC 通过 | 1.18.0 通过 | 原版服务端、IMM 配隔离引擎通过 | [普通 3 串、IPA 94 次、插入与选区通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49397238085/job/152037050990) |
| x64 独立 DLL | MSVC 通过 | [特制宿主显式加载通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49394433989/job/152027076676) | 原装宿主缺少所需导出 | 未测 |
| ARM64 合并插件 | 原生 MSVC 通过 | [Windows 11 ARM64 通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49394433989/job/152027076720) | 未测 | 未测 |

这些记录来自 Windows 托管虚拟机。在 Linux 上还用 Wine 10 调用了两份官方 x64 DLL，计为交叉复核。原版和合并版分别运行在空配置下，测试进程没有注册输入法。先通过 IPC 验证服务端组字与提交，再由独立进程调用官方 `weaselx64.ime`，将虚拟键、Shift 状态和扫描码交给输入法。从有焦点的 Win32 EDIT 读出内容，测试程序没有把预期文字写入控件。此方法尚未覆盖 TSF 注册、记事本、Office、实际硬件键盘或系统升级。

[标准包候选窗](weasel-0174-lua-ipa.png) · [原生候选窗](weasel-0174-merged-ipa.png) · [原装编辑框](weasel-0174-lua-ipa-caret.png) · [合并版编辑框](weasel-0174-merged-ipa-caret.png) · [Linux 编辑器](bizic_native_ipa-commit.png) · [Chromium 直打](chromium-ipa.png)

小狼毫不能靠向用户词库目录复制 DLL 自动发现模块。上游 Windows 模块路径仍未实现，官方构建缺少部分 C++ 组件导出。显式 DLL 测试需要额外导出，出现 LNK4197 警告。建议优先用上游 `BUILD_MERGED_PLUGINS=ON`。macOS 的目录、依赖、架构、签名与其他平台的运行层次见[跨平台矩阵](../../rime/native/PLATFORMS.md)。不向已签名应用写入文件。

### 实打发现

- 之前先删调值前的冒号，导致 `m:35` 和 `ng:55` 丢失成音节标记。C++ 和 Lua 现在先识别完整音标码，再处理调值。网页组合键也保留了成音节标记后的上标。对应输出为 m̩³⁵、ŋ̍⁵⁵，`nga:55` 仍为 ŋa⁵⁵。
- 输入 `nga35n` 后按 Tab 得 ŋa³⁵ŋ。用退格改变 `tjha55nga24` 末位，再键入 5，得到 tɕʰa⁵⁵ŋa²⁵。另在第 6 个 UTF-16 单位处插入 m̩³⁵，替换区间 [6, 10) 为 ŋ̍⁵⁵，回读 tɕʰa⁵⁵ŋ̍⁵⁵ŋa²⁵，光标折叠在 10。
- [42 条编辑轨迹](../../rime/ipa-typing.tsv)由 Rime、主机 JNI、Swift、WASM 和 Chromium 共用。Rime 另跑 26 个字母菜单、40 个快捷码、21 个已取消别名、71 种带前文换选、1,600 种隔音组合和 1,000 种带调组合。94 次由当前固定用例中的 52 条直打加上 42 条编辑构成。两组均有 `tjha55nga24`，共 93 种不同键串。
- Fcitx 5.1.12 在 Debian 13 的 Xvfb 下向 Mousepad 输入，标准包和映射原生插件都读回 3 行普通输入和 4 行 IPA。高负载时 TSV 原生版有一次把下一串的 m 留在上一行，轻载复测通过。仍需评估繁忙桌面上的输入延迟。

### 真实词表逐键复核

[测试编码器](../../rime/ipa_corpus.py)从词表 IPA 反推可输入的键序，遇到快捷码跨音标合并时插入隔音键。预期值始终取自补全表原始 IPA。鼻化元音按 Unicode NFD 核对，调值、大小写和音标字形不作宽松替换。每一栏的可测数量均设下限，后续删除快捷码不能静默缩小测试集。

| 词表标记 | 总行数 | 单次直接输入 | 有空格或连字符 | 其余未编码 |
| --- | ---: | ---: | ---: | ---: |
| 北部 | 6,174 | 5,622 | 321 | 231 |
| 南部 | 1,007 | 835 | 151 | 21 |
| 两地共用 | 7 | 7 | 0 | 0 |
| 合计 | 7,188 | 6,464 | 472 | 252 |

6,464 行去重得 **5,745 个提交串，61,810 键**。Linux 的原生映射、Desktop 和 iOS 两种标准包、主机 JNI、Swift、Node 中的 WASM 均通过。[两份官方 x64 DLL 在 Windows 上分别通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49400385602/job/152048281899)。Wine 10 下对同两份 DLL 的交叉复核，以及[中文目录中的实验 DLL](../../rime/windows/README.md)也通过。此项统计引擎回放，客户端实打另计。分隔符涉及多次提交，单串检查未覆盖。其余 252 行按首个无法编码的字符计，ɜ 占 153，ɘ 占 71，拉丁 g 占 14，另有组合附标和非常规标点。直打 g 对应国际音标 ɡ，保留原表差异，未擅自增设键位或更改词库。

执行 `python3 -B keyboard/rime/ipa_corpus.py --write /tmp/bizic-ipa.tsv` 可生成输入和期望值。设置环境变量 `BIZIC_IPA_TRACES` 为文件路径，可在实验版 Swift 测试中追加这批输入。Rime 的 verify.py、实验 JNI 的 test-core.sh 和 WASM 的 build-session.sh 自动执行。

### IPA 连续输入

[Linux 三轮逐遍数据](ipa-linux.json)取自与四路基准相同的二进制。每路三次新进程，轮换次序。每次固定到逻辑 CPU 1，在同一方案连续输入六遍上述词表，逐串核对提交。每进程 34,470 次提交、370,860 键。旧 Lexicon 没有直打接口。此处单独计三路，未给旧引擎填入虚拟数字。

| Debian 13 路径 | 从启动到首键候选 ms | 第六遍每键 P50 / P95 / P99 微秒 | 首遍 → 第六遍 RSS MiB |
| --- | ---: | ---: | ---: |
| 映射 Session | 68.88 | 2.91 / 5.44 / 8.28 | 30.26 → 30.26 |
| 映射原生 Rime | 123.08 | 5.43 / 9.13 / 30.87 | 34.65 → 34.65 |
| 标准 Lua | 5.25 | 52.10 / 114.30 / 178.28 | 7.68 → 7.68 |

表中列三次中位数。各键包含组字和读取候选，不计最终空格、控件绘制或文字回读。共享主机另有独立的驻留测试，PSS 受映射页与动态库共享影响。Lua 的首次候选较快，独立 C++ 的逐键耗时最低。可用以下命令复现，目录需尚未创建。

```sh
python3 -B keyboard/experiment/diff/run.py /tmp/bizic-diff
python3 -B keyboard/experiment/memory/measure.py /tmp/bizic-diff /tmp/bizic-index --mapped-only
taskset -c 1 python3 -B keyboard/experiment/memory/ipa_run.py /tmp/bizic-diff /tmp/bizic-index /tmp/bizic-ipa
taskset -c 4 python3 -B keyboard/experiment/memory/residency.py /tmp/bizic-diff /tmp/bizic-index /tmp/bizic-stay
```

## 语言结果

[完整回放与功能分项](../diff/PHASE2.md)保留 4,753 组原始回放，含 60 条无标注历史输入、18 条手订样本、480 个宾动串和 #117 的 99 项断言。另跑 #118 的 142 条现行断言和 418 串宾动后缀。旧 99 项保持原目标，Session、原生、Lua 各符合 87 项。12 项差异分别是 7 条词典 IPA 校订和 5 条已取消的大写键串。三路现行断言各通过 142 项。独立和原生首屏、注释、提交逐项相同，手订样本各命中 18 项，标准包命中 14 项。这批样本没有经过独立母语者验收。

[32 项无调逐案记录](../diff/RANKING.md)中，Android 拼写优先均恢复原基准或更好，`biao` 的两个词形只能有一个排第 1。默认混排恢复 31 条。`wo` 必须同时容纳汉语“我”和音节 wō，混排首选 ngá，wō 第 2。35,417 个符合筛选条件的词条 ID 均可到达，混排仍有 43 个目标相对旧版下降。主机 JNI 的 32 条中只有 16 项目标 ID 为首选。首屏词形改善不能替代词义准确性。

## 跨端输入证据

| 环境 | 编译或打包 | 引擎 | 客户端 | 输入及回读 |
| --- | --- | --- | --- | --- |
| Android Session | 8 种未签名 APK | 主机 JNI、模拟器通过 IPA | API 35 IME 通过 IPA | [实体键序注入](android-ipa-traces.png)、[触屏候选](android-ipa-candidates.png)、[调值和光标](android-ipa-physical.png)，无实体手机 |
| Web 实验副本 | WASM 通过 | Node 回放通过 | Chromium 桌面与触摸环境 | 42 条编辑轨迹，另有 58 项常规编辑检查 |
| Swift 原生桥 | Linux、macOS 通过 | Swift Package 测试 | 未测 iOS 客户端 | 未测外接键盘 |
| Linux x64 | 动态库、标准包通过 | 1.13.1、1.18.0 | Fcitx 5 通过 | Mousepad 自动送键回读 |
| macOS x64、arm64 | 独立 dylib 通过 | 1.18.0、鼠须管内置 1.16.0 | [Intel 官方命令行部署标准包](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040375254) | 未测输入法切换与前台应用 |
| 仓输入法 | iOS 标准 ZIP 生成通过 | 在 Linux 测同包的 librime-lua | 未测仓客户端 | 未测手机上屏 |

Android 实验版在 [API 35](https://github.com/luggroo/bizic-dictionary/actions/runs/49398985309/job/152045877528) 上将 42 条编辑轨迹的 382 键送到输入法。测试还覆盖触屏长按、WebView、大字号和四向调号。设备测试按分项列证据，不能据 IPA 通过推定升级或所有输入流程通过。Windows 各层见本文首表。

## 架构与平台边界

- `Lexicon` 持有词库，`Session` 承担整段拼写、语义与反查合并、动词后缀链、宾动、学习和历史。每个选择保留来源、词条 ID、消费与编辑区间。实体键缓冲和个人频次排序由多端复用。规则表继续从同一[结构化来源](../../tools/data/language-rules.json)生成。标准 Lua 必须运行自己的匹配代码，平台持久化、手势、编辑器和展示也仍有单独逻辑。本轮代码总量增加。
- [Android](../android-phase2.md)只用一个 JNI 库和一份 Lexicon。实验构建用 Mixed 查询补充 Lookup 的移动端短编辑，不初始化第二套语言引擎。模拟器发现 `ga` 的“夹”从旧第 11 位升到第 2，挤掉“石”。按汉字模式保留首次拼写后优先显示反查义，主机核对恢复“架、安卡、坡、石”和原 ID。仍有后排次序差异，“夹”变为第 23 位。手写 w309 的短释“孩子”和 w684 扩展义经新旧同源词库核对后分别验证短释与完整义项。
- [Web 与 Swift](../../tools/web-demo/README.md)共用 C 接口，默认构建保留旧路径。Web 实验副本在同一 WASM 实例上分开保存直打与查询状态。原组合键保持数字选词，实体键直打用 1–5 标调。Swift 通过原生桥接测试，尚未验证 iOS 外接键盘。Android 与 Web 均不链接 librime。
- [真实安装包与更新](../compat/README.md)覆盖 0.4.13、0.4.14 的 #117 及 #118 两批，每批 8 个 APK。历史版与实验版读取器逐成员交叉读取 `content-v1`，签名 786→789 补丁还原成功，Gitee 与 GitHub 的清单、补丁、整包分别逐字节相同。人工校订的“山路”“每年”及 ID 保留。断网、进度、损坏和失败回滚在 JVM 或本地更新脚本验证。签名和读包校验不能证明实体手机已原地升级成功。

已在本地主机运行 `make test`、`make test-session`、Rime 两种 ZIP、两种 JNI 构建、Web 实验页和 Swift Release。Linux 和 [Apple Silicon 的 Swift 运行器](https://github.com/luggroo/bizic-dictionary/actions/runs/49394433780/job/152027075200)均通过默认 12 项和实验 13 项测试。Chromium 桌面与触摸上下文的 58 项编辑检查重跑全部通过，先前并发构建期间有一次触摸页面重载超时。对预先完整生成的站点和离线读本执行 `make -o data -o offline check-sync`，一次 Node 子进程异常退出，原命令重试通过。离线一致性复核 30,801 个词、27,087 个别名、5,240 条语料及 263 个文件。

## 持续驻留

[持续回放](residency.json)沿用四路对照的输入和 Linux 进程，另加两个 v2 映射构建。每种构建独立启动三次，每次进程内连续六遍，每遍 4,895 次请求，每个进程共 29,370 次。按各自的首轮参考输出复核提交、首屏文字和注释。三次中位数，单位 MiB。PSS 会受同机其他进程共享文件页的影响。

| 引擎 | RSS 第一遍 → 第六遍 | PSS 第一遍 → 第六遍 | 进程峰值 |
| --- | ---: | ---: | ---: |
| 旧 Lexicon | 213.44 → 213.44 | 212.37 → 212.37 | 220.23 |
| Session | 140.63 → 140.63 | 139.47 → 139.58 | 147.24 |
| 原生 Rime | 144.91 → 148.14 | 143.79 → 147.01 | 151.59 |
| 标准 Lua | 17.91 → 25.24 | 16.78 → 24.09 | 25.24 |
| 映射 Session | 30.87 → 30.88 | 29.66 → 29.83 | 30.99 |
| 映射原生 Rime | 36.61 → 43.73 | 35.46 → 42.32 | 43.73 |

混合回放在每串输入前重新选择方案，避免把历史学习带到下一例。独立映射版第一至第六遍 RSS 中位数增加 8 KiB。Rime 的 TSV、映射和 Lua 分别增长 3.24、7.12、7.33 MiB，均有私有脏页增长。只连续输入 IPA 并保持同一方案时未见相同增长。两组输入与切换方式都不同，尚不能据此认定泄漏或排除长期增长。没有测整日后台、休眠或系统内存压力。

## 四个选择

同机 Linux 三轮，每轮每路统计 32,924 键。使用新进程并保留系统页缓存。独立 Session 用六表 TSV 时首次候选 1,317.89 ms，映射 v2 为 65.61 ms，末条 RSS 由 140.63 降至 30.87 MiB，每键 P95 从 410.24 升至 518.99 µs。原生映射插件首次候选 134.01 ms，末条 RSS 36.54 MiB。Lua 分片仅 7.52 ms、17.96 MiB。桌面、主机 JNI 和模拟器结果不能互换。映射词库收益与[压缩、更新代价](../memory/INDEX-V2.md)应一起考虑。

| 选择 | 实测支持 | 约束与判断 |
| --- | --- | --- |
| 继续使用旧引擎 | 无调首选 1,260/2,048，和现有应用数据契合 | 无调前六 1,726/2,048，宾动覆盖 80/480。保留为基准及生产回退 |
| 统一独立 C++ | Session 前六 2,039/2,048，宾动 480/480，原生回放与其一致 | 仍有歧义、尾延迟、应用级重排和学习差异。推荐作为继续迁移的主路径 |
| 全面依赖 librime | 真实桌面方案和候选管理成熟，Lua 分片驻留低 | 同一原生算法经 Rime 后 P50 从 35.87 增至 57.21 µs。额外 ABI 与插件加载限制明确，未测手机 librime 全栈，缺少替换 JNI/WASM 的依据 |
| 标准包与原生插件并存 | 标准包便于导入、首选宾动 458/480，原生为 457/480。原生具有完整元数据、部分标调和学习 | 推荐并存。维护同源数据与两条真实回放。对外不能承诺功能完全一致 |

## 复现和退出

1. 运行 `make data`、`make test`、`make test-session`、`make check-sync`。按[四路实验说明](../diff/README.md)运行三轮。桌面和 iOS 的标准 ZIP 用 `python3 keyboard/rime/package.py build/rime` 生成，保留 ‹组› 和[导入方式](../../rime/README.md)。
2. Windows 用[独立测试包](../../rime/windows/README.md)或[上游构建矩阵](../../../.github/workflows/rime-native.yml)。退出测试进程、弃用临时目录即可。不要覆盖已安装客户端。Linux 和 macOS 可回到旧插件和整组配套索引，切换前释放映射。
3. [Android 构建与回退](../../docs/android-session.md)用 `-PbizicSessionBuild=true` 生成未签名测试包，常规构建不传实验参数。不得用未签名包或测试证书覆盖正式安装。Web 使用原站点构建，Swift 移除 `BIZIC_EXPERIMENT`。均无需清空个人词典。
