"""Run real key events after deploying these schemas. Arguments: probe, shared_data_dir, user_data_dir."""

import json
import subprocess
import sys

cases = []


def add(schema, rows):
    for line in rows.strip().splitlines():
        key, expected, *comments = line.split("|")
        cases.append((schema, key.replace("!", chr(124)), expected, comments))


add(
    "bizic",
    """
ngaf|ngá|我
nga|ngá|我
wo|ngá|我
ga|gá|吃
gaf|gá|吃|gá-lie
chi|gá|吃
chifan|zǐ gá|吃饭|zǐyě
hecha|ácèhǔ|喝茶
hejiu|ré hǔ|喝酒
chidongxi|yě gá|吃东西
chirou|sǐ gá|吃肉‹组›
chiyu|sóng gá|吃鱼‹组›
chizhurou|zīsǐgá|zīsǐyě
heshui|cěhǔ|喝水|河水
herou|herou
mairou|sǐ pū|买肉‹组›|卖肉‹组›
maiyu|sónglǔ|卖鱼
maiji|rǎlǔ|卖鸡
maima|mápū|买马
kandianshi|diánsí bà|看电视‹组›
kandianying|diányīn bà|看电影‹组›
xiexin|xín á|写信‹组›
gaf-|gá-liao|过了|快要
gahu|gá-hu|快要
galie|gá-lie|了
gaf-hu|gá-hu|快要
gafzzhu|gá-hu|快要
gaf-bo-la|gá-bola|过
ga-ji-liao|gá-ji-liao|了
gaf-ma|gá-ma|……的人
gaf-mo|gá mǒ|同时
chi-zo|gá-zo|地方
-hu|-hu|快要
ga2|gǎ
ngaf-|ngaf-
""",
)
add(
    "bizic_ye",
    """
ngaf|ngaf|我
chidongxi|yer gaf|吃东西
chirou|sir gaf|吃肉‹组›
chi|gaf|吃
gaf-lie2|gaf-lier
ga-hu|gaf-hux|gaf-hur
ga-ji-liao|gaf-jix-liaox|gaf-jir-liaor
""",
)
add(
    "bizic_phone",
    """
ngaf|ŋa²⁴|我
chidongxi|jɤ²¹ ka²⁴|吃东西
chirou|sɿ²¹ ka²⁴|吃肉‹组›
gaf|ka²⁴|吃
chi|ka²⁴|吃
chifan|tsɿ²¹ ka²⁴|吃饭
""",
)
add(
    "bizic_ipa",
    """
nga24|ŋa²⁴
Na24|ŋa²⁴
tCHa55|tɕʰa⁵⁵
tjha55|tɕʰa⁵⁵
sjih21|ɕɨ²¹
CI21|ɕɨ²¹
Qa51|ȵa⁵¹
nja51|ȵa⁵¹
ngazzszzf|ŋa²⁴
kha~35|kʰã³⁵
nga:55|ŋa⁵⁵
na24<|na²
n!g|nɡ
ng<|n
tCHa55Na24|tɕʰa⁵⁵ŋa²⁴
m:|m̩
ng:|ŋ̍
nga24sa55|ŋa²⁴sa⁵⁵
hhuy213|ħʉ²¹³
nga24nga35|ŋa²⁴ŋa³⁵
""",
)
if sys.argv[1:] == ["--cases"]:
    print(json.dumps(cases, ensure_ascii=False))
    sys.exit(0)

result = subprocess.run(
    sys.argv[1:],
    input="".join(f"{m} {k}\n" for m, k, _, _ in cases),
    text=True,
    capture_output=True,
    check=True,
)
if result.stderr:
    raise RuntimeError(result.stderr)
for (m, k, expected, comments), line in zip(
    cases, result.stdout.splitlines(), strict=True
):
    before, actual = line.rsplit("\t=", 1)
    assert " · 组合" not in before, before
    if k in ("maiyu", "maiji", "maima", "chizhurou", "chifan", "hecha", "chidongxi"):
        assert "‹组›" not in before and "↗" not in before, before
    if k in (
        "chidongxi",
        "hecha",
        "hejiu",
        "chifan",
        "chirou",
        "chiyu",
        "maiyu",
        "maiji",
        "maima",
        "xiexin",
    ):
        assert before.count("\t") == (2 if k == "chifan" else 1), before
    assert actual == expected and all(note in before for note in comments), (
        line,
        expected,
        comments,
    )
print(f"{len(cases)} cases passed")
