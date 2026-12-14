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
maiyu|sónglǔ|卖鱼|买鱼‹组›
maiji|rǎlǔ|卖鸡|买鸡‹组›
maima|mápū|买马|卖马‹组›
kandianshi|diánsí bà|看电视‹组›
kandianying|diányīn bà|看电影‹组›
xiexin|xín á|写信‹组›
maimi|zǐhxě pū|买米‹组›|卖米‹组›
maichai|kǎlǔ|卖柴|买柴‹组›
kanshu|cīpū bà|看书|砍树
chizhou|kābiēliē gá|吃粥‹组›
jianjidan|rǎliě tá|煎鸡蛋‹组›
zhujidan|rǎliě ló|煮鸡蛋‹组›
chaobaicai|bécāi cào|炒白菜‹组›
zhaipingguo|pǐn'gò tié|摘苹果‹组›
zhongyumi|bāobū diàn|种玉米‹组›
zhongmianhua|miǎnhuǎ diàn|种棉花‹组›
yangniu|wú lòng|养牛‹组›
guanchuanghu|liáncuān xiǎn|关窗户‹组›
beichai|kǎ wò|背柴‹组›
zuodoufu|diēhī rī|做豆腐‹组›
xikuzi|kǔ zá|洗裤子‹组›
xipingguo|pǐn'gò wō|洗苹果‹组›
chitang|cěpǔ|池塘
chuanshui|chuanshui
chirou-hu|sǐ gá-hu|吃肉‹组› · 快要
chiroulie|sǐ gá-lie|吃肉‹组› · 了
chirouzzlie|sǐ gá-lie|吃肉‹组› · 了
chirou-bo-la|sǐ gá-bola|吃肉‹组› · 过
xiexin-ma|xín á-ma|写信‹组› · ……的人
mairoulie|sǐ pū-lie|买肉‹组›|sǐ lǔ-lie|卖肉‹组›
maiyu-lie|sónglǔ-lie|卖鱼 · 了|买鱼‹组› · 了
chifan-lie|zǐ gá-lie|吃饭 · 了
chidongxi-hu|yě gá-hu|吃东西 · 快要
kanshu-lie|cīpū bà-lie|看书 · 了|砍树 · 了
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
chirou-hu|sir gaf-hux|sir gaf-hur|吃肉‹组› · 快要
chirou-ji-liao|sir gaf-jix-liaox|sir gaf-jir-liaor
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
chirou-lie|sɿ²¹ ka²⁴-liɛ⁵⁵|吃肉‹组› · 了|sɿ²¹ ka²⁴-liɛ²¹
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
    if k in ("maiyu", "maiji", "maima", "maichai"):
        assert before.count("‹组›") == 1 and before.count("\t") == 2, before
        assert "‹组›" not in before.split("\t")[1], before
    if k in ("chizhurou", "chifan", "hecha", "chidongxi", "kanshu", "chifan-lie"):
        assert "‹组›" not in before and "↗" not in before, before
    if k in (
        "chidongxi",
        "hecha",
        "hejiu",
        "chifan",
        "chirou",
        "chiyu",
        "xiexin",
    ):
        assert before.count("\t") == (2 if k == "chifan" else 1), before
    assert actual == expected and all(note in before for note in comments), (
        line,
        expected,
        comments,
    )
print(f"{len(cases)} cases passed")
