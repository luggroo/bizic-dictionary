# 原生 Rime 跨平台验证与回退

日常使用请导入[标准兼容包](../README.md)。原生适配实验面向能控制宿主构建的开发者。两条路径共用词典、宾动框架、后缀和 IPA 规则源，以及 [schemas.py](../schemas.py) 生成的键位配置。来源一致不保证菜单相同。

| 功能 | 标准 Desktop / iOS ZIP | 原生模块 |
| --- | --- | --- |
| 客户端前提 | 支持 librime-lua，可导入配置和生成的 Lua 索引 | 与模块同构建的 librime 或经验证匹配的开发 SDK |
| 调号、叶式、词典 IPA、IPA 直打 | Lua 查询和菜单 | C++ Session 查询和菜单 |
| 宾动、后缀、‹组› | 投影表和 Lua 组合，受索引和排序限制 | 共享核心生成，保留词条 ID、组合来源和消费边界 |
| 上下文和个人短语 | 不接入 Session 学习 | 根据提交跟踪历史，按配置开启会话内学习和预设短语 |
| 手写、编辑器外部光标、Android 个人库 | 不提供 | 不提供 |
| 分发 | 无本地可执行文件，Desktop 与 iOS 使用不同导入方式 | 本次仅隔离测试，未打包进日常客户端 |

## 已取得的运行证据

“引擎”指测试进程通过真实 librime API 组字、选词、提交。“客户端”另需确认输入法进程实际接受该方案。“编辑器”要求输入焦点在独立的编辑控件且能读回上屏文本，须注明控件类型和送键方式。

`70d4b8b` 的[六项跨平台 CI](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692)全部通过。Ubuntu、Intel Mac、arm64 Mac、Windows x64 合并和独立 DLL、Windows ARM64 这六种配置都实际加载了 librime。各原生插件通过现行 142 项固定用例、2,642 串 IPA 扩展检查和 5,745 种词表键串。480 个宾动串全部覆盖，首选命中 457 个，418 个后缀串通过。

表中通过指相应提交的现行用例。另在 Debian 上保留 [#117 的 99 条断言](../../experiment/diff/PHASE2.md)原样回放，Session、原生和 Lua 各符合 87 条。12 处差异包括 #118 校订的 7 条词典 IPA 和已取消的 5 组大写快捷码。

| 平台与加载方式 | 构建 | 引擎 | 客户端 | 编辑器 |
| --- | --- | --- | --- | --- |
| Debian 13 x86_64，1.13.1 独立 .so，映射 | 通过 | 本地通过 | Fcitx 5.1.12 通过 | [Mousepad 回读通过](README.md#linux-桌面复现) |
| Debian 13 x86_64，1.13.1 标准包 | 已生成 | 本地通过 | Fcitx 5.1.12 通过 | [Mousepad 回读通过](README.md#linux-桌面复现) |
| Ubuntu 24.04 x86_64，1.18.0 自动发现 | 通过 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191743) | 此测试未覆盖 | 此测试未覆盖 |
| macOS 26，1.18.0 独立 dylib | 通过 | [Intel 自动发现通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191060)，[arm64 自动发现通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49395123745/job/152029505729) | 未验证 | 未验证 |
| macOS 26，鼠须管 1.1.2 原引擎 1.16.0，独立 dylib | 通过 | [Intel 自动发现通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191060)，[arm64 自动发现通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49395123745/job/152029505729) | 未验证 | 未验证 |
| macOS 26，鼠须管 1.1.2 原引擎 1.16.0，标准包 | 已生成 | [Intel 通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191060)，[arm64 通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49395123745/job/152029505729) | [Intel 上命令行部署通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191060)，未验证图形界面 | 未验证 |
| macOS 15 arm64，1.18.0 与鼠须管 1.1.2 内置的 1.16.0，独立 dylib | 通过 | [两版均自动发现通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191638) | 未验证 | 未验证 |
| macOS 15 arm64，鼠须管 1.1.2 原引擎 1.16.0，标准包 | 已生成 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191638) | 命令行部署通过，未验证图形界面 | 未验证 |
| Windows x64，0.17.4 原包中的 1.13.1，标准包 | 已生成 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603504/job/152056190731) | 原装服务端和 x64 IMM 客户端，通过 | [Win32 EDIT 回读通过](#windows-输入证据) |
| Windows x64，上游 1.18.0 原版，标准包 | 已生成 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603504/job/152056190731) | 此测试未覆盖 | 此测试未覆盖 |
| Windows x64，1.18.0 合并 | 通过 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191738) | 小狼毫 0.17.4 服务端和 x64 IMM 客户端，通过 | [Win32 EDIT 回读通过](#windows-输入证据) |
| Windows x64，1.18.0 显式加载独立 DLL | 通过 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191826) | 官方客户端无此导出配置 | 未验证 |
| Windows ARM64，1.18.0 合并 | 通过 | [通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191641) | 未验证 | 未验证 |

Debian 的真实编辑器测试通过 Xvfb 送键。常规方案回读 3 行，IPA 方案回读 4 行，结果含 Tab 选词、音节化辅音带调和退格修改。另用 TSV 加载时，高负载下首行有一次读到 `yě gám`，多出下一个词的首字母 `m`。降低负载后通过。尚未排除首屏按键延迟，不能据此承诺高负载下的连续输入稳定性。

最初一轮 `1757d2b` 在 Windows 三种配置均部署了 22,445,602 字节的映射索引。142 项固定用例、26 个字母菜单、40 个快捷码、21 个已撤销别名、71 次带前文选词、480 个宾动串和 418 个后缀串通过。宾动首选命中 457/480。显式 DLL 构建出现 LNK4197 重复导出警告。合并方式能避免加宽 DLL 导出范围。第二轮 `efe0f04` 增加 42 项 IPA 拼写与编辑、1,600 项分隔组合、1,000 项调值序列，进入此轮测试的版本包含音节化辅音连调修复，旧轮结果不包含这 2,642 项。Windows 的三种原生配置及 Ubuntu 均已通过第二轮测试。

[六项 CI](https://github.com/luggroo/bizic-dictionary/actions/runs/49395123745) 在 `8b93893` 均通过。Intel 与 arm64 Mac 各自完成 1.18.0 和鼠须管内置 1.16.0 两轮独立 dylib 测试。每轮均覆盖 142 项固定用例、2,642 串新增 IPA 输入、480 个宾动串和 418 个后缀串，宾动首选各命中 457 个。鼠须管内置 1.16.0 及随附 Lua 通过 142 项固定用例和 2,642 串新增 IPA 输入。原始应用签名完整。arm64 动态库检查显示链接器自动附带的 `adhoc` 本机签名，无正式签名。此次未在鼠须管中注册或启用方案。

在 [Intel Mac 的第二次核对](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040375254)中，原版鼠须管 1.1.2 执行 `--build`，从标准包生成四个方案。部署前后应用签名均通过验证，随后原版 1.16.0 引擎读取这份部署，通过 142 项固定用例和 2,642 串 IPA 输入。另在原版 Lua 上核对了 480 个宾动串和 418 个后缀串，宾动首选命中 458 个。该测试未经过桌面输入法切换或编辑器上屏。

### 真实词表 IPA 直打

`293f285` 的[词表回放](../ipa_corpus.py)从南北部真实转写反向构造键串，逐键送进 librime，按 Unicode NFD 核对每次提交。Debian 13 x86_64 上的 1.13.1 标准包、原生 TSV、原生映射，以及 [Windows x64 上的 1.13.1 和 1.18.0 原版 DLL 加标准包](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603504/job/152056190731)，均通过 5,745 种不同键串，共 61,810 个输入键，另按空格提交。这里计的是引擎层回放，单独报告，不与编辑器或固定用例累加。

[Intel Mac](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191060) 和 [macOS 15 arm64](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191638) 各完成这 5,745 种输入的四次回放，分别用 1.18.0 原生插件、鼠须管内置 1.16.0 与 Lua、1.16.0 与原生插件、1.16.0 与 Lua 读取鼠须管 `--build` 结果。后者验证官方命令行部署和引擎读取，送键过程仍由测试宿主执行。另在 [Ubuntu 24.04](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191743) 上通过独立原生插件回放。Windows [ARM64 合并库](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191641)、[x64 合并库](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191738)和 [x64 独立 DLL](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191826)各完成两次，覆盖原编译目录和独立测试包。

7,188 条来源记录中，6,464 条有可验证的键串，去重后对应上述 5,745 种。另有 472 条含空格或连字符，不参与这一轮单段输入，252 条不能用当前快捷码完整表示，主要包含 ɜ、ɘ 等字符。这些行保留在来源数据中。

### Windows 输入证据

下文的 94 次 IPA 输入由 52 次固定直打和 42 次拼写编辑组成，两张表均含 `tjha55nga24`，合计 93 种不同键串。每轮按原顺序保留这次重复。这些输入也与引擎层样本重叠，不能按独立样本相加。

`d8d6154` 的 [Windows 标准包对照](../windows/official.py) 用两份原版 DLL 分别回放，均通过上述固定用例和 2,642 串新增 IPA 输入。480 个宾动串全部覆盖，458 个首选命中。418 个后缀串均通过。原装小狼毫 0.17.4 服务端收到 3 串常规输入和 94 次 IPA 输入，全部核对提交文本，候选截图包括[买肉、卖肉](../../experiment/phase2/weasel-0174-lua-mairou.png)和[IPA 选词](../../experiment/phase2/weasel-0174-lua-ipa.png)。

另由[一次性测试进程](../windows/imm.py)创建有焦点的 Win32 EDIT 控件和专用输入上下文，调用原版 `weaselx64.ime` 的 `ImeSelect`、`ImeSetActiveContext`、`ImeProcessKey`。从控件逐次读取上屏字符串与预期对比，测试代码不向控件直接写入文本。

| 方案 | EDIT 验证通过的键串 | 最后一项回读截图 |
| --- | --- | --- |
| 标准包 | `mairou`、`gaf-bo-la`、`ngaf` | [ngá](../../experiment/phase2/weasel-0174-lua-edit.png) |
| 标准包 IPA | `nga35n` 加 Tab、`m:35`、`ng:55`、`Cih21`、`kha~35`、`tjha55nga24` 退格后改为 `5` | [tɕʰa⁵⁵ŋa²⁵](../../experiment/phase2/weasel-0174-lua-ipa-edit.png) |

这些证据限于此次隔离测试的 IMM 客户端和 EDIT 控件。未安装输入法，未向整个桌面发送按键，也未验证系统输入法切换、TSF 或其他应用。

在另一个空白目录中使用 `d8d6154` 构建的 1.18.0 合并库与原版小狼毫服务端和 x64 IMM 客户端。上述 3+94 次服务端提交和 3+6 次 EDIT 回读[全部通过](https://github.com/luggroo/bizic-dictionary/actions/runs/49396413056/job/152034107026)。另有来自 `efe0f04` 的[原生组合候选窗](../../experiment/phase2/weasel-0174-merged-mairou.png)和[原生 IPA 选词窗](../../experiment/phase2/weasel-0174-merged-ipa.png)。

`9fa204f` 将 Win32 EDIT 核对扩展到 3 次常规输入和 94 次 IPA 输入，[标准包](https://github.com/luggroo/bizic-dictionary/actions/runs/49397238140/job/152037050416)及[原生合并库](https://github.com/luggroo/bizic-dictionary/actions/runs/49397238085/job/152037050990)全部通过。另有一组连续编辑，先通过原版 IMM 组件提交 `tɕʰa⁵⁵ŋa²⁵`，在第 6 个 UTF-16 码元后插入 `m̩³⁵`，再选中这 4 个码元替换为 `ŋ̍⁵⁵`，读回 `tɕʰa⁵⁵ŋ̍⁵⁵ŋa²⁵`，插入点位于第 10 个码元后。

`25e34bf` 复测时仅捕获 EDIT 客户区。以下两轮来自不同作业，同一编辑器读回相同文字、相同插入点，两张 IPA 光标图的 PNG 字节一致。判断使用了哪个引擎请查各自日志和产物编号。

| 配置 | 作业与截图归档号 | 回读 |
| --- | --- | --- |
| 原厂 DLL 和标准包 | [152040374409](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177202/job/152040374409)，16812067944 | [IPA 光标](../../experiment/phase2/weasel-0174-lua-ipa-caret.png) |
| 隔离合并库 | [152040375379](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040375379)，16813114966 | [常规上屏](../../experiment/phase2/weasel-0174-merged-edit.png)、[IPA 光标](../../experiment/phase2/weasel-0174-merged-ipa-caret.png) |

同次检出的 Windows [ARM64 合并测试包](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040375140)、[x64 合并测试包](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040375379)和 [x64 独立 DLL 测试包](https://github.com/luggroo/bizic-dictionary/actions/runs/49398177108/job/152040374685)先在构建目录运行，再迁移到路径含空格的目录，重新构建索引并全量回放。两处均通过，测试包不含小狼毫或用户词库。

在 `79f6746` 中进一步将临时目录和测试包目录改为含中文与空格的路径。Windows [ARM64 合并库](https://github.com/luggroo/bizic-dictionary/actions/runs/49401487373/job/152052229583)、[x64 独立 DLL](https://github.com/luggroo/bizic-dictionary/actions/runs/49401487373/job/152052229510)、[x64 合并库](https://github.com/luggroo/bizic-dictionary/actions/runs/49401487373/job/152052229349)均通过原构建与迁移目录的两次引擎验证，含 5,745 种真实词表键串。x64 合并任务后续同机对照失败，见下节。处理方法见[探针专用 UTF-8 设置](../windows/README.md#含中文和空格的路径)。该设置仅涉及测试进程。

### 同机对照的隔离检查

`26cca9f` 的[首轮同机测试](https://github.com/luggroo/bizic-dictionary/actions/runs/49398985313/job/152043238677)完成原生合并库测试后，改用原版 DLL 时被已有配置检查拦截。[293f285](https://github.com/luggroo/bizic-dictionary/actions/runs/49400385674/job/152048282332) 和 [79f6746](https://github.com/luggroo/bizic-dictionary/actions/runs/49401487373/job/152052229349) 复现同一问题。原版小狼毫的 [WinSparkle 更新组件](https://github.com/rime/weasel/blob/0.17.4/WeaselServer/WeaselServerApp.cpp)会在当前测试账户下使用 `Software\Rime\Weasel\Updates`。不将两台主机的独立计时拼成同机结果。

`70d4b8b` 先检查测试环境，再由同一脚本依次启动两组独立的服务端和客户端。首次运行仍要求无小狼毫配置。每次启动前确认没有服务端进程，也没有指定自定义资料路径的 `RimeUserDir`。测试脚本不删除或改写注册表项。每个服务端只从自己的临时目录加载一份 DLL，进程退出后再启动下一组。

[Windows x64 同机对照](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191738)通过。1.18.0 合并库和原厂 1.13.1 加 Lua 各在服务端 IPC 和 Win32 EDIT 上核对 3 次常规输入、94 次 IPA 输入，EDIT 另通过插入、选区替换和光标检查。归档 16815441559 中两张 IPA 编辑区截图都与上表的光标图逐字节相同。每种方案另计时三轮，每轮 597 个组字及编辑键、94 次空格提交，见[原始数据](../../experiment/phase2/weasel-imm.json)及[测试报告](../../experiment/phase2/README.md)。另一次[独立标准包作业](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603504/job/152056190731)也通过输入验证，计时未并入同机数据。

### 多段 IPA 键入复核

`cd5b337` 的[同机复测](https://github.com/luggroo/bizic-dictionary/actions/runs/49408223716/job/152076084158)保留原装 Lua、合并引擎各三轮计时和 94 次固定输入，另外各从有焦点的 EDIT 读回 463 行含边界的 IPA。每行结束时还校验插入点。共 5,251 个组字键、1,005 次空格提交、644 个额外分隔键。输入法没有消费的分隔键由 Win32 TranslateMessage 处理，测试程序没有向控件复制预期文字。详见[第二轮记录](../../experiment/phase2/weasel-imm-repeat.json)。[ARM64 合并](https://github.com/luggroo/bizic-dictionary/actions/runs/49408223716/job/152076084206)和 [x64 DLL](https://github.com/luggroo/bizic-dictionary/actions/runs/49408223716/job/152076083496)各通过两次全部 1,005 段的引擎回放。

### Windows 测试包核对

[70d4b8b 对应的构建](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692)使用 GitHub 为 PR 准备的临时测试提交 `449be0e96decad0c33344edea334819fc7d65839`，即 `kit.json` 中的 `source`，没有合入主线。[kit.py](../windows/kit.py) 在打包前验证每组文件迁移到独立目录后可运行。作业结束后另行下载归档，核对 ZIP 摘要、PE 架构及清单内每个二进制的 SHA-256。归档只有运行库、索引编译和测试程序、说明、许可和校验清单，不带小狼毫、词库或学习数据。CI 仅保留归档 7 天，过期后可按[构建说明](../windows/README.md)重建。下次构建的文件摘要可能改变。下表仅统计测试包和库文件大小。

| 平台与作业 | 归档号 | ZIP 字节 | DLL 字节 | ZIP SHA-256 |
| --- | --- | ---: | ---: | --- |
| [x64 合并](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191738) | 16815296406 | 2,409,848 | 3,653,120 | `f3a6df2edca03274a8e85ed3f1311b0a1f08c907d7a2fe481d3b41c065e99843` |
| [x64 独立 DLL](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191826) | 16813188696 | 3,309,168 | 引擎 10,526,208，插件 775,680 | `43a858b6d4be457df78fb647c9d555b650eefed2f95823e2f050ba4935a79760` |
| [ARM64 合并](https://github.com/luggroo/bizic-dictionary/actions/runs/49402603692/job/152056191641) | 16815361123 | 2,291,546 | 3,761,664 | `8c9b73d9369d8ab922a47b1b0e4bb88ab4ffe7d80ed99624b63cc3b7ece92e53` |

同为 x64 时，合并库比独立插件及其扩展导出的宿主库合计少 7,648,768 字节，测试 ZIP 小 899,320 字节。两种构建的导出符号不同，不能从文件大小推算进程常驻内存。

## 在独立目录复现

使用 CMake 3.25+、C++17、Python 3.10+、Node.js 和当前检出的生成物。三种测试都通过真实 Rime API 部署临时配置、送键并读取提交。探针只链接 librime。Linux 和 macOS 另查内部候选 ID、学习、取消和跨会话隔离。Windows 不导出内部 Session 接口，改用 C API 验证短语和降级。启用映射时还执行索引格式、替换和并发读测试。所有平台都检查缺失词库时保留原输入。

### 已安装匹配的开发 SDK

在 Debian 13 安装[依赖](README.md)。SDK 必须提供私有头文件和同版本的库，普通客户端内置的公共 C 头文件不够。以下测试通过绝对路径显式加载共享库，再指定模块列表。不要与客户端自动发现混淆。

```sh
out=$(mktemp -d)
cmake -S keyboard/rime/native -B "$out" -DCMAKE_BUILD_TYPE=Release -DBIZIC_PACKED=ON
cmake --build "$out" --parallel 2
ctest --test-dir "$out" -V --no-tests=error
```

去掉 `-DBIZIC_PACKED=ON` 可在另一个新目录验证 TSV 模式。可用 `RIME_INCLUDE_DIR`、`RIME_LIBRARY` 明确指定同一 SDK 的私有头和动态库。请勿混配不同版本。

### 由上游构建插件

[完整 CI](../../../.github/workflows/rime-native.yml) 固定 librime 1.18.0，包含依赖、校验值和每个平台的参数。以下是 Linux / macOS 的自动发现路径。依赖为 Boost、yaml-cpp、LevelDB、Marisa 和 OpenCC，Linux 还需要 Boost.Regex。使用全新临时检出。连接脚本只创建一个新的插件子目录，已存在时拒绝写入，无需维护上游分支。

```sh
out=$(mktemp -d)
git clone --depth=1 -b 1.18.0 https://github.com/rime/librime.git "$out/src"
git -C "$out/src" submodule update --init --depth=1 deps/spdlog
python3 keyboard/rime/native/connect.py "$out/src"
cmake -S "$out/src" -B "$out/build" -DCMAKE_BUILD_TYPE=Release -DBUILD_TEST=OFF \
  -DBUILD_MERGED_PLUGINS=OFF -DENABLE_EXTERNAL_PLUGINS=ON \
  -DBIZIC_PACKED=ON -DBIZIC_TESTS=ON
cmake --build "$out/build" --parallel 3
ctest --test-dir "$out/build/plugins/bizic" -C Release -V --no-tests=error
```

Windows 推荐先验证合并构建。使用与上游相同的 MSVC 运行库和架构，按 CI 解压经校验的依赖并连接插件。保留 `BUILD_SHARED_LIBS=ON`，使用 `BUILD_MERGED_PLUGINS=ON`、`ENABLE_EXTERNAL_PLUGINS=OFF`。上游将对象和模块名写入同一份 `rime.dll`。探针不指定模块列表，验证宿主的默认初始化路径。

独立 DLL 实验使用 `BUILD_MERGED_PLUGINS=OFF`、`ENABLE_EXTERNAL_PLUGINS=OFF`、`BIZIC_TEST_DLL=ON`。仅此隔离构建给 `rime` 目标启用 CMake 的 `WINDOWS_EXPORT_ALL_SYMBOLS`，显式加载绝对路径下的 `rime-bizic.dll`。这个额外导出面仅用于判断可行性，不能据此推荐给现有客户端。不会搜索当前工作目录中的插件。

### 鼠须管原始引擎

在 macOS 运行 `bash keyboard/rime/native/squirrel.sh`。脚本核对 1.1.2 安装包哈希、签名和架构，解包到临时目录。Lua 试验用原框架和随附 Lua 插件。原生试验对照同一版 SDK 和 Boost 1.89，将原始引擎按字节复制到另一临时目录，测试自动发现新的独立 dylib。这两项测试仅验证引擎。另在一次性托管 CI 上调用签名完整的 [Squirrel --build](https://github.com/rime/squirrel/blob/1.1.2/sources/Main.swift)，在空白临时目录从标准包生成四个方案，再用原引擎读取这份部署。该命令可能向系统申请临时通知授权，故普通本地运行跳过。这个步骤只检验官方命令行部署，不能证明 InputMethodKit 输入、客户端候选窗或上屏。所有测试均不安装、更改或注册鼠须管。

## 为什么普通用户不能直接复制插件

2026-12-14 对照 GitHub 最新稳定发行版及各仓库默认分支。以下判断包含源码检查与归档静态检查，运行证据另列。

* **librime** [1.18.0](https://github.com/rime/librime/tree/1.18.0) 与 [master 12a8cdf](https://github.com/rime/librime/tree/12a8cdf511487b318d503d75f800b48f85048799) 使用相同的[插件构建约定](https://github.com/rime/librime/blob/1.18.0/plugins/CMakeLists.txt)。`RIME_REGISTER_MODULE` 在加载时注册，`RimeTraits.modules` 选择初始化的模块。公开的 [C API](https://github.com/rime/librime/blob/1.18.0/src/rime_api.h) 不能替代 Translator、Context、Segment、Registry 等 C++ 组件接口。升级后应使用匹配的头文件、Boost、标准库、运行库和编译器重新构建并回放。
* **自动发现** 依赖 [plugins_module.cc](https://github.com/rime/librime/blob/1.18.0/plugins/plugins_module.cc)。POSIX 上由 `dladdr` 定位 librime，再在其旁边查找 `rime-plugins` 和相应平台后缀，去掉 `librime-` 前缀得到模块名。Windows 的 `current_module_path` 仍是返回空路径的待办实现。打开开关无法建立可靠的 DLL 搜索路径。
* **鼠须管** [1.1.2](https://github.com/rime/squirrel/blob/1.1.2/action-install.sh) 构建脚本选用 librime 1.16.0，[master 5304e30](https://github.com/rime/squirrel/blob/5304e300cf5c57eb25b0541440aaf3c9921168b6/action-install.sh) 选用 1.17.0。两版 [Swift 启动逻辑](https://github.com/rime/squirrel/blob/1.1.2/sources/SquirrelApplicationDelegate.swift) 使用默认模块。[Xcode 工程](https://github.com/rime/squirrel/blob/1.1.2/Squirrel.xcodeproj/project.pbxproj) 复制并签署指定插件。核对过官方 1.1.2 PKG 的 SHA-256 和载荷，应用及引擎都有 arm64、x86_64 切片，主程序引用 `@rpath/librime.1.dylib`，搜索 `@executable_path/../Frameworks`，插件位于 `Contents/Frameworks/rime-plugins`。其中只有 Lua、Octagram、Predict。用户资料目录不会被当作此目录。不得往已签名应用中塞入二进制、修改权限声明、关闭安全检查或替换系统文件。CI 对独立测试目录执行 `lipo`、`otool`、`codesign -dv` 检查，本次不做正式签名或公证。
* **小狼毫** [0.17.4](https://github.com/rime/weasel/blob/0.17.4/RimeWithWeasel/RimeWithWeasel.cpp) 与 [master fc26b97](https://github.com/rime/weasel/blob/fc26b97b35d44a3bc425119378e4297b37a280ed/RimeWithWeasel/RimeWithWeasel.cpp) 的服务端调用 `initialize(NULL)`。版本由构建时实际使用的 DLL 决定。核对官方安装包校验值，提取出的两个 `rime.dll` 分别为 x64、x86，均含 1.13.1 和 `lua_translator`。检查官方 x64 版本及 librime 1.18.0 MSVC x64 的 PE 导出表，二者都导出 `RimeRegisterModule`，但均缺少适配器所需的 `Segment::GetSelectedCandidate`、`ConfigMap::begin/end`。仅向词库目录放一个 DLL 无法解决加载和符号问题。
* **Windows ARM64** 上游提供原生依赖，可用 ARM64 MSVC 和独立运行器测试合并库。0.17.4 中的 ARM64 输入法组件不能证明服务端使用 ARM64 原生引擎。不能在 x64 进程中加载 arm64 DLL。

[WeaselServer 客户端测试](weasel.py) 只在一次性 GitHub 托管 Windows 虚拟机运行。先拒绝已有服务或配置，再从校验过的安装包解出 x64 服务端和 UI 依赖。每种构建使用单独目录、空白用户配置和一份 DLL。通过[公开源码定义的 IPC](https://github.com/rime/weasel/blob/0.17.4/include/WeaselIPC.h) 检查会话、当前方案、组字和提交，尝试捕获本进程的候选窗。IPC 提交只能证明服务端处理了按键。EDIT 回读另由 IMM 客户端执行。遇到运行器不提供输入上下文等情况会输出警告并明确标为仅 IPC，此时即使作业成功也不能记作 EDIT 通过。

## 回退

退出隔离宿主，弃用对应构建和临时配置即可。常规客户端继续使用原来的程序和资料目录。需要回退词库时保留上一个版本的整组插件、方案和索引，在退出进程后切换到该组，勿原地截断正在映射的文件。不要混合使用旧原生组件和新索引。
