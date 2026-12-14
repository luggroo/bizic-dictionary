# 词典与输入法的构建和核对

词条、例句、来源、原始记音、词形归并和边界审订以 `site/` 为准。叶式、附标拼音和 Brassett 的公开转换器位于 `site/spelling-converter/`，Android 资产任务将相同的文件装入四种 APK。修改记音规则后运行 `node scripts/build-spelling-converter.cjs` 和转换测试。

## 从同一次检出构建

| 命令 | 产物或检查 |
| --- | --- |
| `make data` | 在 `build/data/` 准备词条、索引、来源和译者数据契约 |
| `make lexicon` | 从词典、调查材料、键盘汉字选择和已审候选生成北部词表 |
| `make language-rules` | 从审订记音、后缀和键码配置、词表及宾动框架重新生成平台规则与 C++ 索引 |
| `make test-session` | 验证独立 C++ 会话以及 Java、Web 与 C++ 规则投影 |
| `make wasm` | 用 WASI SDK 25 及 C++17 源码重建浏览器输入引擎；设置 `WASI_SDK_PATH` |
| `make web` | 在 `build/web/` 生成可部署站点、两种语言的静态页面及站点地图 |
| `make offline` | 在 `keyboard/build/platform-reader/` 生成 Android 专用 ZIP 及 SHA-256 |
| `make android` | 从 `keyboard/` 构建辞谱手写版及打字版；独立键盘使用同一 Gradle 任务加 `-PkeyboardOnly=true` |
| `make test` | 检查本地 C++/JNI、键盘资产和网站拼写规则 |
| `make check-sync` | 比较网站、Android 读本、候选表和引擎清单，复生成北部词表并逐字节比较 |

网站构建使用 Node、Python、Playwright 及 Chromium。可将 Playwright 1.58.2 安装在单独目录，将其 `node_modules` 加入 `NODE_PATH`。Android 使用 JDK 17、SDK 35、NDK 28.2.13676358、CMake 3.22.1。读本转译依赖由 pnpm 按 `scripts/mobile-compat/pnpm-lock.yaml` 安装。Gentium Plus 6.200 的下载和本地归档使用同一摘要校验；`scripts/export-offline.py --font-archive` 可指定缓存文件。

汉语输入的模糊音分类及默认选项统一写在 `site/keyboard/chinese-input-settings.js`。网页直接加载，Android 的资产任务把同一文件打包到各 APK；选项改动需重建并发布对应平台，已保存的个人设置继续保留。

## 数据责任

保留 `keyboard/shared/bundle/Assets/words.tsv`、声调、字频、手写、汉读和 `keyboard/app/src/main/assets/ipa-completions.tsv` 中现有的键盘专用审订。北部词表从来源词条生成。同一辞谱条目可含多个文献义项；候选卡片沿用各自的汉字、释义及顺序。`keyboard/tools/data/northern-candidate-reviews.json` 保存已发行候选与生成值的逐字段差异。来源字段变更时，生成器报告冲突的词条和字段，供复核。

Swift Package 和 Android、浏览器的候选均使用 `keyboard/shared/` 的 C++17 引擎。浏览器 DOM、Android InputConnection、iOS textDocumentProxy、系统设置及用户词库分别由端侧适配器管理。`make wasm` 同时重建浏览器紧凑词表并复制共享运行时。核对 `scripts/check-keyboard-sync.py` 的内容检查后，可带 `--write` 更新 `site/keyboard/sync-manifest.json`。

## 实验分支的语言规则

修改 `keyboard/tools/data/language-rules.json`、后缀资格、`ov-frames.tsv`、记音或词条后，先更新受影响的词表，再运行 `make language-rules`。生成器会写入标定的 Java 和 JS 区块以及 C++ 头文件。标准 Rime 构建从相同配置生成 Lua 和 YAML，构建期通过 `node scripts/build-spelling-converter.cjs --json` 读取转换表。修改后的规则要连同生成文件一起审查。同步检查使用两个生成器的 `--check`，最后再核对清单、候选词表和音节对。

本分支的会话接口只在开发构建中启用。[实验说明和兼容性矩阵](../keyboard/experiment/README.md)列出 JNI、Swift、WASM 及两种 Rime 的入口。实验 WASM 输出到隔离目录。普通构建仍用原引擎。更改生成的组合索引后要重新编译实验程序，内容增量只替换数据。实测见[对比报告](../keyboard/experiment/REPORT.md)。

## 读本、发布与回退

通常的辞谱构建直接使用当前网站源码、离线导航模板及 Android 内容规则，包含逐文件 SHA-256、构建输入摘要、版本及提交号。书目、来源引用和语料保留，出版物全文分片、PDF 和外部翻译引导排除。键盘详情索引由同一份已核验读本派生。离线恢复构建可用 `-PpinnedReader=true` 或 Gradle 的 `--offline` 选用仓库中的已校验快照。需要在依赖均已缓存时重新导出读本，可使用本地字体归档。

Pages 在网站仓库独立部署。发 Android 正式版时，在 `main` 手动运行一次 **Sign Android release APKs**。工作流用原密钥签名，在 Android API 28 和 35 上从上一正式版覆盖安装，检查四种 APK、系统输入法选择与用户词库，再把 APK、离线演示和 `SHA256SUMS` 放进 `bizic-cipu-release-v<版本>`。

启用 `publish` 后，工作流会用 `BIZIC_KEYBOARD_RELEASE_TOKEN` 把同一批文件发布到原键盘 Releases。也可以下载该产物并在原发布页上传。完整安卓界面和跨旧版升级矩阵可在 Actions 单独运行。历史 APK 和各次 Pages 部署保留独立的回退点。

正式签名及发布作业使用 `android-release` 环境，将部署分支限制为 `main`。原密钥仅存在于旧键盘仓库的 Actions Secrets 时，旧仓库所有者可通过[配置工作流](https://github.com/luggroo/bizic-keyboard/pull/83)把原证书对应的四项凭据加密写入目标环境。一次性配置令牌与发行 APK 的令牌分别授权，配置成功后撤销前者。

### Android Studio 的预打包词典

主分支收到提交后，GitHub Actions 的 `Refresh Android offline dictionary` 会从该提交导出安卓离线词典，并核对校验和、词典条目、输入法索引与网页数据。成功后，工作流将 ZIP、摘要与同步清单一同提交回 `main`。如果构建期间主分支又收到提交，较早的包不会覆盖新提交。失败时仓库保留上一个可用包。

在 Mac 上等快照提交出现在主分支后更新本地代码。保留 `keyboard/gradle.properties` 中的 `pinnedReader=true`，再在 Android Studio 点 Run。未合并的网页或词典修改仍需使用 `-PpinnedReader=false` 从本地源码构建。这个工作流不签名或发布 APK。
