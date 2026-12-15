// Offline installer for the standard Lua package. GPL-3.0-only.
using Microsoft.Win32;
using System;
using System.Collections.Generic;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Reflection;
using System.Runtime.CompilerServices;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;

[assembly: AssemblyTitle("毕兹语输入法")]
[assembly: AssemblyDescription("毕兹语输入法 · 小狼毫离线安装包")]
[assembly: AssemblyVersion("0.1.5.1")]
[assembly: InternalsVisibleTo("Check")]

namespace Bizic {
    internal static class Bundle {
        internal static bool Personal { get { return VersionInfo.CustomIPA; } }
        static byte[] Resource(string name) {
            using (var stream = typeof(Bundle).Assembly.GetManifestResourceStream(name))
            using (var buffer = new MemoryStream()) {
                stream.CopyTo(buffer);
                return buffer.ToArray();
            }
        }

        internal static string Digest(Stream stream) {
            using (var hash = SHA256.Create())
                return BitConverter.ToString(hash.ComputeHash(stream)).Replace("-", "").ToLowerInvariant();
        }
        static byte[] Checked(string name, string expected) {
            byte[] bytes = Resource(name);
            if (Digest(new MemoryStream(bytes)) != expected)
                throw new InvalidDataException("安装包校验失败，请重新下载。");
            return bytes;
        }
        internal static void Initialize() {
            var yaml = Assembly.Load(Checked("YamlDotNet.dll", VersionInfo.Yaml));
            AppDomain.CurrentDomain.AssemblyResolve += (s, e) => e.Name == yaml.FullName ? yaml : null;
        }

        internal static Dictionary<string,byte[]> Files() {
            var files = new Dictionary<string,byte[]>(StringComparer.OrdinalIgnoreCase);
            using (var zip = new ZipArchive(new MemoryStream(Checked("Desktop.zip", VersionInfo.Desktop)))) {
                foreach (var entry in zip.Entries) {
                    if (!Regex.IsMatch(entry.FullName,
                        @"\A(bizic[_a-z]*\.schema\.yaml|lua/bizic[_a-z]*\.lua|default\.custom\.yaml|Bizic-[a-zA-Z0-9.-]+\.(md|txt))\z"))
                        throw new InvalidDataException("安装包包含意外文件 " + entry.FullName);
                    using (var input = entry.Open())
                    using (var buffer = new MemoryStream()) {
                        input.CopyTo(buffer);
                        files.Add(entry.FullName, buffer.ToArray());
                    }
                }
            }
            files.Add("Bizic-YamlDotNet-MIT.txt", Resource("YamlDotNet-LICENSE.txt"));
            files.Add("Bizic-Windows.txt", Resource("Windows.txt"));
            var modes = Profile.Modes(files);
            if (modes.Distinct().Count() != 7 || modes.Any(id => !files.ContainsKey(id + ".schema.yaml")) ||
                !files.ContainsKey("lua/bizic_lookup.lua") || !files.ContainsKey("lua/bizic_direct.lua"))
                throw new InvalidDataException("输入方案不完整。");
            return files;
        }

        // Keep the original NSIS installer intact. Only that process requests UAC.
        internal static void WithInstaller(Action<string> run) {
            string temp = Path.Combine(Path.GetTempPath(), "Bizic-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(temp);
            string path = Path.Combine(temp, VersionInfo.Installer);
            try {
                byte[] original = Checked("Weasel.exe", VersionInfo.Weasel);
                using (var f = new FileStream(path, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                    f.Write(original, 0, original.Length);
                using (var f = File.OpenRead(path)) {
                    if (Digest(f) != VersionInfo.Weasel) throw new IOException("小狼毫安装文件校验失败。");
                    run(path);
                }
            } finally {
                try { File.Delete(path); Directory.Delete(temp); }
                catch (IOException) {}  // a virus scanner may still have it open
                catch (UnauthorizedAccessException) {}
            }
        }
    }

    internal static class Client {
        const string Key = @"Software\Rime\Weasel";
        internal static string UserDirectory() {
            string value = Registry.GetValue(@"HKEY_CURRENT_USER\" + Key, "RimeUserDir", "") as string;
            if (String.IsNullOrEmpty(value))
                return Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Rime");
            if (!Regex.IsMatch(value, @"^[a-zA-Z]:[\\/]") || value.Length > 259)
                throw new IOException("请检查小狼毫用户目录是否为本地完整路径。");
            return Path.GetFullPath(value);
        }

        internal static string Find() {
            bool evidence = false;
            foreach (RegistryView view in new [] { RegistryView.Registry32, RegistryView.Registry64 }) {
                using (var local = RegistryKey.OpenBaseKey(RegistryHive.LocalMachine, view))
                using (var key = local.OpenSubKey(Key))
                using (var uninstall = local.OpenSubKey(@"Software\Microsoft\Windows\CurrentVersion\Uninstall\Weasel")) {
                    evidence |= uninstall != null;
                    if (key == null) continue;
                    string root = key.GetValue("WeaselRoot") as string;
                    evidence |= root != null || key.GetValue("InstallDir") != null;
                    if (String.IsNullOrEmpty(root) || !Regex.IsMatch(root, @"^[a-zA-Z]:\\")) continue;
                    if (new [] {"WeaselDeployer.exe", "WeaselServer.exe", "rime.dll"}
                        .All(name => File.Exists(Path.Combine(root, name)))) return root;
                }
            }
            if (evidence || Process.GetProcessesByName("WeaselServer").Length != 0)
                throw new IOException("检测到小狼毫，但安装路径不完整。请先通过官方安装程序修复，再添加毕兹语方案。");
            return null;
        }

        internal static void Run(string file, string args, bool shell) {
            var info = new ProcessStartInfo(file, args) {
                UseShellExecute = shell, WorkingDirectory = Path.GetDirectoryName(file)
            };
            using (var process = Process.Start(info)) {
                if (process == null) throw new IOException("未能启动 " + Path.GetFileName(file));
                process.WaitForExit();
                if (process.ExitCode != 0)
                    throw new IOException(Path.GetFileName(file) + " 已取消或未完成，返回值 " + process.ExitCode);
            }
        }

        internal static string Install(string root, string user, Dictionary<string,byte[]> files) {
            var modes = Profile.Modes(files);
            string backups = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),
                                          "Bizic", "Backups");
            return Profile.Install(user, backups, files,
                () => Run(Path.Combine(root, "WeaselDeployer.exe"), "/deploy", false),
                () => Config.Verify(user, modes));
        }
    }

    internal sealed class Wizard : Form {
        readonly Label title = new Label(), details = new Label(), status = new Label();
        readonly Button action = new Button(), close = new Button();
        readonly ProgressBar progress = new ProgressBar();
        bool busy;
        string existing;
        public Wizard() {
            Text = "毕兹语输入法安装程序";
            AutoScaleMode = AutoScaleMode.Dpi;
            AutoScaleDimensions = new SizeF(96, 96);
            Font = new Font("Microsoft YaHei UI", 10);
            BackColor = Color.White;
            ClientSize = new Size(542, 350);
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            StartPosition = FormStartPosition.CenterScreen;
            title.SetBounds(28, 22, 490, 43);
            title.Font = new Font(Font.FontFamily, 17, FontStyle.Bold);
            title.ForeColor = Color.FromArgb(21, 86, 86);
            title.Text = VersionInfo.CustomIPA ? "毕兹语输入法 · 个人音标版" : "毕兹语输入法";
            existing = Client.Find();
            details.SetBounds(30, 76, 485, 142);
            details.Text = (existing == null
                ? "包含官方小狼毫 0.17.4。请先完成小狼毫安装向导，随后将自动添加毕兹语方案。"
                : "已检测到小狼毫。将保留现有版本，只为当前用户添加毕兹语方案。")
                + (VersionInfo.CustomIPA
                    ? "\n\n将更新同名方案。两种音标方案使用个人写法。IPA 直打用 h 输入普通 h，用大写 H 输入上标 ʰ。"
                    : "\n\n调号、叶式和音标各有两种方案，可选择是否开启汉查土。另含 IPA 直打。")
                + "\n\n安装前会备份需要更新的方案文件。";
            status.SetBounds(30, 222, 482, 44);
            status.Text = "用户目录  " + Client.UserDirectory();
            status.AutoEllipsis = true;
            progress.SetBounds(30, 269, 482, 5);
            progress.Visible = false;
            action.SetBounds(251, 293, 159, 37);
            action.FlatStyle = FlatStyle.Flat;
            action.BackColor = title.ForeColor;
            action.ForeColor = Color.White;
            action.Text = existing == null ? "开始安装" : "安装输入方案";
            close.SetBounds(420, 293, 92, 37);
            close.Text = "取消";
            close.Click += (s,e) => Close();
            AcceptButton = action;
            CancelButton = close;
            Controls.AddRange(new Control[] { title, details, status, progress, action, close });
            FormClosing += (s,e) => { if (busy && e.CloseReason == CloseReason.UserClosing) e.Cancel = true; };
            action.Click += Install;
        }

        async void Install(object sender, EventArgs args) {
            busy = true;
            action.Enabled = close.Enabled = false;
            progress.Style = ProgressBarStyle.Marquee;
            progress.Visible = true;
            try {
                status.Text = "正在校验离线安装包…";
                var files = await Task.Run(() => Bundle.Files());
                if (existing == null && Client.Find() == null) {
                    status.Text = "请完成小狼毫的安装步骤，安装完成后将自动继续。";
                    await Task.Run(() => Bundle.WithInstaller(path => Client.Run(path, "", true)));
                }
                string root = Client.Find();
                if (root == null) throw new IOException("小狼毫尚未完成安装。未写入毕兹语方案。");
                string user = Client.UserDirectory();
                status.Text = "正在备份并部署输入方案…";
                string backup = await Task.Run(() => Client.Install(root, user, files));
                title.Text = "七个毕兹语方案已部署";
                details.Text = "按 Win + 空格切换到小狼毫，在文本框按 F4 打开方案菜单。\n\n"
                    + (Bundle.Personal
                       ? "选择「毕兹语·音标」，输入 hox 后按空格得到 xo⁵⁵。\n选择「毕兹语·音标·汉查土」，也可以输入 wo 查“我”。\n选择「毕兹语·IPA 直打」，输入 nga35 得到 ŋa³⁵。"
                       : "选择「毕兹语·调号」，输入 ngaf 后按空格得到 ngá。\n选择「毕兹语·调号·汉查土」，也可以输入 wo 查“我”。")
                    + "\n\n如果输入法列表尚未更新，请注销后重新登录。";
                status.Text = backup == null ? "已是当前版本。" : "备份目录  " + backup;
            } catch (Exception error) {
                title.Text = "安装未完成";
                details.Text = "请根据提示检查小狼毫和用户目录。修复后可以再次运行安装程序。";
                status.Text = "小狼毫与输入方案分别安装。已有的小狼毫不会被卸载。";
                MessageBox.Show(this, error.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Warning);
            } finally {
                busy = false;
                progress.Visible = action.Visible = false;
                close.Text = "关闭";
                close.Enabled = true;
                AcceptButton = close;
                close.Focus();
            }
        }

        [STAThread]
        static void Main() {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            try {
                using (var mutex = new Mutex(false, @"Local\BizicWeaselInstaller")) {
                    if (!mutex.WaitOne(0)) throw new IOException("另一个安装程序正在运行。");
                    Bundle.Initialize();
                    Application.Run(new Wizard());
                }
            } catch (Exception error) {
                MessageBox.Show(error.Message, "毕兹语输入法", MessageBoxButtons.OK, MessageBoxIcon.Warning);
            }
        }
    }
}
