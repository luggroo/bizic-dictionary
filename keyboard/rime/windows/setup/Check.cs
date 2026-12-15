// Separate test executable. No test-only CLI or unattended installation in the shipped GUI.
using Bizic;
using System;
using System.Collections.Generic;
using System.Drawing;
using System.IO;
using System.Linq;
using System.Text;
using System.Windows.Forms;

static class Check {
    static void Require(bool ok, string reason) {
        if (!ok) throw new Exception(reason);
    }
    static void Refused(Action test) {
        try { test(); } catch (Exception) { return; }
        throw new Exception("Expected refusal");
    }

    static void Profiles(string temp) {
        var files = Bundle.Files();
        var modes = Profile.Modes(files);
        var priority = Bundle.Personal ? new [] { "bizic_phone_spell", "bizic_phone", "bizic_ipa" }
                                    : new [] { "bizic", "bizic_spell" };
        Require(modes.Length == 7 && priority.SequenceEqual(modes.Take(priority.Length)), "schema list");
        Bundle.WithInstaller(path => Require(new FileInfo(path).Length > 10000000, "missing installer"));
        var samples = new [] {
            "", "# keep 中文\n", "patch:", "patch: {}\n", "customization:\n  generator: Weasel\n",
            "patch:\n  menu/page_size: 9\n",
            "patch:\n  schema_list:\n    - schema: luna_pinyin\n  menu/page_size: 9\n",
            "patch:\n  schema_list:\n  - {schema: luna_pinyin}\n  - {schema: bizic}\n",
            "patch: {schema_list: [{schema: luna_pinyin}, {schema: bizic_phone}], k: '保留'}",
            "patch: {schema_list: [], 'schema_list/+': [{schema: bizic}]}",
            "patch:\n  \"schema_list/+\":\n    - schema: luna_pinyin\n  style: 元书\n",
            "\uFEFFpatch:\r\n  schema_list: [{schema: luna_pinyin}] # 中文\r\n",
            "patch:\n  schema_list:\n    - schema: bizic\n    - schema: bizic_ye\n    - schema: bizic_phone\n    - schema: bizic_ipa\n"
        };
        foreach (var text in samples) {
            var input = Encoding.UTF8.GetBytes(text);
            var merged = Config.Merge(input, modes);
            Require(merged.SequenceEqual(Config.Merge(merged, modes)), text);
            if (Bundle.Personal && !text.Contains("bizic"))
                Require(Config.Modes(merged).Take(3).SequenceEqual(priority), "priority");
            string actual = Encoding.UTF8.GetString(merged);
            foreach (string part in new [] { "luna_pinyin", "# 中文", "menu/page_size: 9", "保留", "元书", "\uFEFF" })
                Require(!text.Contains(part) || actual.Contains(part), text);
            foreach (string mode in modes) Require(Config.Modes(merged).Count(id => id == mode) == 1, text);
        }

        string user = Path.Combine(temp, "用户 Rime");
        string backups = Path.Combine(temp, "历史");
        string config = Path.Combine(user, "default.custom.yaml");
        string schema = Path.Combine(user, "bizic.schema.yaml");
        string keep = Path.Combine(user, "lua", "personal.lua");
        string old = samples[6];
        Action nothing = () => {};
        Func<string> install = () => Profile.Install(user, backups, files, nothing, nothing);
        string first = install();
        Require(File.ReadAllBytes(config).SequenceEqual(files["default.custom.yaml"]), "fresh config");
        Require(install() == null && Directory.Exists(first), "repeat");
        File.WriteAllText(keep, "keep");
        File.WriteAllText(config, old);
        File.WriteAllText(schema, "old");
        string backup = install();
        Require(File.ReadAllText(Path.Combine(backup, "default.custom.yaml")) == old, "backup");
        Require(File.ReadAllText(Path.Combine(backup, "bizic.schema.yaml")) == "old", "schema backup");
        Require(install() == null && File.ReadAllText(keep) == "keep", "unrelated file");
        foreach (string bad in new [] {"patch: [broken", "patch: {schema_list: not_a_list}",
                                          "patch: {}\npatch: {}\n", "patch: {}\n---\npatch: {}"}) {
            File.WriteAllText(config, bad);
            File.WriteAllText(schema, "keep");
            Refused(() => install());
            Require(File.ReadAllText(schema) == "keep" && File.ReadAllText(config) == bad, "refused");
        }
        File.WriteAllText(config, old);
        File.Delete(Path.Combine(user, "bizic_spell.schema.yaml"));
        int deployCount = 0;
        Refused(() => Profile.Install(user, backups, files, () => { ++deployCount; },
                                       () => { throw new Exception("simulate missing schema"); }));
        Require(deployCount == 2 && File.ReadAllText(schema) == "keep" &&
                File.ReadAllText(config) == old && !File.Exists(Path.Combine(user, "bizic_spell.schema.yaml")),
                "failed deployment rollback");
        Console.WriteLine("PASS embedded resources, {0} YAML styles, upgrade, backup, repeat, refusal and rollback", samples.Length);
    }

    static void Snapshot(Form form, string name) {
        using (var img = new Bitmap(form.Width, form.Height)) {
            form.DrawToBitmap(img, new Rectangle(0, 0, form.Width, form.Height));
            img.Save(name, System.Drawing.Imaging.ImageFormat.Png);
        }
    }

    // This harness is never shipped. Use only a fresh hosted runner without a previous installation.
    static void TestWindows() {
        Require(Environment.OSVersion.Platform == PlatformID.Win32NT &&
                Environment.GetEnvironmentVariable("GITHUB_ACTIONS") == "true" &&
                Environment.GetEnvironmentVariable("RUNNER_ENVIRONMENT") == "github-hosted", "not an ephemeral CI host");
        string user = Client.UserDirectory();
        Require(Client.Find() == null && !Directory.Exists(user), "preexisting Weasel or profile");
        Application.EnableVisualStyles();
        using (var wizard = new Wizard()) {
            wizard.Show();
            Application.DoEvents();
            Snapshot(wizard, "start.png");
        }
        Bundle.WithInstaller(path => Client.Run(path, "/S", true));
        string root = Client.Find();
        Require(root != null, "official installer");
        Console.WriteLine("Official Weasel installed at " + root);
        user = Client.UserDirectory();
        string config = Path.Combine(user, "default.custom.yaml");
        Directory.CreateDirectory(user);
        if (!File.Exists(config)) File.WriteAllText(config, "patch:\n  menu/page_size: 7\n");
        Require(Client.Install(root, user, Bundle.Files()) != null, "first deployment");
        // Run the asynchronous installation on a real WinForms message loop.
        // A DoEvents poll can observe a hidden button while the UI is still
        // creating the final controls, then dispose the form on that thread.
        using (var window = new Wizard())
        using (var timer = new System.Windows.Forms.Timer { Interval = 100 }) {
            bool completed = false;
            var install = window.Controls.OfType<Button>().Single(b => b.Text == "安装输入方案");
            window.Shown += (sender, args) => {
                Snapshot(window, "existing.png");
                timer.Start();
                install.PerformClick();
            };
            timer.Tick += (sender, args) => {
                if (install.Visible) return;
                timer.Stop();
                Snapshot(window, "finish.png");
                completed = window.Controls.OfType<Label>().Any(l => l.Text == "七个毕兹语方案已部署");
                window.Close();
            };
            // The caller enforces the timeout even if a modal dialog appears.
            Application.Run(window);
            Require(completed, "GUI deployment");
        }
        Require(Client.Find() == root && File.ReadAllText(config).Contains("schema_list"), "profile");
        byte[] updated = File.ReadAllBytes(config);
        Require(Client.Install(root, user, Bundle.Files()) == null && File.ReadAllBytes(config).SequenceEqual(updated),
                "second deployment");
        File.WriteAllLines("installed.txt", new [] {root, user}, new UTF8Encoding(false));
        Console.WriteLine("PASS installed Weasel, GUI merge, deployment and repeat");
    }
    [STAThread]
    static void Main(string[] args) {
        Bundle.Initialize();
        if (args.Length == 2 && args[0] == "--verify-profile") {
            Config.Verify(args[1], Profile.Modes(Bundle.Files()));
            Console.WriteLine("PASS deployed schema IDs and names");
            return;
        }
        if (args.Length == 1 && args[0] == "--windows-ci") { TestWindows(); return; }
        string temp = Path.Combine(Path.GetTempPath(), "bizic-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(temp);
        try { Profiles(temp); } finally { Directory.Delete(temp, true); }
    }
}
