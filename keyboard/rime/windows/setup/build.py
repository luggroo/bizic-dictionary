"""Build a standalone Windows GUI executable and run disposable profile checks."""
import argparse
import os
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
from zipfile import ZipFile

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent))
from official import ARCHIVES, WEASEL, digest

YAML = "yamldotnet.16.3.0.nupkg"
URL = "https://api.nuget.org/v3-flatcontainer/yamldotnet/16.3.0/" + YAML
YAML_HASH = "e068bcc1243c46c8bfdfe2f27a026bfff03cde7c67d9f37c2cdd70bd24a9dfd4"
NAME = "Bizic-Weasel-Setup.exe"


def fetch(temp, cache, name, url, expected):
    file = (cache or temp) / name
    if not file.is_file():
        file = temp / name
        subprocess.run(["curl.exe" if os.name == "nt" else "curl", "-fsSL", "--retry", "3",
                        "-o", file, url], check=True)
    if digest(file) != expected:
        raise ValueError("Checksum mismatch: " + name)
    return file


def build(args, temp):
    out = args.out.resolve()
    out.mkdir(parents=True, exist_ok=True)
    exe = out / ("Bizic-Weasel-Custom-IPA-Setup.exe" if args.custom_ipa else NAME)
    project, version, expected = ARCHIVES[WEASEL]
    official = fetch(temp, args.cache, WEASEL,
                     f"https://github.com/rime/{project}/releases/download/{version}/{WEASEL}", expected)
    yaml = temp / "YamlDotNet.dll"
    with ZipFile(fetch(temp, args.cache, YAML, URL, YAML_HASH)) as z:
        yaml.write_bytes(z.read("lib/net47/YamlDotNet.dll"))
    subprocess.run([sys.executable, "-B", "-X", "utf8", HERE.parents[1] / "package.py", temp,
                    *(["--custom-ipa"] if args.custom_ipa else [])], check=True)
    desktop, = temp.glob("Bizic-Desktop-*.zip")
    version_file = temp / "VersionInfo.cs"
    version_file.write_text(f'''namespace Bizic {{
    internal static class VersionInfo {{
        internal const bool CustomIPA = {str(args.custom_ipa).lower()};
        internal const string Installer = "{WEASEL}";
        internal const string Weasel = "{expected}";
        internal const string Desktop = "{digest(desktop)}";
        internal const string Yaml = "{digest(yaml)}";
    }}
}}
''', encoding="utf8")
    windows = os.name == "nt"
    compiler = ([Path(os.environ["WINDIR"]) / "Microsoft.NET/Framework64/v4.0.30319/csc.exe",
                 "/nologo", "/codepage:65001", "/win32manifest:" + str(HERE / "app.manifest")]
                if windows else ["mono", Path(os.environ["MONO_PATH"]) / "mcs.exe"])
    common = ["/optimize+", "/platform:x64", "/r:System.IO.Compression.dll",
              "/r:System.Windows.Forms.dll", "/r:System.Drawing.dll"]
    resources = {"Weasel.exe": official, "Desktop.zip": desktop, "YamlDotNet.dll": yaml,
                 "YamlDotNet-LICENSE.txt": HERE / "YamlDotNet-LICENSE.txt", "Windows.txt": HERE / "Windows.txt"}
    subprocess.run([*compiler, *common, "/target:winexe", "/out:" + str(exe), "/r:" + str(yaml),
                    *[f"/resource:{p},{name}" for name, p in resources.items()],
                    version_file, HERE / "Profile.cs", HERE / "Setup.cs"], check=True)
    # Build the non-shipping harness outside the installer's resource directory.
    check = out / "Check.exe"
    subprocess.run([*compiler, *common, "/target:exe", "/out:" + str(check),
                    "/r:" + str(exe), HERE / "Check.cs"], check=True)
    subprocess.run([*(() if windows else ("mono",)), check], cwd=out, check=True)
    print(exe.name, exe.stat().st_size, digest(exe))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("out", type=Path)
    parser.add_argument("--cache", type=Path)
    parser.add_argument("--custom-ipa", action="store_true")
    with TemporaryDirectory() as d:
        build(parser.parse_args(), Path(d))
