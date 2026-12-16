# 发布 Android 词库更新

手机有两种更新方式。离线版随 APK 换资料。联网版先用 APK 里自带的词库，用户同意联网后再检查更新。两者都用 Dictionary 的数据。下面讲联网版的四个通道。

| 内容 | 打字 | 手写 |
| --- | --- | --- |
| 学习版，含读本和输入法 | `data-v1-academy-typing` | `data-v1-academy-handwriting` |
| 独立输入法 | `data-v1-keyboard-typing` | `data-v1-keyboard-handwriting` |

## 哪些提交会发包？

[语言资料工作流](../.github/workflows/language-data.yml)检查 `main` 上的改动。下面几种情况最常见。

| 提交内容 | 自动发包 |
| --- | --- |
| 只改 README、输入法手册或记音说明 | 跳过 |
| 只改文档检查、发布工作流或离线快照的三个生成文件 | 跳过 |
| 修改 `site/dictionary.json.gz`，同时更新手册 | 发布 |
| 只改 `research/` 或 `data/` 的资料 | 跳过。核实需要随包更新的输入和生成表是否已经提交 |

自动发布只看 `site/`、`offline/`、`scripts/`、`keyboard/` 下的文件。四个目录里的 Markdown（`.md`、`.markdown`、`.mdx`）、`.rst`、`.adoc` 和整个 `keyboard/docs/` 都跳过。[文件检查脚本](../tools/android_changes.py)在构建前和上传前各比较一次提交。后来的文档提交不会取消正在发布的词库更新。需要单独重发时，可在 Actions 里选择 `main` 手动运行发布工作流。

[快照工作流](../.github/workflows/refresh-reader.yml)另行生成 `keyboard/learning-content/learning.zip`、`learning.sha256` 和 `site/keyboard/sync-manifest.json`。只改文档时跳过自动刷新。修改快照工作流的 PR 会试构建，只有主分支仍指向源提交时，正式任务才会写回快照。

## 本地验证

先准备 Git、Make、Python 3.10 以上、Node.js 24、pnpm 11.25.0、JDK 17 或 21。以下命令在 Dictionary 根目录执行。

```sh
make check-sync
python3 scripts/test-offline-parity.py build/data keyboard/build/platform-reader/learning.zip
python3 keyboard/qa/test_content_delta.py
```

要比较真实的两版资料，把同一通道、同名的旧 ZIP 放在 `previous/`，新 ZIP 放在 `dist/`。确认生成了预期的 `.delta`，再让 Android 客户端代码还原。下面的命令只在本地读写测试文件。

```sh
python3 keyboard/tools/content_delta.py previous dist
python3 keyboard/qa/test_content_delta.py previous dist
```

## 发布后检查什么？

1. 在 [发布记录](https://github.com/luggroo/bizic-dictionary/actions/workflows/language-data.yml) 查看 `changes`、`prepare` 和 `publish`。准备任务按源提交第一父链的长度取版本号，生成四路 ZIP，条件允许时生成增量。发布任务在 `android-release` 环境签名，先传包，再传清单。若有更新提交取代这次构建，查看最新那次运行。
2. 逐个打开 [GitHub](https://github.com/luggroo/bizic-dictionary/releases/tag/language-data-v1) 和 [Gitee](https://gitee.com/luggroo/bizic-dictionary/releases/tag/language-data-v1) 的 `language-data-v1`。`.json` 里的 `record` 顺序是通道名、序号、字节数和 SHA-256。`delta` 另列基准序号、补丁大小和摘要。对照两边的文件、签名和实际下载内容。
3. 用旧客户端验证两种情况。基准相符时应用补丁，重建结果须与全量包逐字节一致。跨过基准的旧客户端直接取完整包。再看离线查询、键盘候选、个人设置和已存词语。
4. 如果只在镜像步骤断线，先看有没有更新版本。原制品仍可用且没有新版本时，可以重试原运行的 `publish` 任务。它会再次签名、上传 GitHub 附件、同步 Gitee。重试后核对序号、增量基准及两边的下载摘要。

发布后的资料需要回退时，用更高序号重新发布经核验的内容。旧客户端会忽略同号或更低的序号。改协议前要同时检查 Apps 的读取代码和 Translator 的词典接口，给旧客户端保留 v1 文件、证书和下载地址。

## 版本怎么读？

- `offline-manifest.json` 的 `sourceRevision` 记录来源提交。`contentVersion` 标识读本中的数据。手机比较更新先后时读签名清单的整数序号。
- Apps 的 `dictionary.lock.json` 将 `commit`、`contentRevision` 和 `refreshed` 分开存。更新锁时按[这里的步骤](https://github.com/luggroo/bizic-apps/blob/main/docs/content-ownership.md)核对已发布的版本。
- 旧双仓审计里的 `dictionaryRevision`、`jointInputVersion` 和拼写对照表见[历史说明](https://github.com/luggroo/bizic-dictionary/blob/dbdfe256f9a5b81d39c61f2a64f7a435b1c31ed9/docs/offline-data-updates.md)。当时复制 ZIP 的步骤只用于复原旧构建。

## Android 联网自动更新版

默认构建的四种 APK 共用既有包名 `biz.tujia.ime`。构建时加 `-PautoUpdate=true` 选择联网源码和权限清单，配合 `-PkeyboardOnly=true` 构建独立输入法。联网包名为 `biz.tujia.ime.online.{academy,keyboard}.{handwriting,typing}`。每个包使用自己的应用 UID 和私有文件目录。发布作业用 aapt 检查最终包名、网络权限、服务，并扫描 DEX 确认下载组件仅进入联网版。

联网版优先从 Gitee 的 `luggroo/bizic-dictionary` 下载 `language-data-v1` Release。连接失败、缺少附件、清单或 ZIP 校验失败时，转到 GitHub 同名仓库重新取清单并验签。Gitee 清单有效且设备已是最新时即结束检查。若镜像发布时间晚于 GitHub，设备要等镜像同步后才能看到新版本。主分支相关输入变化后，发布作业使用 Android 读本快照、候选词表投影及长按索引生成器生成四份 ZIP。签名清单绑定渠道、资料序号、压缩大小和 SHA-256。联网包内置经 SHA-256 指纹核对的正式发布证书，使用其公钥验证清单。资料序号取完整仓库当前提交的第一父链长度，正式联网构建使用完整克隆。改变文件格式、原生引擎或网页程序时需发布兼容的 APK，格式不兼容时使用新的资料渠道。

后台任务只发送下载请求。学堂页面继续使用本地 WebView 来源，词库、例句、长按索引和参考语法使用同一 ZIP。构建时将语法脚本中的章节、例句及译文导出为 JSON。客户端按内置变量名读取数据。Android 任务验证签名、序号、大小、摘要和文件类型后，在应用私有目录原子替换 ZIP。现有进程持有已打开的版本，避免一次输入或阅读过程中混用索引。个人词库和诊断记录单独存储。

验证联网 APK 时，在既有的 `keyboard/qa/verify-apk.py` 参数中加 `--online`，并提供 `--aapt`。验证送审 APK 时使用默认的离线检查；送审件的包名应为 `biz.tujia.ime`。外部文献链接沿用确认后交给系统浏览器打开的行为。

### Gitee 镜像发布

目标仓库须公开。首次发布时，如果仓库为空，作业会创建仅含说明文件的 `android-language-data` 分支，以便创建 Release 标签。在 GitHub 的 `android-release` 环境中设置有目标仓库写入和 Release 发布权限的 `GITEE_RELEASE_TOKEN`。发布工作流先完成 GitHub Release，再把相同的四个 ZIP、可选补丁、Gitee 续传分片和签名清单上传至 Gitee，逐个用公开下载地址核对大小和 SHA-256。缺少令牌时，工作流记录警告；GitHub 渠道仍可用。令牌仅用于发布作业。

### 增量下载和故障排查

发布作业只比较同渠道上一次发布的 ZIP。对压缩数据逐文件计算 SHA-256，将相同内容的偏移和长度、新内容以及原始 ZIP 头和目录合成一份 `.delta`。只要存在有效的上一版就生成补丁。设备已有对应基准且补丁通过验签时，优先取补丁，即使它比整包大。已开始的整包回退下载继续续传。旧清单的 `record`、`signature` 保持原格式。可选的 `delta` 包含基准序号、字节数、SHA-256，`deltaSignature` 对 `record + " " + delta` 验签。旧客户端忽略这两个字段。镜像先上传并核对 ZIP、补丁和分片，最后更新清单。

联网 APK 使用发布工具生成同一格式的 `assets/content-v1.zip`，外层按 ZIP_STORED 存储。`content-v1.idx` 只记录文件名和偏移。进程直接从 APK 定位并解压所需条目，不在私有目录复制初始包。词库、候选预览、词典索引、读本数据及已转换的语法脚本均只打包一次。自动刷新离线读本的提交沿用其父提交的资料序号和已验证快照。

首次更新可直接用内置 ZIP 应用对应补丁。若私有目录有更新的版本，则以该版本为基准。跨过基准版本、缺少可用补丁或重建校验失败时才回退到完整 ZIP。正常更新只有清单和数据两次请求。清单里 `segments` 为 `"1"` 时，大于 1 MiB 的 ZIP 和补丁在 Gitee 还各有一套分片。首次传输按原文件连续写入。后台任务以 8 分钟为一轮，按签名摘要保留进度，请求系统按线性退避重新调度，实际间隔由系统决定。下一轮从第一个未完成的 1 MiB 块开始，可能重传上轮末尾不足一块的字节。已完成的块在同一版本中复用。每个分片请求都是普通 GET，不依赖 HTTP Range 或 GitHub。

`文件名.seg序号` 从 0 开始。前面是数据，后面是对 ASCII 前缀 `segment-v1 <整份文件的 SHA-256> <序号>\n` 加该段数据的签名。客户端按总长推算最后一段的长度，验签后才覆盖未完成的尾段。若一轮连一个分片都无法传完，可能需要更好的网络。旧清单或 GitHub 仍可按 HTTP 206 续传，若服务器忽略 Range 则重新下载。

联网版在学堂首页或独立输入法的更多设置页显示下载百分比。分母为本次实际选取的补丁或完整 ZIP 大小。暂停时只计入已保存的字节，校验和重建期间单独提示，成功后隐藏。进度文件只含状态和百分比，读本通过应用私有目录监听变化，无需额外联网。

补丁验签和下载校验通过后才读取复制指令。重建文件必须通过完整 ZIP 的签名摘要、版本、必备条目、路径及解压大小检查，才会原子替换当前文件。补丁失败时可能多传一次补丁。应用启动、查词和键盘输入不等待更新。

- 运行 `python3 keyboard/qa/test_content_delta.py` 在 JDK 17 或更新版本上做本地自测。比较真实发布包时，先执行 `python3 keyboard/tools/content_delta.py previous dist`，再执行 `python3 keyboard/qa/test_content_delta.py previous dist`。两个目录分别放同名旧、新 ZIP。发布作业会用客户端代码逐字节核对每个补丁的还原结果。
- 用 `adb logcat -s ContentUpdates` 查看所选渠道、补丁基准、传输大小和回退原因。先核对清单的版本和摘要，再检查镜像是否缺附件或返回错误区间。签名失败时保留原有证书校验。
- 需要临时关闭增量发布时，将 GitHub Actions 仓库变量 `DISABLE_CONTENT_DELTAS` 设为 `true`，重新运行语言资料发布作业。清单不再列出补丁，已有附件也不会被选用。删除变量即可恢复。
