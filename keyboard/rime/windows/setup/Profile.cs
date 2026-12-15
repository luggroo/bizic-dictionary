// Copyright luggroo. GPL-3.0-only.
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text;
using YamlDotNet.RepresentationModel;
using YamlDotNet.Core.Events;

namespace Bizic {
    // Edit only the missing sequence entries. Keep comments, other switches,
    // BOM, quoting and schema order. Never deserialize arbitrary CLR types.
    internal static class Config {
        static readonly UTF8Encoding Utf8 = new UTF8Encoding(false, true);
        static InvalidDataException Unsupported() {
            return new InvalidDataException("无法安全合并 default.custom.yaml。请检查文件中的 patch 和 schema_list，原配置已保留。");
        }

        static YamlMappingNode Parse(string text) {
            var yaml = new YamlStream();
            yaml.Load(new StringReader(text.TrimStart('\uFEFF')));
            if (yaml.Documents.Count == 0) return null;
            if (yaml.Documents.Count != 1) throw Unsupported();
            var root = yaml.Documents[0].RootNode as YamlMappingNode;
            if (root == null) throw Unsupported();
            return root;
        }

        static YamlNode Field(YamlMappingNode map, string key) {
            YamlNode node;
            return map != null && map.Children.TryGetValue(new YamlScalarNode(key), out node) ? node : null;
        }

        static List<string> Ids(YamlMappingNode map, out YamlSequenceNode last) {
            var result = new List<string>();
            last = null;
            // Read the same indexed insertions used in the standalone desktop ZIP.
            for (int i = 0; i < 7; ++i) {
                var inserted = Field(map, "schema_list/@before " + i);
                if (inserted == null) continue;
                var id = Field(inserted as YamlMappingNode, "schema") as YamlScalarNode;
                if (id == null || String.IsNullOrEmpty(id.Value)) throw Unsupported();
                result.Add(id.Value);
            }
            foreach (var key in new [] { "schema_list", "schema_list/+" }) {
                var node = Field(map, key);
                if (node == null) continue;
                last = node as YamlSequenceNode;
                if (last == null || !last.Anchor.IsEmpty || !last.Tag.IsEmpty) throw Unsupported();
                foreach (var item in last.Children) {
                    var id = Field(item as YamlMappingNode, "schema") as YamlScalarNode;
                    if (id == null || String.IsNullOrEmpty(id.Value)) throw Unsupported();
                    result.Add(id.Value);
                }
            }
            return result;
        }

        // The node model exposes only the opening token's span. Find the
        // matching closing event to insert before the next key or bracket.
        static int CollectionEnd(string text, int start) {
            var parser = new YamlDotNet.Core.Parser(new StringReader(text));
            int depth = 0;
            while (parser.MoveNext()) {
                var ev = parser.Current;
                if (depth == 0 && ev.Start.Index != start) continue;
                if (ev is SequenceStart || ev is MappingStart) depth++;
                if ((ev is SequenceEnd || ev is MappingEnd) && --depth == 0)
                    return checked((int)ev.Start.Index);
            }
            throw Unsupported();
        }

        static string Append(string text, YamlNode parent, string[] items, string nl) {
            if (!parent.Anchor.IsEmpty || !parent.Tag.IsEmpty) throw Unsupported();
            var seq = parent as YamlSequenceNode;
            int start = checked((int)parent.Start.Index);
            int end = CollectionEnd(text, start);
            if (text[start] == '{' || text[start] == '[') {
                int count = seq != null ? seq.Children.Count : ((YamlMappingNode)parent).Children.Count;
                string comma = count == 0 || text.Substring(0, end).TrimEnd().EndsWith(",") ? "" : ", ";
                return text.Insert(end, comma + String.Join(", ", items));
            }
            int line = text.LastIndexOf('\n', end - 1) + 1;
            string prefix = new string(' ', checked((int)parent.Start.Column - 1)) + (seq == null ? "" : "- ");
            return text.Insert(line, String.Concat(items.Select(s => prefix + s + nl)));
        }

        internal static string[] Modes(byte[] defaults) {
            YamlSequenceNode list;
            var patch = Field(Parse(Utf8.GetString(defaults)), "patch") as YamlMappingNode;
            return Ids(patch, out list).ToArray();
        }

        internal static byte[] Merge(byte[] input, string[] modes) {
            string raw = Utf8.GetString(input);
            string bom = raw.StartsWith("\uFEFF", StringComparison.Ordinal) ? "\uFEFF" : "";
            string text = raw.Substring(bom.Length);
            string nl = text.Contains("\r\n") ? "\r\n" : "\n";
            if (text.Length != 0 && !text.EndsWith("\n")) text += nl;
            var root = Parse(text);
            var value = Field(root, "patch");
            var patch = value as YamlMappingNode;
            var blank = value as YamlScalarNode;
            if (value != null && patch == null && (blank == null || !String.IsNullOrEmpty(blank.Value)
                    || blank.Style != YamlDotNet.Core.ScalarStyle.Plain)) throw Unsupported();
            YamlSequenceNode list;
            var present = Ids(patch, out list);
            var missing = modes.Except(present).ToArray();
            if (missing.Length == 0) return input;
            var items = missing.Select(id => "{schema: " + id + "}").ToArray();
            string entry = "\"schema_list/+\": [" + String.Join(", ", items) + "]";
            // Prepend only on first use. Leave a user's existing Bizic order and
            // positional customisations intact on repairs or partial installs.
            bool prepend = modes[0] == "bizic_phone_spell" && missing.Length == modes.Length;
            if (prepend && patch != null)
                foreach (var key in patch.Children.Keys)
                    if (key.ToString().StartsWith("schema_list/@", StringComparison.Ordinal)) prepend = false;
            var entries = prepend ? items.Select((item, i) =>
                "\"schema_list/@before " + i + "\": " + item).ToArray() : new [] { entry };
            entry = String.Join(", ", entries);
            if (!prepend && list != null) text = Append(text, list, items, nl);
            else if (patch != null) text = Append(text, patch, entries, nl);
            else if (blank != null) text = text.Insert(checked((int)blank.Start.Index), " {" + entry + "}");
            else if (root != null) text = Append(text, root, new [] { "patch: {" + entry + "}" }, nl);
            else text += "patch: {" + entry + "}" + nl;

            var changed = Field(Parse(text), "patch") as YamlMappingNode;
            if (!Ids(changed, out list).SequenceEqual(prepend ? missing.Concat(present) : present.Concat(missing))) throw Unsupported();
            return Utf8.GetBytes(bom + text);
        }

        internal static void Verify(string profile, string[] modes) {
            string build = Path.Combine(profile, "build");
            var root = Parse(File.ReadAllText(Path.Combine(build, "default.yaml"), Utf8));
            YamlSequenceNode list;
            var enabled = Ids(root, out list);
            foreach (string id in modes) {
                if (!enabled.Contains(id)) throw new InvalidDataException("未启用方案 " + id);
                string file = id + ".schema.yaml";
                var original = Parse(File.ReadAllText(Path.Combine(profile, file), Utf8));
                var deployed = Parse(File.ReadAllText(Path.Combine(build, file), Utf8));
                var target = Field(deployed, "schema") as YamlMappingNode;
                var source = Field(original, "schema") as YamlMappingNode;
                if (!new YamlScalarNode(id).Equals(Field(target, "schema_id")) ||
                    !Field(source, "name").Equals(Field(target, "name")))
                    throw new InvalidDataException("方案部署未完成 " + id);
            }
        }
    }

    internal static class Profile {
        const string Custom = "default.custom.yaml";
        internal static string[] Modes(Dictionary<string,byte[]> files) {
            return Config.Modes(files[Custom]);
        }
        static void CheckPath(string path) {
            for (var p = path; !String.IsNullOrEmpty(p); p = Path.GetDirectoryName(p)) {
                try {
                    if ((File.GetAttributes(p) & FileAttributes.ReparsePoint) != 0)
                        throw new IOException("请使用不含链接的本地目录 " + p);
                } catch (FileNotFoundException) {} catch (DirectoryNotFoundException) {}
            }
        }
        static byte[] Read(string path) {
            CheckPath(path);
            return File.Exists(path) ? File.ReadAllBytes(path) : null;
        }
        static bool Same(byte[] a, byte[] b) {
            return a == b || (a != null && b != null && a.SequenceEqual(b));
        }
        static void Write(string path, byte[] data, byte[] previous) {
            CheckPath(path);
            Directory.CreateDirectory(Path.GetDirectoryName(path));
            string tmp = Path.Combine(Path.GetDirectoryName(path), ".bizic-" + Guid.NewGuid().ToString("N"));
            try {
                if (data != null) {
                    using (var output = new FileStream(tmp, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                        output.Write(data, 0, data.Length);
                }
                if (!Same(previous, Read(path))) throw new IOException("文件已被其他程序修改 " + path);
                if (data == null) File.Delete(path);
                else if (previous == null) File.Move(tmp, path);
                else File.Replace(tmp, path, null);
            } finally {
                if (File.Exists(tmp)) File.Delete(tmp);
            }
        }

        internal static string Install(string profile, string backups, Dictionary<string,byte[]> bundle,
                                       Action deploy, Action verify) {
            var data = new Dictionary<string,byte[]>(bundle);
            var old = data.Keys.ToDictionary(k => k, k => Read(Path.Combine(profile, k)));
            if (old[Custom] != null) data[Custom] = Config.Merge(old[Custom], Modes(data));
            var changes = data.Keys.Where(k => !Same(data[k], old[k])).OrderBy(k => k == Custom).ToArray();
            string backup = null;
            if (changes.Length > 0) {
                backup = Path.Combine(backups, DateTime.Now.ToString("yyyyMMdd-HHmmss-") + Guid.NewGuid().ToString("N").Substring(0,8));
                CheckPath(backup);
                Directory.CreateDirectory(backup);
                foreach (var key in changes)
                    if (old[key] != null) Write(Path.Combine(backup, key), old[key], null);
                File.WriteAllLines(Path.Combine(backup, "new-files.txt"), changes.Where(k => old[k] == null));
                File.WriteAllText(Path.Combine(backup, "profile.txt"), profile, Encoding.UTF8);
            }
            var written = new Stack<string>();
            bool deploying = false;
            try {
                foreach (var key in changes) {
                    Write(Path.Combine(profile, key), data[key], old[key]);
                    written.Push(key);
                }
                deploying = true;
                deploy();
                verify();
                return backup;
            } catch (Exception error) {
                var failures = new List<string>();
                foreach (var key in written) {
                    try { Write(Path.Combine(profile, key), old[key], data[key]); }
                    catch (Exception ex) { failures.Add(ex.Message); }
                }
                if (deploying && written.Count != 0) {
                    try { deploy(); } catch (Exception ex) { failures.Add(ex.Message); }
                }
                string note = failures.Count == 0 ? "已保留原方案文件。" : "请手动恢复备份。\n" + String.Join("\n", failures);
                throw new IOException(error.Message + "\n" + note + (backup == null ? "" : "\n备份目录 " + backup), error);
            }
        }
    }
}
