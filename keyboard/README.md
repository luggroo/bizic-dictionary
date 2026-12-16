# Android 词库和输入法数据

这里保留生成签名更新包、离线快照和兼容性测试所需的代码。键盘界面、应用和平台适配由 [Apps](https://github.com/luggroo/bizic-apps/tree/main/keyboard) 维护。

- [下载 Android 应用](https://github.com/luggroo/bizic-apps/releases/latest) · [安装、试打和调试](https://github.com/luggroo/bizic-apps/blob/main/keyboard/README.md) · [Rime](https://github.com/luggroo/bizic-apps/tree/main/keyboard/rime)
- [校订候选和读音](../docs/input-method-sync.md) · [生成和验证读本](../docs/offline-reader.md) · [发布 Android v1 数据包](../docs/offline-data-updates.md)

在词库根目录运行 `make inputs` 和 `make check-sync`。`shared/bundle/Assets/` 下的 `words.tsv`、`northern-words.tsv` 提供基础候选和北部补充候选。`learning-content/` 里的快照由工作流生成。`tools/build-content-update.py` 用校验过的资料生成四个通道的 ZIP。

旧 APK 签名流程还保留了仓库改名前的发布地址，见 [sign-android.yml](../.github/workflows/sign-android.yml)。发软件前先确认构建使用的应用代码、目标仓库和证书。日常发词库资料用 [language-data.yml](../.github/workflows/language-data.yml)。

[早期安装说明、演示和词表导入记录](https://github.com/luggroo/bizic-dictionary/blob/dbdfe256f9a5b81d39c61f2a64f7a435b1c31ed9/keyboard/README.md)保留在原提交中。
