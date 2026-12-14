# 第二阶段只读索引

桌面原生插件可以把六张共享输入表预编译成一个 `bizic.idx`。新读取器兼容实验索引 v1 和 v2，编译器只写 v2。Android 的 `content-v1` 是另一种格式，桌面索引不参与手机增量更新。

## 收益与代价

基线为 [5169502](https://github.com/luggroo/bizic-dictionary/commit/516950278e4ef8bf2fb2ccf417f973948baab465)。两次生成共用[相同输入表](portable/summary.json)和相同编译参数。Linux 上分别用三个新进程加载两版索引，三轮构造后的净堆字节数各自相同。原始字节数见 [v1](sections.tsv) 和 [v2](index-v2.tsv)。表内每项单位为字节。

| 测量对象 | v1 | v2 | v2 变化 |
| --- | ---: | ---: | ---: |
| 索引文件 | 23,537,682 | 22,445,602 | −4.64% |
| 读入完成时的 C++ 净堆 | 6,945,880 | 6,352,616 | −8.54% |
| 强制访问所有汉语词和手写行后增加的净堆 | 10,382,024 | 10,382,024 | 0 |
| 单独压缩 `bizic.idx` 的 ZIP | 11,122,460 | 12,129,713 | +9.06% |

净堆用 [sections.py](sections.py) 在 Linux x86_64 上按 glibc 分配器实际可用字节统计，包含分配对齐，不含映射页、动态库和空闲块。结果不能直接当作 RSS 或 PSS。最后一行由 Python `zipfile` 单成员 Deflate 9 生成，分别压缩三次，文件大小各自相同，不含插件、输入方案或宿主。新格式每张表按行数据长度选择 1 到 4 字节的偏移，并对短前缀行号排序。展开更小，但在这份数据上压缩效果变差。以整成员为单位更新时，改动一个词仍可能需要重新下载整个索引。后续可独立测量把偏移的高、低字节分栏存放对压缩率和查询延迟的影响。

35,925 行汉语词和 38,192 行手写记录按需解码。每个缓存槽只保留一个原子指针。首次并发读取同一行时允许临时重复解码，只有成功发布的一份对象会留到词库释放。逐行访问所有记录的最终缓存开销仍在。词义、原始 ID、调号、反查、手写匹配和补全均保留。

## 格式和边界

- 文件头依次为 ASCII `BIZICIDX`、版本字节 `02`、小端标记 `04 03 02 01`。后接长度分隔的字符串池和数据块，最后是其余全部字节的 CRC-32。v1 没有字节序标记，偏移固定 4 字节。
- 每张表包含行数、偏移宽度、行起点和一个结束偏移，之后是连续行数据。固定字段按小端逐字节处理，变长字段低 7 位在前。行号仍用 16 或 32 位。读入时拒绝错误版本、字节序、CRC、越界分块和逆序偏移，按需读取时再检查记录内的行号和长度。
- 该格式不写入指针、原生对象布局和 `size_t`，适用于 8 位字节、至少 32 位地址宽度的目标。整个文件最多 `UINT32_MAX` 字节，进程还须能分配连续虚拟地址区。32 位行号测试覆盖了 65,536，未实测 32 位进程或大端处理器。
- [Windows](../../shared/src/mapped_index.hpp) 走宽字符路径、`CreateFileMappingW(PAGE_READONLY)` 和 `MapViewOfFile(FILE_MAP_READ)`，同时接受 UTF-8 路径。Linux 和 macOS 走 `mmap(PROT_READ, MAP_PRIVATE)`。最后一个读取者释放映射。

## 更新和回退

只对受信任的本机构建目录使用[编译器](compile.cpp)。先保留上个可用版本的索引、插件和配置，再运行 `compile-index TSV_DIRECTORY OUTPUT`。如需区域手写读音，可追加该表的路径。编译器在目标同目录独占新建临时文件，写完同步、关闭，再以真正的映射读取器比较全部字节并加载。成功后调用 POSIX `rename` 或 Windows `MoveFileExW` 替换路径。校验或更名失败时仍使用原文件。Windows 文件系统拒绝替换活动文件时，退出隔离测试客户端，等旧映射释放后重试。不要截短、追加或原地覆盖正在映射的文件。

CRC 能发现意外损坏，不能认证来源。此流程没有模拟突然掉电、恶意并发改写或网络文件系统。回退时关闭测试客户端，恢复保存的成套文件，或重新生成原生 TSV 方案、切回标准 Lua 包。旧 v1 读取器不能加载 v2。无需改动用户词典、现有系统客户端或系统安全设置。

## 实测和复现

[efe0f04 的 Windows AMD64（MSVC）](https://github.com/luggroo/bizic-dictionary/actions/runs/49394434050/job/152027076182) 和 [Linux x86_64（GCC）](https://github.com/luggroo/bizic-dictionary/actions/runs/49394434050/job/152027075573) 真实运行器分别生成相同 SHA-256 的索引，并在各自系统上通过映射、替换、完整性检查和 9,144 个补全菜单回放。单独的索引测试没有调用桌面输入法客户端。

另在 Debian 13 x86_64 上，GCC 14.2 编译的 Linux 程序和 MinGW-w64 GCC 14.2 交叉编译的 Windows x64 程序分别写出相同字节，并能互读。这里的 Windows 程序通过 Wine 10 运行，单独列为模拟环境测试。

- v2 的 SHA-256 为 `d4809ff4aa826d60e795f705a10cba80c4768e2d5f399a759a3e42391132286a`。Win64 程序还读入了基线 GCC 生成的完整 v1 词库。
- [测试](index_test.cpp)覆盖旧版样本、中文路径、替换前后的新旧映射、失败后保留旧库、截断、CRC、重算 CRC 后的错误版本和字节序、偏移表、变长整数、双宽度行号及六线程查询。3,048 个前缀输入分别走三种输出设置，9,144 个菜单按 LF 归一后的 SHA-256 为 `44b9cfa4dacc913988d9d8f4682e98927363808a04ef3aa5bfe0828c62fa6576`，与历史样本相同。
- [独立 CI](../../../.github/workflows/bizic-index.yml)在 Windows 和 Linux 分别构建并比对索引 SHA-256。只有两侧都通过并且哈希相同才通过比较。工作流只传递哈希值。真实运行器的结果以对应提交的 Actions 记录为准。

在仓库根目录执行以下命令。独立测试仅需 Python、CMake 和 C++17 编译器。第二行另跑打包后的既有 C++ 夹具。

```sh
python -B -X utf8 keyboard/experiment/memory/test-index.py
bash keyboard/experiment/memory/check.sh
```

在配好 MinGW-w64 POSIX、Wine 和 Linux 编译器的主机上，可用同一份词表交叉复验。所有文件放在临时目录中。

```sh
set -eu
root="$PWD/keyboard"
work=$(mktemp -d)
cd "$work"
python3 -B -X utf8 "$root/rime/native/stage.py" inputs --complete
for platform in linux win; do
  mkdir "$platform"
  cc=g++
  entry=
  link=
  ext=
  if [ "$platform" = win ]; then
    cc=x86_64-w64-mingw32-g++-posix
    entry=-municode
    link=-static
    ext=.exe
  fi
  set -- -std=c++17 -O2 $link -pthread -I"$root/shared/src" -DBIZIC_EXPERIMENT=1 -DBIZIC_PACKED=1
  "$cc" "$@" -c "$root/shared/src/lexicon.cpp" -o "$platform/lex.o"
  "$cc" "$@" $entry "$platform/lex.o" "$root/experiment/memory/compile.cpp" -o "$platform/compile$ext"
  "$cc" "$@" "$platform/lex.o" "$root/experiment/memory/index_test.cpp" -o "$platform/tests$ext"
done
linux/compile inputs/bizic-assets linux/bizic.idx
wine win/compile.exe inputs/bizic-assets win/bizic.idx
cmp linux/bizic.idx win/bizic.idx
linux/tests win </dev/null
wine win/tests.exe linux </dev/null
python3 -B "$root/experiment/memory/sections.py" "$work/linux/bizic.idx" --rounds 3
```
