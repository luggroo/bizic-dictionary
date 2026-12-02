// Editorial analysis is separate from source glosses, annotations and IPA.
const EDITORIAL_NOTES=[{
 id:'death-euphemism-sleep',wordIds:['yubao-60757-v-0552'],
 kind:'婉称',
 text:'用于婉称老年人去世，字面为“背盐去了”或“睡着了”。',
 literalMeaning:'/la²⁴pu⁵⁵/ 意为“盐”，/uo⁵⁵/ 意为“背”；/lu²²/ 可能表示动作完成并离去。/ȵie²⁴pie⁵⁵liau/ 意为“睡着了”，末尾 liau 在原记录中未标声调。',
 originalMeaning:'死。原注：“婉称，最常用的几种，指老人：他～了”。',
 evidenceIds:['yubao-60757-v-0806','w1621','w1628','yubao-60757-v-0552']
},...Object.entries(typeof YUBAO_LUXI_CORRECTIONS==='undefined'?{}:YUBAO_LUXI_CORRECTIONS).map(([serial,c])=>({
 id:'luxi-transcription-'+serial,wordIds:['yubao-60824-v-'+serial],kind:'记音校订',text:c.note
}))];
EDITORIAL_NOTES.push(
 {id:'wanmipo-xiunao-fusion',wordIds:['yubao-60823-v-2733'],kind:'词干与后缀',text:'可分析为 xi•unao：后缀 -unao 的 u 与词干融合，拼写作 xiu-náo。• 标示形态分析中的边界，- 标示融合后的拼写分界。'},
 {id:'wanmipo-piunao-fusion',wordIds:['yubao-60823-v-2870'],kind:'词干与后缀',text:'可分析为 pi•unao：后缀 -unao 的 u 与词干融合，拼写作 piu-náo。• 标示形态分析中的边界，- 标示融合后的拼写分界。'}
);
// Chinese loanword notes retain recorded meanings, including Yubao survey prompts.
EDITORIAL_NOTES.push(...[
 {
  "id": "chinese-loan-stedt-rn-289609",
  "wordIds": [
   "stedt-rn-289609"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「总理」。",
  "donor": "总理",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsõ⁵⁵li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288668",
  "wordIds": [
   "stedt-rn-288668"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「总理」。",
  "donor": "总理",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsũ⁵⁵li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w717",
  "wordIds": [
   "w717"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钢笔」。",
  "donor": "钢笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵pi²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "kan⁵⁵pi²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289813",
  "wordIds": [
   "stedt-rn-289813"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「钢笔」。",
  "donor": "钢笔",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã³³pi²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288877",
  "wordIds": [
   "stedt-rn-288877"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钢笔」。",
  "donor": "钢笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã⁵⁵pi³⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
 "id": "chinese-loan-stedt-rn-289802",
 "wordIds": [
  "stedt-rn-289802"
 ],
 "kind": "借词来源",
 "text": "可能借自湘语「火车」。",
 "donor": "火车",
 "donorVariety": "湘语",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "h̄o⁵⁵tsʰe³³",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "ma-car-dragonfly-2026-10-23"
},
 {
  "id": "chinese-loan-stedt-rn-204432",
  "wordIds": [
   "stedt-rn-204432"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火车」。",
  "donor": "火车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xo³⁵tsʰie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288866",
  "wordIds": [
   "stedt-rn-288866"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火车」。",
  "donor": "火车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xo⁵⁵tsʰe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-204891",
  "wordIds": [
   "stedt-rn-204891"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「利息」。",
  "donor": "利息",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li²¹ɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289810",
  "wordIds": [
   "stedt-rn-289810"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「利息」。",
  "donor": "利息",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li¹³ɕi³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289679",
  "wordIds": [
   "stedt-rn-289679"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「钉子」。",
  "donor": "钉子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tẽ³³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288740",
  "wordIds": [
   "stedt-rn-288740"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉子」。",
  "donor": "钉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tẽ⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w1276",
  "wordIds": [
   "w1276"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「耐烦」。",
  "donor": "耐烦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lai²⁴fɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w4886",
  "wordIds": [
   "w4886"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「轻」。",
  "donor": "轻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-183573",
  "wordIds": [
   "stedt-rn-183573"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「春」。",
  "donor": "春",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuən⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-196017",
  "wordIds": [
   "stedt-rn-196017"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「民族」。",
  "donor": "民族",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "min²¹tsʰu²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "mĩ²¹tsʰu²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289629",
  "wordIds": [
   "stedt-rn-289629"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「民族」。",
  "donor": "民族",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mĩ²¹tsʰu̵²̄¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289509",
  "wordIds": [
   "stedt-rn-289509"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「燕子」。",
  "donor": "燕子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiã⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-383001",
  "wordIds": [
   "stedt-rn-383001"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时节」。",
  "donor": "时节",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹tɕie²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w3329",
  "wordIds": [
   "w3329"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初三」。",
  "donor": "初三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-220701",
  "wordIds": [
   "stedt-rn-220701"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「失败」。",
  "donor": "失败",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹pai³⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-290103",
  "wordIds": [
   "stedt-rn-290103"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「提高」。",
  "donor": "提高",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "di¹³kaɨ³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288801",
  "wordIds": [
   "stedt-rn-288801"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话，具体原词待考。",
  "donor": "",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuei²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-2053",
  "wordIds": [
   "yubao-60824-v-2053"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「桂花」。",
  "donor": "桂花",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuei³⁵xua³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-1494",
  "wordIds": [
   "yubao-60824-v-1494"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「碎米」。",
  "donor": "碎米",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suei¹³mi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-1504",
  "wordIds": [
   "yubao-60824-v-1504"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「大麦」。",
  "donor": "大麦",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta¹³me²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-1642",
  "wordIds": [
   "yubao-60824-v-1642"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「团鱼」。",
  "donor": "团鱼",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "duã¹³y³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-0657",
  "wordIds": [
   "yubao-60824-v-0657"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「外孙」。",
  "donor": "外孙",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wai¹³suẽ³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-2378",
  "wordIds": [
   "yubao-60824-v-2378"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「外孙女」。",
  "donor": "外孙女",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wai²¹suẽ⁵⁵ny²¹",
    "span": [
     1,
     3
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-2438",
  "wordIds": [
   "yubao-60824-v-2438"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语「犁把」。",
  "donor": "犁把",
  "donorVariety": "湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li¹³po⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60823-v-0214",
  "wordIds": [
   "yubao-60823-v-0214"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuã⁵⁵kua³³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60823-v-0569",
  "wordIds": [
   "yubao-60823-v-0569"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「和尚」。",
  "donor": "和尚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xo³³sã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60823-v-2653",
  "wordIds": [
   "yubao-60823-v-2653"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「劳动」。",
  "donor": "劳动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau³³tũ¹³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60823-v-2791",
  "wordIds": [
   "yubao-60823-v-2791"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「劳动」。",
  "donor": "劳动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau³³tũ¹³",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288498",
  "wordIds": [
   "stedt-rn-288498"
  ],
  "kind": "借词来源",
  "text": "其中 /si²¹tɕe³⁵/ 可能借自西南官话「时节」。",
  "donor": "时节",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹tɕe³⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289842",
  "wordIds": [
   "stedt-rn-289842"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「工人阶级」。",
  "donor": "工人阶级",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ³³ze³³kai³³tɕi²¹",
    "span": [
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-288915",
  "wordIds": [
   "stedt-rn-288915"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工人阶级」。",
  "donor": "工人阶级",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ⁵⁵zĩ²¹kai⁵⁵tɕi³⁵",
    "span": [
     1,
     4
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-289701",
  "wordIds": [
   "stedt-rn-289701"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「裹脚」。",
  "donor": "裹脚",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ko⁵⁵tɕio²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w2649",
  "wordIds": [
   "w2649"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪爪」。",
  "donor": "爪爪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵tsau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w264",
  "wordIds": [
   "w264"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背箩」。",
  "donor": "背箩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei⁵⁵luɔ²¹",
    "span": [
     1,
     2
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w201",
  "wordIds": [
   "w201"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八」。",
  "donor": "八",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa²⁴",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w220",
  "wordIds": [
   "w220"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「摆」。",
  "donor": "摆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵¹",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w246",
  "wordIds": [
   "w246"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「百」。",
  "donor": "百",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɤ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w263",
  "wordIds": [
   "w263"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背」。",
  "donor": "背",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei²⁴",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-127206",
  "wordIds": [
   "stedt-rn-127206"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背」。",
  "donor": "背",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei³⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-43385",
  "wordIds": [
   "stedt-rn-43385"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背」。",
  "donor": "背",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei³⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-stedt-rn-227892",
  "wordIds": [
   "stedt-rn-227892"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「百」。",
  "donor": "百",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɯe²1",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pɯe²¹",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-yubao-60824-v-2690",
  "wordIds": [
   "yubao-60824-v-2690"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「摆」。",
  "donor": "摆",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ]
 },
 {
  "id": "chinese-loan-w213",
  "wordIds": [
   "w213"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八月」。",
  "donor": "八月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pa³⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w222",
  "wordIds": [
   "w222"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「摆手」。",
  "donor": "摆手",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵⁵sou⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w223",
  "wordIds": [
   "w223"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「摆手舞」。",
  "donor": "摆手舞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵⁵sou⁵⁵wu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w224",
  "wordIds": [
   "w224"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「跛子」。",
  "donor": "跛子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pai⁵⁵ tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w226",
  "wordIds": [
   "w226"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「半」。",
  "donor": "半",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w229",
  "wordIds": [
   "w229"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「办」。",
  "donor": "办",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w230",
  "wordIds": [
   "w230"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「半边」。",
  "donor": "半边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ²⁴piɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w231",
  "wordIds": [
   "w231"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「办法」。",
  "donor": "办法",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ²⁴fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w234",
  "wordIds": [
   "w234"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「半夜」。",
  "donor": "半夜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w235",
  "wordIds": [
   "w235"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「班长」。",
  "donor": "班长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w239",
  "wordIds": [
   "w239"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「报告」。",
  "donor": "报告",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau²⁴kau⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pau³⁵kau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w240",
  "wordIds": [
   "w240"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「保护」。",
  "donor": "保护",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵xu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w257",
  "wordIds": [
   "w257"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「白菜」。",
  "donor": "白菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɤ²⁴tsʰai⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pɯe³⁵tsʰai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w265",
  "wordIds": [
   "w265"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背时」。",
  "donor": "背时",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei⁵⁵sɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w266",
  "wordIds": [
   "w266"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「杯子」。",
  "donor": "杯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pei⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w268",
  "wordIds": [
   "w268"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本地」。",
  "donor": "本地",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɜŋ²⁴ti⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w269",
  "wordIds": [
   "w269"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本事」。",
  "donor": "本事",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɜŋ⁵¹sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w270",
  "wordIds": [
   "w270"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本子」。",
  "donor": "本子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɜŋ⁵¹tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w276",
  "wordIds": [
   "w276"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「比较」。",
  "donor": "比较",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pi⁵⁵tɕiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w285",
  "wordIds": [
   "w285"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「必需」。",
  "donor": "必需",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pi²⁴ɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w287",
 "wordIds": [
  "w287"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「边」。",
 "donor": "边",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "piɛn⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "pian⁵⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w288",
  "wordIds": [
   "w288"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「变」。",
  "donor": "变",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piɛn²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pian³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w289",
  "wordIds": [
   "w289"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扁担」。",
  "donor": "扁担",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piɛn⁵⁵taŋ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pian⁵⁵tan²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w291",
  "wordIds": [
   "w291"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「便衣」。",
  "donor": "便衣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piɛn²⁴ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w297",
  "wordIds": [
   "w297"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「别的」。",
  "donor": "别的",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piɛ²⁴ti⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w299",
  "wordIds": [
   "w299"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「兵」。",
  "donor": "兵",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pĩ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "piŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w300",
  "wordIds": [
   "w300"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「病」。",
  "donor": "病",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w345",
  "wordIds": [
   "w345"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「部落」。",
  "donor": "部落",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu²⁴luɔ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w348",
  "wordIds": [
   "w348"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「不是」。",
  "donor": "不是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu²⁴sɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w350",
  "wordIds": [
   "w350"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「不行」。",
  "donor": "不行",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu²⁴ɕiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w351",
  "wordIds": [
   "w351"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「部长」。",
  "donor": "部长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu²⁴tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pu³⁵tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w360",
  "wordIds": [
   "w360"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「差不多」。",
  "donor": "差不多",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa⁵⁵pu⁵⁵tuɔ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w372",
  "wordIds": [
   "w372"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「茶盘」。",
  "donor": "茶盘",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa²¹pʰaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w381",
  "wordIds": [
   "w381"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「财神」。",
  "donor": "财神",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰai²¹sɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w383",
  "wordIds": [
   "w383"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「唱」。",
  "donor": "唱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰan³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w384",
  "wordIds": [
   "w384"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「场」。",
  "donor": "场",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰan²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w387",
  "wordIds": [
   "w387"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「唱歌」。",
  "donor": "唱歌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ²⁴kuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tsʰan³⁵ko⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w388",
  "wordIds": [
   "w388"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「参加」。",
  "donor": "参加",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ⁵⁵tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w429",
  "wordIds": [
   "w429"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「车子」。",
  "donor": "车子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɤ⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w462",
  "wordIds": [
   "w462"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「充」。",
  "donor": "充",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w477",
  "wordIds": [
   "w477"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初三」。",
  "donor": "初三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w478",
  "wordIds": [
   "w478"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「出生」。",
  "donor": "出生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu²¹sɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w479",
  "wordIds": [
   "w479"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初一」。",
  "donor": "初一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵ji²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w480",
 "wordIds": [
  "w480"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「串」。",
 "donor": "串",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tsʰuɛn²⁴",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tsʰuan³⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w484",
  "wordIds": [
   "w484"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锤子」。",
  "donor": "锤子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuei²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tsʰui²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w485",
  "wordIds": [
   "w485"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「春」。",
  "donor": "春",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰuən⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w486",
 "wordIds": [
  "w486"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「寸」。",
 "donor": "寸",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tsʰun²⁴",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tsʰuin³⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w487",
  "wordIds": [
   "w487"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「春天」。",
  "donor": "春天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵tʰiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w488",
  "wordIds": [
   "w488"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「村长」。",
  "donor": "村长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵tsaŋ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w501",
  "wordIds": [
   "w501"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「错误」。",
  "donor": "错误",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuɔ²⁴wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w518",
  "wordIds": [
   "w518"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打扮」。",
  "donor": "打扮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵paŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w524",
  "wordIds": [
   "w524"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大鼓」。",
  "donor": "大鼓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴ku⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w525",
  "wordIds": [
   "w525"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大哥」。",
  "donor": "大哥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²¹kuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w527",
  "wordIds": [
   "w527"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大锅子」。",
  "donor": "大锅子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴kuɔ⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w530",
  "wordIds": [
   "w530"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大吉」。",
  "donor": "大吉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w532",
  "wordIds": [
   "w532"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大概」。",
  "donor": "大概",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴kʰai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w534",
  "wordIds": [
   "w534"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打溜子」。",
  "donor": "打溜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵liu⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w535",
  "wordIds": [
   "w535"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大路」。",
  "donor": "大路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴lu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w536",
  "wordIds": [
   "w536"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大门」。",
  "donor": "大门",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴mɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w537",
  "wordIds": [
   "w537"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打米机」。",
  "donor": "打米机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵mi⁵⁵tɕi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w538",
  "wordIds": [
   "w538"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大年」。",
  "donor": "大年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²⁴ȵiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w546",
  "wordIds": [
   "w546"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「代表」。",
  "donor": "代表",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tai²⁴piau⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tai³⁵piau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w548",
  "wordIds": [
   "w548"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「当」。",
  "donor": "当",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w549",
  "wordIds": [
   "w549"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「党」。",
  "donor": "党",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w551",
  "wordIds": [
   "w551"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「荡」。",
  "donor": "荡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w552",
  "wordIds": [
   "w552"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「党部」。",
  "donor": "党部",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵pu²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w556",
  "wordIds": [
   "w556"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「当紧」。",
  "donor": "当紧",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵tɕiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w557",
  "wordIds": [
   "w557"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「当时」。",
  "donor": "当时",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w558",
  "wordIds": [
   "w558"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「但是」。",
  "donor": "但是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ²⁴sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w560",
  "wordIds": [
   "w560"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胆子」。",
  "donor": "胆子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "taŋ⁵⁵tsɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w564",
  "wordIds": [
   "w564"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「道场」。",
  "donor": "道场",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau²⁴tsʰaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w565",
  "wordIds": [
   "w565"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「到处」。",
  "donor": "到处",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau²⁴tsʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w566",
  "wordIds": [
   "w566"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「到底」。",
  "donor": "到底",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau²⁴ti⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w567",
  "wordIds": [
   "w567"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「道理」。",
  "donor": "道理",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau²⁴li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w568",
  "wordIds": [
   "w568"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉」。",
  "donor": "钉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɜŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w569",
  "wordIds": [
   "w569"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「定」。",
  "donor": "定",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w571",
  "wordIds": [
   "w571"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「灯笼」。",
  "donor": "灯笼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɜŋ⁵⁵lɔŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w573",
  "wordIds": [
   "w573"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉子」。",
  "donor": "钉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɜŋ⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tən⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w585",
  "wordIds": [
   "w585"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「地点」。",
  "donor": "地点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴tiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w589",
  "wordIds": [
   "w589"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第三」。",
  "donor": "第三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w591",
  "wordIds": [
   "w591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第五」。",
  "donor": "第五",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w592",
  "wordIds": [
   "w592"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弟兄」。",
  "donor": "弟兄",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴ɕiɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w594",
  "wordIds": [
   "w594"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「地主」。",
  "donor": "地主",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w595",
  "wordIds": [
   "w595"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「点」。",
  "donor": "点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w597",
  "wordIds": [
   "w597"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「点」。",
  "donor": "点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w599",
  "wordIds": [
   "w599"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电灯」。",
  "donor": "电灯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn²⁴tɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w606",
  "wordIds": [
   "w606"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电视」。",
  "donor": "电视",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn²⁴sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w607",
  "wordIds": [
   "w607"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电影」。",
  "donor": "电影",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn²⁴jiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w608",
  "wordIds": [
   "w608"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「癫子」。",
  "donor": "癫子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tian⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w609",
  "wordIds": [
   "w609"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「点钟」。",
  "donor": "点钟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn⁵⁵tsɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w618",
  "wordIds": [
   "w618"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冬」。",
  "donor": "冬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "toŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w623",
  "wordIds": [
   "w623"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洞」。",
  "donor": "洞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "toŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w627",
  "wordIds": [
   "w627"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「东北」。",
  "donor": "东北",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ⁵⁵pɤ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w634",
  "wordIds": [
   "w634"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「动身」。",
  "donor": "动身",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ²⁴sɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w637",
  "wordIds": [
   "w637"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「斗争」。",
  "donor": "斗争",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tou²⁴tsɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w649",
  "wordIds": [
   "w649"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「端午」。",
  "donor": "端午",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tuɛn⁵⁵wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w654",
  "wordIds": [
   "w654"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「队伍」。",
  "donor": "队伍",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tuei²⁴wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w662",
  "wordIds": [
   "w662"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「多半」。",
  "donor": "多半",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tuɔ⁵⁵paŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w709",
 "wordIds": [
  "w709"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「解放」。",
 "donor": "解放",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "kai⁵⁵fɛn²¹",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "kai⁵⁵xuã²¹",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w711",
  "wordIds": [
   "w711"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「解决」。",
  "donor": "解决",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵tɕiɛ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w713",
  "wordIds": [
   "w713"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「街上」。",
  "donor": "街上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w714",
  "wordIds": [
   "w714"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敢」。",
  "donor": "敢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w715",
  "wordIds": [
   "w715"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钢」。",
  "donor": "钢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "kan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w716",
  "wordIds": [
   "w716"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肝」。",
  "donor": "肝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w718",
  "wordIds": [
   "w718"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「干部」。",
  "donor": "干部",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ²⁴pu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w721",
  "wordIds": [
   "w721"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「赶快」。",
  "donor": "赶快",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵kʰuai²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w744",
  "wordIds": [
   "w744"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「格外」。",
  "donor": "格外",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɤ²⁴wai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w748",
  "wordIds": [
   "w748"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「更」。",
  "donor": "更",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɜŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w749",
  "wordIds": [
   "w749"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「更」。",
  "donor": "更",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w752",
  "wordIds": [
   "w752"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「更加」。",
  "donor": "更加",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɜŋ²⁴tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w763",
  "wordIds": [
   "w763"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工厂」。",
  "donor": "工厂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵tsʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w764",
  "wordIds": [
   "w764"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「共产党」。",
  "donor": "共产党",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ²⁴tsʰaŋ⁵⁵taŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w765",
  "wordIds": [
   "w765"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「共产主义」。",
  "donor": "共产主义",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ²⁴tsʰaŋ⁵⁵tsu⁵⁵ȵi²⁴",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w767",
  "wordIds": [
   "w767"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工夫」。",
  "donor": "工夫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w769",
  "wordIds": [
   "w769"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「公路」。",
  "donor": "公路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵lu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w772",
  "wordIds": [
   "w772"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工人」。",
  "donor": "工人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵zɜŋ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "koŋ⁵⁵zən²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w773",
  "wordIds": [
   "w773"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工人阶级」。",
  "donor": "工人阶级",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵zɜŋ²¹kai⁵⁵tɕi⁵⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w774",
  "wordIds": [
   "w774"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工作」。",
  "donor": "工作",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵tsuɔ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w811",
  "wordIds": [
   "w811"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「果品」。",
  "donor": "果品",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɔ⁵⁵pʰiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w812",
  "wordIds": [
   "w812"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「歌舞」。",
  "donor": "歌舞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɔ⁵⁵wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w838",
  "wordIds": [
   "w838"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「含」。",
  "donor": "含",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xaŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w839",
  "wordIds": [
   "w839"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「咸」。",
  "donor": "咸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xaŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "xan²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w848",
  "wordIds": [
   "w848"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「好多」。",
  "donor": "好多",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xau⁵⁵tuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w860",
  "wordIds": [
   "w860"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「恨」。",
  "donor": "恨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɜŋ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "xən³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w862",
  "wordIds": [
   "w862"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「很多」。",
  "donor": "很多",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɜŋ⁵⁵tuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w873",
  "wordIds": [
   "w873"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「后宫」。",
  "donor": "后宫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xou²⁴kɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w886",
  "wordIds": [
   "w886"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「服侍」。",
  "donor": "服侍",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵⁵sɨ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w888",
  "wordIds": [
   "w888"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「副州长」。",
  "donor": "副州长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu²⁴tsou⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w889",
  "wordIds": [
   "w889"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「副主席」。",
  "donor": "副主席",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu²⁴tsu⁵⁵ɕi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w893",
  "wordIds": [
   "w893"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「花花」。",
  "donor": "花花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fa⁵⁵fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w894",
  "wordIds": [
   "w894"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「花甲」。",
  "donor": "花甲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fa⁵⁵tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w896",
  "wordIds": [
   "w896"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「发展」。",
  "donor": "发展",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fa²¹tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w898",
 "wordIds": [
  "w898"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「方」。",
 "donor": "方",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "xuã⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "fɛn⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "xuan⁵⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
 "id": "chinese-loan-w904",
 "wordIds": [
  "w904"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「反对」。",
 "donor": "反对",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "fɛn⁵⁵tuei²⁴",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "xuan⁵⁵tui³⁵",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
 "id": "chinese-loan-w917",
 "wordIds": [
  "w917"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「飞机」。",
 "donor": "飞机",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "fei⁵⁵tɕi⁵⁵",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "xuei⁵⁵tɕi⁵⁵",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "xui⁵⁵tɕi⁵⁵",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w919",
  "wordIds": [
   "w919"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥料」。",
  "donor": "肥料",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fei²¹liau²⁴",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "xui²¹liau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w922",
  "wordIds": [
   "w922"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥皂」。",
  "donor": "肥皂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fei²¹tsau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w928",
  "wordIds": [
   "w928"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火车」。",
  "donor": "火车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɔ⁵⁵tsʰɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w966",
  "wordIds": [
   "w966"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「积极」。",
  "donor": "积极",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi²¹tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w978",
  "wordIds": [
   "w978"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「机器」。",
  "donor": "机器",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵tɕʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w980",
  "wordIds": [
   "w980"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「技术」。",
  "donor": "技术",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi²⁴su²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕi³⁵su²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w983",
  "wordIds": [
   "w983"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「急用」。",
  "donor": "急用",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi²⁴jɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w984",
  "wordIds": [
   "w984"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麂子」。",
  "donor": "麂子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w991",
  "wordIds": [
   "w991"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「家伙」。",
  "donor": "家伙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵fɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w999",
  "wordIds": [
   "w999"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尖」。",
  "donor": "尖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tɕian⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w1001",
 "wordIds": [
  "w1001"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「箭」。",
 "donor": "箭",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tɕiɛn²⁴",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tɕian³⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w1009",
  "wordIds": [
   "w1009"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「建设」。",
  "donor": "建设",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn²⁴sɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1015",
  "wordIds": [
   "w1015"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「教育」。",
  "donor": "教育",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiau²⁴jou²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1034",
  "wordIds": [
   "w1034"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「接任」。",
  "donor": "接任",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛ⁵⁵zɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1046",
  "wordIds": [
   "w1046"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「筋」。",
  "donor": "筋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tɕin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1047",
  "wordIds": [
   "w1047"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「经」。",
  "donor": "经",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1048",
  "wordIds": [
   "w1048"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「斤」。",
  "donor": "斤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1049",
  "wordIds": [
   "w1049"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敬」。",
  "donor": "敬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1050",
  "wordIds": [
   "w1050"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「劲」。",
  "donor": "劲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1051",
  "wordIds": [
   "w1051"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「紧」。",
  "donor": "紧",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1055",
  "wordIds": [
   "w1055"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「进贡」。",
  "donor": "进贡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ²⁴kɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1057",
  "wordIds": [
   "w1057"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「今后」。",
  "donor": "今后",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵xou²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1058",
  "wordIds": [
   "w1058"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「经济」。",
  "donor": "经济",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕĩ⁵⁵tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1060",
  "wordIds": [
   "w1060"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「经验」。",
  "donor": "经验",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵liɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1063",
  "wordIds": [
   "w1063"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「军师」。",
  "donor": "军师",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵sɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1065",
  "wordIds": [
   "w1065"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「紧张」。",
  "donor": "紧张",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1066",
  "wordIds": [
   "w1066"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「今早」。",
  "donor": "今早",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵tsau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1067",
  "wordIds": [
   "w1067"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「镜子」。",
  "donor": "镜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1073",
  "wordIds": [
   "w1073"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「就是」。",
  "donor": "就是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu²⁴sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1074",
  "wordIds": [
   "w1074"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「九月」。",
  "donor": "九月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu⁵⁵jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕiu⁵⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1127",
  "wordIds": [
   "w1127"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「开年」。",
  "donor": "开年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰai⁵⁵ȵiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1128",
  "wordIds": [
   "w1128"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「开始」。",
  "donor": "开始",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰai⁵⁵sɨ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1129",
  "wordIds": [
   "w1129"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「开张」。",
  "donor": "开张",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰai⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1147",
  "wordIds": [
   "w1147"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肯定」。",
  "donor": "肯定",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɜŋ⁵¹tɜŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1170",
  "wordIds": [
   "w1170"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦菜」。",
  "donor": "苦菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵¹tsʰai²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1172",
  "wordIds": [
   "w1172"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦瓜」。",
  "donor": "苦瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵¹kua⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1178",
  "wordIds": [
   "w1178"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦日」。",
  "donor": "苦日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵¹zɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1189",
  "wordIds": [
   "w1189"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「快当」。",
  "donor": "快当",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuai²⁴taŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1190",
  "wordIds": [
   "w1190"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「快点」。",
  "donor": "快点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuai²⁴tiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1191",
  "wordIds": [
   "w1191"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「快活」。",
  "donor": "快活",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuai²⁴fɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1193",
  "wordIds": [
   "w1193"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「快些」。",
  "donor": "快些",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuai²⁴ɕiɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w1194",
 "wordIds": [
  "w1194"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「宽」。",
 "donor": "宽",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "kʰuɛn⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "kʰuan⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "kʰuã⁵⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w1210",
  "wordIds": [
   "w1210"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「可能」。",
  "donor": "可能",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuɔ⁵⁵ȵɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1273",
  "wordIds": [
   "w1273"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜡烛」。",
  "donor": "蜡烛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la²⁴tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1278",
  "wordIds": [
   "w1278"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「难」。",
  "donor": "难",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1281",
  "wordIds": [
   "w1281"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「南边」。",
  "donor": "南边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ²¹piɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1286",
  "wordIds": [
   "w1286"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「栏杆」。",
  "donor": "栏杆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ²¹kaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1299",
  "wordIds": [
   "w1299"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老板」。",
  "donor": "老板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵paŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1300",
  "wordIds": [
   "w1300"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老百姓」。",
  "donor": "老百姓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵pɤ²¹ɕiŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1303",
  "wordIds": [
   "w1303"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「劳动力」。",
  "donor": "劳动力",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau²¹tɔŋ²⁴li²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1312",
  "wordIds": [
   "w1312"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老人家」。",
  "donor": "老人家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵¹zɜŋ²¹ka²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1322",
  "wordIds": [
   "w1322"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「零」。",
  "donor": "零",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɜŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1358",
  "wordIds": [
   "w1358"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「练」。",
  "donor": "练",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w1359",
 "wordIds": [
  "w1359"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「梁」。",
 "donor": "梁",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "liɛn²¹",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "lian²¹",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
 "id": "chinese-loan-w1364",
 "wordIds": [
  "w1364"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「凉快」。",
 "donor": "凉快",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "liɛn²¹kʰuai²⁴",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "lian²¹kʰuai³⁵",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w1366",
  "wordIds": [
   "w1366"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冷水」。",
  "donor": "冷水",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liɛn²¹suei²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1369",
  "wordIds": [
   "w1369"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「了不起」。",
  "donor": "了不起",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liau⁵⁵pu²¹tɕʰi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1383",
  "wordIds": [
   "w1383"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「领袖」。",
  "donor": "领袖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liŋ⁵⁵ɕiu²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1386",
  "wordIds": [
   "w1386"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「溜子」。",
  "donor": "溜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liu⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1395",
  "wordIds": [
   "w1395"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「农村」。",
  "donor": "农村",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔŋ²¹tsʰun⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1399",
  "wordIds": [
   "w1399"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「龙家」。",
  "donor": "龙家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔŋ²¹tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1413",
  "wordIds": [
   "w1413"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「六月」。",
  "donor": "六月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "lu³⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1414",
  "wordIds": [
   "w1414"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「录音机」。",
  "donor": "录音机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu²¹jiŋ⁵⁵tɕi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1416",
  "wordIds": [
   "w1416"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乱七八糟」。",
  "donor": "乱七八糟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "luɛn²⁴tɕʰi²¹pa²¹tsau⁵⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1417",
  "wordIds": [
   "w1417"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「论文」。",
  "donor": "论文",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lun²⁴wɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1443",
  "wordIds": [
   "w1443"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「落花生」。",
  "donor": "落花生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "luɔ²¹fa²¹sɜŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1461",
  "wordIds": [
   "w1461"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马鞭子」。",
  "donor": "马鞭子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵¹piɛn⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1466",
  "wordIds": [
   "w1466"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻利」。",
  "donor": "麻利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma²¹li²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1473",
  "wordIds": [
   "w1473"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「慢」。",
  "donor": "慢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1475",
  "wordIds": [
   "w1475"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「满」。",
  "donor": "满",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "man⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1485",
  "wordIds": [
   "w1485"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毛毯子」。",
  "donor": "毛毯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau²¹tʰaŋ⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1487",
  "wordIds": [
   "w1487"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帽子」。",
  "donor": "帽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "mau³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1518",
  "wordIds": [
   "w1518"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麦子」。",
  "donor": "麦子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɤ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1521",
  "wordIds": [
   "w1521"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「煤炉子」。",
  "donor": "煤炉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mei²¹lu²¹tsɨ²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1523",
  "wordIds": [
   "w1523"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「媒人」。",
  "donor": "媒人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mei²¹zɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1524",
  "wordIds": [
   "w1524"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「没有」。",
  "donor": "没有",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mei²¹jou⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1547",
  "wordIds": [
   "w1547"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉花」。",
  "donor": "棉花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miɛn²¹fa²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "mian²¹xua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1557",
  "wordIds": [
   "w1557"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「命」。",
  "donor": "命",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1558",
  "wordIds": [
   "w1558"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「民兵」。",
  "donor": "民兵",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ²¹piŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1559",
  "wordIds": [
   "w1559"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「民族」。",
  "donor": "民族",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ²¹tsʰu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1561",
  "wordIds": [
   "w1561"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名誉」。",
  "donor": "名誉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ²¹ji²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1562",
  "wordIds": [
   "w1562"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名字」。",
  "donor": "名字",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ²¹tsɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1563",
  "wordIds": [
   "w1563"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「民主」。",
  "donor": "民主",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mĩ²¹tsu⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "miŋ²¹tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1597",
  "wordIds": [
   "w1597"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「硬」。",
  "donor": "硬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1608",
  "wordIds": [
   "w1608"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「念」。",
  "donor": "念",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1609",
  "wordIds": [
   "w1609"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年」。",
  "donor": "年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1611",
  "wordIds": [
   "w1611"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年纪」。",
  "donor": "年纪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²¹tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1613",
  "wordIds": [
   "w1613"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年轻」。",
  "donor": "年轻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²¹tɕʰiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1614",
  "wordIds": [
   "w1614"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年轻人」。",
  "donor": "年轻人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²¹tɕʰiŋ⁵⁵zɜŋ²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1615",
  "wordIds": [
   "w1615"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年猪」。",
  "donor": "年猪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵiɛn²¹tsu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1698",
  "wordIds": [
   "w1698"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pʰan²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1701",
  "wordIds": [
   "w1701"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「泡子」。",
  "donor": "泡子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰau²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1713",
  "wordIds": [
   "w1713"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「喷」。",
  "donor": "喷",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1723",
  "wordIds": [
   "w1723"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「皮鞋」。",
  "donor": "皮鞋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰi²¹xai²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1727",
  "wordIds": [
   "w1727"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「偏」。",
  "donor": "偏",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1728",
  "wordIds": [
   "w1728"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「片」。",
  "donor": "片",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1729",
  "wordIds": [
   "w1729"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骗」。",
  "donor": "骗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1736",
  "wordIds": [
   "w1736"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瓶」。",
  "donor": "瓶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pʰin²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1738",
  "wordIds": [
   "w1738"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「平衡」。",
  "donor": "平衡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ²¹xɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w1787",
 "wordIds": [
  "w1787"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「汽车」。",
 "donor": "汽车",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tɕʰi²⁴tsʰɤ⁵⁵",
   "span": [
    1,
    2
   ]
  },
  {
   "ipa": "tɕʰi³⁵tsʰe⁵⁵",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "ma-car-dragonfly-2026-10-23"
},
 {
  "id": "chinese-loan-w1791",
  "wordIds": [
   "w1791"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起劲」。",
  "donor": "起劲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵tɕiŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1792",
  "wordIds": [
   "w1792"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「吃亏」。",
  "donor": "吃亏",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²⁴kʰuei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1794",
  "wordIds": [
   "w1794"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起码」。",
  "donor": "起码",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵ma⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1797",
  "wordIds": [
   "w1797"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起事」。",
  "donor": "起事",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1799",
  "wordIds": [
   "w1799"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「七月」。",
  "donor": "七月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕʰi³⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w1805",
 "wordIds": [
  "w1805"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「千」。",
 "donor": "千",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tɕʰiɛn⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tɕʰian⁵⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w1806",
  "wordIds": [
   "w1806"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「圈」。",
  "donor": "圈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1810",
  "wordIds": [
   "w1810"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「全」。",
  "donor": "全",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1811",
  "wordIds": [
   "w1811"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「浅」。",
  "donor": "浅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tɕʰian⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1820",
  "wordIds": [
   "w1820"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钳钳」。",
  "donor": "钳钳",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn²⁴tɕʰiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕʰian²⁴tɕʰian³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1837",
  "wordIds": [
   "w1837"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「缺点」。",
  "donor": "缺点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛ²¹tiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1847",
  "wordIds": [
   "w1847"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「轻」。",
  "donor": "轻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1850",
  "wordIds": [
   "w1850"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「请」。",
  "donor": "请",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1868",
  "wordIds": [
   "w1868"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「裙子」。",
  "donor": "裙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1870",
  "wordIds": [
   "w1870"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「穷」。",
  "donor": "穷",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɔŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1875",
  "wordIds": [
   "w1875"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「秋天」。",
  "donor": "秋天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiu⁵⁵tʰiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1897",
  "wordIds": [
   "w1897"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「染」。",
  "donor": "染",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zaŋ⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "zan⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1925",
  "wordIds": [
   "w1925"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「认」。",
  "donor": "认",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1926",
  "wordIds": [
   "w1926"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「人」。",
  "donor": "人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1927",
  "wordIds": [
   "w1927"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「人民」。",
  "donor": "人民",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²¹miŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1929",
  "wordIds": [
   "w1929"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「认为」。",
  "donor": "认为",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²⁴wei²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1930",
  "wordIds": [
   "w1930"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「任务」。",
  "donor": "任务",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²⁴wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1946",
  "wordIds": [
   "w1946"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「如果」。",
  "donor": "如果",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zu²¹kuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1992",
  "wordIds": [
   "w1992"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三」。",
  "donor": "三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1993",
  "wordIds": [
   "w1993"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「山」。",
  "donor": "山",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1994",
  "wordIds": [
   "w1994"
  ],
  "kind": "借词来源",
  "text": "新借自汉语「上」。",
  "donor": "上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1995",
  "wordIds": [
   "w1995"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「散」。",
  "donor": "散",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w1996",
  "wordIds": [
   "w1996"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「山歌」。",
  "donor": "山歌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵kuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2001",
  "wordIds": [
   "w2001"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三月」。",
  "donor": "三月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2036",
  "wordIds": [
   "w2036"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「深」。",
  "donor": "深",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "sən⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2037",
  "wordIds": [
   "w2037"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「省」。",
  "donor": "省",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2038",
  "wordIds": [
   "w2038"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「神」。",
  "donor": "神",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2040",
  "wordIds": [
   "w2040"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「神灯」。",
  "donor": "神灯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²¹tɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2041",
  "wordIds": [
   "w2041"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「生活」。",
  "donor": "生活",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ⁵⁵fɔ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2043",
  "wordIds": [
   "w2043"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「神龛」。",
  "donor": "神龛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²¹kʰaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2045",
  "wordIds": [
   "w2045"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胜利」。",
  "donor": "胜利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²⁴li²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2049",
  "wordIds": [
   "w2049"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「神仙」。",
  "donor": "神仙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²¹ɕiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2075",
  "wordIds": [
   "w2075"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「失败」。",
  "donor": "失败",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹pai²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2077",
  "wordIds": [
   "w2077"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「是的」。",
  "donor": "是的",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴ti⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2080",
  "wordIds": [
   "w2080"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「世界」。",
  "donor": "世界",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴kai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2083",
  "wordIds": [
   "w2083"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时候」。",
  "donor": "时候",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹xou²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2084",
  "wordIds": [
   "w2084"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「师傅」。",
  "donor": "师傅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ⁵⁵xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2085",
  "wordIds": [
   "w2085"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「实话」。",
  "donor": "实话",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2086",
  "wordIds": [
   "w2086"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「石灰」。",
  "donor": "石灰",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴fei⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "si³⁵xui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2088",
  "wordIds": [
   "w2088"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时间」。",
  "donor": "时间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2089",
  "wordIds": [
   "w2089"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时节」。",
  "donor": "时节",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹tɕiɛ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2094",
  "wordIds": [
   "w2094"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时刻」。",
  "donor": "时刻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹kʰɤ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2102",
  "wordIds": [
   "w2102"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十里」。",
  "donor": "十里",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ⁵⁵li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2115",
  "wordIds": [
   "w2115"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「世上」。",
  "donor": "世上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2122",
  "wordIds": [
   "w2122"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「世世代代」。",
  "donor": "世世代代",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴sɨ⁵⁵tai²⁴tai⁵⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2124",
  "wordIds": [
   "w2124"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时时刻刻」。",
  "donor": "时时刻刻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹sɨ²¹kʰɤ²¹kʰɤ²¹",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2126",
  "wordIds": [
   "w2126"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「私塾」。",
  "donor": "私塾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ⁵⁵su⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2130",
  "wordIds": [
   "w2130"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「实现」。",
  "donor": "实现",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴ɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2132",
  "wordIds": [
   "w2132"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「师爷」。",
  "donor": "师爷",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ⁵⁵jɤ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2133",
  "wordIds": [
   "w2133"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「四月」。",
  "donor": "四月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2134",
  "wordIds": [
   "w2134"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十月」。",
  "donor": "十月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²¹jɤ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2136",
  "wordIds": [
   "w2136"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「松」。",
  "donor": "松",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "soŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2152",
  "wordIds": [
   "w2152"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「手表」。",
  "donor": "手表",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sou⁵⁵piau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2155",
  "wordIds": [
   "w2155"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「首先」。",
  "donor": "首先",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sou⁵⁵ɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2161",
  "wordIds": [
   "w2161"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「书记」。",
  "donor": "书记",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2162",
  "wordIds": [
   "w2162"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「书记长」。",
  "donor": "书记长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵tɕi⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w2172",
 "wordIds": [
  "w2172"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「算」。",
 "donor": "算",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "suɛn²⁴",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "suan³⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "suã³⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w2174",
  "wordIds": [
   "w2174"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算了」。",
  "donor": "算了",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suɛn²⁴liau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2175",
  "wordIds": [
   "w2175"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算命子」。",
  "donor": "算命子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suɛn²⁴miŋ⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2177",
  "wordIds": [
   "w2177"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「虽然」。",
  "donor": "虽然",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suei⁵⁵zaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2179",
  "wordIds": [
   "w2179"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「顺」。",
  "donor": "顺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sun²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2180",
  "wordIds": [
   "w2180"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「顺坦」。",
  "donor": "顺坦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sun²⁴tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2193",
  "wordIds": [
   "w2193"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「所以」。",
  "donor": "所以",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suɔ⁵⁵ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2226",
  "wordIds": [
   "w2226"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「态度」。",
  "donor": "态度",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰai²⁴tu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2229",
  "wordIds": [
   "w2229"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「滩」。",
  "donor": "滩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2230",
  "wordIds": [
   "w2230"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「趟」。",
  "donor": "趟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2231",
  "wordIds": [
   "w2231"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「探」。",
  "donor": "探",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2232",
  "wordIds": [
   "w2232"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「糖」。",
  "donor": "糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰã²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tʰaŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tʰan²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2233",
  "wordIds": [
   "w2233"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弹」。",
  "donor": "弹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2237",
  "wordIds": [
   "w2237"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「糖食」。",
  "donor": "糖食",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ²¹sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2238",
  "wordIds": [
   "w2238"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「探长」。",
  "donor": "探长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ²⁴tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2239",
  "wordIds": [
   "w2239"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「探子」。",
  "donor": "探子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2243",
  "wordIds": [
   "w2243"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「讨论」。",
  "donor": "讨论",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰau⁵⁵lun²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2245",
  "wordIds": [
   "w2245"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桃子」。",
  "donor": "桃子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰau²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tʰau²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2269",
  "wordIds": [
   "w2269"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「体质」。",
  "donor": "体质",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2270",
  "wordIds": [
   "w2270"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「天」。",
  "donor": "天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2271",
  "wordIds": [
   "w2271"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「甜」。",
  "donor": "甜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiɛn²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tʰian²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2272",
  "wordIds": [
   "w2272"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「田」。",
  "donor": "田",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiɛn²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2275",
  "wordIds": [
   "w2275"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「天气」。",
  "donor": "天气",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiɛn⁵⁵tɕʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2291",
  "wordIds": [
   "w2291"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「通」。",
  "donor": "通",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2292",
  "wordIds": [
   "w2292"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桶」。",
  "donor": "桶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2294",
  "wordIds": [
   "w2294"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜」。",
  "donor": "铜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tʰoŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2306",
  "wordIds": [
   "w2306"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜钱」。",
  "donor": "铜钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ²¹tɕʰiɛn²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tʰoŋ²¹tɕʰian²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2311",
  "wordIds": [
   "w2311"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「通夜」。",
  "donor": "通夜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ⁵⁵jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2323",
  "wordIds": [
   "w2323"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「土蛮子」。",
  "donor": "土蛮子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵⁵maŋ²¹tsɨ²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2328",
  "wordIds": [
   "w2328"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「图形」。",
  "donor": "图形",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu²¹ɕiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2338",
  "wordIds": [
   "w2338"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「退休」。",
  "donor": "退休",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰuei²⁴ɕiu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2346",
  "wordIds": [
   "w2346"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「拖拉机」。",
  "donor": "拖拉机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰuɔ⁵⁵la⁵⁵tɕi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2351",
  "wordIds": [
   "w2351"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「袜子」。",
  "donor": "袜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wa²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "wa³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w2355",
 "wordIds": [
  "w2355"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「万」。",
 "donor": "万",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "wɛn²⁴",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "wan³⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w2361",
  "wordIds": [
   "w2361"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「晚年」。",
  "donor": "晚年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wɛn⁵⁵ȵiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2362",
  "wordIds": [
   "w2362"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「完全」。",
  "donor": "完全",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wɛn²¹tɕʰiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2367",
  "wordIds": [
   "w2367"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伟大」。",
  "donor": "伟大",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wei⁵⁵ta²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2368",
  "wordIds": [
   "w2368"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「卫生」。",
  "donor": "卫生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wei²⁴sɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2408",
  "wordIds": [
   "w2408"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「武艺」。",
  "donor": "武艺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu⁵⁵ȵi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2418",
  "wordIds": [
   "w2418"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「五月」。",
  "donor": "五月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu⁵⁵jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "wu⁵⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2435",
  "wordIds": [
   "w2435"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「习惯」。",
  "donor": "习惯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕi²¹kuɛn²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2443",
  "wordIds": [
   "w2443"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「席上」。",
  "donor": "席上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕi²¹saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2447",
  "wordIds": [
   "w2447"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「下面」。",
  "donor": "下面",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕia²⁴miɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2448",
  "wordIds": [
   "w2448"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「下山」。",
  "donor": "下山",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕia²⁴saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2450",
  "wordIds": [
   "w2450"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鲜」。",
  "donor": "鲜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "ɕian⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2451",
  "wordIds": [
   "w2451"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「先」。",
  "donor": "先",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2455",
  "wordIds": [
   "w2455"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「县」。",
  "donor": "县",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2459",
  "wordIds": [
   "w2459"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「选」。",
  "donor": "选",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2463",
  "wordIds": [
   "w2463"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「先进」。",
  "donor": "先进",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵tɕiŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2466",
  "wordIds": [
   "w2466"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「先生」。",
  "donor": "先生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵sɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2467",
  "wordIds": [
   "w2467"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「闲事」。",
  "donor": "闲事",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²¹sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2470",
  "wordIds": [
   "w2470"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「县长」。",
  "donor": "县长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2478",
  "wordIds": [
   "w2478"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小路」。",
  "donor": "小路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵¹lu²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2479",
  "wordIds": [
   "w2479"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小时」。",
  "donor": "小时",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵⁵sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2508",
  "wordIds": [
   "w2508"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「新」。",
  "donor": "新",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2509",
  "wordIds": [
   "w2509"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「心」。",
  "donor": "心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2511",
  "wordIds": [
   "w2511"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「信」。",
  "donor": "信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2515",
  "wordIds": [
   "w2515"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「幸福」。",
  "donor": "幸福",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ²⁴xu²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "ɕin³⁵xu²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "ɕĩ³⁵xu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2516",
  "wordIds": [
   "w2516"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「行了」。",
  "donor": "行了",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ²¹liau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2517",
  "wordIds": [
   "w2517"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「新年」。",
  "donor": "新年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ⁵⁵ȵiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2519",
  "wordIds": [
   "w2519"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「休息」。",
  "donor": "休息",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiu⁵⁵ɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2523",
  "wordIds": [
   "w2523"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铅笔」。",
  "donor": "铅笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɛn²¹pi²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2524",
  "wordIds": [
   "w2524"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「圆灯」。",
  "donor": "圆灯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɛn²¹tɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2538",
  "wordIds": [
   "w2538"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「腰间」。",
  "donor": "腰间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jau⁵⁵kaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2559",
  "wordIds": [
   "w2559"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「越更」。",
  "donor": "越更",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɤ²⁴kɜŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2570",
  "wordIds": [
   "w2570"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「野猪」。",
  "donor": "野猪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɤ⁵⁵tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2580",
  "wordIds": [
   "w2580"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「以后」。",
  "donor": "以后",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji⁵⁵xou²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2581",
  "wordIds": [
   "w2581"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「意见」。",
  "donor": "意见",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2582",
  "wordIds": [
   "w2582"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「已经」。",
  "donor": "已经",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji⁵⁵tɕĩ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "ji⁵⁵tɕiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2589",
  "wordIds": [
   "w2589"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「依然」。",
  "donor": "依然",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji⁵⁵zaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2591",
  "wordIds": [
   "w2591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「意思」。",
  "donor": "意思",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2593",
  "wordIds": [
   "w2593"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一下」。",
  "donor": "一下",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴ɕia⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2594",
  "wordIds": [
   "w2594"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一些」。",
  "donor": "一些",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²¹ɕiɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2596",
  "wordIds": [
   "w2596"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一直」。",
  "donor": "一直",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2597",
  "wordIds": [
   "w2597"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「赢」。",
  "donor": "赢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "jiŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "jin²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2598",
  "wordIds": [
   "w2598"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「运动」。",
  "donor": "运动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiŋ²⁴tɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2599",
  "wordIds": [
   "w2599"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「应该」。",
  "donor": "应该",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiŋ²⁴kai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2602",
  "wordIds": [
   "w2602"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「因为」。",
  "donor": "因为",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiŋ⁵⁵wei²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2603",
  "wordIds": [
   "w2603"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「印子」。",
  "donor": "印子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiŋ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2608",
  "wordIds": [
   "w2608"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「优点」。",
  "donor": "优点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jou⁵⁵tiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2610",
  "wordIds": [
   "w2610"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「有心」。",
  "donor": "有心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jou⁵⁵ɕiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2629",
  "wordIds": [
   "w2629"
  ],
  "kind": "借词来源",
  "text": "新借自汉语「寨子」，其中「寨」指村庄。",
  "donor": "寨子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsai²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2630",
  "wordIds": [
   "w2630"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「丈」。",
  "donor": "丈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2631",
  "wordIds": [
   "w2631"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「张」。",
  "donor": "张",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2632",
  "wordIds": [
   "w2632"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帐」。",
  "donor": "帐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2633",
  "wordIds": [
   "w2633"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「战」。",
  "donor": "战",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2635",
  "wordIds": [
   "w2635"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「战功」。",
  "donor": "战功",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ²⁴kɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2636",
  "wordIds": [
   "w2636"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「长进」。",
  "donor": "长进",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵¹tɕiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2642",
  "wordIds": [
   "w2642"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「照顾」。",
  "donor": "照顾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau²⁴ku⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2659",
  "wordIds": [
   "w2659"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「这个」。",
  "donor": "这个",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɤ²⁴kuɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2665",
  "wordIds": [
   "w2665"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正」。",
  "donor": "正",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2666",
  "wordIds": [
   "w2666"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「镇」。",
  "donor": "镇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2669",
  "wordIds": [
   "w2669"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「真的」。",
  "donor": "真的",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵ti⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2671",
  "wordIds": [
   "w2671"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「整风」。",
  "donor": "整风",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵xɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2672",
  "wordIds": [
   "w2672"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政府」。",
  "donor": "政府",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2674",
  "wordIds": [
   "w2674"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「争取」。",
  "donor": "争取",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵tɕʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2677",
  "wordIds": [
   "w2677"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正式」。",
  "donor": "正式",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴sɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2678",
  "wordIds": [
   "w2678"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政协」。",
  "donor": "政协",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴ɕiɛ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2679",
  "wordIds": [
   "w2679"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正月」。",
  "donor": "正月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2680",
  "wordIds": [
   "w2680"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正在」。",
  "donor": "正在",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴tsai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2681",
  "wordIds": [
   "w2681"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「真正」。",
  "donor": "真正",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ⁵⁵tsɜŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2682",
  "wordIds": [
   "w2682"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政治」。",
  "donor": "政治",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2701",
  "wordIds": [
   "w2701"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「子弹」。",
  "donor": "子弹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ⁵⁵taŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2704",
  "wordIds": [
   "w2704"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「之后」。",
  "donor": "之后",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ⁵⁵xou²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2709",
  "wordIds": [
   "w2709"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「资料」。",
  "donor": "资料",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ⁵⁵liau²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2711",
  "wordIds": [
   "w2711"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「侄女子」。",
  "donor": "侄女子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ²⁴ȵi⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2718",
  "wordIds": [
   "w2718"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「字音」。",
  "donor": "字音",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ²⁴jiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2719",
  "wordIds": [
   "w2719"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「只有」。",
  "donor": "只有",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ²⁴jou⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2720",
  "wordIds": [
   "w2720"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「自由」。",
  "donor": "自由",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ²⁴jou²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2721",
  "wordIds": [
   "w2721"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「纸张纸薄」。",
  "donor": "纸张纸薄",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ⁵⁵tsaŋ⁵⁵tsɨ⁵⁵pɔ²¹",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2723",
  "wordIds": [
   "w2723"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「自治」。",
  "donor": "自治",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɨ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2727",
  "wordIds": [
   "w2727"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「重」。",
  "donor": "重",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2730",
  "wordIds": [
   "w2730"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「中间」。",
  "donor": "中间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵kaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2731",
  "wordIds": [
   "w2731"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「总共」。",
  "donor": "总共",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵kɔŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2733",
  "wordIds": [
   "w2733"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「总理」。",
  "donor": "总理",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2734",
  "wordIds": [
   "w2734"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「总路线」。",
  "donor": "总路线",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵lu²⁴ɕiɛn²⁴",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2735",
  "wordIds": [
   "w2735"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「终于」。",
  "donor": "终于",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵ji²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2738",
  "wordIds": [
   "w2738"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「做工」。",
  "donor": "做工",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsou²⁴kɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2739",
  "wordIds": [
   "w2739"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「州长」。",
  "donor": "州长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsou⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2742",
  "wordIds": [
   "w2742"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「主人家」。",
  "donor": "主人家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵zɜŋ²¹ka²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2743",
  "wordIds": [
   "w2743"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「主席」。",
  "donor": "主席",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵ɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2744",
  "wordIds": [
   "w2744"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「主意」。",
  "donor": "主意",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵ji²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2745",
  "wordIds": [
   "w2745"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「注意」。",
  "donor": "注意",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu²⁴ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2746",
  "wordIds": [
   "w2746"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「组长」。",
  "donor": "组长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵¹tsaŋ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-w2749",
 "wordIds": [
  "w2749"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「砖」。",
 "donor": "砖",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tsuã⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tsuɛn⁵⁵",
   "span": [
    1,
    1
   ]
  },
  {
   "ipa": "tsuan⁵⁵",
   "span": [
    1,
    1
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-w2752",
  "wordIds": [
   "w2752"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「专门」。",
  "donor": "专门",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuɛn⁵⁵mɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2753",
  "wordIds": [
   "w2753"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「转转」。",
  "donor": "转转",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuɛn²⁴tsuɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2755",
  "wordIds": [
   "w2755"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「最好」。",
  "donor": "最好",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuei²⁴xau⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2756",
  "wordIds": [
   "w2756"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「最后」。",
  "donor": "最后",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuei²⁴xou²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w2771",
  "wordIds": [
   "w2771"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桌子」。",
  "donor": "桌子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuɔ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w3073",
  "wordIds": [
   "w3073"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「包谷」。",
  "donor": "包谷",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵ku⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w5234",
  "wordIds": [
   "w5234"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算命」。",
  "donor": "算命",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suɛn²⁴miŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w5688",
  "wordIds": [
   "w5688"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一下」。",
  "donor": "一下",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴ɕia⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w5744",
  "wordIds": [
   "w5744"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-w5859",
  "wordIds": [
   "w5859"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsua⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288736",
  "wordIds": [
   "stedt-rn-288736"
  ],
  "kind": "借词来源",
  "text": "/si³⁵xuei⁵⁵/ 可能借自西南官话「石灰」。",
  "donor": "石灰",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si³⁵xuei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288921",
  "wordIds": [
   "stedt-rn-288921"
  ],
  "kind": "借词来源",
  "text": "/tɕiau³⁵jiu³⁵/ 可能借自西南官话「教育」。",
  "donor": "教育",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiau³⁵jiu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43497",
  "wordIds": [
   "stedt-rn-43497"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「旁边」。",
  "donor": "旁边",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "bã²¹ piã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289776",
  "wordIds": [
   "stedt-rn-289776"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "bã³³tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289777",
  "wordIds": [
   "stedt-rn-289777"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「瓶子」。",
  "donor": "瓶子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "bĩ³³tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289610",
  "wordIds": [
   "stedt-rn-289610"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「部长」。",
  "donor": "部长",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "bu³⁵tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-453555",
  "wordIds": [
   "stedt-rn-453555"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「草鱼」。",
  "donor": "草鱼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵¹ji²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-127407",
  "wordIds": [
   "stedt-rn-127407"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「痰」。",
  "donor": "痰",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-454083",
  "wordIds": [
   "stedt-rn-454083"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打米机」。",
  "donor": "打米机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵¹mi⁵¹tɕi⁵¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289517",
  "wordIds": [
   "stedt-rn-289517"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「田鸡」。",
  "donor": "田鸡",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "diã¹³tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-455115",
  "wordIds": [
   "stedt-rn-455115"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洞」。",
  "donor": "洞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289422",
  "wordIds": [
   "stedt-rn-289422"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「铜」。",
  "donor": "铜",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289615",
  "wordIds": [
   "stedt-rn-289615"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「同志」。",
  "donor": "同志",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dõ¹³tsi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289873",
  "wordIds": [
   "stedt-rn-289873"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「自由」。",
  "donor": "自由",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dzi¹³jiu̵³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289826",
  "wordIds": [
   "stedt-rn-289826"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「旗子」。",
  "donor": "旗子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dʑi²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289617",
  "wordIds": [
   "stedt-rn-289617"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「群众」。",
  "donor": "群众",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dʑỹ²¹tsõ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290129",
  "wordIds": [
   "stedt-rn-290129"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「方」。",
  "donor": "方",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290226",
  "wordIds": [
   "stedt-rn-290226"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「反动」。",
  "donor": "反动",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fã³³tõ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290118",
  "wordIds": [
   "stedt-rn-290118"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「反对」。",
  "donor": "反对",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fã⁵⁵tuei¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290102",
  "wordIds": [
   "stedt-rn-290102"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「发展」。",
  "donor": "发展",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fua¹³tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43569",
  "wordIds": [
   "stedt-rn-43569"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「肥料」。",
  "donor": "肥料",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fuei²¹ liaɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289560",
  "wordIds": [
   "stedt-rn-289560"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「葵花」。",
  "donor": "葵花",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "gu̵¹³h̄ua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-366853",
  "wordIds": [
   "stedt-rn-366853"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洋芋」。",
  "donor": "洋芋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jan²¹ji³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-205095",
  "wordIds": [
   "stedt-rn-205095"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铅笔」。",
  "donor": "铅笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jian²¹pi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-372691",
  "wordIds": [
   "stedt-rn-372691"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洋火」。",
  "donor": "洋火",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jian²¹xo²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-380892",
  "wordIds": [
   "stedt-rn-380892"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「样子」。",
  "donor": "样子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jian³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-191274",
  "wordIds": [
   "stedt-rn-191274"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「秧子」。",
  "donor": "秧子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jian⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288613",
  "wordIds": [
   "stedt-rn-288613"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洋芋」。",
  "donor": "洋芋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiã²¹ji³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288878",
  "wordIds": [
   "stedt-rn-288878"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铅笔」。",
  "donor": "铅笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiã²¹pi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288856",
  "wordIds": [
   "stedt-rn-288856"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洋火」。",
  "donor": "洋火",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiã²¹xo²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289501",
  "wordIds": [
   "stedt-rn-289501"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「鸭子」。",
  "donor": "鸭子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jia⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-361297",
  "wordIds": [
   "stedt-rn-361297"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「野猪」。",
  "donor": "野猪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jie⁵⁵tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-427465",
  "wordIds": [
   "stedt-rn-427465"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「阴」。",
  "donor": "阴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289760",
  "wordIds": [
   "stedt-rn-289760"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「钥匙」。",
  "donor": "钥匙",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jio²¹si²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289859",
  "wordIds": [
   "stedt-rn-289859"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「优点」。",
  "donor": "优点",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiu̵³³tiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-231105",
  "wordIds": [
   "stedt-rn-231105"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一定」。",
  "donor": "一定",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²¹tən³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290006",
  "wordIds": [
   "stedt-rn-290006"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「赢」。",
  "donor": "赢",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290305",
  "wordIds": [
   "stedt-rn-290305"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「已经」。",
  "donor": "已经",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji³³tɕĩ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-228300",
  "wordIds": [
   "stedt-rn-228300"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「一半」。",
  "donor": "一半",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji³⁵pan⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288924",
  "wordIds": [
   "stedt-rn-288924"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「运动」。",
  "donor": "运动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ³⁵tũ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288939",
  "wordIds": [
   "stedt-rn-288939"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「意见」。",
  "donor": "意见",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji³⁵tɕiã³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290300",
  "wordIds": [
   "stedt-rn-290300"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「一定」。",
  "donor": "一定",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji¹³dẽ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289866",
  "wordIds": [
   "stedt-rn-289866"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「意见」。",
  "donor": "意见",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji¹³tɕiã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43575",
  "wordIds": [
   "stedt-rn-43575"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「影子」。",
  "donor": "影子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ⁵⁵ tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43574",
  "wordIds": [
   "stedt-rn-43574"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「影子」。",
  "donor": "影子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ⁵⁵ tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-431784",
  "wordIds": [
   "stedt-rn-431784"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「拥抱」。",
  "donor": "拥抱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "joŋ⁵³pau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289695",
  "wordIds": [
   "stedt-rn-289695"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「戒指」。",
  "donor": "戒指",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai¹³tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-412027",
  "wordIds": [
   "stedt-rn-412027"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敢」。",
  "donor": "敢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kan³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-390151",
  "wordIds": [
   "stedt-rn-390151"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「间」。",
  "donor": "间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-365472",
  "wordIds": [
   "stedt-rn-365472"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「甘蔗」。",
  "donor": "甘蔗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kan⁵⁵tsa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-402264",
  "wordIds": [
   "stedt-rn-402264"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「高兴」。",
  "donor": "高兴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kau⁵⁵ɕin³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-127409",
  "wordIds": [
   "stedt-rn-127409"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「肝」。",
  "donor": "肝",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289424",
  "wordIds": [
   "stedt-rn-289424"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「钢」。",
  "donor": "钢",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288675",
  "wordIds": [
   "stedt-rn-288675"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「干部」。",
  "donor": "干部",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã³⁵pu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289616",
  "wordIds": [
   "stedt-rn-289616"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「干部」。",
  "donor": "干部",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kã¹³pu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289586",
  "wordIds": [
   "stedt-rn-289586"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「根」。",
  "donor": "根",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kẽ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-220446",
  "wordIds": [
   "stedt-rn-220446"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「开始」。",
  "donor": "开始",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰai⁵⁵si²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288666",
  "wordIds": [
   "stedt-rn-288666"
  ],
  "kind": "借词来源",
  "text": "/mu³⁵tɕiã³⁵/ 可能借自西南官话「木匠」。",
  "donor": "木匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³⁵tɕiã³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289503",
  "wordIds": [
   "stedt-rn-289503"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「鸽子」。",
  "donor": "鸽子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ko²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289868",
  "wordIds": [
   "stedt-rn-289868"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「工厂」。",
  "donor": "工厂",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ³³tsʰã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289839",
  "wordIds": [
   "stedt-rn-289839"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「共产党」。",
  "donor": "共产党",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ¹³tsʰã⁵⁵tã⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289843",
  "wordIds": [
   "stedt-rn-289843"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「共产主义」。",
  "donor": "共产主义",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ¹³tsʰã⁵⁵tsu⁵⁵ni¹³",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289840",
  "wordIds": [
   "stedt-rn-289840"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「共青团」。",
  "donor": "共青团",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ¹³tɕʰĩ³³duã³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-204279",
  "wordIds": [
   "stedt-rn-204279"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「公路」。",
  "donor": "公路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "koŋ⁵⁵lu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-204942",
  "wordIds": [
   "stedt-rn-204942"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工资」。",
  "donor": "工资",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "koŋ⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-220497",
  "wordIds": [
   "stedt-rn-220497"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「管理」。",
  "donor": "管理",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuan³⁵li⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-413062",
  "wordIds": [
   "stedt-rn-413062"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「管」。",
  "donor": "管",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290217",
  "wordIds": [
   "stedt-rn-290217"
  ],
  "kind": "借词来源",
  "text": "/kuã³³mĩ²¹/ 可能借自西南官话或湘语「光明」。",
  "donor": "光明",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuã³³mĩ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289302",
  "wordIds": [
   "stedt-rn-289302"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「光荣」。",
  "donor": "光荣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuã⁵⁵jĩ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289301",
  "wordIds": [
   "stedt-rn-289301"
  ],
  "kind": "借词来源",
  "text": "/kuã⁵⁵mĩ²¹/ 可能借自西南官话「光明」。",
  "donor": "光明",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuã⁵⁵mĩ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-378540",
  "wordIds": [
   "stedt-rn-378540"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「故事」。",
  "donor": "故事",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku³⁵si⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288912",
  "wordIds": [
   "stedt-rn-288912"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「共产党」。",
  "donor": "共产党",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ³⁵tsʰã⁵⁵tã⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288916",
  "wordIds": [
   "stedt-rn-288916"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「共产主义」。",
  "donor": "共产主义",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ³⁵tsʰã⁵⁵tsu⁵⁵ni³⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288809",
  "wordIds": [
   "stedt-rn-288809"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弓」。",
  "donor": "弓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288941",
  "wordIds": [
   "stedt-rn-288941"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工厂」。",
  "donor": "工厂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ⁵⁵tsʰã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-454186",
  "wordIds": [
   "stedt-rn-454186"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「栏杆」。",
  "donor": "栏杆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ²¹kaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-381307",
  "wordIds": [
   "stedt-rn-381307"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「南」。",
  "donor": "南",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lan²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-402052",
  "wordIds": [
   "stedt-rn-402052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「懒」。",
  "donor": "懒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lan²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-209838",
  "wordIds": [
   "stedt-rn-209838"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「劳动」。",
  "donor": "劳动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau²¹toŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-455009",
  "wordIds": [
   "stedt-rn-455009"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「那边」。",
  "donor": "那边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la²⁴piɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288492",
  "wordIds": [
   "stedt-rn-288492"
  ],
  "kind": "借词来源",
  "text": "/lã²¹piã⁵⁵/ 可能借自西南官话「南边」。",
  "donor": "南边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lã²¹piã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289791",
  "wordIds": [
   "stedt-rn-289791"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「蜡烛」。",
  "donor": "蜡烛",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la²¹tsu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288855",
  "wordIds": [
   "stedt-rn-288855"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜡烛」。",
  "donor": "蜡烛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la³⁵tsu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289329",
  "wordIds": [
   "stedt-rn-289329"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「零」。",
  "donor": "零",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lẽ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290245",
  "wordIds": [
   "stedt-rn-290245"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「零」。",
  "donor": "零",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lẽ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289259",
  "wordIds": [
   "stedt-rn-289259"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「嫩」。",
  "donor": "嫩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lẽ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-200913",
  "wordIds": [
   "stedt-rn-200913"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「镰刀」。",
  "donor": "镰刀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lian²¹tau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288733",
  "wordIds": [
   "stedt-rn-288733"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梁」。",
  "donor": "梁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289285",
  "wordIds": [
   "stedt-rn-289285"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「凉快」。",
  "donor": "凉快",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liã²¹kʰuai³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289672",
  "wordIds": [
   "stedt-rn-289672"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「梁」。",
  "donor": "梁",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289577",
  "wordIds": [
   "stedt-rn-289577"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「李子」。",
  "donor": "李子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li³³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288616",
  "wordIds": [
   "stedt-rn-288616"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「落花生」。",
  "donor": "落花生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo²¹xua²¹sẽ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-367263",
  "wordIds": [
   "stedt-rn-367263"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「落花生」。",
  "donor": "落花生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo²¹xua²¹sən⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289557",
  "wordIds": [
   "stedt-rn-289557"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「落花生」。",
  "donor": "落花生",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo¹³h̄ua³³sẽ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289758",
  "wordIds": [
   "stedt-rn-289758"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「箩筐」。",
  "donor": "箩筐",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo¹³kʰuã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-195813",
  "wordIds": [
   "stedt-rn-195813"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「农民」。",
  "donor": "农民",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "loŋ²¹min²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-419673",
  "wordIds": [
   "stedt-rn-419673"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「聋」。",
  "donor": "聋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "loŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184134",
  "wordIds": [
   "stedt-rn-184134"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「六月」。",
  "donor": "六月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-228096",
  "wordIds": [
   "stedt-rn-228096"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「零」。",
  "donor": "零",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lən³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-198873",
  "wordIds": [
   "stedt-rn-198873"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帽子」。",
  "donor": "帽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289262",
  "wordIds": [
   "stedt-rn-289262"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻利」。",
  "donor": "麻利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma²¹li³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289510",
  "wordIds": [
   "stedt-rn-289510"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「麻雀」。",
  "donor": "麻雀",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³tɕʰio²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289540",
  "wordIds": [
   "stedt-rn-289540"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「蚂蟥」。",
  "donor": "蚂蟥",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³wã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-368616",
  "wordIds": [
   "stedt-rn-368616"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马食」。",
  "donor": "马食",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵³si²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-375236",
  "wordIds": [
   "stedt-rn-375236"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马鞍子」。",
  "donor": "马鞍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵³ŋan⁵⁵tsi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289251",
  "wordIds": [
   "stedt-rn-289251"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「满」。",
  "donor": "满",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288813",
  "wordIds": [
   "stedt-rn-288813"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马鞭子」。",
  "donor": "马鞭子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵⁵piã⁵⁵tsi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288814",
  "wordIds": [
   "stedt-rn-288814"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马鞍子」。",
  "donor": "马鞍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵⁵ŋã⁵⁵tsi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289561",
  "wordIds": [
   "stedt-rn-289561"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「棉花」。",
  "donor": "棉花",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³h̄ua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-359381",
  "wordIds": [
   "stedt-rn-359381"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绵羊」。",
  "donor": "绵羊",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mian²¹jian²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-200556",
  "wordIds": [
   "stedt-rn-200556"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「面条」。",
  "donor": "面条",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mian³⁵tʰiau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-205452",
  "wordIds": [
   "stedt-rn-205452"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「民歌」。",
  "donor": "民歌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "min²¹ko³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-206370",
  "wordIds": [
   "stedt-rn-206370"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名字」。",
  "donor": "名字",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "min²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288908",
  "wordIds": [
   "stedt-rn-288908"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名字」。",
  "donor": "名字",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mĩ²¹tsi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289872",
  "wordIds": [
   "stedt-rn-289872"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「民主」。",
  "donor": "民主",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mĩ¹³tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289627",
  "wordIds": [
   "stedt-rn-289627"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「模范」。",
  "donor": "模范",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mo³³fã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-354556",
  "wordIds": [
   "stedt-rn-354556"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木匠」。",
  "donor": "木匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu²¹tɕian³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289607",
  "wordIds": [
   "stedt-rn-289607"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「木匠」。",
  "donor": "木匠",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu²¹tɕiã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-205197",
  "wordIds": [
   "stedt-rn-205197"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墨水」。",
  "donor": "墨水",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɯ³⁵sui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289809",
  "wordIds": [
   "stedt-rn-289809"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「银行」。",
  "donor": "银行",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "nĩ²¹h̄ã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288873",
  "wordIds": [
   "stedt-rn-288873"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「银行」。",
  "donor": "银行",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "nĩ²¹xã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-355489",
  "wordIds": [
   "stedt-rn-355489"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「跛子」。",
  "donor": "跛子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-379898",
  "wordIds": [
   "stedt-rn-379898"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「办法」。",
  "donor": "办法",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pan³⁵xua²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pã³⁵xua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-220599",
  "wordIds": [
   "stedt-rn-220599"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「保护」。",
  "donor": "保护",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵xu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290248",
  "wordIds": [
   "stedt-rn-290248"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「半」。",
  "donor": "半",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184236",
  "wordIds": [
   "stedt-rn-184236"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八月」。",
  "donor": "八月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa³⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288839",
  "wordIds": [
   "stedt-rn-288839"
  ],
  "kind": "借词来源",
  "text": "/pʰã²¹tsi²¹/ 可能借自西南官话「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰã²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289857",
  "wordIds": [
   "stedt-rn-289857"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「办法」。",
  "donor": "办法",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pã¹³fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289856",
  "wordIds": [
   "stedt-rn-289856"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「报告」。",
  "donor": "报告",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paɨ¹³kaɨ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289678",
  "wordIds": [
   "stedt-rn-289678"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「板子」。",
  "donor": "板子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pã⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-373468",
  "wordIds": [
   "stedt-rn-373468"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰan²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-422470",
  "wordIds": [
   "stedt-rn-422470"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骗」。",
  "donor": "骗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰian³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289125",
  "wordIds": [
   "stedt-rn-289125"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骗」。",
  "donor": "骗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290041",
  "wordIds": [
   "stedt-rn-290041"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「骗」。",
  "donor": "骗",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-396209",
  "wordIds": [
   "stedt-rn-396209"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「平」。",
  "donor": "平",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰin²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-373571",
  "wordIds": [
   "stedt-rn-373571"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瓶子」。",
  "donor": "瓶子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰin²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-191988",
  "wordIds": [
   "stedt-rn-191988"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「编织」。",
  "donor": "编织",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pian³⁵ tsi⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "pian³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-375691",
  "wordIds": [
   "stedt-rn-375691"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鞭子」。",
  "donor": "鞭子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pian⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289196",
  "wordIds": [
   "stedt-rn-289196"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「表扬」。",
  "donor": "表扬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piau⁵⁵jiã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289752",
  "wordIds": [
   "stedt-rn-289752"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「鞭子」。",
  "donor": "鞭子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piã³³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289178",
  "wordIds": [
   "stedt-rn-289178"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「变」。",
  "donor": "变",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290094",
  "wordIds": [
   "stedt-rn-290094"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「变」。",
  "donor": "变",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290112",
  "wordIds": [
   "stedt-rn-290112"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「表扬」。",
  "donor": "表扬",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piaɨ⁵⁵jiã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289142",
  "wordIds": [
   "stedt-rn-289142"
  ],
  "kind": "借词来源",
  "text": "/pu³⁵si³⁵/ 可能借自西南官话「不是」。",
  "donor": "不是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu³⁵si³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-374979",
  "wordIds": [
   "stedt-rn-374979"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伞」。",
  "donor": "伞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "san³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-183981",
  "wordIds": [
   "stedt-rn-183981"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三月」。",
  "donor": "三月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "san⁵⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-185154",
  "wordIds": [
   "stedt-rn-185154"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三十日」。",
  "donor": "三十日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "san⁵⁵si⁵⁵zi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-204687",
  "wordIds": [
   "stedt-rn-204687"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「商店」。",
  "donor": "商店",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "san⁵⁵tian³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289806",
  "wordIds": [
   "stedt-rn-289806"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「商店」。",
  "donor": "商店",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sã³³dã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288513",
  "wordIds": [
   "stedt-rn-288513"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三月」。",
  "donor": "三月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sã⁵⁵je³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288885",
  "wordIds": [
   "stedt-rn-288885"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「山歌」。",
  "donor": "山歌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sã⁵⁵ko⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-347269",
  "wordIds": [
   "stedt-rn-347269"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「沙子」。",
  "donor": "沙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sa⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43576",
  "wordIds": [
   "stedt-rn-43576"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「神」。",
  "donor": "神",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sẽ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289198",
  "wordIds": [
   "stedt-rn-289198"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胜利」。",
  "donor": "胜利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sẽ³⁵li³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288917",
  "wordIds": [
   "stedt-rn-288917"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「社会主义」。",
  "donor": "社会主义",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "se³⁵xuei³⁵tsu⁵⁵ni³⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289834",
  "wordIds": [
   "stedt-rn-289834"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「姓」。",
  "donor": "姓",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sẽ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290114",
  "wordIds": [
   "stedt-rn-290114"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「胜利」。",
  "donor": "胜利",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sẽ¹³li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289844",
  "wordIds": [
   "stedt-rn-289844"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「社会主义」。",
  "donor": "社会主义",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "se¹³xuei²¹tsu⁵⁵ni¹³",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289209",
  "wordIds": [
   "stedt-rn-289209"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「深」。",
  "donor": "深",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sẽ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-454503",
  "wordIds": [
   "stedt-rn-454503"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柿子」。",
  "donor": "柿子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "si³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288520",
  "wordIds": [
   "stedt-rn-288520"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十月」。",
  "donor": "十月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹je²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184338",
  "wordIds": [
   "stedt-rn-184338"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十月」。",
  "donor": "十月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹jie²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289199",
  "wordIds": [
   "stedt-rn-289199"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「失败」。",
  "donor": "失败",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹pai³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290115",
  "wordIds": [
   "stedt-rn-290115"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「失败」。",
  "donor": "失败",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹pai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-365266",
  "wordIds": [
   "stedt-rn-365266"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柿子」。",
  "donor": "柿子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289854",
  "wordIds": [
   "stedt-rn-289854"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「思想」。",
  "donor": "思想",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si³³ɕiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288514",
  "wordIds": [
   "stedt-rn-288514"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「四月」。",
  "donor": "四月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si³⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184032",
  "wordIds": [
   "stedt-rn-184032"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「四月」。",
  "donor": "四月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si³⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289833",
  "wordIds": [
   "stedt-rn-289833"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「事情」。",
  "donor": "事情",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si¹³tɕĩ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184389",
  "wordIds": [
   "stedt-rn-184389"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十一月」。",
  "donor": "十一月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si⁵⁵ji⁵⁵jie⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184950",
  "wordIds": [
   "stedt-rn-184950"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十一日」。",
  "donor": "十一日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si⁵⁵ji⁵⁵zi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-185052",
  "wordIds": [
   "stedt-rn-185052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十六日」。",
  "donor": "十六日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si⁵⁵lu³⁵zi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290113",
  "wordIds": [
   "stedt-rn-290113"
  ],
  "kind": "借词来源",
  "text": "/kai⁵⁵fuã¹³/ 可能借自西南官话或湘语「解放」。",
  "donor": "解放",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵fuã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-185001",
  "wordIds": [
   "stedt-rn-185001"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十五日」。",
  "donor": "十五日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si⁵⁵wu⁵⁵zi²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288927",
  "wordIds": [
   "stedt-rn-288927"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「思想」。",
  "donor": "思想",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "si⁵⁵ɕiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289698",
  "wordIds": [
   "stedt-rn-289698"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「蓑衣」。",
  "donor": "蓑衣",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "so³³ji³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290196",
  "wordIds": [
   "stedt-rn-290196"
  ],
  "kind": "借词来源",
  "text": "/sõ³³/ 可能借自西南官话或湘语「松」。",
  "donor": "松",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288922",
  "wordIds": [
   "stedt-rn-288922"
  ],
  "kind": "借词来源",
  "text": "/wuei³⁵sẽ⁵⁵/ 可能借自西南官话「卫生」。",
  "donor": "卫生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuei³⁵sẽ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-225240",
  "wordIds": [
   "stedt-rn-225240"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「酸」。",
  "donor": "酸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289402",
  "wordIds": [
   "stedt-rn-289402"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「霜」。",
  "donor": "霜",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-203514",
  "wordIds": [
   "stedt-rn-203514"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「刷子」。",
  "donor": "刷子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sua⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288555",
  "wordIds": [
   "stedt-rn-288555"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水獭」。",
  "donor": "水獭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵⁵tʰa²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289280",
  "wordIds": [
   "stedt-rn-289280"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「松」。",
  "donor": "松",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sũ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289612",
  "wordIds": [
   "stedt-rn-289612"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「书记」。",
  "donor": "书记",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288671",
  "wordIds": [
   "stedt-rn-288671"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「书记」。",
  "donor": "书记",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵tɕi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289626",
  "wordIds": [
   "stedt-rn-289626"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「代表」。",
  "donor": "代表",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tai³⁵piaɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-365926",
  "wordIds": [
   "stedt-rn-365926"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「稻草」。",
  "donor": "稻草",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³⁵tsʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-127410",
  "wordIds": [
   "stedt-rn-127410"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「胆」。",
  "donor": "胆",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-362419",
  "wordIds": [
   "stedt-rn-362419"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大雁」。",
  "donor": "大雁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³⁵ŋan³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289917",
  "wordIds": [
   "stedt-rn-289917"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「打扮」。",
  "donor": "打扮",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵pã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288934",
  "wordIds": [
   "stedt-rn-288934"
  ],
  "kind": "借词来源",
  "text": "/tsʰo³⁵wu³⁵/ 可能借自西南官话「错误」。",
  "donor": "错误",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰo³⁵wu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288933",
  "wordIds": [
   "stedt-rn-288933"
  ],
  "kind": "借词来源",
  "text": "/tɕʰe²¹tiã⁵⁵/ 可能借自西南官话「缺点」。",
  "donor": "缺点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰe²¹tiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288936",
  "wordIds": [
   "stedt-rn-288936"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「态度」。",
  "donor": "态度",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰai³⁵tu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289863",
  "wordIds": [
   "stedt-rn-289863"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「态度」。",
  "donor": "态度",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰai¹³tu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-348052",
  "wordIds": [
   "stedt-rn-348052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「炭」。",
  "donor": "炭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰan³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-368144",
  "wordIds": [
   "stedt-rn-368144"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「汤」。",
  "donor": "汤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289715",
  "wordIds": [
   "stedt-rn-289715"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「汤」。",
  "donor": "汤",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-427847",
  "wordIds": [
   "stedt-rn-427847"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「跳舞」。",
  "donor": "跳舞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiau³⁵wu⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288831",
  "wordIds": [
   "stedt-rn-288831"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「挑桶」。",
  "donor": "挑桶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiau⁵⁵tʰũ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289287",
  "wordIds": [
   "stedt-rn-289287"
  ],
  "kind": "借词来源",
  "text": "/tʰiã²¹/ 可能借自西南官话「甜」。",
  "donor": "甜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290009",
  "wordIds": [
   "stedt-rn-290009"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「跳舞」。",
  "donor": "跳舞",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiaɨ¹³wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-204228",
  "wordIds": [
   "stedt-rn-204228"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铁路」。",
  "donor": "铁路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰie²¹lu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289782",
  "wordIds": [
   "stedt-rn-289782"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「梯子」。",
  "donor": "梯子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰi³³tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289487",
  "wordIds": [
   "stedt-rn-289487"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「兔子」。",
  "donor": "兔子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu²¹tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288871",
  "wordIds": [
   "stedt-rn-288871"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜钱」。",
  "donor": "铜钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰũ²¹tɕʰiã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289824",
  "wordIds": [
   "stedt-rn-289824"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「电影」。",
  "donor": "电影",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã²¹jĩ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43565",
  "wordIds": [
   "stedt-rn-43565"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「癫子」。",
  "donor": "癫子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã³³ tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288897",
  "wordIds": [
   "stedt-rn-288897"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电影」。",
  "donor": "电影",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã³⁵jĩ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288852",
  "wordIds": [
   "stedt-rn-288852"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电话」。",
  "donor": "电话",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã³⁵xua³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289788",
  "wordIds": [
   "stedt-rn-289788"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「电话」。",
  "donor": "电话",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã¹³h̄ua⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289943",
  "wordIds": [
   "stedt-rn-289943"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「点」。",
  "donor": "点",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43422",
  "wordIds": [
   "stedt-rn-43422"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「癫子」。",
  "donor": "癫子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã⁵⁵ tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-409610",
  "wordIds": [
   "stedt-rn-409610"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉」。",
  "donor": "钉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-205809",
  "wordIds": [
   "stedt-rn-205809"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「笛子」。",
  "donor": "笛子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²¹tsi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-355180",
  "wordIds": [
   "stedt-rn-355180"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敌人」。",
  "donor": "敌人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²¹zən²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-195150",
  "wordIds": [
   "stedt-rn-195150"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敌人」。",
  "donor": "敌人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²¹zən²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-228249",
  "wordIds": [
   "stedt-rn-228249"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第八」。",
  "donor": "第八",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³¹pa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290246",
  "wordIds": [
   "stedt-rn-290246"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「第一」。",
  "donor": "第一",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³⁵ji³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-228198",
  "wordIds": [
   "stedt-rn-228198"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第五」。",
  "donor": "第五",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³⁵wu⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290247",
  "wordIds": [
   "stedt-rn-290247"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「第五」。",
  "donor": "第五",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³⁵wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289331",
  "wordIds": [
   "stedt-rn-289331"
  ],
  "kind": "借词来源",
  "text": "/ti³⁵wu⁵⁵/ 可能借自西南官话「第五」。",
  "donor": "第五",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³⁵wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289450",
  "wordIds": [
   "stedt-rn-289450"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「冬」。",
  "donor": "冬",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-381256",
  "wordIds": [
   "stedt-rn-381256"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「东」。",
  "donor": "东",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "toŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43354",
  "wordIds": [
   "stedt-rn-43354"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵ tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-361042",
  "wordIds": [
   "stedt-rn-361042"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-200046",
  "wordIds": [
   "stedt-rn-200046"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「早饭」。",
  "donor": "早饭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵xuan³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43501",
  "wordIds": [
   "stedt-rn-43501"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaɨ⁵⁵ tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289864",
  "wordIds": [
   "stedt-rn-289864"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「经验」。",
  "donor": "经验",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ³³niã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289304",
  "wordIds": [
   "stedt-rn-289304"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正确」。",
  "donor": "正确",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ³⁵kʰo²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288925",
  "wordIds": [
   "stedt-rn-288925"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政策」。",
  "donor": "政策",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ³⁵tsʰe²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288918",
  "wordIds": [
   "stedt-rn-288918"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政治」。",
  "donor": "政治",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ³⁵tsi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290220",
  "wordIds": [
   "stedt-rn-290220"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「正确」。",
  "donor": "正确",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ³⁵tɕʰio²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290148",
  "wordIds": [
   "stedt-rn-290148"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「正」。",
  "donor": "正",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289838",
  "wordIds": [
   "stedt-rn-289838"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「政府」。",
  "donor": "政府",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ¹³fu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289852",
  "wordIds": [
   "stedt-rn-289852"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「政策」。",
  "donor": "政策",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ¹³tsʰe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289845",
  "wordIds": [
   "stedt-rn-289845"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「政治」。",
  "donor": "政治",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ¹³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288511",
  "wordIds": [
   "stedt-rn-288511"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正月」。",
  "donor": "正月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ⁵⁵je⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289772",
  "wordIds": [
   "stedt-rn-289772"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「砧板」。",
  "donor": "砧板",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsẽ⁵⁵pã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288932",
  "wordIds": [
   "stedt-rn-288932"
  ],
  "kind": "借词来源",
  "text": "/jiu⁵⁵tiã⁵⁵/ 可能借自西南官话「优点」。",
  "donor": "优点",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jiu⁵⁵tiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-198618",
  "wordIds": [
   "stedt-rn-198618"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「仓库」。",
  "donor": "仓库",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰan⁵⁵kʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288741",
  "wordIds": [
   "stedt-rn-288741"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「城」。",
  "donor": "城",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰẽ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-stedt-rn-289801",
 "wordIds": [
  "stedt-rn-289801"
 ],
 "kind": "借词来源",
 "text": "可能借自湘语「车子」。",
 "donor": "车子",
 "donorVariety": "湘语",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tsʰe³³tsi²¹",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "ma-car-dragonfly-2026-10-23"
},
 {
  "id": "chinese-loan-stedt-rn-289345",
  "wordIds": [
   "stedt-rn-289345"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「寸」。",
  "donor": "寸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰẽ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288865",
  "wordIds": [
   "stedt-rn-288865"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「车子」。",
  "donor": "车子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰe⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-204381",
  "wordIds": [
   "stedt-rn-204381"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「车子」。",
  "donor": "车子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰie³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288920",
  "wordIds": [
   "stedt-rn-288920"
  ],
  "kind": "借词来源",
  "text": "/wẽ²¹xua³⁵/ 可能借自西南官话「文化」。",
  "donor": "文化",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wẽ²¹xua³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-199842",
  "wordIds": [
   "stedt-rn-199842"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绸子」。",
  "donor": "绸子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰou²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-226056",
  "wordIds": [
   "stedt-rn-226056"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「错误」。",
  "donor": "错误",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰo³⁵wu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289861",
  "wordIds": [
   "stedt-rn-289861"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「错误」。",
  "donor": "错误",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰo¹³wu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289674",
  "wordIds": [
   "stedt-rn-289674"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「窗户」。",
  "donor": "窗户",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuã³³fu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288506",
  "wordIds": [
   "stedt-rn-288506"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「春」。",
  "donor": "春",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuẽ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289470",
  "wordIds": [
   "stedt-rn-289470"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「初一」。",
  "donor": "初一",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu³³ji²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289472",
  "wordIds": [
   "stedt-rn-289472"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「初三」。",
  "donor": "初三",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu³³sã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288529",
  "wordIds": [
   "stedt-rn-288529"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初一」。",
  "donor": "初一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵ji³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-384635",
  "wordIds": [
   "stedt-rn-384635"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初一」。",
  "donor": "初一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184797",
  "wordIds": [
   "stedt-rn-184797"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初一」。",
  "donor": "初一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184848",
  "wordIds": [
   "stedt-rn-184848"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初三」。",
  "donor": "初三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵san⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tsʰu⁵⁵sã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-357174",
  "wordIds": [
   "stedt-rn-357174"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「侄子」。",
  "donor": "侄子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-197496",
  "wordIds": [
   "stedt-rn-197496"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「侄子」。",
  "donor": "侄子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi³¹tsi³¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288946",
  "wordIds": [
   "stedt-rn-288946"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「自由」。",
  "donor": "自由",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi³⁵jiu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288725",
  "wordIds": [
   "stedt-rn-288725"
  ],
  "kind": "借词来源",
  "text": "/tsi³⁵ni⁵⁵tsi⁵⁵/ 可能借自西南官话「侄女子」。",
  "donor": "侄女子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi³⁵ni⁵⁵tsi⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-197547",
  "wordIds": [
   "stedt-rn-197547"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「侄女」。",
  "donor": "侄女",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi³⁵ȵi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289663",
  "wordIds": [
   "stedt-rn-289663"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「侄子」。",
  "donor": "侄子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi¹³tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289747",
  "wordIds": [
   "stedt-rn-289747"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「子弹」。",
  "donor": "子弹",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsi⁵⁵tã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289778",
  "wordIds": [
   "stedt-rn-289778"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「桌子」。",
  "donor": "桌子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tso²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289853",
  "wordIds": [
   "stedt-rn-289853"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「总路线」。",
  "donor": "总路线",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsõ⁵⁵lu³⁵ɕiã¹³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288903",
  "wordIds": [
   "stedt-rn-288903"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钟」。",
  "donor": "钟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsũ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288926",
  "wordIds": [
   "stedt-rn-288926"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「总路线」。",
  "donor": "总路线",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsũ⁵⁵lu³⁵ɕiã³⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288664",
  "wordIds": [
   "stedt-rn-288664"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「主人家」。",
  "donor": "主人家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵zẽ²¹ka²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288664--south",
  "wordIds": [
   "stedt-rn-288664--south"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「主人家」。",
  "donor": "主人家",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵zẽ²¹ka²¹",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-355957",
  "wordIds": [
   "stedt-rn-355957"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「主人」。",
  "donor": "主人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵zən²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288667--south",
  "wordIds": [
   "stedt-rn-288667--south"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「主席」。",
  "donor": "主席",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsu⁵⁵ɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-398902",
  "wordIds": [
   "stedt-rn-398902"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「真」。",
  "donor": "真",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsən³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-384788",
  "wordIds": [
   "stedt-rn-384788"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正月」。",
  "donor": "正月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsən⁵⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288509",
  "wordIds": [
   "stedt-rn-288509"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冬」。",
  "donor": "冬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tũ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-374829",
  "wordIds": [
   "stedt-rn-374829"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉子」。",
  "donor": "钉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tən⁵⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43430",
  "wordIds": [
   "stedt-rn-43430"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胆子」。",
  "donor": "胆子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɑ̃⁵⁵ tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-374099",
  "wordIds": [
   "stedt-rn-374099"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钳钳」。",
  "donor": "钳钳",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰian³⁵tɕʰian²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289210",
  "wordIds": [
   "stedt-rn-289210"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「浅」。",
  "donor": "浅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289326",
  "wordIds": [
   "stedt-rn-289326"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「千」。",
  "donor": "千",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288761",
  "wordIds": [
   "stedt-rn-288761"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「裙子」。",
  "donor": "裙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
 "id": "chinese-loan-stedt-rn-289803",
 "wordIds": [
  "stedt-rn-289803"
 ],
 "kind": "借词来源",
 "text": "可能借自湘语「汽车」。",
 "donor": "汽车",
 "donorVariety": "湘语",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "tɕʰi³³tsʰe³³",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "ma-car-dragonfly-2026-10-23"
},
 {
  "id": "chinese-loan-stedt-rn-184185",
  "wordIds": [
   "stedt-rn-184185"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「七月」。",
  "donor": "七月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289860",
  "wordIds": [
   "stedt-rn-289860"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「缺点」。",
  "donor": "缺点",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰye¹³tiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-415603",
  "wordIds": [
   "stedt-rn-415603"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「剪」。",
  "donor": "剪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕian⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-401627",
  "wordIds": [
   "stedt-rn-401627"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狡猾」。",
  "donor": "狡猾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiau²¹xua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289573",
  "wordIds": [
   "stedt-rn-289573"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「姜」。",
  "donor": "姜",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288810",
  "wordIds": [
   "stedt-rn-288810"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箭」。",
  "donor": "箭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290101",
  "wordIds": [
   "stedt-rn-290101"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「建设」。",
  "donor": "建设",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã³⁵se²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289185",
  "wordIds": [
   "stedt-rn-289185"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「建设」。",
  "donor": "建设",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã³⁵se³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289749",
  "wordIds": [
   "stedt-rn-289749"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「箭」。",
  "donor": "箭",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289211",
  "wordIds": [
   "stedt-rn-289211"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尖」。",
  "donor": "尖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289961",
  "wordIds": [
   "stedt-rn-289961"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「剪」。",
  "donor": "剪",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290117",
  "wordIds": [
   "stedt-rn-290117"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「检查」。",
  "donor": "检查",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵dza²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-203361",
  "wordIds": [
   "stedt-rn-203361"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「镜子」。",
  "donor": "镜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕin³⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289855",
  "wordIds": [
   "stedt-rn-289855"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「觉悟」。",
  "donor": "觉悟",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕio⁵⁵wu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289644",
  "wordIds": [
   "stedt-rn-289644"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「舅母」。",
  "donor": "舅母",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu̵¹³mõ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184287",
  "wordIds": [
   "stedt-rn-184287"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「九月」。",
  "donor": "九月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu⁵⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-43540",
  "wordIds": [
   "stedt-rn-43540"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「筋」。",
  "donor": "筋",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289307",
  "wordIds": [
   "stedt-rn-289307"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「积极」。",
  "donor": "积极",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi²¹tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289307--south",
  "wordIds": [
   "stedt-rn-289307--south"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「积极」。",
  "donor": "积极",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi²¹tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289587",
  "wordIds": [
   "stedt-rn-289587"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「茎」。",
  "donor": "茎",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289420",
  "wordIds": [
   "stedt-rn-289420"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「金子」。",
  "donor": "金子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ³³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289734",
  "wordIds": [
   "stedt-rn-289734"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「机器」。",
  "donor": "机器",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³tɕʰi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289846",
  "wordIds": [
   "stedt-rn-289846"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「经济」。",
  "donor": "经济",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ³³tɕi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290197",
  "wordIds": [
   "stedt-rn-290197"
  ],
  "kind": "借词来源",
  "text": "/tɕĩ³³/ 可能借自西南官话或湘语「紧」。",
  "donor": "紧",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288938",
  "wordIds": [
   "stedt-rn-288938"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「计划」。",
  "donor": "计划",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³⁵xua³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289865",
  "wordIds": [
   "stedt-rn-289865"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「计划」。",
  "donor": "计划",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi¹³h̄ua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289867",
  "wordIds": [
   "stedt-rn-289867"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「技术」。",
  "donor": "技术",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi¹³su³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290049",
  "wordIds": [
   "stedt-rn-290049"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「记得」。",
  "donor": "记得",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi¹³tɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289281",
  "wordIds": [
   "stedt-rn-289281"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「紧」。",
  "donor": "紧",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-360517",
  "wordIds": [
   "stedt-rn-360517"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鸡冠」。",
  "donor": "鸡冠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵kuan⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288937",
  "wordIds": [
   "stedt-rn-288937"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「经验」。",
  "donor": "经验",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕĩ⁵⁵niã³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-206625",
  "wordIds": [
   "stedt-rn-206625"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「记号」。",
  "donor": "记号",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵xau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289566",
  "wordIds": [
   "stedt-rn-289566"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wã¹³kua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290219",
  "wordIds": [
   "stedt-rn-290219"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「伟大」。",
  "donor": "伟大",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wei⁵⁵ta³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289847",
  "wordIds": [
   "stedt-rn-289847"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「文化」。",
  "donor": "文化",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wẽ²¹h̄ua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290145",
  "wordIds": [
   "stedt-rn-290145"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「横」。",
  "donor": "横",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wẽ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-200148",
  "wordIds": [
   "stedt-rn-200148"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「晚饭」。",
  "donor": "晚饭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuan⁵⁵xuan³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289327",
  "wordIds": [
   "stedt-rn-289327"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「万」。",
  "donor": "万",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289327--south",
  "wordIds": [
   "stedt-rn-289327--south"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「万」。",
  "donor": "万",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288764",
  "wordIds": [
   "stedt-rn-288764"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「袜子」。",
  "donor": "袜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wua³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289849",
  "wordIds": [
   "stedt-rn-289849"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「卫生」。",
  "donor": "卫生",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuei¹³sẽ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289303",
  "wordIds": [
   "stedt-rn-289303"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伟大」。",
  "donor": "伟大",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wuei⁵⁵ta³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289529",
  "wordIds": [
   "stedt-rn-289529"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「蜈蚣」。",
  "donor": "蜈蚣",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu³³kõ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-184083",
  "wordIds": [
   "stedt-rn-184083"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「五月」。",
  "donor": "五月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu⁵⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-436933",
  "wordIds": [
   "stedt-rn-436933"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乌龟」。",
  "donor": "乌龟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu⁵⁵kui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289136",
  "wordIds": [
   "stedt-rn-289136"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「恨」。",
  "donor": "恨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xẽ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-201729",
  "wordIds": [
   "stedt-rn-201729"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火药」。",
  "donor": "火药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xo⁵⁵jiu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-190407",
  "wordIds": [
   "stedt-rn-190407"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuan⁵⁵kua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289202",
  "wordIds": [
   "stedt-rn-289202"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「反对」。",
  "donor": "反对",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuã⁵⁵tuei³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289310",
  "wordIds": [
   "stedt-rn-289310"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「反动」。",
  "donor": "反动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuã⁵⁵tũ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-186735",
  "wordIds": [
   "stedt-rn-186735"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狐狸」。",
  "donor": "狐狸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu²¹li²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289059",
  "wordIds": [
   "stedt-rn-289059"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「染」。",
  "donor": "染",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289841",
  "wordIds": [
   "stedt-rn-289841"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「人民」。",
  "donor": "人民",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zẽ³³mĩ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288931",
  "wordIds": [
   "stedt-rn-288931"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「任务」。",
  "donor": "任务",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zẽ³⁵wu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289858",
  "wordIds": [
   "stedt-rn-289858"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「任务」。",
  "donor": "任务",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zẽ¹³wu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-201984",
  "wordIds": [
   "stedt-rn-201984"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鞍子」。",
  "donor": "鞍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋan⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289753",
  "wordIds": [
   "stedt-rn-289753"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「鞍子」。",
  "donor": "鞍子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋã³³tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-223761",
  "wordIds": [
   "stedt-rn-223761"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年轻」。",
  "donor": "年轻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵian³⁵tɕʰin⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-225495",
  "wordIds": [
   "stedt-rn-225495"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香」。",
  "donor": "香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕian⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-430084",
  "wordIds": [
   "stedt-rn-430084"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「相信」。",
  "donor": "相信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕian⁵⁵ɕin³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-189591",
  "wordIds": [
   "stedt-rn-189591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小麦」。",
  "donor": "小麦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵⁵mɯe²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290207",
  "wordIds": [
   "stedt-rn-290207"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「香」。",
  "donor": "香",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289783",
  "wordIds": [
   "stedt-rn-289783"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「箱子」。",
  "donor": "箱子",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã³³tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288670",
  "wordIds": [
   "stedt-rn-288670"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「县长」。",
  "donor": "县长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã³⁵tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289611",
  "wordIds": [
   "stedt-rn-289611"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「县长」。",
  "donor": "县长",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã¹³tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289291",
  "wordIds": [
   "stedt-rn-289291"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香」。",
  "donor": "香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289308",
  "wordIds": [
   "stedt-rn-289308"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「先进」。",
  "donor": "先进",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã⁵⁵tɕĩ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-380315",
  "wordIds": [
   "stedt-rn-380315"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「姓」。",
  "donor": "姓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕin³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289491",
  "wordIds": [
   "stedt-rn-289491"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「熊」。",
  "donor": "熊",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiõ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-195966",
  "wordIds": [
   "stedt-rn-195966"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「学生」。",
  "donor": "学生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕio³⁵sən⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-289819",
  "wordIds": [
   "stedt-rn-289819"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「信」。",
  "donor": "信",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕĩ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288635",
  "wordIds": [
   "stedt-rn-288635"
  ],
  "kind": "借词来源",
  "text": "/tʰau²¹tsi²¹/ 可能借自西南官话「桃子」。",
  "donor": "桃子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰau²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290221",
  "wordIds": [
   "stedt-rn-290221"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「幸福」。",
  "donor": "幸福",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕĩ³⁵fu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-288883",
  "wordIds": [
   "stedt-rn-288883"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「信」。",
  "donor": "信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕĩ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-stedt-rn-290086",
  "wordIds": [
   "stedt-rn-290086"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话或湘语「旋」。",
  "donor": "旋",
  "donorVariety": "西南官话或湘语",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕyã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60757-v-0041",
  "wordIds": [
   "yubao-60757-v-0041"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「淹」。",
  "donor": "淹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋan²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0015",
  "wordIds": [
   "yubao-60756-v-0015"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冰雹」。",
  "donor": "冰雹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ⁵⁵pʰau⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0018",
  "wordIds": [
   "yubao-60756-v-0018"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「露水」。",
  "donor": "露水",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³sui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0044",
  "wordIds": [
   "yubao-60756-v-0044"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「地震」。",
  "donor": "地震",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³tseŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0051",
  "wordIds": [
   "yubao-60756-v-0051"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「沙子」。",
  "donor": "沙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sa⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0052",
  "wordIds": [
   "yubao-60756-v-0052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「砖」。",
  "donor": "砖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0079",
  "wordIds": [
   "yubao-60756-v-0079"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年初」。",
  "donor": "年初",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³tsʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0080",
  "wordIds": [
   "yubao-60756-v-0080"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年底」。",
  "donor": "年底",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³ti⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0091",
  "wordIds": [
   "yubao-60756-v-0091"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「上午」。",
  "donor": "上午",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵u⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0101",
  "wordIds": [
   "yubao-60756-v-0101"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「清明」。",
  "donor": "清明",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵miŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0102",
  "wordIds": [
   "yubao-60756-v-0102"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「端午」。",
  "donor": "端午",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tuaŋ⁵⁵u³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0105",
  "wordIds": [
   "yubao-60756-v-0105"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冬至」。",
  "donor": "冬至",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0119",
  "wordIds": [
   "yubao-60756-v-0119"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「左边」。",
  "donor": "左边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔ⁵³piaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0121",
  "wordIds": [
   "yubao-60756-v-0121"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「中间」。",
  "donor": "中间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵kaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0155",
  "wordIds": [
   "yubao-60756-v-0155"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「荷花」。",
  "donor": "荷花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ³³xua⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0165",
  "wordIds": [
   "yubao-60756-v-0165"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柑子」。",
  "donor": "柑子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0167",
  "wordIds": [
   "yubao-60756-v-0167"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柿子」。",
  "donor": "柿子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0168",
  "wordIds": [
   "yubao-60756-v-0168"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「石榴」。",
  "donor": "石榴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³liu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0169",
  "wordIds": [
   "yubao-60756-v-0169"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「枣子」。",
  "donor": "枣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0176",
  "wordIds": [
   "yubao-60756-v-0176"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香菇」。",
  "donor": "香菇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵ku⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0179",
  "wordIds": [
   "yubao-60756-v-0179"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「稻草」。",
  "donor": "稻草",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³³tsʰau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0186",
  "wordIds": [
   "yubao-60756-v-0186"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉花」。",
  "donor": "棉花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ³³xua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0188",
  "wordIds": [
   "yubao-60756-v-0188"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「芝麻」。",
  "donor": "芝麻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵ma³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0192",
  "wordIds": [
   "yubao-60756-v-0192"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「落花生」。",
  "donor": "落花生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔ³³xua³³seŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0194",
  "wordIds": [
   "yubao-60756-v-0194"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绿豆」。",
  "donor": "绿豆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³təu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0200",
  "wordIds": [
   "yubao-60756-v-0200"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「莴笋」。",
  "donor": "莴笋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɔ⁵⁵sun³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0208",
  "wordIds": [
   "yubao-60756-v-0208"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「茄子」。",
  "donor": "茄子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰe³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0212",
  "wordIds": [
   "yubao-60756-v-0212"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uaŋ³³kua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0213",
  "wordIds": [
   "yubao-60756-v-0213"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「丝瓜」。",
  "donor": "丝瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵kua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0216",
  "wordIds": [
   "yubao-60756-v-0216"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「红苕」。",
  "donor": "红苕",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔŋ³³sau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0230",
  "wordIds": [
   "yubao-60756-v-0230"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鸽子」。",
  "donor": "鸽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔ³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0232",
  "wordIds": [
   "yubao-60756-v-0232"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「爪子」。",
  "donor": "爪子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsua⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0261",
  "wordIds": [
   "yubao-60756-v-0261"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骡子」。",
  "donor": "骡子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0312",
  "wordIds": [
   "yubao-60756-v-0312"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大门」。",
  "donor": "大门",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵meŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0315",
  "wordIds": [
   "yubao-60756-v-0315"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梯子」。",
  "donor": "梯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0319",
  "wordIds": [
   "yubao-60756-v-0319"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「家具」。",
  "donor": "家具",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕa⁵⁵tɕi⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0322",
  "wordIds": [
   "yubao-60756-v-0322"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「床」。",
  "donor": "床",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0328",
  "wordIds": [
   "yubao-60756-v-0328"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「席子」。",
  "donor": "席子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕi³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0330",
  "wordIds": [
   "yubao-60756-v-0330"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桌子」。",
  "donor": "桌子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔ³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0331",
  "wordIds": [
   "yubao-60756-v-0331"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柜子」。",
  "donor": "柜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kui³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0332",
  "wordIds": [
   "yubao-60756-v-0332"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「抽屉」。",
  "donor": "抽屉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰəu⁵⁵tʰi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0341",
  "wordIds": [
   "yubao-60756-v-0341"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瓶子」。",
  "donor": "瓶子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0350",
  "wordIds": [
   "yubao-60756-v-0350"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「热水瓶」。",
  "donor": "热水瓶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ze³³sui³³pʰiŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0358",
  "wordIds": [
   "yubao-60756-v-0358"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「剪刀」。",
  "donor": "剪刀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕaŋ⁵⁵tau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0359",
  "wordIds": [
   "yubao-60756-v-0359"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜡烛」。",
  "donor": "蜡烛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la³³tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0361",
  "wordIds": [
   "yubao-60756-v-0361"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伞」。",
  "donor": "伞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0367",
  "wordIds": [
   "yubao-60756-v-0367"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「衬衫」。",
  "donor": "衬衫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰeŋ³³saŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0368",
  "wordIds": [
   "yubao-60756-v-0368"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背心」。",
  "donor": "背心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³ɕiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0376",
  "wordIds": [
   "yubao-60756-v-0376"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帽子」。",
  "donor": "帽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0378",
  "wordIds": [
   "yubao-60756-v-0378"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「袜子」。",
  "donor": "袜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ua³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0380",
  "wordIds": [
   "yubao-60756-v-0380"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「围裙」。",
  "donor": "围裙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ui³³tɕʰiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0382",
  "wordIds": [
   "yubao-60756-v-0382"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扣子」。",
  "donor": "扣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰəu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0391",
  "wordIds": [
   "yubao-60756-v-0391"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「面条」。",
  "donor": "面条",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ⁵⁵tʰiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0394",
  "wordIds": [
   "yubao-60756-v-0394"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「包子」。",
  "donor": "包子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0399",
  "wordIds": [
   "yubao-60756-v-0399"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「豆浆」。",
  "donor": "豆浆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "təu³³tɕaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0402",
  "wordIds": [
   "yubao-60756-v-0402"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「粽子」。",
  "donor": "粽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0454",
  "wordIds": [
   "yubao-60756-v-0454"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「相貌」。",
  "donor": "相貌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ³³mau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0469",
  "wordIds": [
   "yubao-60756-v-0469"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「下巴」。",
  "donor": "下巴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xa³³pa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0476",
  "wordIds": [
   "yubao-60756-v-0476"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「左手」。",
  "donor": "左手",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔ⁵³səu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0483",
  "wordIds": [
   "yubao-60756-v-0483"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「无名指」。",
  "donor": "无名指",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u³³miŋ³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0529",
  "wordIds": [
   "yubao-60756-v-0529"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「媒人」。",
  "donor": "媒人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0537",
  "wordIds": [
   "yubao-60756-v-0537"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「新郎子」。",
  "donor": "新郎子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ⁵⁵laŋ⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0538",
  "wordIds": [
   "yubao-60756-v-0538"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「新娘子」。",
  "donor": "新娘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ⁵⁵ȵaŋ⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0539",
  "wordIds": [
   "yubao-60756-v-0539"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「孕妇」。",
  "donor": "孕妇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zun³³xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0549",
  "wordIds": [
   "yubao-60756-v-0549"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「生日」。",
  "donor": "生日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "seŋ³⁵zɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0553",
  "wordIds": [
   "yubao-60756-v-0553"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「自杀」。",
  "donor": "自杀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ³³sa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0568",
  "wordIds": [
   "yubao-60756-v-0568"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「和尚」。",
  "donor": "和尚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ³³saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0569",
  "wordIds": [
   "yubao-60756-v-0569"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尼姑」。",
  "donor": "尼姑",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵi³³ku³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0570",
  "wordIds": [
   "yubao-60756-v-0570"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「道士」。",
  "donor": "道士",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³³sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0583",
  "wordIds": [
   "yubao-60756-v-0583"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老人家」。",
  "donor": "老人家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵zeŋ⁵⁵ka⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0591",
  "wordIds": [
   "yubao-60756-v-0591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「泥水匠」。",
  "donor": "泥水匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵi³³sui³³tɕaŋ³⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0592",
  "wordIds": [
   "yubao-60756-v-0592"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木匠」。",
  "donor": "木匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³³tɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0596",
  "wordIds": [
   "yubao-60756-v-0596"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「师傅」。",
  "donor": "师傅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0599",
  "wordIds": [
   "yubao-60756-v-0599"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「妓女」。",
  "donor": "妓女",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³ȵi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0603",
  "wordIds": [
   "yubao-60756-v-0603"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「聋子」。",
  "donor": "聋子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0607",
  "wordIds": [
   "yubao-60756-v-0607"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「癫子」。",
  "donor": "癫子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0639",
  "wordIds": [
   "yubao-60756-v-0639"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「嫂子」。",
  "donor": "嫂子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sau⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0645",
  "wordIds": [
   "yubao-60756-v-0645"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「妹夫」。",
  "donor": "妹夫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me⁵⁵xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0662",
  "wordIds": [
   "yubao-60756-v-0662"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名字」。",
  "donor": "名字",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0678",
  "wordIds": [
   "yubao-60756-v-0678"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「独轮车」。",
  "donor": "独轮车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³³lun³⁵tsʰe⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0679",
  "wordIds": [
   "yubao-60756-v-0679"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「轮子」。",
  "donor": "轮子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lun³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0685",
  "wordIds": [
   "yubao-60756-v-0685"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打工」。",
  "donor": "打工",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵kɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0688",
  "wordIds": [
   "yubao-60756-v-0688"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起子」。",
  "donor": "起子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0689",
  "wordIds": [
   "yubao-60756-v-0689"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锤子」。",
  "donor": "锤子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰui³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0690",
  "wordIds": [
   "yubao-60756-v-0690"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉子」。",
  "donor": "钉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "teŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0694",
  "wordIds": [
   "yubao-60756-v-0694"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「商店」。",
  "donor": "商店",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵tiaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0699",
  "wordIds": [
   "yubao-60756-v-0699"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「合算」。",
  "donor": "合算",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ³³suaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0701",
  "wordIds": [
   "yubao-60756-v-0701"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亏本」。",
  "donor": "亏本",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰui⁵⁵peŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0702",
  "wordIds": [
   "yubao-60756-v-0702"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜钱」。",
  "donor": "铜钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ³³tɕʰaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0704",
  "wordIds": [
   "yubao-60756-v-0704"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「硬币」。",
  "donor": "硬币",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋeŋ³³pi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0705",
  "wordIds": [
   "yubao-60756-v-0705"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本钱」。",
  "donor": "本钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "peŋ⁵⁵tɕʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0707",
  "wordIds": [
   "yubao-60756-v-0707"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「路费」。",
  "donor": "路费",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³xui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0709",
  "wordIds": [
   "yubao-60756-v-0709"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「赚」。",
  "donor": "赚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0712",
  "wordIds": [
   "yubao-60756-v-0712"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算盘」。",
  "donor": "算盘",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suaŋ⁵⁵pʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0722",
  "wordIds": [
   "yubao-60756-v-0722"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「考试」。",
  "donor": "考试",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰau³⁵sɿ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0723",
  "wordIds": [
   "yubao-60756-v-0723"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「书包」。",
  "donor": "书包",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵pau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0724",
  "wordIds": [
   "yubao-60756-v-0724"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本子」。",
  "donor": "本子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "peŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0726",
  "wordIds": [
   "yubao-60756-v-0726"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钢笔」。",
  "donor": "钢笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ³⁵pi⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0728",
  "wordIds": [
   "yubao-60756-v-0728"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毛笔」。",
  "donor": "毛笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau³³pi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0731",
  "wordIds": [
   "yubao-60756-v-0731"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「信」。",
  "donor": "信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0732",
  "wordIds": [
   "yubao-60756-v-0732"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「连环画」。",
  "donor": "连环画",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³xuaŋ³³xua⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0736",
  "wordIds": [
   "yubao-60756-v-0736"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「风筝」。",
  "donor": "风筝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔŋ⁵⁵tseŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0741",
  "wordIds": [
   "yubao-60756-v-0741"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锣鼓家什」。",
  "donor": "锣鼓家什",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔ³³ku³³tɕa³³sɿ³³",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0743",
  "wordIds": [
   "yubao-60756-v-0743"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「笛子」。",
  "donor": "笛子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0752",
  "wordIds": [
   "yubao-60756-v-0752"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「串门」。",
  "donor": "串门",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuaŋ⁵⁵meŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0797",
  "wordIds": [
   "yubao-60756-v-0797"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「挺」。",
  "donor": "挺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰeŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0811",
  "wordIds": [
   "yubao-60756-v-0811"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「挡」。",
  "donor": "挡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0857",
  "wordIds": [
   "yubao-60756-v-0857"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「掺」。",
  "donor": "掺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0875",
  "wordIds": [
   "yubao-60756-v-0875"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打算」。",
  "donor": "打算",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³⁵suaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0879",
  "wordIds": [
   "yubao-60756-v-0879"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「相信」。",
  "donor": "相信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵ɕiŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0890",
  "wordIds": [
   "yubao-60756-v-0890"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「后悔」。",
  "donor": "后悔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xəu³³xui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0891",
  "wordIds": [
   "yubao-60756-v-0891"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「忌妒」。",
  "donor": "忌妒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³tu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0895",
  "wordIds": [
   "yubao-60756-v-0895"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「装」。",
  "donor": "装",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0914",
  "wordIds": [
   "yubao-60756-v-0914"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肯」。",
  "donor": "肯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰeŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0933",
  "wordIds": [
   "yubao-60756-v-0933"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「对不起」。",
  "donor": "对不起",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tui³³pu³³tɕʰi³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0943",
  "wordIds": [
   "yubao-60756-v-0943"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「宽」。",
  "donor": "宽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0952",
  "wordIds": [
   "yubao-60756-v-0952"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「深」。",
  "donor": "深",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "seŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0954",
  "wordIds": [
   "yubao-60756-v-0954"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「清」。",
  "donor": "清",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0960",
  "wordIds": [
   "yubao-60756-v-0960"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「平」。",
  "donor": "平",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0980",
  "wordIds": [
   "yubao-60756-v-0980"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弯」。",
  "donor": "弯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0988",
  "wordIds": [
   "yubao-60756-v-0988"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亮」。",
  "donor": "亮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0992",
  "wordIds": [
   "yubao-60756-v-0992"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「凉」。",
  "donor": "凉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1003",
  "wordIds": [
   "yubao-60756-v-1003"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「慢」。",
  "donor": "慢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1007",
  "wordIds": [
   "yubao-60756-v-1007"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「松」。",
  "donor": "松",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1008",
  "wordIds": [
   "yubao-60756-v-1008"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「紧」。",
  "donor": "紧",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1014",
  "wordIds": [
   "yubao-60756-v-1014"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年轻人」。",
  "donor": "年轻人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³tɕʰiŋ³³zeŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1031",
  "wordIds": [
   "yubao-60756-v-1031"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「味道」。",
  "donor": "味道",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ui³³tau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1036",
  "wordIds": [
   "yubao-60756-v-1036"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「甜」。",
  "donor": "甜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1052",
  "wordIds": [
   "yubao-60756-v-1052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「懒」。",
  "donor": "懒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1055",
  "wordIds": [
   "yubao-60756-v-1055"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老实」。",
  "donor": "老实",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵³sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1058",
  "wordIds": [
   "yubao-60756-v-1058"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大方」。",
  "donor": "大方",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³³xuaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1072",
  "wordIds": [
   "yubao-60756-v-1072"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「二十」。",
  "donor": "二十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɚ³⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1073",
  "wordIds": [
   "yubao-60756-v-1073"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三十」。",
  "donor": "三十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1080",
  "wordIds": [
   "yubao-60756-v-1080"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「二两」。",
  "donor": "二两",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɚ³³liaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1084",
  "wordIds": [
   "yubao-60756-v-1084"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「个把」。",
  "donor": "个把",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔ³³pa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1106",
  "wordIds": [
   "yubao-60756-v-1106"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「辆」。",
  "donor": "辆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1128",
  "wordIds": [
   "yubao-60756-v-1128"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「趟」。",
  "donor": "趟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1187",
  "wordIds": [
   "yubao-60756-v-1187"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「随便」。",
  "donor": "随便",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui³³piaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1189",
  "wordIds": [
   "yubao-60756-v-1189"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肯定」。",
  "donor": "肯定",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰeŋ⁵⁵teŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1190",
  "wordIds": [
   "yubao-60756-v-1190"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「可能」。",
  "donor": "可能",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɔ⁵⁵leŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1197",
  "wordIds": [
   "yubao-60756-v-1197"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「按」。",
  "donor": "按",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1199",
  "wordIds": [
   "yubao-60756-v-1199"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「如果」。",
  "donor": "如果",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zu³³kɔ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1200",
  "wordIds": [
   "yubao-60756-v-1200"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「不管」。",
  "donor": "不管",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu³³kuaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1206",
  "wordIds": [
   "yubao-60756-v-1206"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「北极星」。",
  "donor": "北极星",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³tɕi³⁵ɕiŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1230",
  "wordIds": [
   "yubao-60756-v-1230"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「荒山」。",
  "donor": "荒山",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ⁵⁵saŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1240",
  "wordIds": [
   "yubao-60756-v-1240"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梯田」。",
  "donor": "梯田",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵tʰiaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1245",
  "wordIds": [
   "yubao-60756-v-1245"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「荒山」。",
  "donor": "荒山",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1275",
  "wordIds": [
   "yubao-60756-v-1275"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「地洞」。",
  "donor": "地洞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³tɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1276",
  "wordIds": [
   "yubao-60756-v-1276"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洞口」。",
  "donor": "洞口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ³³kʰəu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1278",
  "wordIds": [
   "yubao-60756-v-1278"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「岔路」。",
  "donor": "岔路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³lu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1279",
  "wordIds": [
   "yubao-60756-v-1279"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大路」。",
  "donor": "大路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³³lu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1281",
  "wordIds": [
   "yubao-60756-v-1281"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「公路」。",
  "donor": "公路",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ³⁵lu⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1284",
  "wordIds": [
   "yubao-60756-v-1284"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「渡口」。",
  "donor": "渡口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³³kʰəu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1290",
  "wordIds": [
   "yubao-60756-v-1290"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「渣滓」。",
  "donor": "渣滓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsa⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1291",
  "wordIds": [
   "yubao-60756-v-1291"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「煤渣子」。",
  "donor": "煤渣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³tsa³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1293",
  "wordIds": [
   "yubao-60756-v-1293"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「金子」。",
  "donor": "金子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1295",
  "wordIds": [
   "yubao-60756-v-1295"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜」。",
  "donor": "铜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1299",
  "wordIds": [
   "yubao-60756-v-1299"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钢」。",
  "donor": "钢",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1306",
  "wordIds": [
   "yubao-60756-v-1306"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「玻璃」。",
  "donor": "玻璃",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɔ⁵³li³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1307",
  "wordIds": [
   "yubao-60756-v-1307"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「硫磺」。",
  "donor": "硫磺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liu³³xuaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1322",
  "wordIds": [
   "yubao-60756-v-1322"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火铲」。",
  "donor": "火铲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵⁵tsʰaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1327",
  "wordIds": [
   "yubao-60756-v-1327"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「温水」。",
  "donor": "温水",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "un⁵⁵sui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1328",
  "wordIds": [
   "yubao-60756-v-1328"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「碱水」。",
  "donor": "碱水",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕaŋ⁵⁵sui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1329",
  "wordIds": [
   "yubao-60756-v-1329"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「春天」。",
  "donor": "春天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵tʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1330",
  "wordIds": [
   "yubao-60756-v-1330"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「夏天」。",
  "donor": "夏天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕa³³tʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1332",
  "wordIds": [
   "yubao-60756-v-1332"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冬天」。",
  "donor": "冬天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ⁵⁵tʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1336",
  "wordIds": [
   "yubao-60756-v-1336"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「上半年」。",
  "donor": "上半年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵paŋ⁵⁵ȵaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1337",
  "wordIds": [
   "yubao-60756-v-1337"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「下半年」。",
  "donor": "下半年",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕa⁵⁵paŋ⁵⁵ȵaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1355",
  "wordIds": [
   "yubao-60756-v-1355"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初二」。",
  "donor": "初二",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵ɚ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1356",
  "wordIds": [
   "yubao-60756-v-1356"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初三」。",
  "donor": "初三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1357",
  "wordIds": [
   "yubao-60756-v-1357"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初四」。",
  "donor": "初四",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵sɿ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1358",
  "wordIds": [
   "yubao-60756-v-1358"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初五」。",
  "donor": "初五",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵u⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1359",
  "wordIds": [
   "yubao-60756-v-1359"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初六」。",
  "donor": "初六",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵lu⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1360",
  "wordIds": [
   "yubao-60756-v-1360"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初七」。",
  "donor": "初七",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵tɕʰi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1361",
  "wordIds": [
   "yubao-60756-v-1361"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初八」。",
  "donor": "初八",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵pa³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1363",
  "wordIds": [
   "yubao-60756-v-1363"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初十」。",
  "donor": "初十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵sɿ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1365",
  "wordIds": [
   "yubao-60756-v-1365"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「半天」。",
  "donor": "半天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ³³tʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1367",
  "wordIds": [
   "yubao-60756-v-1367"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「东」。",
  "donor": "东",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1368",
  "wordIds": [
   "yubao-60756-v-1368"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「南」。",
  "donor": "南",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "naŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1371",
  "wordIds": [
   "yubao-60756-v-1371"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正面」。",
  "donor": "正面",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ³³miaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1375",
  "wordIds": [
   "yubao-60756-v-1375"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「对岸」。",
  "donor": "对岸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tui³³ŋaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1382",
  "wordIds": [
   "yubao-60756-v-1382"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「中间」。",
  "donor": "中间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵kaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1383",
  "wordIds": [
   "yubao-60756-v-1383"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「樟树」。",
  "donor": "樟树",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵su⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1397",
  "wordIds": [
   "yubao-60756-v-1397"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「万年青」。",
  "donor": "万年青",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uaŋ³³ȵaŋ⁵⁵tɕʰiŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1414",
  "wordIds": [
   "yubao-60756-v-1414"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「西瓜」。",
  "donor": "西瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵kua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1425",
  "wordIds": [
   "yubao-60756-v-1425"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柑子」。",
  "donor": "柑子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1428",
  "wordIds": [
   "yubao-60756-v-1428"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「无花果」。",
  "donor": "无花果",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u³³xua⁵⁵kɔ⁵³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1436",
  "wordIds": [
   "yubao-60756-v-1436"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「仙人掌」。",
  "donor": "仙人掌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵zeŋ⁵⁵tsaŋ⁵³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1442",
  "wordIds": [
   "yubao-60756-v-1442"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「菊花」。",
  "donor": "菊花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³xua⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1443",
  "wordIds": [
   "yubao-60756-v-1443"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桂花」。",
  "donor": "桂花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kui³³xua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1452",
  "wordIds": [
   "yubao-60756-v-1452"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「金银花」。",
  "donor": "金银花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵ȵiŋ⁵⁵xua⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1457",
  "wordIds": [
   "yubao-60756-v-1457"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水葫芦」。",
  "donor": "水葫芦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵⁵xu⁵⁵lu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1481",
  "wordIds": [
   "yubao-60756-v-1481"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「篾条」。",
  "donor": "篾条",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mie⁵⁵tʰiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1488",
  "wordIds": [
   "yubao-60756-v-1488"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「粮食」。",
  "donor": "粮食",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³sɿ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1515",
  "wordIds": [
   "yubao-60756-v-1515"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「豆子」。",
  "donor": "豆子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "təu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1521",
  "wordIds": [
   "yubao-60756-v-1521"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毛冬瓜」。",
  "donor": "毛冬瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau³³tɔŋ³³kua³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1522",
  "wordIds": [
   "yubao-60756-v-1522"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦瓜」。",
  "donor": "苦瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵³kua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1544",
  "wordIds": [
   "yubao-60756-v-1544"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狮子」。",
  "donor": "狮子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1557",
  "wordIds": [
   "yubao-60756-v-1557"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狐狸」。",
  "donor": "狐狸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu³³li³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1558",
  "wordIds": [
   "yubao-60756-v-1558"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狼」。",
  "donor": "狼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1583",
  "wordIds": [
   "yubao-60756-v-1583"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「画眉」。",
  "donor": "画眉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua⁵⁵mi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1584",
  "wordIds": [
   "yubao-60756-v-1584"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「白鹤」。",
  "donor": "白鹤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³xɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1591",
  "wordIds": [
   "yubao-60756-v-1591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麝香」。",
  "donor": "麝香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "se³³ɕaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1594",
  "wordIds": [
   "yubao-60756-v-1594"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蟒蛇」。",
  "donor": "蟒蛇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ⁵⁵se⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1595",
  "wordIds": [
   "yubao-60756-v-1595"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水蛇」。",
  "donor": "水蛇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵⁵se⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1600",
  "wordIds": [
   "yubao-60756-v-1600"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「七寸」。",
  "donor": "七寸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³tsʰun⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1607",
  "wordIds": [
   "yubao-60756-v-1607"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大壁虎」。",
  "donor": "大壁虎",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵pʰi⁵⁵xu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1616",
  "wordIds": [
   "yubao-60756-v-1616"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蚕丝」。",
  "donor": "蚕丝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ³³sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1621",
  "wordIds": [
   "yubao-60756-v-1621"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜂王」。",
  "donor": "蜂王",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔŋ⁵⁵uaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1633",
  "wordIds": [
   "yubao-60756-v-1633"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「臭虫」。",
  "donor": "臭虫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰəu⁵⁵tsʰɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1634",
  "wordIds": [
   "yubao-60756-v-1634"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毛虫」。",
  "donor": "毛虫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau³³tsʰɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1642",
  "wordIds": [
   "yubao-60756-v-1642"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乌龟」。",
  "donor": "乌龟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u⁵⁵kui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1649",
  "wordIds": [
   "yubao-60756-v-1649"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄鳝」。",
  "donor": "黄鳝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uaŋ³³saŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1667",
  "wordIds": [
   "yubao-60756-v-1667"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绒毛」。",
  "donor": "绒毛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɔŋ³³mau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1724",
  "wordIds": [
   "yubao-60756-v-1724"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「仓库」。",
  "donor": "仓库",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ³⁵kʰu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1726",
  "wordIds": [
   "yubao-60756-v-1726"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「草棚」。",
  "donor": "草棚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵⁵pʰɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1732",
  "wordIds": [
   "yubao-60756-v-1732"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梁」。",
  "donor": "梁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1742",
  "wordIds": [
   "yubao-60756-v-1742"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桩子」。",
  "donor": "桩子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1746",
  "wordIds": [
   "yubao-60756-v-1746"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「板子」。",
  "donor": "板子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1748",
  "wordIds": [
   "yubao-60756-v-1748"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「楼板」。",
  "donor": "楼板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ləu³³paŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1749",
  "wordIds": [
   "yubao-60756-v-1749"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「板子」。",
  "donor": "板子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1750",
  "wordIds": [
   "yubao-60756-v-1750"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「天花板」。",
  "donor": "天花板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiaŋ⁵⁵xua³³paŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1762",
  "wordIds": [
   "yubao-60756-v-1762"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箱子」。",
  "donor": "箱子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1763",
  "wordIds": [
   "yubao-60756-v-1763"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木箱子」。",
  "donor": "木箱子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³³ɕaŋ³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1769",
  "wordIds": [
   "yubao-60756-v-1769"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电视」。",
  "donor": "电视",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ³³sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1770",
  "wordIds": [
   "yubao-60756-v-1770"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冰箱」。",
  "donor": "冰箱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ⁵⁵ɕaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1772",
  "wordIds": [
   "yubao-60756-v-1772"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电灯」。",
  "donor": "电灯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ³³teŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1773",
  "wordIds": [
   "yubao-60756-v-1773"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「灯泡」。",
  "donor": "灯泡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "teŋ³⁵pʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1774",
  "wordIds": [
   "yubao-60756-v-1774"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电线」。",
  "donor": "电线",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ³³ɕaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1780",
  "wordIds": [
   "yubao-60756-v-1780"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「灯笼」。",
  "donor": "灯笼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "teŋ⁵⁵lɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1788",
  "wordIds": [
   "yubao-60756-v-1788"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1793",
  "wordIds": [
   "yubao-60756-v-1793"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「抹布」。",
  "donor": "抹布",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³pu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1798",
  "wordIds": [
   "yubao-60756-v-1798"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「炉子」。",
  "donor": "炉子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1810",
  "wordIds": [
   "yubao-60756-v-1810"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「刷子」。",
  "donor": "刷子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sua³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1820",
  "wordIds": [
   "yubao-60756-v-1820"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木碗」。",
  "donor": "木碗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³³uaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1822",
  "wordIds": [
   "yubao-60756-v-1822"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「盘子」。",
  "donor": "盘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1827",
  "wordIds": [
   "yubao-60756-v-1827"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「缺口」。",
  "donor": "缺口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰe³³kʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1828",
  "wordIds": [
   "yubao-60756-v-1828"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「刀面」。",
  "donor": "刀面",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau⁵⁵miaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1829",
  "wordIds": [
   "yubao-60756-v-1829"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「背面」。",
  "donor": "背面",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³miaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1833",
  "wordIds": [
   "yubao-60756-v-1833"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瓦罐」。",
  "donor": "瓦罐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ua⁵⁵kuaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1834",
  "wordIds": [
   "yubao-60756-v-1834"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「杯子」。",
  "donor": "杯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1835",
  "wordIds": [
   "yubao-60756-v-1835"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「玻璃杯」。",
  "donor": "玻璃杯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɔ⁵⁵li⁵⁵pe⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1837",
  "wordIds": [
   "yubao-60756-v-1837"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「茶杯子」。",
  "donor": "茶杯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³pe³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1838",
  "wordIds": [
   "yubao-60756-v-1838"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蒸笼」。",
  "donor": "蒸笼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ⁵⁵lɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1840",
  "wordIds": [
   "yubao-60756-v-1840"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箅子」。",
  "donor": "箅子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pi⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1843",
  "wordIds": [
   "yubao-60756-v-1843"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水壶」。",
  "donor": "水壶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵⁵xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1850",
  "wordIds": [
   "yubao-60756-v-1850"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钻子」。",
  "donor": "钻子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuaŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1852",
  "wordIds": [
   "yubao-60756-v-1852"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墨斗」。",
  "donor": "墨斗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³təu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1854",
  "wordIds": [
   "yubao-60756-v-1854"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铁丝」。",
  "donor": "铁丝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰie³³sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1858",
  "wordIds": [
   "yubao-60756-v-1858"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梭子」。",
  "donor": "梭子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɔ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1865",
  "wordIds": [
   "yubao-60756-v-1865"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火枪」。",
  "donor": "火枪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵³tɕʰaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1871",
  "wordIds": [
   "yubao-60756-v-1871"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毒箭」。",
  "donor": "毒箭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³³tɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1886",
  "wordIds": [
   "yubao-60756-v-1886"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锥子」。",
  "donor": "锥子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsui⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1890",
  "wordIds": [
   "yubao-60756-v-1890"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「手表」。",
  "donor": "手表",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "səu⁵⁵piau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1895",
  "wordIds": [
   "yubao-60756-v-1895"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钱包」。",
  "donor": "钱包",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰaŋ³³pau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1907",
  "wordIds": [
   "yubao-60756-v-1907"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「花瓶」。",
  "donor": "花瓶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua⁵⁵pʰiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1908",
  "wordIds": [
   "yubao-60756-v-1908"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「花盆」。",
  "donor": "花盆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua⁵⁵pʰeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1914",
  "wordIds": [
   "yubao-60756-v-1914"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「磨盘」。",
  "donor": "磨盘",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɔ⁵⁵pʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1918",
  "wordIds": [
   "yubao-60756-v-1918"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「推剪」。",
  "donor": "推剪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰui⁵⁵tɕaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1932",
  "wordIds": [
   "yubao-60756-v-1932"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铁箍子」。",
  "donor": "铁箍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰie³³ku⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1933",
  "wordIds": [
   "yubao-60756-v-1933"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「门帘子」。",
  "donor": "门帘子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "meŋ³³liaŋ⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1934",
  "wordIds": [
   "yubao-60756-v-1934"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火镰」。",
  "donor": "火镰",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵⁵liaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1935",
  "wordIds": [
   "yubao-60756-v-1935"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火盆」。",
  "donor": "火盆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵⁵pʰeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1940",
  "wordIds": [
   "yubao-60756-v-1940"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「拖拉机」。",
  "donor": "拖拉机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔ³³la³³tɕi³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1946",
  "wordIds": [
   "yubao-60756-v-1946"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「手机」。",
  "donor": "手机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "səu⁵⁵tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1949",
  "wordIds": [
   "yubao-60756-v-1949"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉布」。",
  "donor": "棉布",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ³³pu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1950",
  "wordIds": [
   "yubao-60756-v-1950"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻布」。",
  "donor": "麻布",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³pu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1954",
  "wordIds": [
   "yubao-60756-v-1954"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉线」。",
  "donor": "棉线",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ³³ɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1955",
  "wordIds": [
   "yubao-60756-v-1955"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻线」。",
  "donor": "麻线",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³ɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1957",
  "wordIds": [
   "yubao-60756-v-1957"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绸子」。",
  "donor": "绸子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰəu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1968",
  "wordIds": [
   "yubao-60756-v-1968"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扣眼」。",
  "donor": "扣眼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰəu³³ŋaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1973",
  "wordIds": [
   "yubao-60756-v-1973"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「裙子」。",
  "donor": "裙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1988",
  "wordIds": [
   "yubao-60756-v-1988"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「草帽子」。",
  "donor": "草帽子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵⁵mau⁵⁵tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1989",
  "wordIds": [
   "yubao-60756-v-1989"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「皮帽」。",
  "donor": "皮帽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰi³³mau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1990",
  "wordIds": [
   "yubao-60756-v-1990"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉帽」。",
  "donor": "棉帽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ³³mau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1991",
  "wordIds": [
   "yubao-60756-v-1991"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「手套」。",
  "donor": "手套",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "səu⁵⁵tʰau⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2000",
  "wordIds": [
   "yubao-60756-v-2000"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「项链」。",
  "donor": "项链",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xaŋ⁵⁵liaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2010",
  "wordIds": [
   "yubao-60756-v-2010"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扣肉」。",
  "donor": "扣肉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰəu⁵⁵zu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2011",
  "wordIds": [
   "yubao-60756-v-2011"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「腊肉」。",
  "donor": "腊肉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la³³zu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2013",
  "wordIds": [
   "yubao-60756-v-2013"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「五花肉」。",
  "donor": "五花肉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u⁵⁵xua⁵⁵zu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2024",
  "wordIds": [
   "yubao-60756-v-2024"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「烧饼」。",
  "donor": "烧饼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sau⁵⁵piŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2031",
  "wordIds": [
   "yubao-60756-v-2031"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「汤」。",
  "donor": "汤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2038",
  "wordIds": [
   "yubao-60756-v-2038"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「糖」。",
  "donor": "糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2039",
  "wordIds": [
   "yubao-60756-v-2039"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「白糖」。",
  "donor": "白糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2040",
  "wordIds": [
   "yubao-60756-v-2040"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冰糖」。",
  "donor": "冰糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ⁵⁵tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2041",
  "wordIds": [
   "yubao-60756-v-2041"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「红糖」。",
  "donor": "红糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔŋ³³tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2044",
  "wordIds": [
   "yubao-60756-v-2044"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「浓茶」。",
  "donor": "浓茶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵɔŋ³³tsʰa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2052",
  "wordIds": [
   "yubao-60756-v-2052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八角香」。",
  "donor": "八角香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa³³kɔ³³ɕaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2053",
  "wordIds": [
   "yubao-60756-v-2053"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桂皮」。",
  "donor": "桂皮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kui⁵⁵pʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2068",
  "wordIds": [
   "yubao-60756-v-2068"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「硬饭」。",
  "donor": "硬饭",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋeŋ³³xuaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2070",
  "wordIds": [
   "yubao-60756-v-2070"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「碎米」。",
  "donor": "碎米",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui³³mi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2072",
  "wordIds": [
   "yubao-60756-v-2072"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「寡蛋」。",
  "donor": "寡蛋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kua⁵⁵taŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2080",
  "wordIds": [
   "yubao-60756-v-2080"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肌肉」。",
  "donor": "肌肉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵zu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2097",
  "wordIds": [
   "yubao-60756-v-2097"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「筋」。",
  "donor": "筋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2133",
  "wordIds": [
   "yubao-60756-v-2133"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「门牙」。",
  "donor": "门牙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "meŋ³³ŋa³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2145",
  "wordIds": [
   "yubao-60756-v-2145"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八字胡」。",
  "donor": "八字胡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa³³tsɿ³³xu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2155",
  "wordIds": [
   "yubao-60756-v-2155"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「汗毛」。",
  "donor": "汗毛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xaŋ³³mau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2160",
  "wordIds": [
   "yubao-60756-v-2160"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「虎口」。",
  "donor": "虎口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵³kʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2168",
  "wordIds": [
   "yubao-60756-v-2168"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「响屁」。",
  "donor": "响屁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵pʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2172",
  "wordIds": [
   "yubao-60756-v-2172"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「子宫」。",
  "donor": "子宫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵³kɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2184",
  "wordIds": [
   "yubao-60756-v-2184"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大病」。",
  "donor": "大病",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³³piŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2185",
  "wordIds": [
   "yubao-60756-v-2185"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「内伤」。",
  "donor": "内伤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lui³³saŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2202",
  "wordIds": [
   "yubao-60756-v-2202"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「忌口」。",
  "donor": "忌口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³kʰəu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2207",
  "wordIds": [
   "yubao-60756-v-2207"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「感冒」。",
  "donor": "感冒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵mau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2208",
  "wordIds": [
   "yubao-60756-v-2208"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「传染」。",
  "donor": "传染",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuaŋ³³zaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2211",
  "wordIds": [
   "yubao-60756-v-2211"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「按摩」。",
  "donor": "按摩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋaŋ⁵⁵mɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2213",
  "wordIds": [
   "yubao-60756-v-2213"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「发汗」。",
  "donor": "发汗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua³³xaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2219",
  "wordIds": [
   "yubao-60756-v-2219"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻风」。",
  "donor": "麻风",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³xɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2224",
  "wordIds": [
   "yubao-60756-v-2224"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「痢疾」。",
  "donor": "痢疾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li³⁵tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2225",
  "wordIds": [
   "yubao-60756-v-2225"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瘫痪」。",
  "donor": "瘫痪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵xuaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2229",
  "wordIds": [
   "yubao-60756-v-2229"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伤口」。",
  "donor": "伤口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵kʰəu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2232",
  "wordIds": [
   "yubao-60756-v-2232"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「痔疮」。",
  "donor": "痔疮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ³³tsʰuaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2233",
  "wordIds": [
   "yubao-60756-v-2233"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冻疮」。",
  "donor": "冻疮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɔŋ³³tsʰuaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2238",
  "wordIds": [
   "yubao-60756-v-2238"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「梅毒」。",
  "donor": "梅毒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³tu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2239",
  "wordIds": [
   "yubao-60756-v-2239"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伤口」。",
  "donor": "伤口",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵kʰəu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2243",
  "wordIds": [
   "yubao-60756-v-2243"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伤」。",
  "donor": "伤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2248",
  "wordIds": [
   "yubao-60756-v-2248"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻子」。",
  "donor": "麻子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2254",
  "wordIds": [
   "yubao-60756-v-2254"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「左撇子」。",
  "donor": "左撇子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔ⁵⁵pʰie⁵³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2256",
  "wordIds": [
   "yubao-60756-v-2256"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「近视」。",
  "donor": "近视",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2264",
  "wordIds": [
   "yubao-60756-v-2264"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瘫痪」。",
  "donor": "瘫痪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵xuaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2275",
  "wordIds": [
   "yubao-60756-v-2275"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年纪」。",
  "donor": "年纪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2276",
  "wordIds": [
   "yubao-60756-v-2276"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「送葬」。",
  "donor": "送葬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɔŋ³³tsaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2282",
  "wordIds": [
   "yubao-60756-v-2282"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「土葬」。",
  "donor": "土葬",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵⁵tsaŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2289",
  "wordIds": [
   "yubao-60756-v-2289"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「打卦」。",
  "donor": "打卦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵kua⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2297",
  "wordIds": [
   "yubao-60756-v-2297"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「经书」。",
  "donor": "经书",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵su³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2305",
  "wordIds": [
   "yubao-60756-v-2305"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「高个子」。",
  "donor": "高个子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kau⁵⁵kɔ⁵³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2306",
  "wordIds": [
   "yubao-60756-v-2306"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「光头」。",
  "donor": "光头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuaŋ⁵⁵tʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2309",
  "wordIds": [
   "yubao-60756-v-2309"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年轻人」。",
  "donor": "年轻人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³tɕʰiŋ³³zeŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2312",
  "wordIds": [
   "yubao-60756-v-2312"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「熟人」。",
  "donor": "熟人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su³³zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2316",
  "wordIds": [
   "yubao-60756-v-2316"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工人」。",
  "donor": "工人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2317",
  "wordIds": [
   "yubao-60756-v-2317"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「官」。",
  "donor": "官",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2318",
  "wordIds": [
   "yubao-60756-v-2318"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「头子」。",
  "donor": "头子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰəu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2319",
  "wordIds": [
   "yubao-60756-v-2319"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「土司王」。",
  "donor": "土司王",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵³sɿ³³uaŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2323",
  "wordIds": [
   "yubao-60756-v-2323"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老板」。",
  "donor": "老板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵paŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2326",
  "wordIds": [
   "yubao-60756-v-2326"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骗子」。",
  "donor": "骗子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiaŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2327",
  "wordIds": [
   "yubao-60756-v-2327"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胖子」。",
  "donor": "胖子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2330",
  "wordIds": [
   "yubao-60756-v-2330"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老百姓」。",
  "donor": "老百姓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵pe⁵³ɕiŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2331",
  "wordIds": [
   "yubao-60756-v-2331"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「姓」。",
  "donor": "姓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2333",
  "wordIds": [
   "yubao-60756-v-2333"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「兵」。",
  "donor": "兵",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2334",
  "wordIds": [
   "yubao-60756-v-2334"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老师」。",
  "donor": "老师",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2336",
  "wordIds": [
   "yubao-60756-v-2336"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「敌人」。",
  "donor": "敌人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2341",
  "wordIds": [
   "yubao-60756-v-2341"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「证人」。",
  "donor": "证人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ⁵⁵zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2344",
  "wordIds": [
   "yubao-60756-v-2344"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「接生婆」。",
  "donor": "接生婆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕe³³seŋ³³pʰɔ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2349",
  "wordIds": [
   "yubao-60756-v-2349"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「篾匠」。",
  "donor": "篾匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mie³³tɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2350",
  "wordIds": [
   "yubao-60756-v-2350"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铁匠」。",
  "donor": "铁匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰie³³tɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2356",
  "wordIds": [
   "yubao-60756-v-2356"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「私生子」。",
  "donor": "私生子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³seŋ³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2357",
  "wordIds": [
   "yubao-60756-v-2357"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「犯人」。",
  "donor": "犯人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ⁵⁵zeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2359",
  "wordIds": [
   "yubao-60756-v-2359"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「长辈」。",
  "donor": "长辈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ³⁵pe⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2367",
  "wordIds": [
   "yubao-60756-v-2367"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「姊妹」。",
  "donor": "姊妹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵me³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2372",
  "wordIds": [
   "yubao-60756-v-2372"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「表姐」。",
  "donor": "表姐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piau⁵⁵tɕe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2373",
  "wordIds": [
   "yubao-60756-v-2373"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「表妹」。",
  "donor": "表妹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piau⁵⁵me⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2374",
  "wordIds": [
   "yubao-60756-v-2374"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「表哥」。",
  "donor": "表哥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piau⁵⁵kɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2375",
  "wordIds": [
   "yubao-60756-v-2375"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「表弟」。",
  "donor": "表弟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piau³⁵ti⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2377",
  "wordIds": [
   "yubao-60756-v-2377"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「侄女子」。",
  "donor": "侄女子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ³³ȵi⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2382",
  "wordIds": [
   "yubao-60756-v-2382"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老祖宗」。",
  "donor": "老祖宗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵tsu⁵⁵tsɔŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2383",
  "wordIds": [
   "yubao-60756-v-2383"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「孤儿」。",
  "donor": "孤儿",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵ɚ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2384",
  "wordIds": [
   "yubao-60756-v-2384"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「母女俩」。",
  "donor": "母女俩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu⁵⁵ȵi⁵⁵liaŋ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2398",
  "wordIds": [
   "yubao-60756-v-2398"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亲家」。",
  "donor": "亲家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³ka³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2399",
  "wordIds": [
   "yubao-60756-v-2399"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亲家公」。",
  "donor": "亲家公",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³ka³³kɔŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2400",
  "wordIds": [
   "yubao-60756-v-2400"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亲家母」。",
  "donor": "亲家母",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³ka³³mu³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2401",
  "wordIds": [
   "yubao-60756-v-2401"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「父子」。",
  "donor": "父子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2402",
  "wordIds": [
   "yubao-60756-v-2402"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「父女」。",
  "donor": "父女",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu³³ȵi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2403",
  "wordIds": [
   "yubao-60756-v-2403"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「母子」。",
  "donor": "母子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2416",
  "wordIds": [
   "yubao-60756-v-2416"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「收割」。",
  "donor": "收割",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "səu³⁵kɔ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2419",
  "wordIds": [
   "yubao-60756-v-2419"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥料」。",
  "donor": "肥料",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xui³³liau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2430",
  "wordIds": [
   "yubao-60756-v-2430"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铲子」。",
  "donor": "铲子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2436",
  "wordIds": [
   "yubao-60756-v-2436"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铡刀」。",
  "donor": "铡刀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsa³³tau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2442",
  "wordIds": [
   "yubao-60756-v-2442"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「风车」。",
  "donor": "风车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔŋ³³tsʰe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2447",
  "wordIds": [
   "yubao-60756-v-2447"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鞭子」。",
  "donor": "鞭子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2454",
  "wordIds": [
   "yubao-60756-v-2454"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「马棚」。",
  "donor": "马棚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵⁵pʰɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2457",
  "wordIds": [
   "yubao-60756-v-2457"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「笼子」。",
  "donor": "笼子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɔŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2483",
  "wordIds": [
   "yubao-60756-v-2483"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火车」。",
  "donor": "火车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵³tsʰe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2484",
  "wordIds": [
   "yubao-60756-v-2484"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「汽车」。",
  "donor": "汽车",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³tsʰe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2489",
  "wordIds": [
   "yubao-60756-v-2489"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电话」。",
  "donor": "电话",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ³³xua³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2490",
  "wordIds": [
   "yubao-60756-v-2490"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「机器」。",
  "donor": "机器",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵tɕʰi⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2505",
  "wordIds": [
   "yubao-60756-v-2505"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「政府」。",
  "donor": "政府",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ³³xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2506",
  "wordIds": [
   "yubao-60756-v-2506"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乡政府」。",
  "donor": "乡政府",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵tseŋ³³xu³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2507",
  "wordIds": [
   "yubao-60756-v-2507"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「省」。",
  "donor": "省",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "seŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2509",
  "wordIds": [
   "yubao-60756-v-2509"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「村」。",
  "donor": "村",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2510",
  "wordIds": [
   "yubao-60756-v-2510"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「章子」。",
  "donor": "章子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2511",
  "wordIds": [
   "yubao-60756-v-2511"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「私章」。",
  "donor": "私章",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵tsaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2512",
  "wordIds": [
   "yubao-60756-v-2512"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「记号」。",
  "donor": "记号",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi³³xau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2514",
  "wordIds": [
   "yubao-60756-v-2514"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黑板」。",
  "donor": "黑板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xe³³paŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2524",
  "wordIds": [
   "yubao-60756-v-2524"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「放假」。",
  "donor": "放假",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ³³tɕa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2534",
  "wordIds": [
   "yubao-60756-v-2534"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「跳舞」。",
  "donor": "跳舞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiau³³u³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2539",
  "wordIds": [
   "yubao-60756-v-2539"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「琴」。",
  "donor": "琴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2551",
  "wordIds": [
   "yubao-60756-v-2551"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「相片」。",
  "donor": "相片",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ³³pʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2555",
  "wordIds": [
   "yubao-60756-v-2555"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墨汁」。",
  "donor": "墨汁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2556",
  "wordIds": [
   "yubao-60756-v-2556"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「糨糊」。",
  "donor": "糨糊",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕaŋ⁵⁵xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2557",
  "wordIds": [
   "yubao-60756-v-2557"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「地图」。",
  "donor": "地图",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti⁵⁵tʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2558",
  "wordIds": [
   "yubao-60756-v-2558"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「图画」。",
  "donor": "图画",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu³³xua³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2561",
  "wordIds": [
   "yubao-60756-v-2561"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算」。",
  "donor": "算",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2564",
  "wordIds": [
   "yubao-60756-v-2564"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「减」。",
  "donor": "减",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2569",
  "wordIds": [
   "yubao-60756-v-2569"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「对歌」。",
  "donor": "对歌",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tui³³kɔ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2643",
  "wordIds": [
   "yubao-60756-v-2643"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「争」。",
  "donor": "争",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2644",
  "wordIds": [
   "yubao-60756-v-2644"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「吃亏」。",
  "donor": "吃亏",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵³kʰui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2645",
  "wordIds": [
   "yubao-60756-v-2645"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「上当」。",
  "donor": "上当",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ³³taŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2646",
  "wordIds": [
   "yubao-60756-v-2646"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「道歉」。",
  "donor": "道歉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³³tɕʰaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2652",
  "wordIds": [
   "yubao-60756-v-2652"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「赌博」。",
  "donor": "赌博",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu⁵⁵pɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2660",
  "wordIds": [
   "yubao-60756-v-2660"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「点头」。",
  "donor": "点头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ⁵⁵tʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2668",
  "wordIds": [
   "yubao-60756-v-2668"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弹」。",
  "donor": "弹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2684",
  "wordIds": [
   "yubao-60756-v-2684"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「躺」。",
  "donor": "躺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2697",
  "wordIds": [
   "yubao-60756-v-2697"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「翻」。",
  "donor": "翻",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2707",
  "wordIds": [
   "yubao-60756-v-2707"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「染」。",
  "donor": "染",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2727",
  "wordIds": [
   "yubao-60756-v-2727"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「服侍」。",
  "donor": "服侍",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵⁵sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2728",
  "wordIds": [
   "yubao-60756-v-2728"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「认罪」。",
  "donor": "认罪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zeŋ³³tsui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2729",
  "wordIds": [
   "yubao-60756-v-2729"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「包庇」。",
  "donor": "包庇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵pʰi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2736",
  "wordIds": [
   "yubao-60756-v-2736"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「瞄准」。",
  "donor": "瞄准",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miau³³tsun⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2755",
  "wordIds": [
   "yubao-60756-v-2755"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「含」。",
  "donor": "含",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2787",
  "wordIds": [
   "yubao-60756-v-2787"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「照顾」。",
  "donor": "照顾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau³³ku³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2793",
  "wordIds": [
   "yubao-60756-v-2793"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胜利」。",
  "donor": "胜利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "seŋ³³li³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2811",
  "wordIds": [
   "yubao-60756-v-2811"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钉」。",
  "donor": "钉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "teŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2817",
  "wordIds": [
   "yubao-60756-v-2817"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「赌气」。",
  "donor": "赌气",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³³tɕʰi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2824",
  "wordIds": [
   "yubao-60756-v-2824"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伤心」。",
  "donor": "伤心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵ɕiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2826",
  "wordIds": [
   "yubao-60756-v-2826"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「恨」。",
  "donor": "恨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xeŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2831",
  "wordIds": [
   "yubao-60756-v-2831"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「放心」。",
  "donor": "放心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ³³ɕiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2833",
  "wordIds": [
   "yubao-60756-v-2833"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「变」。",
  "donor": "变",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2850",
  "wordIds": [
   "yubao-60756-v-2850"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正」。",
  "donor": "正",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2851",
  "wordIds": [
   "yubao-60756-v-2851"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「反」。",
  "donor": "反",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2853",
  "wordIds": [
   "yubao-60756-v-2853"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「横」。",
  "donor": "横",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xun³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2856",
  "wordIds": [
   "yubao-60756-v-2856"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「满」。",
  "donor": "满",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2859",
  "wordIds": [
   "yubao-60756-v-2859"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冷清」。",
  "donor": "冷清",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "leŋ⁵⁵tɕʰiŋ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2862",
  "wordIds": [
   "yubao-60756-v-2862"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「嫩」。",
  "donor": "嫩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lun³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2865",
  "wordIds": [
   "yubao-60756-v-2865"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乱」。",
  "donor": "乱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "luaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2868",
  "wordIds": [
   "yubao-60756-v-2868"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「暗」。",
  "donor": "暗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ŋaŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2875",
  "wordIds": [
   "yubao-60756-v-2875"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「纯」。",
  "donor": "纯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sun³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2881",
  "wordIds": [
   "yubao-60756-v-2881"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「清楚」。",
  "donor": "清楚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵tsʰu⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2882",
  "wordIds": [
   "yubao-60756-v-2882"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「模糊」。",
  "donor": "模糊",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɔ³³xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2885",
  "wordIds": [
   "yubao-60756-v-2885"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「空闲」。",
  "donor": "空闲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɔŋ⁵⁵ɕaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2891",
  "wordIds": [
   "yubao-60756-v-2891"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「浪费」。",
  "donor": "浪费",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ³³xui³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2894",
  "wordIds": [
   "yubao-60756-v-2894"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「聪明」。",
  "donor": "聪明",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɔŋ⁵⁵miŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2898",
  "wordIds": [
   "yubao-60756-v-2898"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「慌里慌张」。",
  "donor": "慌里慌张",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ⁵⁵li³³xuaŋ⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     4
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2899",
  "wordIds": [
   "yubao-60756-v-2899"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻利」。",
  "donor": "麻利",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³⁵li⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2903",
  "wordIds": [
   "yubao-60756-v-2903"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「可怜」。",
  "donor": "可怜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɔ⁵⁵liaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2906",
  "wordIds": [
   "yubao-60756-v-2906"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「孤独」。",
  "donor": "孤独",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵tu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2907",
  "wordIds": [
   "yubao-60756-v-2907"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亲」。",
  "donor": "亲",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2909",
  "wordIds": [
   "yubao-60756-v-2909"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「贪心」。",
  "donor": "贪心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ³³ɕiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2912",
  "wordIds": [
   "yubao-60756-v-2912"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十二」。",
  "donor": "十二",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³ɚ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2913",
  "wordIds": [
   "yubao-60756-v-2913"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十三」。",
  "donor": "十三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³saŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2914",
  "wordIds": [
   "yubao-60756-v-2914"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十四」。",
  "donor": "十四",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2915",
  "wordIds": [
   "yubao-60756-v-2915"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十五」。",
  "donor": "十五",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³u³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2916",
  "wordIds": [
   "yubao-60756-v-2916"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十六」。",
  "donor": "十六",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵lu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2917",
  "wordIds": [
   "yubao-60756-v-2917"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十七」。",
  "donor": "十七",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³⁵tɕʰi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2918",
  "wordIds": [
   "yubao-60756-v-2918"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十八」。",
  "donor": "十八",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³pa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2921",
  "wordIds": [
   "yubao-60756-v-2921"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「四十」。",
  "donor": "四十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2922",
  "wordIds": [
   "yubao-60756-v-2922"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「五十」。",
  "donor": "五十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u⁵⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2923",
  "wordIds": [
   "yubao-60756-v-2923"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「六十」。",
  "donor": "六十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2924",
  "wordIds": [
   "yubao-60756-v-2924"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「七十」。",
  "donor": "七十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2925",
  "wordIds": [
   "yubao-60756-v-2925"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八十」。",
  "donor": "八十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa³⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2928",
  "wordIds": [
   "yubao-60756-v-2928"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「百把个」。",
  "donor": "百把个",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pe³³pa⁵⁵kɔ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2929",
  "wordIds": [
   "yubao-60756-v-2929"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「千把个」。",
  "donor": "千把个",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰaŋ⁵⁵pa⁵³kɔ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2933",
  "wordIds": [
   "yubao-60756-v-2933"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十多个」。",
  "donor": "十多个",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³tɔ³³kɔ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2934",
  "wordIds": [
   "yubao-60756-v-2934"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第二」。",
  "donor": "第二",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³ɚ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2935",
  "wordIds": [
   "yubao-60756-v-2935"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第三」。",
  "donor": "第三",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³saŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2939",
  "wordIds": [
   "yubao-60756-v-2939"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「串」。",
  "donor": "串",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2948",
  "wordIds": [
   "yubao-60756-v-2948"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「两」。",
  "donor": "两",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2954",
  "wordIds": [
   "yubao-60756-v-2954"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「寸」。",
  "donor": "寸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰun⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2956",
  "wordIds": [
   "yubao-60756-v-2956"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「丈」。",
  "donor": "丈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2973",
  "wordIds": [
   "yubao-60756-v-2973"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「到底」。",
  "donor": "到底",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³³ti³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2974",
  "wordIds": [
   "yubao-60756-v-2974"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「差不多」。",
  "donor": "差不多",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa⁵⁵pu³³tɔ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2975",
  "wordIds": [
   "yubao-60756-v-2975"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起码」。",
  "donor": "起码",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵ma³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2991",
  "wordIds": [
   "yubao-60756-v-2991"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「难道」。",
  "donor": "难道",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "naŋ³³tau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2992",
  "wordIds": [
   "yubao-60756-v-2992"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「到底」。",
  "donor": "到底",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tau³³ti³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2995",
  "wordIds": [
   "yubao-60756-v-2995"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「暂时」。",
  "donor": "暂时",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsaŋ⁵⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2997",
  "wordIds": [
   "yubao-60756-v-2997"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「居然」。",
  "donor": "居然",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵zaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0015",
  "wordIds": [
   "yubao-60823-v-0015"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冰雹」。",
  "donor": "冰雹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pĩ⁵⁵pʰau¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0050",
  "wordIds": [
   "yubao-60823-v-0050"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水泥」。",
  "donor": "水泥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵⁵ni⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0052",
  "wordIds": [
   "yubao-60823-v-0052"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「砖」。",
  "donor": "砖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0067",
  "wordIds": [
   "yubao-60823-v-0067"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「时候」。",
  "donor": "时候",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³xɤu¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0105",
  "wordIds": [
   "yubao-60823-v-0105"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「冬至」。",
  "donor": "冬至",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tũ⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0121",
  "wordIds": [
   "yubao-60823-v-0121"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「中间」。",
  "donor": "中间",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsũ⁵⁵kã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0185",
  "wordIds": [
   "yubao-60823-v-0185"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「包谷」。",
  "donor": "包谷",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵ku³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0212",
  "wordIds": [
   "yubao-60823-v-0212"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uã³³kua¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0216",
  "wordIds": [
   "yubao-60823-v-0216"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「红苕」。",
  "donor": "红苕",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xũ³¹sau¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0261",
  "wordIds": [
   "yubao-60823-v-0261"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骡子」。",
  "donor": "骡子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo³³tsɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0298",
  "wordIds": [
   "yubao-60823-v-0298"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「街上」。",
  "donor": "街上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵sã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0353",
  "wordIds": [
   "yubao-60823-v-0353"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帕子」。",
  "donor": "帕子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰa¹³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0354",
  "wordIds": [
   "yubao-60823-v-0354"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「帕子」。",
  "donor": "帕子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰa¹³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0358",
  "wordIds": [
   "yubao-60823-v-0358"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「剪刀」。",
  "donor": "剪刀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵tau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0361",
  "wordIds": [
   "yubao-60823-v-0361"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「伞」。",
  "donor": "伞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0378",
  "wordIds": [
   "yubao-60823-v-0378"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「袜子」。",
  "donor": "袜子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ua³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0379",
  "wordIds": [
   "yubao-60823-v-0379"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「围巾」。",
  "donor": "围巾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ui³³tɕĩ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0382",
  "wordIds": [
   "yubao-60823-v-0382"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扣子」。",
  "donor": "扣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɤu¹³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0394",
  "wordIds": [
   "yubao-60823-v-0394"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「包子」。",
  "donor": "包子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0395",
  "wordIds": [
   "yubao-60823-v-0395"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「饺子」。",
  "donor": "饺子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiau⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0399",
  "wordIds": [
   "yubao-60823-v-0399"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「豆浆」。",
  "donor": "豆浆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɤu¹³tɕiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0411",
  "wordIds": [
   "yubao-60823-v-0411"
  ],
  "kind": "借词来源",
  "text": "「肝」部分（第 2 音节）可能借自西南官话。",
  "donor": "肝",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵kã⁵⁵",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0423",
  "wordIds": [
   "yubao-60823-v-0423"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄酒」。",
  "donor": "黄酒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuã³³tɕiɤu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0537",
  "wordIds": [
   "yubao-60823-v-0537"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「新郎子」。",
  "donor": "新郎子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕĩ⁵⁵lã⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0549",
  "wordIds": [
   "yubao-60823-v-0549"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「生日」。",
  "donor": "生日",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɤ̃⁵⁵zɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0568",
  "wordIds": [
   "yubao-60823-v-0568"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「和尚」。",
  "donor": "和尚",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xo³³sã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0571",
  "wordIds": [
   "yubao-60823-v-0571"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算命子」。",
  "donor": "算命子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suã¹³mĩ⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0583",
  "wordIds": [
   "yubao-60823-v-0583"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「老人家」。",
  "donor": "老人家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵zɤ̃⁵⁵ka⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0596",
  "wordIds": [
   "yubao-60823-v-0596"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「师傅」。",
  "donor": "师傅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵³xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0607",
  "wordIds": [
   "yubao-60823-v-0607"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「癫子」。",
  "donor": "癫子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiã⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0662",
  "wordIds": [
   "yubao-60823-v-0662"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「名字」。",
  "donor": "名字",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mĩ³¹tsɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0679",
  "wordIds": [
   "yubao-60823-v-0679"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「车轮子」。",
  "donor": "车轮子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɤ⁵⁵lɤ̃⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0688",
  "wordIds": [
   "yubao-60823-v-0688"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起子」。",
  "donor": "起子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0702",
  "wordIds": [
   "yubao-60823-v-0702"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铜钱」。",
  "donor": "铜钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰũ³¹tɕʰiã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0705",
  "wordIds": [
   "yubao-60823-v-0705"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「本钱」。",
  "donor": "本钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɤ̃⁵⁵tɕʰiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0712",
  "wordIds": [
   "yubao-60823-v-0712"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「算盘」。",
  "donor": "算盘",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "suã³¹pʰã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0716",
  "wordIds": [
   "yubao-60823-v-0716"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「街上」。",
  "donor": "街上",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵sã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0717",
  "wordIds": [
   "yubao-60823-v-0717"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「庙会」。",
  "donor": "庙会",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miau¹³xui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0722",
  "wordIds": [
   "yubao-60823-v-0722"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「考试」。",
  "donor": "考试",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰau⁵⁵sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0736",
  "wordIds": [
   "yubao-60823-v-0736"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「风筝」。",
  "donor": "风筝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xũ⁵⁵tɤ̃⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0811",
  "wordIds": [
   "yubao-60823-v-0811"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「挡」。",
  "donor": "挡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0847",
  "wordIds": [
   "yubao-60823-v-0847"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「挽」。",
  "donor": "挽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0860",
  "wordIds": [
   "yubao-60823-v-0860"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「转」。",
  "donor": "转",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0879",
  "wordIds": [
   "yubao-60823-v-0879"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「相信」。",
  "donor": "相信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiã⁵⁵ɕĩ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0901",
  "wordIds": [
   "yubao-60823-v-0901"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「不是」。",
  "donor": "不是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu³³sɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0943",
  "wordIds": [
   "yubao-60823-v-0943"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「宽」。",
  "donor": "宽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰuã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0952",
  "wordIds": [
   "yubao-60823-v-0952"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「深」。",
  "donor": "深",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɤ̃⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0954",
  "wordIds": [
   "yubao-60823-v-0954"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「清」。",
  "donor": "清",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0959",
  "wordIds": [
   "yubao-60823-v-0959"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尖」。",
  "donor": "尖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0960",
  "wordIds": [
   "yubao-60823-v-0960"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「平」。",
  "donor": "平",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰĩ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0992",
  "wordIds": [
   "yubao-60823-v-0992"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「凉快」。",
  "donor": "凉快",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liã³³kʰuai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "complete-components-4"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1031",
  "wordIds": [
   "yubao-60823-v-1031"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「味道」。",
  "donor": "味道",
  "donorVariety": "西南官话",
  "scope": "whole",
  
... 481671 bytes omitted ...
-2026-10-23"
 },
 {
  "id": "chinese-loan-w965",
  "wordIds": [
   "w965"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「机会」。",
  "donor": "机会",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵fei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0171",
  "wordIds": [
   "yubao-60756-v-0171"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「核桃」。",
  "donor": "核桃",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xe³³tʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289201",
  "wordIds": [
   "stedt-rn-289201"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「检查」。",
  "donor": "检查",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵tsʰa²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1272",
  "wordIds": [
   "yubao-60823-v-1272"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「沙漠」。",
  "donor": "沙漠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sa⁵⁵mo³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1272",
  "wordIds": [
   "yubao-60824-v-1272"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「沙漠」。",
  "donor": "沙漠",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sa³³mo²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2286",
  "wordIds": [
   "yubao-60756-v-2286"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「法术」。",
  "donor": "法术",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua³³su³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2286",
  "wordIds": [
   "yubao-60824-v-2286"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「法术」。",
  "donor": "法术",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua²¹su¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w935",
  "wordIds": [
   "w935"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火药」。",
  "donor": "火药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɔ⁵⁵jau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1291",
  "wordIds": [
   "yubao-60824-v-1291"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「煤渣」。",
  "donor": "煤渣",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mei²¹tsa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1548",
  "wordIds": [
   "yubao-60824-v-1548"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「熊掌」。",
  "donor": "熊掌",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiõ¹³tsã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1564",
  "wordIds": [
   "yubao-60823-v-1564"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「牦牛」。",
  "donor": "牦牛",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mau³³niɤu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2458",
  "wordIds": [
   "yubao-60756-v-2458"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「猪槽」。",
  "donor": "猪槽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵tsʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1305",
  "wordIds": [
   "yubao-60823-v-1305"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「玛瑙」。",
  "donor": "玛瑙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma⁵⁵nau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w602",
  "wordIds": [
   "w602"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电话」。",
  "donor": "电话",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiɛn²⁴fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1385",
  "wordIds": [
   "w1385"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「留情」。",
  "donor": "留情",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liu²¹tɕʰiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0515",
  "wordIds": [
   "yubao-60823-v-0515"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「疤子」。",
  "donor": "疤子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1764",
  "wordIds": [
   "yubao-60756-v-1764"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「皮箱」。",
  "donor": "皮箱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰi³³ɕaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2020",
  "wordIds": [
   "w2020"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「社会」。",
  "donor": "社会",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɤ²⁴fei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1727",
  "wordIds": [
   "yubao-60823-v-1727"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「窑子」。",
  "donor": "窑子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiau⁵⁵tsɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-387911",
  "wordIds": [
   "stedt-rn-387911"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第一」。",
  "donor": "第一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³⁵ji³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w593",
  "wordIds": [
   "w593"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「第一」。",
  "donor": "第一",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti²⁴ji⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1913",
  "wordIds": [
   "yubao-60824-v-1913"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「筲箕」。",
  "donor": "筲箕",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sau³³tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1882",
  "wordIds": [
   "yubao-60756-v-1882"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箍子」。",
  "donor": "箍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1882",
  "wordIds": [
   "yubao-60823-v-1882"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箍子」。",
  "donor": "箍子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1882",
  "wordIds": [
   "yubao-60824-v-1882"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「箍箍」。",
  "donor": "箍箍",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku³³ku³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288819",
  "wordIds": [
   "stedt-rn-288819"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箩筐」。",
  "donor": "箩筐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo²¹kʰuã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289687",
  "wordIds": [
   "stedt-rn-289687"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「篱笆」。",
  "donor": "篱笆",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li²¹pa²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2023",
  "wordIds": [
   "yubao-60756-v-2023"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「粑粑」。",
  "donor": "粑粑",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa⁵⁵pa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2023",
  "wordIds": [
   "yubao-60823-v-2023"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「粑粑」。",
  "donor": "粑粑",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa⁵⁵pa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2648",
  "wordIds": [
   "w2648"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「糟蹋」。",
  "donor": "糟蹋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵tʰa⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2026",
  "wordIds": [
   "yubao-60756-v-2026"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「素菜」。",
  "donor": "素菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su³³tsʰɛ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288851",
  "wordIds": [
   "stedt-rn-288851"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥皂」。",
  "donor": "肥皂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuei²¹tsau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289787",
  "wordIds": [
   "stedt-rn-289787"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「肥皂」。",
  "donor": "肥皂",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fei¹³tsau⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "fei¹³tsaɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0355",
  "wordIds": [
   "yubao-60823-v-0355"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥皂」。",
  "donor": "肥皂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xui³³tsau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2249",
  "wordIds": [
   "yubao-60756-v-2249"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胎记」。",
  "donor": "胎记",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɛ⁵⁵tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2271",
  "wordIds": [
   "yubao-60823-v-2271"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「脐带子」。",
  "donor": "脐带子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³tai¹³tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1267",
  "wordIds": [
   "w1267"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「腊月」。",
  "donor": "腊月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "la²⁴jɤ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289643",
  "wordIds": [
   "stedt-rn-289643"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「舅舅」。",
  "donor": "舅舅",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu̵³⁵tɕiu̵²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕiʉ³⁵tɕiʉ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1072",
  "wordIds": [
   "w1072"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「舅舅」。",
  "donor": "舅舅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiu²⁴tɕiu⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕiu³⁵tɕiu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0632",
  "wordIds": [
   "yubao-60823-v-0632"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「舅舅」。",
  "donor": "舅舅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɤu¹³tɕiɤu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-189744",
  "wordIds": [
   "stedt-rn-189744"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦荞」。",
  "donor": "苦荞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu²¹tɕʰiau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1737",
  "wordIds": [
   "w1737"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苹果」。",
  "donor": "苹果",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ²¹kuɔ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0160",
  "wordIds": [
   "yubao-60756-v-0160"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苹果」。",
  "donor": "苹果",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiŋ³³kɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0563",
  "wordIds": [
   "yubao-60756-v-0563"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「菩萨」。",
  "donor": "菩萨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰu³³sa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0563",
  "wordIds": [
   "yubao-60823-v-0563"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「菩萨」。",
  "donor": "菩萨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰu³³sa¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1416",
  "wordIds": [
   "yubao-60756-v-1416"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「葡萄」。",
  "donor": "葡萄",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰu³³tʰau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288574",
  "wordIds": [
   "stedt-rn-288574"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「螃蟹」。",
  "donor": "螃蟹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰã²¹ka²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1694",
  "wordIds": [
   "w1694"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「螃蟹」。",
  "donor": "螃蟹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ²¹ka⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0256",
  "wordIds": [
   "yubao-60756-v-0256"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「螃蟹」。",
  "donor": "螃蟹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ³³ka³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0256",
  "wordIds": [
   "yubao-60823-v-0256"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「螃蟹」。",
  "donor": "螃蟹",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰã³³ka⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1614",
  "wordIds": [
   "yubao-60756-v-1614"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「螳螂」。",
  "donor": "螳螂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰaŋ³³laŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1545",
  "wordIds": [
   "yubao-60824-v-1545"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「豹子」。",
  "donor": "豹子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau³³tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1790",
  "wordIds": [
   "w1790"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「起花」。",
  "donor": "起花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²¹fa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-127380",
  "wordIds": [
   "stedt-rn-127380"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「跛子」。",
  "donor": "跛子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pai³³ tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w837",
  "wordIds": [
   "w837"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「还是」。",
  "donor": "还是",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xai²¹sɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2059",
  "wordIds": [
   "yubao-60823-v-2059"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「酥油茶」。",
  "donor": "酥油茶",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵ʑiɤu³³tsʰa³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2381",
  "wordIds": [
   "yubao-60756-v-2381"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「重孙」。",
  "donor": "重孙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɔŋ³³sun⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-201321",
  "wordIds": [
   "stedt-rn-201321"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铲子」。",
  "donor": "铲子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰan²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1797",
  "wordIds": [
   "yubao-60756-v-1797"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「雨衣」。",
  "donor": "雨衣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑi⁵⁵ʑi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0703",
  "wordIds": [
   "yubao-60824-v-0703"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「零钱」。",
  "donor": "零钱",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lẽ¹³dʑiã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1441",
  "wordIds": [
   "yubao-60823-v-1441"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「青苔」。",
  "donor": "青苔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ⁵⁵tʰai⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w743",
  "wordIds": [
   "w743"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「革命」。",
  "donor": "革命",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kɤ²¹miŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1382",
  "wordIds": [
   "w1382"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「领导」。",
  "donor": "领导",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liŋ⁵⁵tau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1653",
  "wordIds": [
   "yubao-60823-v-1653"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鲈鱼」。",
  "donor": "鲈鱼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu¹³ʑi¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0250",
  "wordIds": [
   "yubao-60756-v-0250"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鲤鱼」。",
  "donor": "鲤鱼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "li⁵⁵ʑi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2908",
  "wordIds": [
   "yubao-60756-v-2908"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「齐心」。",
  "donor": "齐心",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³ɕiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2588",
  "wordIds": [
   "w2588"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「以前」。",
  "donor": "以前",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji⁵⁵tɕʰiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1753",
  "wordIds": [
   "yubao-60756-v-1753"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「围墙」。",
  "donor": "围墙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ui³³tɕʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1756",
  "wordIds": [
   "yubao-60756-v-1756"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「土墙」。",
  "donor": "土墙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵⁵tɕʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1752",
  "wordIds": [
   "yubao-60756-v-1752"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墙壁」。",
  "donor": "墙壁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰaŋ³³pʰi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2254",
  "wordIds": [
   "yubao-60824-v-2254"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「左撇子」。",
  "donor": "左撇子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tso⁵⁵pʰiã¹³tsi³⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2324",
  "wordIds": [
   "yubao-60756-v-2324"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「强盗」。",
  "donor": "强盗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰaŋ³³tau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1885",
  "wordIds": [
   "yubao-60756-v-1885"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「槌子」。",
  "donor": "槌子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰui³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2486",
  "wordIds": [
   "yubao-60756-v-2486"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「渡船」。",
  "donor": "渡船",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu⁵⁵tsʰuaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2016",
  "wordIds": [
   "yubao-60756-v-2016"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「猪腰子」。",
  "donor": "猪腰子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵ʑau⁵⁵tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1507",
  "wordIds": [
   "yubao-60756-v-1507"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「苦荞」。",
  "donor": "苦荞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵⁵tɕʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0104",
  "wordIds": [
   "yubao-60756-v-0104"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「中秋」。",
  "donor": "中秋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔŋ⁵⁵tɕʰu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1053",
  "wordIds": [
   "w1053"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「京城」。",
  "donor": "京城",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiŋ⁵⁵tsʰɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w466",
  "wordIds": [
   "w466"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「从来」。",
  "donor": "从来",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɔŋ²¹lai²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0683",
  "wordIds": [
   "yubao-60756-v-0683"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「年成」。",
  "donor": "年成",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ȵaŋ³³tsʰeŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-189438",
  "wordIds": [
   "stedt-rn-189438"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「庄稼」。",
  "donor": "庄稼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsuan⁵⁵tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2786",
  "wordIds": [
   "yubao-60756-v-2786"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「报仇」。",
  "donor": "报仇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵⁵tsʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2445",
  "wordIds": [
   "yubao-60823-v-2445"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「撮箕」。",
  "donor": "撮箕",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰo³³tɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1579",
  "wordIds": [
   "w1579"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木匠」。",
  "donor": "木匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu²⁴tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1002",
  "wordIds": [
   "w1002"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「检查」。",
  "donor": "检查",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵tsʰa²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1426",
  "wordIds": [
   "yubao-60756-v-1426"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「橙子」。",
  "donor": "橙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰeŋ³³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2895",
  "wordIds": [
   "yubao-60756-v-2895"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「狡猾」。",
  "donor": "狡猾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕau³⁵xua⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2460",
  "wordIds": [
   "w2460"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「现成」。",
  "donor": "现成",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴tsʰɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1331",
  "wordIds": [
   "yubao-60756-v-1331"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「秋天」。",
  "donor": "秋天",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰu⁵⁵tʰiaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1005",
  "wordIds": [
   "w1005"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「简介」。",
  "donor": "简介",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵¹kai²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0355",
  "wordIds": [
   "yubao-60756-v-0355"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「肥皂」。",
  "donor": "肥皂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xui³³tsʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2054",
  "wordIds": [
   "yubao-60756-v-2054"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「花椒」。",
  "donor": "花椒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua⁵⁵tɕau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0199",
  "wordIds": [
   "yubao-60756-v-0199"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「芹菜」。",
  "donor": "芹菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ³³tsʰɛ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1271",
  "wordIds": [
   "yubao-60824-v-1271"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「草原」。",
  "donor": "草原",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵jyã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0395",
  "wordIds": [
   "yubao-60756-v-0395"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「饺子」。",
  "donor": "饺子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕau⁵³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1422",
  "wordIds": [
   "yubao-60756-v-1422"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香蕉」。",
  "donor": "香蕉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵tɕau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2889",
  "wordIds": [
   "yubao-60756-v-2889"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「不要紧」。",
  "donor": "不要紧",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu³³ʑau³³tɕiŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2378",
  "wordIds": [
   "yubao-60756-v-2378"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「外甥女」。",
  "donor": "外甥女",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uɛ³³seŋ³³ȵi³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1945",
  "wordIds": [
   "yubao-60756-v-1945"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「收音机」。",
  "donor": "收音机",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "səu³³ʑiŋ³³tɕi³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2385",
  "wordIds": [
   "yubao-60756-v-2385"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「男朋友」。",
  "donor": "男朋友",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "naŋ³³pʰɔŋ³³ʑu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0258",
  "wordIds": [
   "yubao-60824-v-0258"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「癞蛤蟆」。",
  "donor": "癞蛤蟆",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lɑi³⁵xa¹³ma³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1514",
  "wordIds": [
   "yubao-60756-v-1514"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蓖麻子」。",
  "donor": "蓖麻子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piŋ⁵⁵ma³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1664",
  "wordIds": [
   "yubao-60756-v-1664"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「钓鱼竿」。",
  "donor": "钓鱼竿",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiau⁵⁵ʑi⁵⁵kaŋ⁵³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w62",
  "wordIds": [
   "w62"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「上下」。",
  "donor": "上下",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "-saŋ²⁴ɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2926",
  "wordIds": [
   "yubao-60756-v-2926"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「九十」。",
  "donor": "九十",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕu⁵⁵sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1928",
  "wordIds": [
   "w1928"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「人头」。",
  "donor": "人头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zɜŋ²¹tʰu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2469",
  "wordIds": [
   "yubao-60756-v-2469"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「价钱」。",
  "donor": "价钱",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕa⁵⁵tɕʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2366",
  "wordIds": [
   "yubao-60756-v-2366"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「兄弟」。",
  "donor": "兄弟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕɔŋ⁵⁵ti⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1362",
  "wordIds": [
   "w1362"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「凉鞋」。",
  "donor": "凉鞋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liɛn²¹xai²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1362",
  "wordIds": [
   "yubao-60756-v-1362"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「初九」。",
  "donor": "初九",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵tɕu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2919",
  "wordIds": [
   "yubao-60756-v-2919"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十九」。",
  "donor": "十九",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵tɕu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2354",
  "wordIds": [
   "yubao-60756-v-2354"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「叛徒」。",
  "donor": "叛徒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ⁵⁵tʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-290104",
  "wordIds": [
   "stedt-rn-290104"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「团结」。",
  "donor": "团结",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "duã¹³tɕe²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2333",
  "wordIds": [
   "w2333"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「团结」。",
  "donor": "团结",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰuɛn²¹tɕiɛ²¹",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tʰuã²¹tɕe²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w531",
  "wordIds": [
   "w531"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大姐」。",
  "donor": "大姐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta²¹tɕiɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2362",
  "wordIds": [
   "yubao-60756-v-2362"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大舅」。",
  "donor": "大舅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta³³tɕu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2329",
  "wordIds": [
   "w2329"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「头子」。",
  "donor": "头子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1966",
  "wordIds": [
   "yubao-60756-v-1966"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「夹衣」。",
  "donor": "夹衣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕa³³ʑi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0532",
  "wordIds": [
   "yubao-60756-v-0532"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「嫁妆」。",
  "donor": "嫁妆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕa³³tsuaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2363",
  "wordIds": [
   "yubao-60756-v-2363"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小舅」。",
  "donor": "小舅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕau⁵⁵tɕu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0636",
  "wordIds": [
   "yubao-60756-v-0636"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「弟兄」。",
  "donor": "弟兄",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ti³³ɕɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w4720",
  "wordIds": [
   "w4720"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「批评」。",
  "donor": "批评",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰei⁵⁵pʰiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1741",
  "wordIds": [
   "yubao-60756-v-1741"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「栏杆」。",
  "donor": "栏杆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "laŋ³³kʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1735",
  "wordIds": [
   "yubao-60756-v-1735"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「榫头」。",
  "donor": "榫头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sun⁵⁵tʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289409",
  "wordIds": [
   "stedt-rn-289409"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「池塘」。",
  "donor": "池塘",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰe³⁵dã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1866",
  "wordIds": [
   "w1866"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「清香」。",
  "donor": "清香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ⁵⁵ɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
 "id": "chinese-loan-w1702",
 "wordIds": [
  "w1702"
 ],
 "kind": "借词来源",
 "text": "可能借自西南官话「炮竹」。",
 "donor": "炮竹",
 "donorVariety": "西南官话",
 "scope": "whole",
 "reviewedForms": [
  {
   "ipa": "pʰau²⁴tsu⁵⁵",
   "span": [
    1,
    2
   ]
  }
 ],
 "reviewBatch": "coverage-pass-2026-10-23"
},
 {
  "id": "chinese-loan-yubao-60756-v-2346",
  "wordIds": [
   "yubao-60756-v-2346"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「王后」。",
  "donor": "王后",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xuaŋ³³xəu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2274",
  "wordIds": [
   "w2274"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「田坎」。",
  "donor": "田坎",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰiɛn²¹kʰaŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1782",
  "wordIds": [
   "yubao-60756-v-1782"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「电池」。",
  "donor": "电池",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ⁵⁵tsʰɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1755",
  "wordIds": [
   "yubao-60824-v-1755"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「砖墙」。",
  "donor": "砖墙",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsyã³³dʑiã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0066",
  "wordIds": [
   "yubao-60756-v-0066"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「磁铁」。",
  "donor": "磁铁",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ³³tʰie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2443",
  "wordIds": [
   "yubao-60756-v-2443"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「磙子」。",
  "donor": "磙子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kun⁵⁵tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0567",
  "wordIds": [
   "yubao-60756-v-0567"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「祠堂」。",
  "donor": "祠堂",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ³³tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1039",
  "wordIds": [
   "w1039"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「结束」。",
  "donor": "结束",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛ²¹su²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2106",
  "wordIds": [
   "yubao-60824-v-2106"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「脑髓」。",
  "donor": "脑髓",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "nau⁵⁵sui²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2538",
  "wordIds": [
   "yubao-60756-v-2538"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「腰鼓」。",
  "donor": "腰鼓",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑau⁵⁵ku³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w368",
  "wordIds": [
   "w368"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「茶罐」。",
  "donor": "茶罐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa²¹kuɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2027",
  "wordIds": [
   "yubao-60756-v-2027"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「荤菜」。",
  "donor": "荤菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xun⁵⁵tsʰɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1527",
  "wordIds": [
   "yubao-60756-v-1527"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蕨菜」。",
  "donor": "蕨菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕe³³tsʰɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-43509",
  "wordIds": [
   "stedt-rn-43509"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「辫子」。",
  "donor": "辫子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pia¹³ tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1808",
  "wordIds": [
   "yubao-60824-v-1808"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「锅铲」。",
  "donor": "锅铲",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ko⁵⁵tsã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-183828",
  "wordIds": [
   "stedt-rn-183828"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「闰月」。",
  "donor": "闰月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zən⁵⁵jie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0201",
  "wordIds": [
   "yubao-60756-v-0201"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「韭菜」。",
  "donor": "韭菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕu³⁵tsʰɛ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },

 {
  "id": "chinese-loan-stedt-rn-289805",
  "wordIds": [
   "stedt-rn-289805"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「飞机」。",
  "donor": "飞机",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fuei³³tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0393",
  "wordIds": [
   "yubao-60823-v-0393"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「馒头」。",
  "donor": "馒头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mã³³tʰɤu¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2462",
  "wordIds": [
   "w2462"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香蕉」。",
  "donor": "香蕉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵tɕiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0605",
  "wordIds": [
   "yubao-60823-v-0605"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「驼子」。",
  "donor": "驼子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰo³³tsɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2254",
  "wordIds": [
   "yubao-60823-v-2254"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「左撇子」。",
  "donor": "左撇子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tso⁵⁵pʰiau³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w481",
  "wordIds": [
   "w481"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「传」。",
  "donor": "传",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰuɛn²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289825",
  "wordIds": [
   "stedt-rn-289825"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「球」。",
  "donor": "球",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiu̵³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2567",
  "wordIds": [
   "yubao-60823-v-2567"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「球」。",
  "donor": "球",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɤu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1344",
  "wordIds": [
   "yubao-60756-v-1344"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「七月」。",
  "donor": "七月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1340",
  "wordIds": [
   "yubao-60756-v-1340"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「三月」。",
  "donor": "三月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1339",
  "wordIds": [
   "yubao-60756-v-1339"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「二月」。",
  "donor": "二月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɚ³⁵ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288672",
  "wordIds": [
   "stedt-rn-288672"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「党员」。",
  "donor": "党员",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tã⁵⁵jiã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1345",
  "wordIds": [
   "yubao-60756-v-1345"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「八月」。",
  "donor": "八月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pa³³ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1343",
  "wordIds": [
   "yubao-60756-v-1343"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「六月」。",
  "donor": "六月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2771",
  "wordIds": [
   "yubao-60823-v-2771"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「刷墙」。",
  "donor": "刷墙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sua⁵⁵tɕʰiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289193",
  "wordIds": [
   "stedt-rn-289193"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「动员」。",
  "donor": "动员",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tũ³⁵jiã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1931",
  "wordIds": [
   "yubao-60756-v-1931"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「匕首」。",
  "donor": "匕首",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pi⁵⁵səu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1347",
  "wordIds": [
   "yubao-60756-v-1347"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「十月」。",
  "donor": "十月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³³ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w903",
  "wordIds": [
   "w903"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「反动」。",
  "donor": "反动",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɛn⁵⁵tɔŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w911",
  "wordIds": [
   "w911"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「反正」。",
  "donor": "反正",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɛn²¹tsɜŋ⁵¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2288",
  "wordIds": [
   "yubao-60756-v-2288"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「命运」。",
  "donor": "命运",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miŋ³³ʑiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2071",
  "wordIds": [
   "yubao-60756-v-2071"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「咸蛋」。",
  "donor": "咸蛋",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ³³taŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1341",
  "wordIds": [
   "yubao-60756-v-1341"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「四月」。",
  "donor": "四月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɿ³⁵ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w810",
  "wordIds": [
   "w810"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɔ²¹tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2504",
  "wordIds": [
   "yubao-60756-v-2504"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kui³³tɕa⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2345",
  "wordIds": [
   "yubao-60756-v-2345"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国王」。",
  "donor": "国王",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kui³³uaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1821",
  "wordIds": [
   "w1821"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墙纸」。",
  "donor": "墙纸",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn²¹tsɨ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0657",
  "wordIds": [
   "yubao-60756-v-0657"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「外甥」。",
  "donor": "外甥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "uɛ³³seŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1546",
  "wordIds": [
   "yubao-60756-v-1546"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大熊猫」。",
  "donor": "大熊猫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵ɕɔŋ⁵⁵mau⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0529",
  "wordIds": [
   "yubao-60823-v-0529"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「媒人」。",
  "donor": "媒人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɤe³¹zɤ̃¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288942",
  "wordIds": [
   "stedt-rn-288942"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「工业」。",
  "donor": "工业",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kũ⁵⁵ne²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289869",
  "wordIds": [
   "stedt-rn-289869"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「工业」。",
  "donor": "工业",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kõ³³ne³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1209",
  "wordIds": [
   "yubao-60756-v-1209"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「影子」。",
  "donor": "影子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288755",
  "wordIds": [
   "stedt-rn-288755"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「手表」。",
  "donor": "手表",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "siu⁵⁵piau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-369132",
  "wordIds": [
   "stedt-rn-369132"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扣子」。",
  "donor": "扣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɯ³⁵tsi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2605",
  "wordIds": [
   "w2605"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「拥护」。",
  "donor": "拥护",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɔŋ⁵⁵xu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289203",
  "wordIds": [
   "stedt-rn-289203"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「斗争」。",
  "donor": "斗争",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiu³⁵tsẽ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0002",
  "wordIds": [
   "yubao-60756-v-0002"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「月亮」。",
  "donor": "月亮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑe³³liaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1351",
  "wordIds": [
   "yubao-60756-v-1351"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「月初」。",
  "donor": "月初",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑe³³tsʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1352",
  "wordIds": [
   "yubao-60756-v-1352"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「月底」。",
  "donor": "月底",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑe³³ti⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2025",
  "wordIds": [
   "yubao-60756-v-2025"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「月饼」。",
  "donor": "月饼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑe³³piŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-202953",
  "wordIds": [
   "stedt-rn-202953"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「杯子」。",
  "donor": "杯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɯi⁵⁵tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289579",
  "wordIds": [
   "stedt-rn-289579"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「桔子」。",
  "donor": "桔子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕi¹³tsi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288620",
  "wordIds": [
   "stedt-rn-288620"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉花」。",
  "donor": "棉花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me²¹xa²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1573",
  "wordIds": [
   "w1573"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「模范」。",
  "donor": "模范",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɔ²¹fɛn²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1417",
  "wordIds": [
   "yubao-60756-v-1417"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「樱桃」。",
  "donor": "樱桃",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiŋ⁵⁵tʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0098",
  "wordIds": [
   "yubao-60756-v-0098"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正月」。",
  "donor": "正月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ⁵⁵ʑe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2676",
  "wordIds": [
   "w2676"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正确」。",
  "donor": "正确",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɜŋ²⁴tɕʰiau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2195",
  "wordIds": [
   "yubao-60756-v-2195"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毒药」。",
  "donor": "毒药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³⁵ʑau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0050",
  "wordIds": [
   "yubao-60756-v-0050"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「水泥」。",
  "donor": "水泥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sui⁵³ȵiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2048",
  "wordIds": [
   "yubao-60756-v-2048"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「油渣子」。",
  "donor": "油渣子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³tsa³³tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1906",
  "wordIds": [
   "yubao-60756-v-1906"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「洗衣粉」。",
  "donor": "洗衣粉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵ʑi⁵⁵xun⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0548",
  "wordIds": [
   "yubao-60756-v-0548"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「满月」。",
  "donor": "满月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "maŋ³⁵ʑe⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1270",
  "wordIds": [
   "yubao-60824-v-1270"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「瀑布」。",
  "donor": "瀑布",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu²¹pu²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w933",
  "wordIds": [
   "w933"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火枪」。",
  "donor": "火枪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɔ⁵⁵tɕʰiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1778",
  "wordIds": [
   "yubao-60756-v-1778"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「灯芯」。",
  "donor": "灯芯",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "teŋ⁵⁵ɕiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1900",
  "wordIds": [
   "yubao-60823-v-1900"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「烟斗」。",
  "donor": "烟斗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiã⁵⁵tʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1900",
  "wordIds": [
   "yubao-60824-v-1900"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「烟斗」。",
  "donor": "烟斗",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jã³³tau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2060",
  "wordIds": [
   "yubao-60824-v-2060"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「牛奶」。",
  "donor": "牛奶",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "niʉ¹³lei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w906",
  "wordIds": [
   "w906"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「犯人」。",
  "donor": "犯人",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɛn²⁴zɜŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2039",
  "wordIds": [
   "yubao-60823-v-2039"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「白糖」。",
  "donor": "白糖",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɤe³³tʰã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1655",
  "wordIds": [
   "yubao-60823-v-1655"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「白鳝」。",
  "donor": "白鳝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pɤe³³sã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1891",
  "wordIds": [
   "yubao-60756-v-1891"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「眼镜」。",
  "donor": "眼镜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑaŋ³⁵tɕɚ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1242",
  "wordIds": [
   "yubao-60756-v-1242"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「秧田」。",
  "donor": "秧田",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑaŋ⁵⁵tʰiaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1447",
  "wordIds": [
   "w1447"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「罗盘」。",
  "donor": "罗盘",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "luɔ²¹pʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2148",
  "wordIds": [
   "yubao-60756-v-2148"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「胸脯子」。",
  "donor": "胸脯子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕɔŋ⁵⁵pʰu³³tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1455",
  "wordIds": [
   "yubao-60824-v-1455"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「芦苇」。",
  "donor": "芦苇",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu¹³wei³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w908",
  "wordIds": [
   "w908"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「范围」。",
  "donor": "范围",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fɛn²⁴wei²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0425",
  "wordIds": [
   "yubao-60756-v-0425"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「茶叶子」。",
  "donor": "茶叶子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³ʑe³³tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2193",
  "wordIds": [
   "yubao-60756-v-2193"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「草药」。",
  "donor": "草药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵⁵ʑau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1421",
  "wordIds": [
   "yubao-60823-v-1421"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「菠萝」。",
  "donor": "菠萝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "po⁵⁵lo³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1421",
  "wordIds": [
   "yubao-60824-v-1421"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「菠萝」。",
  "donor": "菠萝",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "po³³lo²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-363560",
  "wordIds": [
   "stedt-rn-363560"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜈蚣」。",
  "donor": "蜈蚣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wu²¹koŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2236",
  "wordIds": [
   "yubao-60756-v-2236"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「血泡」。",
  "donor": "血泡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕe³³pʰau³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2099",
  "wordIds": [
   "yubao-60756-v-2099"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「血管」。",
  "donor": "血管",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕe³³kuaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2099",
  "wordIds": [
   "yubao-60823-v-2099"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「血管」。",
  "donor": "血管",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕie³³kuã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2201",
  "wordIds": [
   "yubao-60756-v-2201"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「补药」。",
  "donor": "补药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu³⁵ʑau⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2513",
  "wordIds": [
   "yubao-60756-v-2513"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「证据」。",
  "donor": "证据",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ³³tɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0572",
  "wordIds": [
   "yubao-60756-v-0572"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「运气」。",
  "donor": "运气",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiŋ³³tɕʰi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1550",
  "wordIds": [
   "yubao-60756-v-1550"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「野猪」。",
  "donor": "野猪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑe⁵³tsu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1888",
  "wordIds": [
   "yubao-60756-v-1888"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铃子」。",
  "donor": "铃子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "leŋ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1504",
  "wordIds": [
   "yubao-60823-v-1504"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「青稞」。",
  "donor": "青稞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ⁵⁵kʰo⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1582",
  "wordIds": [
   "yubao-60756-v-1582"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鹦鹉」。",
  "donor": "鹦鹉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiŋ⁵⁵u⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1591",
  "wordIds": [
   "yubao-60823-v-1591"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麝香」。",
  "donor": "麝香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɤe¹³ɕiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2200",
  "wordIds": [
   "yubao-60756-v-2200"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「麻药」。",
  "donor": "麻药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ma³⁵ʑau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1965",
  "wordIds": [
   "yubao-60756-v-1965"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「长袖子」。",
  "donor": "长袖子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ³³ɕu³³tsɿ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1757",
  "wordIds": [
   "yubao-60756-v-1757"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「城墙」。",
  "donor": "城墙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰeŋ³³tɕʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1967",
  "wordIds": [
   "yubao-60756-v-1967"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「短袖子」。",
  "donor": "短袖子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tuaŋ⁵⁵ɕu⁵⁵tsɿ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w430",
  "wordIds": [
   "w430"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「城」。",
  "donor": "城",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɜŋ²¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰən²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2567",
  "wordIds": [
   "yubao-60756-v-2567"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「球」。",
  "donor": "球",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2812",
  "wordIds": [
   "yubao-60756-v-2812"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「绞」。",
  "donor": "绞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2883",
  "wordIds": [
   "yubao-60756-v-2883"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「准确」。",
  "donor": "准确",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsun⁵⁵tɕʰɚ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w895",
  "wordIds": [
   "w895"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「发觉」。",
  "donor": "发觉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fa⁵⁵tɕiau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0379",
  "wordIds": [
   "yubao-60756-v-0379"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「围巾」。",
  "donor": "围巾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ui³³tɕʰiŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0115",
  "wordIds": [
   "yubao-60823-v-0115"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「城里」。",
  "donor": "城里",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɤ̃³¹li¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1007",
  "wordIds": [
   "w1007"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「将军」。",
  "donor": "将军",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵tɕiŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1855",
  "wordIds": [
   "w1855"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「情况」。",
  "donor": "情况",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiŋ²¹kʰuɛn²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1883",
  "wordIds": [
   "yubao-60756-v-1883"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柴草」。",
  "donor": "柴草",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɛ³³tsʰau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1008",
  "wordIds": [
   "w1008"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「江山」。",
  "donor": "江山",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵saŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0347",
  "wordIds": [
   "yubao-60756-v-0347"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火柴」。",
  "donor": "火柴",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵⁵tsʰɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1014",
  "wordIds": [
   "w1014"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「觉悟」。",
  "donor": "觉悟",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiau²¹wu²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1747",
  "wordIds": [
   "yubao-60756-v-1747"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墙板」。",
  "donor": "墙板",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰaŋ³³pʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1814",
  "wordIds": [
   "w1814"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「枪杆子」。",
  "donor": "枪杆子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiɛn⁵⁵kɛn⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w793",
  "wordIds": [
   "w793"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「关键」。",
  "donor": "关键",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɛn⁵⁵tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-195711",
  "wordIds": [
   "stedt-rn-195711"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「军队」。",
  "donor": "军队",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕioŋ⁵⁵tui²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-226005",
  "wordIds": [
   "stedt-rn-226005"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「正确」。",
  "donor": "正确",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsan³⁵tɕʰie²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w390",
  "wordIds": [
   "w390"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「长香」。",
  "donor": "长香",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ²¹ɕiɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w790",
  "wordIds": [
   "w790"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「官」。",
  "donor": "官",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w441",
  "wordIds": [
   "w441"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尺」。",
  "donor": "尺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɨ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2955",
  "wordIds": [
   "yubao-60756-v-2955"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尺」。",
  "donor": "尺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2955",
  "wordIds": [
   "yubao-60823-v-2955"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「尺」。",
  "donor": "尺",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289683",
  "wordIds": [
   "stedt-rn-289683"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「庙」。",
  "donor": "庙",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaɨ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1310",
  "wordIds": [
   "yubao-60756-v-1310"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「硝」。",
  "donor": "硝",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2541",
  "wordIds": [
   "yubao-60756-v-2541"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「箫」。",
  "donor": "箫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2469",
  "wordIds": [
   "w2469"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乡长」。",
  "donor": "乡长",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵tsaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1363",
  "wordIds": [
   "w1363"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亮火」。",
  "donor": "亮火",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liɛn²⁴fɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0573",
  "wordIds": [
   "yubao-60756-v-0573"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「保佑」。",
  "donor": "保佑",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pau⁵³ʑu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w795",
  "wordIds": [
   "w795"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「光明」。",
  "donor": "光明",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuɛn⁵⁵miŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2074",
  "wordIds": [
   "yubao-60756-v-2074"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「凉粉」。",
  "donor": "凉粉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "liaŋ³³xun³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0744",
  "wordIds": [
   "yubao-60823-v-0744"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「划拳」。",
  "donor": "划拳",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xua³³tɕʰiã¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0097",
  "wordIds": [
   "yubao-60756-v-0097"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「半夜」。",
  "donor": "半夜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ³³ʑe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2839",
  "wordIds": [
   "yubao-60756-v-2839"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「可惜」。",
  "donor": "可惜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɔ⁵⁵ɕe³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0006",
  "wordIds": [
   "yubao-60824-v-0006"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「台风」。",
  "donor": "台风",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dai¹³fẽ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0477",
  "wordIds": [
   "yubao-60756-v-0477"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「右手」。",
  "donor": "右手",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³səu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0120",
  "wordIds": [
   "yubao-60756-v-0120"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「右边」。",
  "donor": "右边",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³piaŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288674",
  "wordIds": [
   "stedt-rn-288674"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「同志」。",
  "donor": "同志",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰũ²¹tsi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1998",
  "wordIds": [
   "w1998"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「商量」。",
  "donor": "商量",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "saŋ⁵⁵liɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w920",
  "wordIds": [
   "w920"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「回信」。",
  "donor": "回信",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fei²¹ɕiŋ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-206778",
  "wordIds": [
   "stedt-rn-206778"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuai³⁵tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289837",
  "wordIds": [
   "stedt-rn-289837"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuei¹³tɕia³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w3682",
  "wordIds": [
   "w3682"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuai²¹tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w3695",
  "wordIds": [
   "w3695"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuei²¹tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2504",
  "wordIds": [
   "yubao-60823-v-2504"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「国家」。",
  "donor": "国家",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kuai³³tɕia⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2522",
  "wordIds": [
   "yubao-60823-v-2522"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「大学」。",
  "donor": "大学",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ta¹³ɕiau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2483",
  "wordIds": [
   "w2483"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「学校」。",
  "donor": "学校",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau²¹ɕiau²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2335",
  "wordIds": [
   "yubao-60823-v-2335"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「学生」。",
  "donor": "学生",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau³³sɤ̃⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w989",
  "wordIds": [
   "w989"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「家属」。",
  "donor": "家属",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵tsʰu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2482",
  "wordIds": [
   "w2482"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小学」。",
  "donor": "小学",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵⁵ɕiau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2520",
  "wordIds": [
   "yubao-60823-v-2520"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「小学」。",
  "donor": "小学",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵⁵ɕiau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0219",
  "wordIds": [
   "yubao-60823-v-0219"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「山药」。",
  "donor": "山药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sã⁵⁵ʑiau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2930",
  "wordIds": [
   "yubao-60756-v-2930"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「左右」。",
  "donor": "左右",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsɔ⁵⁵ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2129",
  "wordIds": [
   "w2129"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「思想」。",
  "donor": "思想",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɨ⁵⁵ɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0673",
  "wordIds": [
   "yubao-60756-v-0673"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「扁担」。",
  "donor": "扁担",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "piaŋ³⁵tʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0002",
  "wordIds": [
   "yubao-60823-v-0002"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「月亮」。",
  "donor": "月亮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑie³³liã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2549",
  "wordIds": [
   "yubao-60756-v-2549"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「木鱼」。",
  "donor": "木鱼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mu³³ʑɚ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2046",
  "wordIds": [
   "yubao-60756-v-2046"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「板油」。",
  "donor": "板油",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "paŋ⁵⁵ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0323",
  "wordIds": [
   "yubao-60756-v-0323"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「枕头」。",
  "donor": "枕头",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tseŋ⁵⁵tʰəu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0167",
  "wordIds": [
   "yubao-60823-v-0167"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「柿子」。",
  "donor": "柿子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ¹³tsɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2537",
  "wordIds": [
   "w2537"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「样子」。",
  "donor": "样子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɛn²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0894",
  "wordIds": [
   "yubao-60756-v-0894"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「欺负」。",
  "donor": "欺负",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵xu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2195",
  "wordIds": [
   "yubao-60823-v-2195"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「毒药」。",
  "donor": "毒药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tu³³ʑiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1323",
  "wordIds": [
   "yubao-60756-v-1323"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「汽油」。",
  "donor": "汽油",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0398",
  "wordIds": [
   "yubao-60756-v-0398"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「油条」。",
  "donor": "油条",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³tʰiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1324",
  "wordIds": [
   "yubao-60756-v-1324"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「油漆」。",
  "donor": "油漆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³tɕʰi³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0187",
  "wordIds": [
   "yubao-60756-v-0187"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「油菜」。",
  "donor": "油菜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑu³³tsʰɛ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1650",
  "wordIds": [
   "yubao-60823-v-1650"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「泥鳅」。",
  "donor": "泥鳅",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "nie³³tɕʰiɤu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1320",
  "wordIds": [
   "yubao-60756-v-1320"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火灾」。",
  "donor": "火灾",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xɔ⁵⁵tsɛ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2407",
  "wordIds": [
   "yubao-60756-v-2407"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「点播」。",
  "donor": "点播",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tiaŋ⁵⁵pɔ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0055",
  "wordIds": [
   "yubao-60756-v-0055"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「煤油」。",
  "donor": "煤油",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me³³ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2078",
  "wordIds": [
   "yubao-60756-v-2078"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「皮肤」。",
  "donor": "皮肤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰi³³xu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1723",
  "wordIds": [
   "yubao-60756-v-1723"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「磨坊」。",
  "donor": "磨坊",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɔ⁵⁵xuaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2536",
  "wordIds": [
   "w2536"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「秧子」。",
  "donor": "秧子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jɛn⁵⁵tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2515",
  "wordIds": [
   "yubao-60756-v-2515"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「粉笔」。",
  "donor": "粉笔",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xun⁵⁵pi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0216",
  "wordIds": [
   "yubao-60824-v-0216"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「红薯」。",
  "donor": "红薯",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xõ²¹su²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0297",
  "wordIds": [
   "yubao-60824-v-0297"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「胡同」。",
  "donor": "胡同",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fu¹³tõ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1455",
  "wordIds": [
   "yubao-60756-v-1455"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「芦苇」。",
  "donor": "芦苇",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³ui⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289628",
  "wordIds": [
   "stedt-rn-289628"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「英雄」。",
  "donor": "英雄",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "jĩ³³ɕiõ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0190",
  "wordIds": [
   "yubao-60756-v-0190"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蚕豆」。",
  "donor": "蚕豆",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ³³tɚ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2201",
  "wordIds": [
   "yubao-60823-v-2201"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「补药」。",
  "donor": "补药",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pu⁵⁵ʑiau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2823",
  "wordIds": [
   "yubao-60756-v-2823"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「认得」。",
  "donor": "认得",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "zeŋ⁵⁵tɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2030",
  "wordIds": [
   "yubao-60756-v-2030"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「豆豉」。",
  "donor": "豆豉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "təu³³sɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0390",
  "wordIds": [
   "yubao-60756-v-0390"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「面粉」。",
  "donor": "面粉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miaŋ³³xun³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0736",
  "wordIds": [
   "yubao-60824-v-0736"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「风筝」。",
  "donor": "风筝",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "fẽ³³tsẽ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0416",
  "wordIds": [
   "yubao-60756-v-0416"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「香油」。",
  "donor": "香油",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0260",
  "wordIds": [
   "yubao-60823-v-0260"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「驴子」。",
  "donor": "驴子",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu³³tsɿ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-0260",
  "wordIds": [
   "yubao-60824-v-0260"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「驴子」。",
  "donor": "驴子",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lu²¹tsi²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2360",
  "wordIds": [
   "w2360"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「黄瓜」。",
  "donor": "黄瓜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wɛn²¹kua²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1649",
  "wordIds": [
   "yubao-60824-v-1649"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「黄鳝」。",
  "donor": "黄鳝",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "wã²¹se²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-453984",
  "wordIds": [
   "stedt-rn-453984"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「篾匠」。",
  "donor": "篾匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miɛ²⁴tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-189642",
  "wordIds": [
   "stedt-rn-189642"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「青稞」。",
  "donor": "青稞",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰin⁵⁵kʰo⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2313",
  "wordIds": [
   "w2313"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「同志」。",
  "donor": "同志",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ²¹tsɨ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2192",
  "wordIds": [
   "yubao-60756-v-2192"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「药酒」。",
  "donor": "药酒",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑau³³tɕu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1566",
  "wordIds": [
   "yubao-60823-v-1566"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「骆驼」。",
  "donor": "骆驼",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo³¹tʰo¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w570",
  "wordIds": [
   "w570"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「鼎罐」。",
  "donor": "鼎罐",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɜŋ⁵⁵kuɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1581",
  "wordIds": [
   "yubao-60756-v-1581"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「孔雀」。",
  "donor": "孔雀",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "kʰɔŋ³⁵tɕʰɚ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0332",
  "wordIds": [
   "yubao-60823-v-0332"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「抽屉」。",
  "donor": "抽屉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰui⁵⁵tʰie⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2338",
  "wordIds": [
   "yubao-60756-v-2338"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「裁判」。",
  "donor": "裁判",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɛ³³pʰaŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289347",
  "wordIds": [
   "stedt-rn-289347"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亩」。",
  "donor": "亩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɨu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2957",
  "wordIds": [
   "yubao-60756-v-2957"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亩」。",
  "donor": "亩",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "məu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1490",
  "wordIds": [
   "w1490"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墨」。",
  "donor": "墨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɯe³⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "mɤ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-348002",
  "wordIds": [
   "stedt-rn-348002"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「煤」。",
  "donor": "煤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɯe²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0054",
  "wordIds": [
   "yubao-60823-v-0054"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「煤」。",
  "donor": "煤",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɤe³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289830",
  "wordIds": [
   "stedt-rn-289830"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「钟」。",
  "donor": "钟",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1419",
  "wordIds": [
   "w1419"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锣」。",
  "donor": "锣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "luɔ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "lo³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2535",
  "wordIds": [
   "yubao-60823-v-2535"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锣」。",
  "donor": "锣",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "lo¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2050",
  "wordIds": [
   "w2050"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「圣旨」。",
  "donor": "圣旨",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²⁴tsɨ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2015",
  "wordIds": [
   "yubao-60756-v-2015"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「坨坨肉」。",
  "donor": "坨坨肉",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰɔ³³tʰɔ³³zu⁵⁵",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1852",
  "wordIds": [
   "yubao-60823-v-1852"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「墨斗」。",
  "donor": "墨斗",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mɤe³³tɤu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2461",
  "wordIds": [
   "w2461"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「宣传」。",
  "donor": "宣传",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵tsʰuɛn²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1350",
  "wordIds": [
   "yubao-60756-v-1350"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「每月」。",
  "donor": "每月",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "me⁵⁵ʑe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1505",
  "wordIds": [
   "yubao-60823-v-1505"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「燕麦」。",
  "donor": "燕麦",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑiã¹³mɤe⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2212",
  "wordIds": [
   "yubao-60824-v-2212"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「穴位」。",
  "donor": "穴位",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕye²¹wei¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-399335",
  "wordIds": [
   "stedt-rn-399335"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「便宜」。",
  "donor": "便宜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰian²¹ji²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0698",
  "wordIds": [
   "yubao-60756-v-0698"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「便宜」。",
  "donor": "便宜",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "pʰiaŋ³³ʑi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0719",
  "wordIds": [
   "yubao-60756-v-0719"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「教室」。",
  "donor": "教室",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕau⁵⁵sɿ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0417",
  "wordIds": [
   "yubao-60756-v-0417"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「酱油」。",
  "donor": "酱油",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕaŋ⁵⁵ʑu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2452",
  "wordIds": [
   "w2452"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「乡」。",
  "donor": "乡",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2957",
  "wordIds": [
   "yubao-60824-v-2957"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「亩」。",
  "donor": "亩",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "mʉ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-290244--south",
  "wordIds": [
   "stedt-rn-290244--south"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「亿」。",
  "donor": "亿",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2574",
  "wordIds": [
   "w2574"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「亿」。",
  "donor": "亿",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ji²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "ji³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2508",
  "wordIds": [
   "yubao-60756-v-2508"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「县」。",
  "donor": "县",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-181992",
  "wordIds": [
   "stedt-rn-181992"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锈」。",
  "donor": "锈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1297",
  "wordIds": [
   "yubao-60756-v-1297"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锈」。",
  "donor": "锈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1297",
  "wordIds": [
   "yubao-60823-v-1297"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「锈」。",
  "donor": "锈",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiɤu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1297",
  "wordIds": [
   "yubao-60824-v-1297"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「锈」。",
  "donor": "锈",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕiʉ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1298",
  "wordIds": [
   "yubao-60824-v-1298"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「起锈」。",
  "donor": "起锈",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵ɕiʉ¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289800",
  "wordIds": [
   "stedt-rn-289800"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「桥」。",
  "donor": "桥",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "dʑiaɨ³³",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "dʑiau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1825",
  "wordIds": [
   "w1825"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桥」。",
  "donor": "桥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1282",
  "wordIds": [
   "yubao-60756-v-1282"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桥」。",
  "donor": "桥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1282",
  "wordIds": [
   "yubao-60823-v-1282"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「桥」。",
  "donor": "桥",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕʰiau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1290",
  "wordIds": [
   "yubao-60824-v-1290"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「渣渣」。",
  "donor": "渣渣",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsa³³tsa³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w464",
  "wordIds": [
   "w464"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铳」。",
  "donor": "铳",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰɔŋ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰoŋ³⁵",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰuŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288806",
  "wordIds": [
   "stedt-rn-288806"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「铳」。",
  "donor": "铳",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰũ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289745",
  "wordIds": [
   "stedt-rn-289745"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「铳」。",
  "donor": "铳",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰõ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1865",
  "wordIds": [
   "yubao-60824-v-1865"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「铳」。",
  "donor": "铳",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsʰõ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1861",
  "wordIds": [
   "yubao-60756-v-1861"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火炮」。",
  "donor": "火炮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵⁵pʰɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1861",
  "wordIds": [
   "yubao-60823-v-1861"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火炮」。",
  "donor": "火炮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵⁵pʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1865",
  "wordIds": [
   "yubao-60823-v-1865"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「火炮」。",
  "donor": "火炮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "xu⁵⁵pʰau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1866",
  "wordIds": [
   "yubao-60823-v-1866"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「土炮」。",
  "donor": "土炮",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵⁵pʰau³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1608",
  "wordIds": [
   "yubao-60756-v-1608"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「蜈蚣虫」。",
  "donor": "蜈蚣虫",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "u³³kɔŋ³³tsʰɔŋ³³",
    "span": [
     1,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-288850",
  "wordIds": [
   "stedt-rn-288850"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「剪剪」。",
  "donor": "剪剪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiã⁵⁵tɕiã⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1006",
  "wordIds": [
   "w1006"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「剪剪」。",
  "donor": "剪剪",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵tɕiɛn⁵⁵",
    "span": [
     1,
     2
    ]
   },
   {
    "ipa": "tɕian⁵⁵tɕian⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-2906",
  "wordIds": [
   "yubao-60824-v-2906"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「孤单」。",
  "donor": "孤单",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ku³³tã³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },

 {
  "id": "chinese-loan-yubao-60756-v-1298",
  "wordIds": [
   "yubao-60756-v-1298"
  ],
  "kind": "借词来源",
  "text": "「锈」部分（第1音节）可能借自西南官话。",
  "donor": "锈",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "ɕu³⁵ɕau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1298",
  "wordIds": [
   "yubao-60823-v-1298"
  ],
  "kind": "借词来源",
  "text": "「锈」部分（第1音节）可能借自西南官话。",
  "donor": "锈",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "ɕiɤu³³ɣo¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1283",
  "wordIds": [
   "yubao-60756-v-1283"
  ],
  "kind": "借词来源",
  "text": "「桥」部分（第2音节）可能借自西南官话。",
  "donor": "桥",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "ŋɛ³³tɕʰau⁵⁵",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1283",
  "wordIds": [
   "yubao-60823-v-1283"
  ],
  "kind": "借词来源",
  "text": "「桥」部分（第3音节）可能借自西南官话。",
  "donor": "桥",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "ɣa¹³pa³¹tɕʰiau⁵⁵",
    "span": [
     3,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1283",
  "wordIds": [
   "yubao-60824-v-1283"
  ],
  "kind": "借词来源",
  "text": "「桥」部分（第2音节）可能借自湘语或西南官话。",
  "donor": "桥",
  "donorVariety": "湘语或西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "lu³³dʑiau³³",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2056",
  "wordIds": [
   "yubao-60756-v-2056"
  ],
  "kind": "借词来源",
  "text": "「渣」部分（第2音节）可能借自西南官话。",
  "donor": "渣",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tie⁵³tsa³³",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2056",
  "wordIds": [
   "yubao-60823-v-2056"
  ],
  "kind": "借词来源",
  "text": "「渣」部分（第2音节）可能借自西南官话。",
  "donor": "渣",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tie⁵⁵tsa³³",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2056",
  "wordIds": [
   "yubao-60757-v-2056"
  ],
  "kind": "借词来源",
  "text": "「渣」部分（第2音节）可能借自西南官话。",
  "donor": "渣",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tiɘ⁵⁵tsa⁵⁵",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w2748",
  "wordIds": [
   "w2748"
  ],
  "kind": "借词来源",
  "text": "「铳」部分（第3音节）可能借自西南官话。",
  "donor": "铳",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tsua²¹tsɨ²¹tsʰɔŋ²⁴",
    "span": [
     3,
     3
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-w1365",
  "wordIds": [
   "w1365"
  ],
  "kind": "借词来源",
  "text": "「枪」部分（第2音节）可能借自西南官话。",
  "donor": "枪",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "liɛn²¹tɕʰiɛn⁵⁵",
    "span": [
     2,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1418",
  "wordIds": [
   "yubao-60756-v-1418"
  ],
  "kind": "借词来源",
  "text": "「枇杷」部分（第1—2音节）可能借自西南官话。",
  "donor": "枇杷",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "pʰi³³pʰa³³ɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1418",
  "wordIds": [
   "yubao-60823-v-1418"
  ],
  "kind": "借词来源",
  "text": "「枇杷」部分（第1—2音节）可能借自西南官话。",
  "donor": "枇杷",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "pʰi³³pʰa³¹ɕi¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1455",
  "wordIds": [
   "yubao-60823-v-1455"
  ],
  "kind": "借词来源",
  "text": "「芦苇」部分（第1—2音节）可能借自西南官话。",
  "donor": "芦苇",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "lu³³ui³³ɕi⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2823",
  "wordIds": [
   "yubao-60757-v-2823"
  ],
  "kind": "借词来源",
  "text": "「认得」部分（第1—2音节）可能借自西南官话。",
  "donor": "认得",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "zən²⁴tə⁵⁵ɕi³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2839",
  "wordIds": [
   "yubao-60823-v-2839"
  ],
  "kind": "借词来源",
  "text": "「可惜」部分（第1—2音节）可能借自西南官话。",
  "donor": "可惜",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "kʰo⁵⁵ɕie³¹nie¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0186",
  "wordIds": [
   "yubao-60823-v-0186"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「棉花」。",
  "donor": "棉花",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "miãxua¹³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "coverage-pass-2026-10-23"
 }
]);

EDITORIAL_NOTES.push({
 id:'chinese-loan-yubao-60824-v-0793',
 wordIds:['yubao-60824-v-0793'],kind:'借词来源',
 text:'借自汉语，可能来自西南官话，具体原词待考。',
 donorVariety:'汉语（可能为西南官话）',scope:'whole',
 reviewedForms:[{ipa:'dʑya¹³',span:[1,1]}],
 reviewBatch:'step-loan-2026-10-23'
});

EDITORIAL_NOTES.push({
 id:'chinese-loan-yubao-60756-v-1897',
 wordIds:['yubao-60756-v-1897'],kind:'借词来源',
 text:'可能借自西南官话「烟头」。',donor:'烟头',
 donorVariety:'西南官话',scope:'whole',
 reviewedForms:[{ipa:'ʑaŋ⁵⁵tʰəu⁵⁵',span:[1,2]}],
 reviewBatch:'step-cigarette-butt-2026-10-23'
});

EDITORIAL_NOTES.push(...[
 {
  "id": "chinese-loan-yubao-60824-v-0147",
  "wordIds": [
   "yubao-60824-v-0147"
  ],
  "kind": "借词来源",
  "text": "「柳」部分（第 1 音节）可能借自湘语或西南官话。",
  "donor": "柳",
  "donorVariety": "湘语或西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "liʉ⁵⁵mu²¹kʰo³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1450",
  "wordIds": [
   "yubao-60756-v-1450"
  ],
  "kind": "借词来源",
  "text": "「桃子」部分（第 1—2 音节）可能借自西南官话。",
  "donor": "桃子",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tʰau³³tsɿ³³kʰa⁵³pʰu³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2294",
  "wordIds": [
   "yubao-60756-v-2294"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「仙」。",
  "donor": "仙",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ɕaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2019",
  "wordIds": [
   "yubao-60823-v-2019"
  ],
  "kind": "借词来源",
  "text": "「粉条」部分（第 3—4 音节）可能借自西南官话。",
  "donor": "粉条",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tsɿ³³ɣɤe³¹xuɤ̃⁵⁵tʰiau⁵⁵",
    "span": [
     3,
     4
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60824-v-1923",
  "wordIds": [
   "yubao-60824-v-1923"
  ],
  "kind": "借词来源",
  "text": "「面子」部分（第 3—4 音节）可能借自湘语或西南官话。",
  "donor": "面子",
  "donorVariety": "湘语或西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "u³⁵ni³³miã¹³tsi³³",
    "span": [
     3,
     4
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2897",
  "wordIds": [
   "yubao-60823-v-2897"
  ],
  "kind": "借词来源",
  "text": "「胆子」部分（第 1—2 音节）可能借自西南官话。",
  "donor": "胆子",
  "donorVariety": "西南官话",
  "scope": "component",
  "reviewedForms": [
   {
    "ipa": "tã⁵⁵tsɿ³³so⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-stedt-rn-289650",
  "wordIds": [
   "stedt-rn-289650"
  ],
  "kind": "借词来源",
  "text": "可能借自湘语或西南官话「家婆」。",
  "donor": "家婆",
  "donorVariety": "湘语或西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ka³³bo³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2320",
  "wordIds": [
   "yubao-60756-v-2320"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「药匠」。",
  "donor": "药匠",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "ʑau³³tɕaŋ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "components-followup-2026-10-23"
 }
]);

EDITORIAL_NOTES.push(...[
 {
  "id": "chinese-loan-yubao-60823-v-2903",
  "wordIds": [
   "yubao-60823-v-2903"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「造孽」。",
  "donor": "造孽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau¹³nie³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "zaonie-followup-2026-10-23"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2903",
  "wordIds": [
   "yubao-60757-v-2903"
  ],
  "kind": "借词来源",
  "text": "可能借自西南官话「造孽」。",
  "donor": "造孽",
  "donorVariety": "西南官话",
  "scope": "whole",
  "reviewedForms": [
   {
    "ipa": "tsau²⁴ȵie³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "zaonie-followup-2026-10-23"
 }
]);

EDITORIAL_NOTES.push(
 {id:'chinese-loan-yubao-60824-v-0217',wordIds:['yubao-60824-v-0217'],kind:'借词来源',donor:'洋芋',donorVariety:'汉语（方言待核）',scope:'whole',text:'可能借自汉语「洋芋」，具体方言来源待核。',reviewedForms:[{ipa:'jã²¹jy³⁵',span:[1,2]}]},
 {id:'chinese-loan-yubao-60823-v-0425',wordIds:['yubao-60823-v-0425'],kind:'借词来源',donor:'茶',donorVariety:'汉语（方言待核）',scope:'whole',text:'可能借自汉语「茶」，具体方言来源待核。',reviewedForms:[{ipa:'tsʰa³³',span:[1,1]}]},
 {id:'chinese-loan-yubao-60756-v-0521',wordIds:['yubao-60756-v-0521'],kind:'借词来源',donorVariety:'汉语（方言待核）',scope:'whole',text:'“脉＋抓”的宾谓表达，可能借自汉语。',reviewedForms:[{ipa:'me³³tsa³³'}]},
 {id:'chinese-loan-yubao-60756-v-0740',wordIds:['yubao-60756-v-0740'],kind:'借词来源',donorVariety:'汉语（方言待核）',scope:'whole',text:'“戏＋唱”的宾谓表达，可能借自汉语。',reviewedForms:[{ipa:'ɕi³³tsʰaŋ³³'}]},
 {id:'chinese-loan-yubao-60756-v-1857',wordIds:['yubao-60756-v-1857'],kind:'借词来源',donorVariety:'汉语（方言待核）',scope:'component',text:'“线＋纺”的宾谓表达；表示“纺”的成分可能借自汉语。',reviewedForms:[{ipa:'tʰɔŋ⁵⁵mu⁵⁵xuaŋ⁵⁵',span:[3,3]}]},
 {id:'lexical-lagapi',wordIds:['w1236','stedt-rn-218712'],text:'laga 表示“裂缝”，lagapi 表示“裂开”。'},
 {id:'lexical-kadigai',wordIds:['yubao-60757-v-2938'],text:'补充材料记 niedigai 为“两倍”；本条 ka 的含义待核。补充形式尚无声调与 IPA。'}
);
// Reviewed exact forms and component spans; ranking is documented in docs/.
EDITORIAL_NOTES.push(
{"id":"chinese-loan-yubao-60756-v-1872","wordIds":["yubao-60756-v-1872"],"kind":"借词来源","donor":"弓箭","donorVariety":"汉语（方言待核）","scope":"component","text":"「弓箭」部分（第 1—2 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kɔŋ⁵⁵tɕaŋ⁵⁵ɣə³³la³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1870","wordIds":["yubao-60756-v-1870"],"kind":"借词来源","donor":"弓箭","donorVariety":"汉语（方言待核）","scope":"component","text":"「弓箭」部分（第 1—2 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kɔŋ⁵⁵tɕaŋ⁵⁵tʰəu³³tsɿ³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1868","wordIds":["yubao-60756-v-1868"],"kind":"借词来源","donor":"弓","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「弓」，具体方言来源待核。","reviewedForms":[{"ipa":"kɔŋ⁵⁵","span":[1,1]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1869","wordIds":["yubao-60756-v-1869"],"kind":"借词来源","donor":"弓","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「弓」，具体方言来源待核。","reviewedForms":[{"ipa":"kɔŋ⁵⁵","span":[1,1]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1308","wordIds":["yubao-60823-v-1308"],"kind":"借词来源","donor":"碱水","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「碱水」。","reviewedForms":[{"ipa":"tɕiã⁵⁵sui³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2050","wordIds":["yubao-60756-v-2050"],"kind":"借词来源","donor":"香油","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「香油」。","reviewedForms":[{"ipa":"ɕaŋ⁵⁵ʑu⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0331","wordIds":["yubao-60823-v-0331"],"kind":"借词来源","donor":"衣柜","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「衣柜」。","reviewedForms":[{"ipa":"ʑi⁵⁵kui³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1947","wordIds":["yubao-60756-v-1947"],"kind":"借词来源","donor":"飞机","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「飞机」。","reviewedForms":[{"ipa":"xui⁵⁵tɕi⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1501","wordIds":["yubao-60756-v-1501"],"kind":"借词来源","donor":"玉米","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「玉米」。","reviewedForms":[{"ipa":"ʑi³³mi³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2445","wordIds":["yubao-60824-v-2445"],"kind":"借词来源","donor":"筲箕","donorVariety":"湘语或西南官话","scope":"whole","text":"可能借自湘语或西南官话「筲箕」。","reviewedForms":[{"ipa":"sau³³tɕi³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1750","wordIds":["yubao-60824-v-1750"],"kind":"借词来源","donor":"楼板","donorVariety":"湘语或西南官话","scope":"whole","text":"可能借自湘语或西南官话「楼板」。","reviewedForms":[{"ipa":"lʉ¹³pã⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1375","wordIds":["yubao-60824-v-1375"],"kind":"借词来源","donor":"对面","donorVariety":"西南官话或湘语","scope":"whole","text":"可能借自西南官话或湘语「对面」。","reviewedForms":[{"ipa":"tuei¹³mẽ³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"}
);
EDITORIAL_NOTES.push(
{"id":"chinese-loan-yubao-60823-v-1764","wordIds":["yubao-60823-v-1764"],"kind":"借词来源","donor":"箱子","donorVariety":"西南官话","scope":"component","text":"「箱子」部分（第 4—5 音节）可能借自西南官话。","reviewedForms":[{"ipa":"tʰa⁵⁵pʰa⁵⁵nie³¹ɕiã⁵⁵tsɿ³³","span":[4,5]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1468","wordIds":["yubao-60824-v-1468"],"kind":"借词来源","donor":"荷花","donorVariety":"西南官话或湘语","scope":"component","text":"「荷花」部分（第 1—2 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"xo¹³xua³³a²¹ɣe¹³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1468","wordIds":["yubao-60823-v-1468"],"kind":"借词来源","donor":"荷花","donorVariety":"西南官话","scope":"component","text":"「荷花」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"xo³³xua⁵⁵ɣɤe⁵³tʰa³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1503","wordIds":["yubao-60756-v-1503"],"kind":"借词来源","donor":"玉米","donorVariety":"西南官话","scope":"component","text":"「玉米」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"ʑi³³mi³³la⁵⁵pʰa⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1502","wordIds":["yubao-60756-v-1502"],"kind":"借词来源","donor":"玉米","donorVariety":"西南官话","scope":"component","text":"「玉米」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"ʑi³³mi³³tʰa³³la³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1501","wordIds":["yubao-60823-v-1501"],"kind":"借词来源","donor":"包谷","donorVariety":"西南官话","scope":"component","text":"「包谷」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"pau⁵⁵ku³³a⁵⁵pʰɤe⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1503","wordIds":["yubao-60823-v-1503"],"kind":"借词来源","donor":"包谷","donorVariety":"西南官话","scope":"component","text":"「包谷」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"pau⁵⁵ku³³la⁵⁵pʰa⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1697","wordIds":["yubao-60824-v-1697"],"kind":"借词来源","donor":"驴子","donorVariety":"湘语或西南官话","scope":"component","text":"「驴子」部分（第 1—2 音节）可能借自湘语或西南官话。","reviewedForms":[{"ipa":"lu²¹tsi²¹a³³ni³⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1696","wordIds":["yubao-60824-v-1696"],"kind":"借词来源","donor":"驴子","donorVariety":"湘语或西南官话","scope":"component","text":"「驴子」部分（第 1—2 音节）可能借自湘语或西南官话。","reviewedForms":[{"ipa":"lu²¹tsi²¹a³³bo³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1415","wordIds":["yubao-60824-v-1415"],"kind":"借词来源","donor":"桃子","donorVariety":"西南官话或湘语","scope":"component","text":"「桃子」部分（第 1—2 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"dau¹³tsi⁵⁵a³³le³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1579","wordIds":["yubao-60824-v-1579"],"kind":"借词来源","donor":"爪子","donorVariety":"西南官话或湘语","scope":"component","text":"「爪子」部分（第 3—4 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"ba²¹ŋɨ²¹tsau⁵⁵tsi²¹","span":[3,4]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1705","wordIds":["yubao-60824-v-1705"],"kind":"借词来源","donor":"爪子","donorVariety":"西南官话或湘语","scope":"component","text":"「爪子」部分（第 2—3 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"tɕʰi⁵⁵tsau⁵⁵tsi²¹","span":[2,3]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1322","wordIds":["yubao-60824-v-1322"],"kind":"借词来源","donor":"铲子","donorVariety":"西南官话或湘语","scope":"component","text":"「铲子」部分（第 2—3 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"mi⁵⁵tsʰã⁵⁵tsi²¹","span":[2,3]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2420","wordIds":["yubao-60756-v-2420"],"kind":"借词来源","donor":"肥料","donorVariety":"西南官话","scope":"component","text":"「肥料」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"xui³³liau³⁵tsui⁵⁵","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2420","wordIds":["yubao-60824-v-2420"],"kind":"借词来源","donor":"肥料","donorVariety":"西南官话或湘语","scope":"component","text":"「肥料」部分（第 1—2 音节）可能借自西南官话或湘语。","reviewedForms":[{"ipa":"xuei²¹liau¹³sã¹³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2417","wordIds":["yubao-60756-v-2417"],"kind":"借词来源","donor":"荒山","donorVariety":"西南官话","scope":"component","text":"「荒山」部分（第 1—2 音节）可能借自西南官话。","reviewedForms":[{"ipa":"xuaŋ⁵⁵saŋ³³kʰɛ³³","span":[1,2]}],"reviewBatch":"phonotactic-screening-2026-10-23"}
);

// Feng (2019), Tone Sandhi in Tujia Grammatical Particles, §4.2.2 and Table 5.3.
// These rules describe phonetic realizations in Dianfang, Longshan, not lexical tone
// assignments or generalizations to Southern Tujia. Match the grammatical sense,
// since several of these forms also have unrelated lexical or verbal-particle uses.
const PARTICLE_TONE_GROUP1='Feng（2019，第39页，龙山典房）：前一音节为44、24或53调时，此助词通常读44调；前一音节为21调时读21调。个别多音节词后有例外。（调值按原文）';
const PARTICLE_TONE_GOAL='Feng（2019，第25—26页，龙山典房）：前一音节为44或24调时读44，21或53调时读21。表示目标、接受者或受益者时，变调规律相同。（调值按原文）';
const PARTICLE_TONE_MANNER='Feng（2019，第33页，龙山典房）：前一音节为21或53调时，实录读21；44或24调后读44的规则沿用Brassett等（2006），尚需更多例证。（调值按原文）';
const PARTICLE_TONE_LOCATIVE='Feng（2019，第30—31页，龙山典房）：处所名词化助词在所录例句中，前接24或53调读44，前接21调读21；44调后的读法尚无例证，变调归类仍属推测。';
const PARTICLE_TONE_ENTRIES=[
 {key:'goal-po', forms:['pɔ','po'], meanings:/(?:目标|方向|目的地|去往|往|向|给|接受者|受益者|间接宾语|与格|goal|destination|recipient|beneficiar|toward|dative|indirect object)/iu, text:PARTICLE_TONE_GOAL},
 {key:'source-lie', forms:['lie','liɛ'], meanings:/(?:来源|起点|从|由|源格|from|source|ablative)/iu, text:PARTICLE_TONE_GROUP1},
 {key:'nominalizer-xi', forms:['ɕi'], meanings:/(?:名词化|关系从句|定语从句|名词后缀|的|nominali[sz]|relativiz|nmlz)/iu, text:PARTICLE_TONE_GROUP1},
 {key:'agent-ma', forms:['ma'], meanings:/(?:施事|名词化|的人|者|agentive|agent nominal|one who|person who|nominali[sz]|doer)/iu, text:PARTICLE_TONE_GROUP1},
 {key:'associative-nie', forms:['ɲie','ȵie','nie','ɲiɛ','ȵiɛ'], meanings:/(?:领属|属格|所属|所有|修饰|结构助词|的|possessiv|associativ|genitiv|attributiv)/iu, text:PARTICLE_TONE_GROUP1},
 {key:'adverbial-mo', forms:['mɔ','mo'], meanings:/(?:方式|状语|副词|伴随|地|adverb|manner|instrumental)/iu, text:PARTICLE_TONE_MANNER},
 {key:'locative-tsuo', forms:['tsuɔ','tsuo','tso','tsɔ'], meanings:/(?:处所|地方|地点|locative|place|location)/iu, needsAffix:true, text:PARTICLE_TONE_LOCATIVE}
];
function particleToneNotesFor(w){
 if(!w||(w.dialect!=='北部'&&!(w.dialects||[]).includes('北部')))return [];
 const stems=new Set((typeof wordIPA==='function'?wordIPA(w):[]).map(s=>String(s).replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹0-9\s/()[\]]/gu,'').replace(/^[-‐‑−]/u,'').normalize('NFC')));
 const glosses=[w.zh,w.en,...(w.glosses||[]),...(w.zhVariants||[]),
  ...(w.senses||[]).flatMap(s=>[s.zh,s.en]),
  ...(w.attestations||[]).flatMap(s=>[s.zh,s.en,s.pos])];
 const meaning=glosses.filter(v=>typeof v==='string').join(' ');
 const markedAffix=[w.term,...(w.forms||[]),...(w.attestations||[]).map(a=>a.term)]
  .some(t=>/^\s*[-‐‑−]/u.test(String(t||'')));
 return PARTICLE_TONE_ENTRIES.filter(p=>(!p.needsAffix||markedAffix)&&p.forms.some(f=>stems.has(f))&&p.meanings.test(meaning))
  .map(p=>({id:'feng-2019-tone-'+p.key,kind:'语流变调',text:p.text}));
}

EDITORIAL_NOTES.push(
{"id":"chinese-loan-yubao-60823-v-1271","wordIds":["yubao-60823-v-1271"],"kind":"借词来源","donor":"草原","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「草原」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰau⁵⁵ʑiã³³","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2904","wordIds":["yubao-60824-v-2904"],"kind":"借词来源","donor":"麻烦","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「麻烦」，具体方言来源待核。","reviewedForms":[{"ipa":"ma¹³xua³³","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1993","wordIds":["yubao-60756-v-1993"],"kind":"借词来源","donor":"围裙","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「围裙」。","reviewedForms":[{"ipa":"ui³³tɕʰiŋ³³","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1842","wordIds":["yubao-60823-v-1842"],"kind":"借词来源","donor":"撮箕","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「撮箕」。","reviewedForms":[{"ipa":"tsʰo³³tɕi⁵⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1519","wordIds":["yubao-60823-v-1519"],"kind":"借词来源","donor":"豆芽菜","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话「豆芽菜」。","reviewedForms":[{"ipa":"tɤu³³ŋa⁵⁵tsʰai³³","span":[1,3]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-w2335","wordIds":["w2335"],"kind":"借词来源","donor":"团员","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「团员」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰuɛn²¹jɛn²¹","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-w2535","wordIds":["w2535"],"kind":"借词来源","donor":"洋芋","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「洋芋」，具体方言来源待核。","reviewedForms":[{"ipa":"jɛn²¹ji⁵⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-stedt-rn-189948","wordIds":["stedt-rn-189948"],"kind":"借词来源","donor":"洋芋","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「洋芋」，具体方言来源待核。","reviewedForms":[{"ipa":"jian²¹jiu⁵⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0217","wordIds":["yubao-60756-v-0217"],"kind":"借词来源","donor":"洋芋","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「洋芋」，具体方言来源待核。","reviewedForms":[{"ipa":"ʑaŋ³³ʑi³⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0217","wordIds":["yubao-60823-v-0217"],"kind":"借词来源","donor":"洋芋","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「洋芋」，具体方言来源待核。","reviewedForms":[{"ipa":"ʑiã³¹ʑi⁵⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1872","wordIds":["yubao-60823-v-1872"],"kind":"借词来源","donor":"箭","donorVariety":"汉语（方言待核）","scope":"component","text":"「箭」部分（第 1 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiã¹³kã⁵⁵ɣɤ¹³la⁵⁵","span":[1,1]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1868","wordIds":["yubao-60824-v-1868"],"kind":"借词来源","donor":"箭","donorVariety":"西南官话或湘语","scope":"whole","text":"可能借自西南官话或湘语「箭」。","reviewedForms":[{"ipa":"tɕiã¹³","span":[1,1]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1869","wordIds":["yubao-60824-v-1869"],"kind":"借词来源","donor":"箭","donorVariety":"西南官话或湘语","scope":"whole","text":"可能借自西南官话或湘语「箭」。","reviewedForms":[{"ipa":"tɕiã¹³","span":[1,1]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1868","wordIds":["yubao-60823-v-1868"],"kind":"借词来源","donor":"箭","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「箭」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiã¹³","span":[1,1]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1869","wordIds":["yubao-60823-v-1869"],"kind":"借词来源","donor":"箭","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「箭」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiã¹³","span":[1,1]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1601","wordIds":["yubao-60824-v-1601"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 3—4 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɨ³³pʰe³⁵kʰu⁵⁵tã³³","span":[3,4]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1601","wordIds":["yubao-60823-v-1601"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 2—3 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɣo⁵⁵kʰu⁵³tã³³","span":[2,3]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1430","wordIds":["yubao-60756-v-1430"],"kind":"借词来源","donor":"果子","donorVariety":"汉语（方言待核）","scope":"component","text":"「果子」部分（第 1—2 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kɔ³³tsɿ³³a⁵³ka³³","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2062","wordIds":["yubao-60824-v-2062"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 3—4 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"dɨ¹³pʰe³⁵kʰu⁵⁵tã³³ze²¹","span":[3,4]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1271","wordIds":["yubao-60756-v-1271"],"kind":"借词来源","donor":"草原","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「草原」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰau⁵⁵ʑaŋ⁵⁵","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2904","wordIds":["yubao-60756-v-2904"],"kind":"借词来源","donor":"麻烦","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「麻烦」，具体方言来源待核。","reviewedForms":[{"ipa":"ma³³xuaŋ³³","span":[1,2]}],"reviewBatch":"adaptation-followup-2026-10-23"}
);
EDITORIAL_NOTES.push(
{"id":"chinese-loan-stedt-rn-43419","wordIds":["stedt-rn-43419"],"kind":"借词来源","donor":"聋","donorVariety":"汉语（方言待核）","scope":"component","text":"「聋」部分（第 1 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"nõ⁵⁵ tʰũ⁵⁵","span":[1,1]}],"reviewBatch":"n-l-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1732","wordIds":["yubao-60824-v-1732"],"kind":"借词来源","donor":"梁","donorVariety":"汉语（方言待核）","scope":"component","text":"「梁」部分（第 1 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"niã¹³mu³³","span":[1,1]}],"reviewBatch":"n-l-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1368","wordIds":["yubao-60823-v-1368"],"kind":"借词来源","donor":"南","donorVariety":"汉语（方言待核）","scope":"component","text":"「南」部分（第 1 音节）可能借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"nã³³xuã⁵⁵","span":[1,1]}],"reviewBatch":"n-l-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1368","wordIds":["yubao-60824-v-1368"],"kind":"借词来源","donor":"南","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「南」，具体方言来源待核。","reviewedForms":[{"ipa":"nã²¹","span":[1,1]}],"reviewBatch":"n-l-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2296","wordIds":["yubao-60824-v-2296"],"kind":"借词来源","donor":"仙娘","donorVariety":"汉语（方言待核）","scope":"whole","text":"可能借自汉语「仙娘」（女巫），具体方言来源待核。","reviewedForms":[{"ipa":"ɕiã³³niã²¹","span":[1,2]}],"reviewBatch":"n-l-followup-2026-10-23"}
);
// Syllable-specific lexical review; early and undated loans have separate etymology notes.
EDITORIAL_NOTES.push(
{"id":"chinese-loan-stedt-rn-43458","wordIds":["stedt-rn-43458"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语，具体原词与方言来源待核。","reviewedForms":[{"ipa":"ɕiɑ̃³⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2594","wordIds":["yubao-60756-v-2594"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"component","text":"前两个音节为汉语借入部分，具体原词与方言来源待核；末音节 /xa³³/ 不在此范围内。","reviewedForms":[{"ipa":"tsuaŋ³³tsuɚ³³xa³³","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60757-v-1860","wordIds":["yubao-60757-v-1860"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"component","text":"「顶针」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ti⁵³tsɘn⁵⁵ku³³li³³","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"顶针"},
{"id":"chinese-loan-stedt-rn-288954","wordIds":["stedt-rn-288954"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"whole","text":"借自湘语或西南官话「㩆」（拧湿布等），具体方言来源待核。","reviewedForms":[{"ipa":"tɕiəu⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"㩆"},
{"id":"chinese-loan-yubao-60757-v-2063","wordIds":["yubao-60757-v-2063"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「曲子」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiəu²⁴tsɿ³³","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"曲子"},
{"id":"chinese-loan-yubao-60757-v-0192","wordIds":["yubao-60757-v-0192"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语，具体原词与方言来源待核。原调查注明“指果实，注意婉称”。","reviewedForms":[{"ipa":"luo²²kan²²sɘn³³","span":[1,3]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60757-v-1743","wordIds":["yubao-60757-v-1743"],"kind":"借词来源","donorVariety":"西南官话","scope":"whole","text":"可能借自西南官话，汉字本字待考；原调查义为楼梯的一级。","reviewedForms":[{"ipa":"tʰɘn²⁴tsɿ⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2525","wordIds":["yubao-60756-v-2525"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「毕业」，具体方言来源待核。","reviewedForms":[{"ipa":"pi³⁵ȵɛ⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"毕业"},
{"id":"chinese-loan-w1471","wordIds":["w1471"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「卖」，具体方言来源待核。","reviewedForms":[{"ipa":"mai²⁴","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"卖"},
{"id":"chinese-loan-stedt-rn-423788","wordIds":["stedt-rn-423788"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「溶化」，具体方言来源待核。","reviewedForms":[{"ipa":"joŋ²¹ xua³⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"溶化"},
{"id":"chinese-loan-stedt-rn-423829","wordIds":["stedt-rn-423829"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「溶化」，具体方言来源待核。","reviewedForms":[{"ipa":"joŋ²¹ xua³⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"溶化"},
{"id":"chinese-loan-w897","wordIds":["w897"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「坏」，具体方言来源待核。","reviewedForms":[{"ipa":"fai²⁴","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"坏"},
{"id":"chinese-loan-w2626","wordIds":["w2626"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「再」，具体方言来源待核。","reviewedForms":[{"ipa":"tsai²⁴","span":[1,1]},{"ipa":"tsai³⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"再"},
{"id":"chinese-loan-w2627","wordIds":["w2627"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「在」，具体方言来源待核。","reviewedForms":[{"ipa":"tsai²⁴","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"在"},
{"id":"chinese-loan-yubao-60823-v-1729","wordIds":["yubao-60823-v-1729"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「寨子」，具体方言来源待核。","reviewedForms":[{"ipa":"tsai¹³tsɿ⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"寨子"},
{"id":"chinese-loan-w2539","wordIds":["w2539"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「腰子」，具体方言来源待核。","reviewedForms":[{"ipa":"jau⁵⁵tsɨ⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"腰子"},
{"id":"chinese-loan-yubao-60823-v-0910","wordIds":["yubao-60823-v-0910"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「认得」，具体方言来源待核。","reviewedForms":[{"ipa":"zɤ̃³¹tuai⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"认得"},
{"id":"chinese-loan-yubao-60823-v-2312","wordIds":["yubao-60823-v-2312"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「认得」，具体方言来源待核。","reviewedForms":[{"ipa":"zɤ̃³³tuai⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"认得"},
{"id":"chinese-loan-yubao-60823-v-2823","wordIds":["yubao-60823-v-2823"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「认得」，具体方言来源待核。","reviewedForms":[{"ipa":"zɤ̃³³tuai⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"认得"},
{"id":"chinese-loan-w2171","wordIds":["w2171"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「摔」，具体方言来源待核。","reviewedForms":[{"ipa":"suai⁵¹","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"摔"},
{"id":"chinese-loan-w73","wordIds":["w73"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「完了」，具体方言来源待核。","reviewedForms":[{"ipa":"-wɛn²¹liau⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"完了"},
{"id":"chinese-loan-w293","wordIds":["w293"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「表」，具体方言来源待核。","reviewedForms":[{"ipa":"piau⁵¹","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"表"},
{"id":"chinese-loan-w294","wordIds":["w294"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「表扬」，具体方言来源待核。","reviewedForms":[{"ipa":"piau⁵⁵jɛn²¹","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"表扬"},
{"id":"chinese-loan-w337","wordIds":["w337"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「不得了」，具体方言来源待核。","reviewedForms":[{"ipa":"pu²⁴tiɛ⁵⁵liau⁵⁵","span":[1,3]}],"reviewBatch":"rime-followup-2026-10-23","donor":"不得了"},
{"id":"chinese-loan-w610","wordIds":["w610"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「雕」，具体方言来源待核。","reviewedForms":[{"ipa":"tiau⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"雕"},
{"id":"chinese-loan-yubao-60823-v-1737","wordIds":["yubao-60823-v-1737"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"component","text":"「寨」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsai¹³sã⁵⁵nie³³lã⁵⁵mi⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"寨"},
{"id":"chinese-loan-yubao-60756-v-0930","wordIds":["yubao-60756-v-0930"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"各成分借自汉语“开”“玩笑”，本条依所录词序为“玩笑—开”。","reviewedForms":[{"ipa":"uaŋ³³ɕau³⁵kʰɛ⁵⁵","span":[1,3]}],"reviewBatch":"rime-followup-2026-10-23","donor":"开玩笑"},
{"id":"chinese-loan-w1947","wordIds":["w1947"],"kind":"借词来源","donorVariety":"西南官话","scope":"whole","text":"借自西南官话，汉字本字待考。","reviewedForms":[{"ipa":"zua²¹","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-stedt-rn-222180","wordIds":["stedt-rn-222180"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「正」，具体方言来源待核。","reviewedForms":[{"ipa":"tsən³⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","donor":"正"},
{"id":"chinese-loan-stedt-rn-215754","wordIds":["stedt-rn-215754"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语，具体原词与方言来源待核。","reviewedForms":[{"ipa":"tsən⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60757-v-2804","wordIds":["yubao-60757-v-2804"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"component","text":"前两个音节借自汉语「跟斗」，与“打跟斗”相应；末音节 /xa²¹/ 不在此范围内。","reviewedForms":[{"ipa":"kən⁵⁵təu⁵⁵xa²¹","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"跟斗"},
{"id":"chinese-loan-yubao-60824-v-0120","wordIds":["yubao-60824-v-0120"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「右手面」，具体方言来源待核。","reviewedForms":[{"ipa":"jiʉ¹³sʉ⁵⁵miã¹³","span":[1,3]}],"reviewBatch":"rime-followup-2026-10-23","donor":"右手面"},
{"id":"chinese-loan-stedt-rn-290047","wordIds":["stedt-rn-290047"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「了解」，具体方言来源待核。","reviewedForms":[{"ipa":"liaɨ³³kai³³","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"了解"},
{"id":"chinese-loan-stedt-rn-289581","wordIds":["stedt-rn-289581"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「葡萄」，具体方言来源待核。","reviewedForms":[{"ipa":"bu¹³daɨ³³","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"葡萄"},
{"id":"loan-etymology-w2532","wordIds":["w2532"],"kind":"借词来源","donorVariety":"汉语（方言待核）","scope":"whole","text":"早期汉语借词，与「钥匙」相应；具体借入时期与方言来源待核。","reviewedForms":[{"ipa":"jɛn⁵⁵sɨ⁵⁵","span":[1,2]}],"reviewBatch":"rime-followup-2026-10-23","donor":"钥匙","borrowingPeriod":"early"},
{"id":"loan-etymology-w1323","wordIds":["w1323"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lɜŋ²⁴paŋ⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-w1324","wordIds":["w1324"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lɜŋ²⁴kou⁵⁵tsɨ⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-w1326","wordIds":["w1326"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lɜŋ²⁴sai⁵⁵","span":[1,1]},{"ipa":"lən³⁵sai⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-180564","wordIds":["stedt-rn-180564"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lan³⁵pin⁵⁵tsi⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-288459","wordIds":["stedt-rn-288459"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lã³⁵kɨu⁵⁵tsi⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-288463","wordIds":["stedt-rn-288463"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lẽ³⁵sai⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-345864","wordIds":["stedt-rn-345864"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lən³⁵pin⁵⁵tsi⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-289400","wordIds":["stedt-rn-289400"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 3 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"su²¹su²¹lẽ¹³","span":[3,3]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-stedt-rn-289404","wordIds":["stedt-rn-289404"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 3 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"su²¹su²¹lẽ¹³pʰaɨ¹³tsi³³","span":[3,3]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60757-v-0014","wordIds":["yubao-60757-v-0014"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lən²⁴kəu⁵⁵tsɿ⁵³","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60757-v-0015","wordIds":["yubao-60757-v-0015"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lɘn²⁴sai⁵⁵pu²⁴li⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60756-v-0014","wordIds":["yubao-60756-v-0014"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"whole","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"leŋ³³","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60756-v-1222","wordIds":["yubao-60756-v-1222"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"leŋ³³paŋ³³","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60823-v-1222","wordIds":["yubao-60823-v-1222"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lɤ̃¹³pã⁵⁵tsɿ³³","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60824-v-0014","wordIds":["yubao-60824-v-0014"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"component","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"lẽ³⁵kẽ²¹tsi⁵⁵","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"},
{"id":"loan-etymology-yubao-60824-v-1222","wordIds":["yubao-60824-v-1222"],"kind":"借词来源","donorVariety":"湘语或西南官话","scope":"whole","text":"冰、雹相关的借入成分（第 1 音节）来自湘语或西南官话，借入年代未定；具体汉语原词待考。","reviewedForms":[{"ipa":"nẽ¹³","span":[1,1]}],"reviewBatch":"rime-followup-2026-10-23","borrowingPeriod":"undetermined"}
);
// Loan components in the 门 family; la-men/la-min shapes keep their separate classification.
EDITORIAL_NOTES.push(
{"id":"chinese-loan-stedt-rn-289673","wordIds":["stedt-rn-289673"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60757-v-1737","wordIds":["yubao-60757-v-1737"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsa²⁴men³³ tsa²⁴mai³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0313","wordIds":["yubao-60756-v-0313"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵kʰaŋ⁵³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1376","wordIds":["yubao-60756-v-1376"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵mi⁵⁵ka⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1736","wordIds":["yubao-60756-v-1736"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1737","wordIds":["yubao-60756-v-1737"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰau³³meŋ³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1738","wordIds":["yubao-60756-v-1738"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵tʰa³³pie⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2621","wordIds":["yubao-60756-v-2621"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵ tʰɔŋ³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2622","wordIds":["yubao-60756-v-2622"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵ ɕe³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2778","wordIds":["yubao-60756-v-2778"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵ suaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1376","wordIds":["yubao-60823-v-1376"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰo⁵⁵mi⁵⁵ka⁵⁵xa³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1738","wordIds":["yubao-60823-v-1738"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰo⁵⁵mi⁵³tʰa³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0312","wordIds":["yubao-60824-v-0312"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0313","wordIds":["yubao-60824-v-0313"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³tʰã⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0752","wordIds":["yubao-60824-v-0752"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰã³³mẽ³³do³⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1376","wordIds":["yubao-60824-v-1376"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³a³³lo³⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1737","wordIds":["yubao-60824-v-1737"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ji³³tsʰa³³mẽ²¹","span":[3,3]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1751","wordIds":["yubao-60824-v-1751"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³to⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2621","wordIds":["yubao-60824-v-2621"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³ tʰʉ²¹","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2622","wordIds":["yubao-60824-v-2622"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³⁵mẽ³³ xa⁵⁵","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2778","wordIds":["yubao-60824-v-2778"],"kind":"借词来源","donor":"门","donorVariety":"汉语（方言待核）","scope":"component","text":"「门」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰa³³mẽ³³suã³³","span":[2,2]}],"reviewBatch":"rime-followup-2026-10-23"}
);
// Accepted lexical analyses and source-specific parallel forms.
EDITORIAL_NOTES.push(
{"id":"chinese-loan-yubao-60756-v-1681","wordIds":["yubao-60756-v-1681"],"kind":"借词来源","donor":"牛筋","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「牛筋」，具体方言来源待核。","reviewedForms":[{"ipa":"ȵu³³tɕiŋ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2215","wordIds":["yubao-60756-v-2215"],"kind":"借词来源","donor":"筋","donorVariety":"汉语（方言待核）","scope":"component","text":"「筋」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiŋ⁵⁵pʰi³³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2215","wordIds":["yubao-60823-v-2215"],"kind":"借词来源","donor":"筋","donorVariety":"汉语（方言待核）","scope":"component","text":"「筋」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕĩ⁵⁵tsʰɤe⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1681","wordIds":["yubao-60824-v-1681"],"kind":"借词来源","donor":"筋","donorVariety":"汉语（方言待核）","scope":"component","text":"「筋」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"o²¹tɕĩ³³tɕĩ³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2215","wordIds":["yubao-60824-v-2215"],"kind":"借词来源","donor":"筋","donorVariety":"汉语（方言待核）","scope":"component","text":"「筋」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕĩ³³tsʰa³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w2637","wordIds":["w2637"],"kind":"借词来源","donor":"帐","donorVariety":"汉语（方言待核）","scope":"component","text":"「帐」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsaŋ²⁴tsɨ⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0329","wordIds":["yubao-60756-v-0329"],"kind":"借词来源","donor":"帐","donorVariety":"汉语（方言待核）","scope":"component","text":"「帐」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sa⁵⁵lɔŋ⁵⁵tsaŋ⁵³tsɿ³³","span":[3,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-288765","wordIds":["stedt-rn-288765"],"kind":"借词来源","donor":"帐","donorVariety":"汉语（方言待核）","scope":"component","text":"「帐」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsã³⁵tsi⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w301","wordIds":["w301"],"kind":"借词来源","donor":"兵／当","donorVariety":"汉语（方言待核）","scope":"whole","text":"各成分借自汉语「兵」「当」，所录次序为兵—当；具体方言来源待核。","reviewedForms":[{"ipa":"piŋ⁵⁵ taŋ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23","components":[{"ipa":"piŋ⁵⁵ taŋ⁵⁵","donor":"兵","span":[1,1]},{"ipa":"piŋ⁵⁵ taŋ⁵⁵","donor":"当","span":[2,2]}]},
{"id":"chinese-loan-yubao-60756-v-0571","wordIds":["yubao-60756-v-0571"],"kind":"借词来源","donor":"命／算","donorVariety":"汉语（方言待核）","scope":"whole","text":"各成分借自汉语「命」「算」，所录次序为命—算；具体方言来源待核。","reviewedForms":[{"ipa":"miŋ³⁵suaŋ⁵³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23","components":[{"ipa":"miŋ³⁵suaŋ⁵³","donor":"命","span":[1,1]},{"ipa":"miŋ³⁵suaŋ⁵³","donor":"算","span":[2,2]}]},
{"id":"chinese-loan-w1560","wordIds":["w1560"],"kind":"借词来源","donor":"命","donorVariety":"汉语（方言待核）","scope":"component","text":"「命」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"miŋ²⁴ɕiŋ⁵⁵laŋ⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-454821","wordIds":["stedt-rn-454821"],"kind":"借词来源","donor":"命","donorVariety":"汉语（方言待核）","scope":"component","text":"「命」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"miŋ²⁴ɕiŋ⁵⁵laŋ⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2274","wordIds":["yubao-60756-v-2274"],"kind":"借词来源","donor":"命","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「命」，具体方言来源待核。","reviewedForms":[{"ipa":"miŋ³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2599","wordIds":["yubao-60823-v-2599"],"kind":"借词来源","donor":"名字","donorVariety":"汉语（方言待核）","scope":"component","text":"「名字」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"mĩ³¹tsɿ³³nau⁵⁵a⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0663","wordIds":["yubao-60823-v-0663"],"kind":"借词来源","donor":"名字","donorVariety":"汉语（方言待核）","scope":"component","text":"「名字」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"a⁵⁵ʑie⁵⁵mĩ³³tsɿ¹³","span":[3,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0520","wordIds":["yubao-60756-v-0520"],"kind":"借词来源","donor":"病","donorVariety":"汉语（方言待核）","scope":"component","text":"「病」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"piŋ³⁵pa⁵³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0527","wordIds":["yubao-60756-v-0527"],"kind":"借词来源","donor":"病","donorVariety":"汉语（方言待核）","scope":"component","text":"「病」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"piŋ³⁵pia⁵⁵tsʰa³³ȵe³³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1763","wordIds":["yubao-60824-v-1763"],"kind":"借词来源","donor":"箱子","donorVariety":"汉语（方言待核）","scope":"component","text":"「箱子」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰo³⁵ɕiã³³tsi³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1763","wordIds":["yubao-60823-v-1763"],"kind":"借词来源","donor":"箱子","donorVariety":"汉语（方言待核）","scope":"component","text":"「箱子」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰa⁵³ɕiã⁵⁵tsɿ³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1622","wordIds":["yubao-60823-v-1622"],"kind":"借词来源","donor":"箱子","donorVariety":"汉语（方言待核）","scope":"component","text":"「箱子」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ʑĩ⁵⁵ma³³ɕiã⁵⁵tsɿ³³","span":[3,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1988","wordIds":["yubao-60824-v-1988"],"kind":"借词来源","donor":"帽子","donorVariety":"汉语（方言待核）","scope":"component","text":"「帽子」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ma²¹ka²¹mau⁵⁵tsi³³","span":[3,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1925","wordIds":["yubao-60756-v-1925"],"kind":"借词来源","donor":"枕头","donorVariety":"汉语（方言待核）","scope":"component","text":"「枕头」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tseŋ⁵⁵tʰəu⁵⁵pʰa⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1925","wordIds":["yubao-60824-v-1925"],"kind":"借词来源","donor":"枕头","donorVariety":"汉语（方言待核）","scope":"component","text":"「枕头」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsẽ⁵⁵dʉ²¹pʰa¹³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1926","wordIds":["yubao-60824-v-1926"],"kind":"借词来源","donor":"枕头","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「枕头」，具体方言来源待核。","reviewedForms":[{"ipa":"tsẽ⁵⁵dʉ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1549","wordIds":["yubao-60756-v-1549"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɕɔŋ³³kʰu⁵⁵taŋ³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1601","wordIds":["yubao-60756-v-1601"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɣɔ⁵³kʰu⁵³taŋ³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2062","wordIds":["yubao-60756-v-2062"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɣɔ⁵³kʰu³³taŋ³³tɕu³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2096","wordIds":["yubao-60756-v-2096"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「苦胆」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰu⁵⁵taŋ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w1171","wordIds":["w1171"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰu⁵⁵taŋ⁵⁵tsʰɤ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-194028","wordIds":["stedt-rn-194028"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「苦胆」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰu⁵⁵taŋ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2096","wordIds":["yubao-60823-v-2096"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「苦胆」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰu⁵³tã³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1549","wordIds":["yubao-60824-v-1549"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"component","text":"「苦胆」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɕiõ¹³kʰu⁵⁵tã³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2096","wordIds":["yubao-60824-v-2096"],"kind":"借词来源","donor":"苦胆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「苦胆」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰu⁵⁵tã²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2896","wordIds":["yubao-60756-v-2896"],"kind":"借词来源","donor":"胆子","donorVariety":"汉语（方言待核）","scope":"component","text":"「胆子」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"taŋ⁵⁵tsɿ³³tɕʰi³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2897","wordIds":["yubao-60756-v-2897"],"kind":"借词来源","donor":"胆子","donorVariety":"汉语（方言待核）","scope":"component","text":"「胆子」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"taŋ⁵⁵tsɿ³³sɔ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2896","wordIds":["yubao-60823-v-2896"],"kind":"借词来源","donor":"胆子","donorVariety":"汉语（方言待核）","scope":"component","text":"「胆子」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tã⁵⁵tsɿ³³tɕʰi⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-288923","wordIds":["stedt-rn-288923"],"kind":"借词来源","donor":"革命","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「革命」，具体方言来源待核。","reviewedForms":[{"ipa":"kɨe²¹mĩ³⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289850","wordIds":["stedt-rn-289850"],"kind":"借词来源","donor":"革命","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「革命」，具体方言来源待核。","reviewedForms":[{"ipa":"kɨe³³mĩ¹³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w2600","wordIds":["w2600"],"kind":"借词来源","donor":"银行","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「银行」，具体方言来源待核。","reviewedForms":[{"ipa":"jiŋ²¹xaŋ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w710","wordIds":["w710"],"kind":"借词来源","donor":"解放军","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「解放军」，具体方言来源待核。","reviewedForms":[{"ipa":"kai⁵⁵fɛn²¹tɕiŋ⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w770","wordIds":["w770"],"kind":"借词来源","donor":"工业","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「工业」，具体方言来源待核。","reviewedForms":[{"ipa":"kɔŋ⁵⁵ȵiɛ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w1869","wordIds":["w1869"],"kind":"借词来源","donor":"群众","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「群众」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiŋ²¹tsɔŋ²⁴","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0588","wordIds":["yubao-60824-v-0588"],"kind":"借词来源","donor":"农民","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「农民」，具体方言来源待核。","reviewedForms":[{"ipa":"nõ¹³mĩ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w2480","wordIds":["w2480"],"kind":"借词来源","donor":"校堂","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「校堂」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕiau²⁴tʰaŋ²¹","span":[1,2]},{"ipa":"ɕiau³⁵tʰan²¹","span":[1,2]},{"ipa":"ɕiau³⁵tʰã²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0718","wordIds":["yubao-60756-v-0718"],"kind":"借词来源","donor":"校堂","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「校堂」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕau³³tʰaŋ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289871","wordIds":["stedt-rn-289871"],"kind":"借词来源","donor":"校堂","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「校堂」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕiaɨ²¹dã⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2521","wordIds":["yubao-60756-v-2521"],"kind":"借词来源","donor":"中学","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「中学」，具体方言来源待核。","reviewedForms":[{"ipa":"tsɔŋ⁵⁵ɕau⁵³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2521","wordIds":["yubao-60823-v-2521"],"kind":"借词来源","donor":"中学","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「中学」，具体方言来源待核。","reviewedForms":[{"ipa":"tsũ⁵⁵ɕiau³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2520","wordIds":["yubao-60756-v-2520"],"kind":"借词来源","donor":"小学","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「小学」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕau⁵⁵ɕau⁵³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1289","wordIds":["yubao-60824-v-1289"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「粉」，具体方言来源待核。","reviewedForms":[{"ipa":"fẽ⁵⁵fẽ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0392","wordIds":["yubao-60824-v-0392"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「粉」，具体方言来源待核。","reviewedForms":[{"ipa":"fẽ⁵⁵fẽ²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289710","wordIds":["stedt-rn-289710"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"component","text":"「粉」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"dʑia¹³mẽ²¹fẽ⁵⁵","span":[3,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1232","wordIds":["yubao-60756-v-1232"],"kind":"借词来源","donor":"平","donorVariety":"汉语（方言待核）","scope":"component","text":"「平」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"pʰɔ³³tʰi³³pʰiŋ⁵⁵pʰiŋ⁵⁵","span":[3,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0528","wordIds":["yubao-60756-v-0528"],"kind":"借词来源","donor":"媒人","donorVariety":"汉语（方言待核）","scope":"component","text":"「媒人」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"me³³zeŋ³³zɿ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0103","wordIds":["yubao-60824-v-0103"],"kind":"借词来源","donor":"七月半","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「七月半」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰi²¹jye²¹pã¹³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0103","wordIds":["yubao-60756-v-0103"],"kind":"借词来源","donor":"七月半","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「七月半」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰi³³ʑe⁵⁵paŋ⁵³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0098","wordIds":["yubao-60824-v-0098"],"kind":"借词来源","donor":"正月","donorVariety":"汉语（方言待核）","scope":"component","text":"「正月」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsẽ³³jye²¹ka²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0100","wordIds":["yubao-60824-v-0100"],"kind":"借词来源","donor":"正月十五","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「正月十五」，具体方言来源待核。","reviewedForms":[{"ipa":"tsẽ³³jye²¹si¹³wu⁵⁵","span":[1,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0107","wordIds":["yubao-60824-v-0107"],"kind":"借词来源","donor":"三十夜","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「三十夜」，具体方言来源待核。","reviewedForms":[{"ipa":"sã³³si²¹je³⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0106","wordIds":["yubao-60824-v-0106"],"kind":"借词来源","donor":"腊月","donorVariety":"汉语（方言待核）","scope":"component","text":"「腊月」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"la²¹jye²¹kã²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289463","wordIds":["stedt-rn-289463"],"kind":"借词来源","donor":"腊月","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「腊月」，具体方言来源待核。","reviewedForms":[{"ipa":"la²¹jye²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289462","wordIds":["stedt-rn-289462"],"kind":"借词来源","donor":"冬月","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「冬月」，具体方言来源待核。","reviewedForms":[{"ipa":"tõ³³jye²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289453","wordIds":["stedt-rn-289453"],"kind":"借词来源","donor":"二月","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「二月」，具体方言来源待核。","reviewedForms":[{"ipa":"h̄aɨ¹³jye²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1339","wordIds":["yubao-60824-v-1339"],"kind":"借词来源","donor":"二月","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「二月」，具体方言来源待核。","reviewedForms":[{"ipa":"au¹³jye²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0202","wordIds":["yubao-60824-v-0202"],"kind":"借词来源","donor":"芫荽","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「芫荽」，具体方言来源待核。","reviewedForms":[{"ipa":"jyã¹³suei³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2094","wordIds":["yubao-60824-v-2094"],"kind":"借词来源","donor":"腰子","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「腰子」，具体方言来源待核。","reviewedForms":[{"ipa":"jau⁵⁵tsi²¹","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1896","wordIds":["yubao-60824-v-1896"],"kind":"借词来源","donor":"鸦片","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「鸦片」，具体方言来源待核。原调查义为罂粟（植物）。","reviewedForms":[{"ipa":"ja³³piã¹³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0152","wordIds":["yubao-60824-v-0152"],"kind":"借词来源","donor":"花苞","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「花苞」，具体方言来源待核。","reviewedForms":[{"ipa":"xua³³pau³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0360","wordIds":["yubao-60756-v-0360"],"kind":"借词来源","donor":"电筒","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「电筒」，具体方言来源待核。","reviewedForms":[{"ipa":"tiaŋ⁵⁵tʰɔŋ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1846","wordIds":["yubao-60756-v-1846"],"kind":"借词来源","donor":"家什","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「家什」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕa⁵⁵sɿ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0189","wordIds":["yubao-60756-v-0189"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「太阳花」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰɛ⁵⁵ʑaŋ⁵⁵xua⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1432","wordIds":["yubao-60756-v-1432"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"component","text":"「太阳花」部分（第 1—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tʰɛ⁵⁵ʑaŋ⁵⁵xua⁵⁵pu³³lɛ³³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1449","wordIds":["yubao-60756-v-1449"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「太阳花」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰɛ⁵⁵ʑaŋ⁵⁵xua⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0189","wordIds":["yubao-60823-v-0189"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「太阳花」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰã³³ʑiã⁵⁵xua⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1449","wordIds":["yubao-60823-v-1449"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"component","text":"「太阳花」部分（第 1—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tʰã³³ʑiã⁵⁵xua⁵⁵kʰa⁵⁵pʰu³³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1432","wordIds":["yubao-60823-v-1432"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「太阳花」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰã³³ʑiã⁵⁵xua⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2042","wordIds":["yubao-60823-v-2042"],"kind":"借词来源","donor":"太阳花","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「太阳花」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰã³³ʑiã⁵⁵xua⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0560","wordIds":["yubao-60756-v-0560"],"kind":"借词来源","donor":"清明","donorVariety":"汉语（方言待核）","scope":"component","text":"「清明」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiŋ⁵⁵miŋ⁵⁵tɕe⁵³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0065","wordIds":["yubao-60756-v-0065"],"kind":"借词来源","donor":"开水","donorVariety":"汉语（方言待核）","scope":"component","text":"「开水」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰə⁵⁵kʰɛ⁵⁵sui³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2719","wordIds":["yubao-60756-v-2719"],"kind":"借词来源","donor":"开水","donorVariety":"汉语（方言待核）","scope":"component","text":"「开水」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰɛ⁵⁵sui³³sɿ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0350","wordIds":["yubao-60823-v-0350"],"kind":"借词来源","donor":"开水","donorVariety":"汉语（方言待核）","scope":"component","text":"「开水」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɤ³³kʰai⁵⁵sui³¹tsʰu⁵⁵tsʰɿ⁵⁵","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1327","wordIds":["yubao-60823-v-1327"],"kind":"借词来源","donor":"开水","donorVariety":"汉语（方言待核）","scope":"component","text":"「开水」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"uɤ̃⁵⁵kʰai⁵³sui³³","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0590","wordIds":["yubao-60756-v-0590"],"kind":"借词来源","donor":"手艺","donorVariety":"汉语（方言待核）","scope":"component","text":"「手艺」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"səu⁵⁵ʑi⁵⁵ɕe³³ma³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0594","wordIds":["yubao-60824-v-0594"],"kind":"借词来源","donor":"剃头匠","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「剃头匠」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰi¹³dʉ³³tɕiã¹³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2213","wordIds":["yubao-60823-v-2213"],"kind":"借词来源","donor":"汗水","donorVariety":"汉语（方言待核）","scope":"component","text":"「汗水」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xã¹³sui⁵⁵tsu¹³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-380264","wordIds":["stedt-rn-380264"],"kind":"借词来源","donor":"岁","donorVariety":"汉语（方言待核）","scope":"component","text":"「岁」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"loŋ²¹sui³⁵","span":[2,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289441","wordIds":["stedt-rn-289441"],"kind":"借词来源","donor":"岁","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「岁」，具体方言来源待核。","reviewedForms":[{"ipa":"suei¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2893","wordIds":["yubao-60756-v-2893"],"kind":"借词来源","donor":"顺坦","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「顺坦」，具体方言来源待核。","reviewedForms":[{"ipa":"sun³³tʰaŋ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2279","wordIds":["yubao-60824-v-2279"],"kind":"借词来源","donor":"老人歌","donorVariety":"汉语（方言待核）","scope":"component","text":"「老人歌」部分（第 1—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"nau⁵⁵zẽ²¹ko³³tsʰo⁵⁵","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w2646","wordIds":["w2646"],"kind":"借词来源","donor":"照镜","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「照镜」，具体方言来源待核。","reviewedForms":[{"ipa":"tsau²⁴tɕiŋ⁵⁵","span":[1,2]},{"ipa":"tsau³⁵tɕĩ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1785","wordIds":["yubao-60756-v-1785"],"kind":"借词来源","donor":"照镜","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「照镜」，具体方言来源待核。","reviewedForms":[{"ipa":"tsau³³tɕiŋ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-stedt-rn-289784","wordIds":["stedt-rn-289784"],"kind":"借词来源","donor":"照镜","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「照镜」，具体方言来源待核。","reviewedForms":[{"ipa":"tsau¹³tɕĩ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0594","wordIds":["yubao-60756-v-0594"],"kind":"借词来源","donor":"剃头匠","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「剃头匠」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰi⁵⁵tʰəu⁵⁵tɕaŋ⁵³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0739-followup","wordIds":["yubao-60756-v-0739"],"kind":"借词来源","donor":"歌唱","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「歌唱」，具体方言来源待核。","reviewedForms":[{"ipa":"kɔ³⁵tsʰaŋ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0370","wordIds":["yubao-60756-v-0370"],"kind":"借词来源","donor":"棉衣／袍子","donorVariety":"汉语（方言待核）","scope":"whole","text":"两个词形分别借自汉语「棉衣」、「袍子」，具体方言来源待核。","reviewedForms":[{"ipa":"miaŋ³³ʑi³³","span":[1,2]},{"ipa":"pʰau³³tsɿ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23","components":[{"ipa":"miaŋ³³ʑi³³","donor":"棉衣","span":[1,2]},{"ipa":"pʰau³³tsɿ³³","donor":"袍子","span":[1,2]}]},
{"id":"chinese-loan-yubao-60756-v-1962","wordIds":["yubao-60756-v-1962"],"kind":"借词来源","donor":"棉衣","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「棉衣」，具体方言来源待核。","reviewedForms":[{"ipa":"miaŋ³³ʑi³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0600","wordIds":["yubao-60823-v-0600"],"kind":"借词来源","donor":"水里水气","donorVariety":"汉语（方言待核）","scope":"component","text":"「水里水气」部分（第 1—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sui⁵⁵li³³sui⁵⁵tɕʰi³¹nie³³no⁵⁵","span":[1,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w910","wordIds":["w910"],"kind":"借词来源","donor":"方向","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「方向」，具体方言来源待核。","reviewedForms":[{"ipa":"fɛn⁵⁵ɕiɛn⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w907","wordIds":["w907"],"kind":"借词来源","donor":"皇上","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「皇上」，具体方言来源待核。","reviewedForms":[{"ipa":"fɛn²¹saŋ²⁴","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w5779","wordIds":["w5779"],"kind":"借词来源","donor":"整整齐齐","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「整整齐齐」，具体方言来源待核。","reviewedForms":[{"ipa":"tsɜŋ⁵⁵tsɜŋ⁵⁵tɕʰi²¹tɕʰi²¹","span":[1,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0564","wordIds":["yubao-60756-v-0564"],"kind":"借词来源","donor":"观音菩萨","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「观音菩萨」，具体方言来源待核。","reviewedForms":[{"ipa":"kuaŋ⁵⁵ʑiŋ⁵⁵pʰu³³sa³³","span":[1,4]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2353","wordIds":["yubao-60824-v-2353"],"kind":"借词来源","donor":"叫花子","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「叫花子」，具体方言来源待核。","reviewedForms":[{"ipa":"kau¹³xua¹³tsi³³","span":[1,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w1185","wordIds":["w1185"],"kind":"借词来源","donor":"块","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「块」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰuai⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w1186","wordIds":["w1186"],"kind":"借词来源","donor":"快","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「快」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰuai²⁴","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-w788","wordIds":["w788"],"kind":"借词来源","donor":"乖","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「乖」，具体方言来源待核。","reviewedForms":[{"ipa":"kuai⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0889","wordIds":["yubao-60823-v-0889"],"kind":"借词来源","donor":"怪","donorVariety":"汉语（方言待核）","scope":"component","text":"「怪」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"no⁵⁵kuai¹³","span":[2,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0889","wordIds":["yubao-60824-v-0889"],"kind":"借词来源","donor":"怪","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「怪」，具体方言来源待核。","reviewedForms":[{"ipa":"kuai¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1393","wordIds":["yubao-60823-v-1393"],"kind":"借词来源","donor":"槐","donorVariety":"汉语（方言待核）","scope":"component","text":"「槐」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuai³³kʰa⁵⁵mu⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1393","wordIds":["yubao-60824-v-1393"],"kind":"借词来源","donor":"槐","donorVariety":"汉语（方言待核）","scope":"component","text":"「槐」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰi³⁵xuai²¹","span":[2,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1821","wordIds":["yubao-60824-v-1821"],"kind":"借词来源","donor":"筷","donorVariety":"汉语（方言待核）","scope":"component","text":"「筷」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰuai³⁵lo²¹dzo³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1164","wordIds":["yubao-60756-v-1164"],"kind":"借词来源","donor":"最","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「最」，具体方言来源待核。","reviewedForms":[{"ipa":"tsui³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1047","wordIds":["yubao-60756-v-1047"],"kind":"借词来源","donor":"对","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「对」，具体方言来源待核。","reviewedForms":[{"ipa":"tui³³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2887","wordIds":["yubao-60756-v-2887"],"kind":"借词来源","donor":"脆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「脆」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰui⁵⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-2887","wordIds":["yubao-60823-v-2887"],"kind":"借词来源","donor":"脆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「脆」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰui³³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1635","wordIds":["yubao-60756-v-1635"],"kind":"借词来源","donor":"蛔虫","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「蛔虫」，具体方言来源待核。","reviewedForms":[{"ipa":"xui³³tɕʰɔŋ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2325","wordIds":["yubao-60756-v-2325"],"kind":"借词来源","donor":"土匪","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「土匪」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰu⁵³xui³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2651","wordIds":["yubao-60756-v-2651"],"kind":"借词来源","donor":"犯罪","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「犯罪」，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ³³tsui³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1849","wordIds":["yubao-60756-v-1849"],"kind":"借词来源","donor":"推刨","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「推刨」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰui⁵⁵pʰɔ⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-1849","wordIds":["yubao-60823-v-1849"],"kind":"借词来源","donor":"推刨","donorVariety":"汉语（方言待核）","scope":"component","text":"「推刨」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰa³³tʰui⁵⁵pʰau⁵⁵","span":[2,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1744","wordIds":["yubao-60756-v-1744"],"kind":"借词来源","donor":"料","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「料」，具体方言来源待核。","reviewedForms":[{"ipa":"liau³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1744","wordIds":["yubao-60824-v-1744"],"kind":"借词来源","donor":"料","donorVariety":"汉语（方言待核）","scope":"component","text":"「料」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰo³⁵liau¹³","span":[2,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-2421","wordIds":["yubao-60756-v-2421"],"kind":"借词来源","donor":"肥料","donorVariety":"汉语（方言待核）","scope":"component","text":"「肥料」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xui³³liau³⁵əu⁵⁵","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2421","wordIds":["yubao-60824-v-2421"],"kind":"借词来源","donor":"肥料","donorVariety":"汉语（方言待核）","scope":"component","text":"「肥料」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"fei²¹liau¹³dʉ²¹bʉ¹³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-0566","wordIds":["yubao-60756-v-0566"],"kind":"借词来源","donor":"庙","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「庙」，具体方言来源待核。","reviewedForms":[{"ipa":"miau³⁵","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60823-v-0566","wordIds":["yubao-60823-v-0566"],"kind":"借词来源","donor":"庙","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「庙」，具体方言来源待核。","reviewedForms":[{"ipa":"miau¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-0566","wordIds":["yubao-60824-v-0566"],"kind":"借词来源","donor":"庙","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「庙」，具体方言来源待核。","reviewedForms":[{"ipa":"miau¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60756-v-1728","wordIds":["yubao-60756-v-1728"],"kind":"借词来源","donor":"碉堡","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「碉堡」，具体方言来源待核。","reviewedForms":[{"ipa":"tiau⁵⁵pau³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1728","wordIds":["yubao-60824-v-1728"],"kind":"借词来源","donor":"碉堡","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「碉堡」，具体方言来源待核。","reviewedForms":[{"ipa":"tiau³³pau³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1812","wordIds":["yubao-60824-v-1812"],"kind":"借词来源","donor":"调羹","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「调羹」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰiau¹³kẽ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1661","wordIds":["yubao-60824-v-1661"],"kind":"借词来源","donor":"鳔","donorVariety":"汉语（方言待核）","scope":"component","text":"「鳔」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"si²¹ŋɨ²¹piau⁵⁵","span":[3,3]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2418","wordIds":["yubao-60824-v-2418"],"kind":"借词来源","donor":"浇","donorVariety":"汉语（方言待核）","scope":"component","text":"「浇」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰe³⁵tɕiau³³","span":[2,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-2880","wordIds":["yubao-60824-v-2880"],"kind":"借词来源","donor":"焦","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「焦」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiau²¹","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1164","wordIds":["yubao-60824-v-1164"],"kind":"借词来源","donor":"最","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「最」，具体方言来源待核。","reviewedForms":[{"ipa":"tsuei¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},
{"id":"chinese-loan-yubao-60824-v-1047","wordIds":["yubao-60824-v-1047"],"kind":"借词来源","donor":"对","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「对」，具体方言来源待核。","reviewedForms":[{"ipa":"tuei¹³","span":[1,1]}],"reviewBatch":"hotcell-confirmed-2026-10-23"}
);
for(const replacement of [{"id":"chinese-loan-yubao-60824-v-0718","wordIds":["yubao-60824-v-0718"],"kind":"借词来源","text":"可能借自西南官话或湘语「校堂」。","donor":"校堂","donorVariety":"西南官话或湘语","scope":"whole","reviewedForms":[{"ipa":"ɕio¹³dã³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},{"id":"chinese-loan-yubao-60824-v-0719","wordIds":["yubao-60824-v-0719"],"kind":"借词来源","text":"可能借自西南官话或湘语「校堂」。","donor":"校堂","donorVariety":"西南官话或湘语","scope":"whole","reviewedForms":[{"ipa":"ɕio¹³dã³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"},{"id":"chinese-loan-yubao-60756-v-0739","wordIds":["yubao-60756-v-0739"],"kind":"借词来源","text":"借自西南官话「唱歌」。","donor":"唱歌","donorVariety":"西南官话","scope":"whole","reviewedForms":[{"ipa":"tsʰaŋ³³kɔ³³","span":[1,2]}],"reviewBatch":"hotcell-confirmed-2026-10-23"}])Object.assign(EDITORIAL_NOTES.find(note=>note.id===replacement.id),replacement);
// Tone-specific dating of 尺; source transcriptions remain unchanged.
for(let i=EDITORIAL_NOTES.length-1;i>=0;i--)if(["chinese-loan-stedt-rn-390713","chinese-loan-stedt-rn-229065","chinese-loan-yubao-60756-v-2955","chinese-loan-yubao-60824-v-2955"].includes(EDITORIAL_NOTES[i].id))EDITORIAL_NOTES.splice(i,1);
EDITORIAL_NOTES.push(
{"id":"loan-etymology-stedt-rn-390713","wordIds":["stedt-rn-390713"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰi³⁵","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-stedt-rn-229065","wordIds":["stedt-rn-229065"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰi³⁵","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-yubao-60756-v-1853","wordIds":["yubao-60756-v-1853"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰɿ⁵⁵","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-yubao-60756-v-2955","wordIds":["yubao-60756-v-2955"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰɿ⁵⁵","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-yubao-60823-v-1853","wordIds":["yubao-60823-v-1853"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"component","text":"「尺」部分（第 2 音节）借自汉语，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"u³¹tsʰɿ¹³","span":[2,2]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-yubao-60824-v-1853","wordIds":["yubao-60824-v-1853"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰi²¹","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"},
{"id":"loan-etymology-yubao-60824-v-2955","wordIds":["yubao-60824-v-2955"],"kind":"借词来源","donor":"尺","donorVariety":"汉语（方言待核）","borrowingPeriod":"undetermined","scope":"whole","text":"借自汉语「尺」，声调与西南官话不符，借入年代未定，可能不是近代借词。","reviewedForms":[{"ipa":"tsʰi²¹","span":[1,1]}],"reviewBatch":"chi-period-2026-10-23"}
);
// Reviewed Northern un/wen loans and rope components; exact source forms and spans.
for(const replacement of [{"id":"chinese-loan-yubao-60823-v-1327","wordIds":["yubao-60823-v-1327"],"kind":"借词来源","donor":"温开水","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「温开水」，具体方言来源待核。","reviewedForms":[{"ipa":"uɤ̃⁵⁵kʰai⁵³sui³³","span":[1,3]}],"reviewBatch":"un-wen-sun-2026-10-24"}])Object.assign(EDITORIAL_NOTES.find(note=>note.id===replacement.id),replacement);
EDITORIAL_NOTES.push(
{"id":"chinese-loan-w2372","wordIds":["w2372"],"kind":"借词来源","donor":"问题","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「问题」，具体方言来源待核。","reviewedForms":[{"ipa":"wɜŋ²⁴tʰi²¹","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-w2611","wordIds":["w2611"],"kind":"借词来源","donor":"匀","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「匀」，具体方言来源待核。","reviewedForms":[{"ipa":"jun²¹","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-1600","wordIds":["yubao-60757-v-1600"],"kind":"借词来源","donor":"寸","donorVariety":"汉语（方言待核）","scope":"component","text":"「寸」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ȵie²¹tsʰuen²⁴","span":[2,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0369","wordIds":["yubao-60756-v-0369"],"kind":"借词来源","donor":"绳子","donorVariety":"湘语或西南官话","scope":"component","text":"「绳子」部分（第 1—2 音节）借自湘语或西南官话。","reviewedForms":[{"ipa":"sun³³tsɿ³³ɕi⁵³pa³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0734","wordIds":["yubao-60756-v-0734"],"kind":"借词来源","donor":"绳子","donorVariety":"湘语或西南官话","scope":"component","text":"「绳子」部分（第 1—2 音节）借自湘语或西南官话。","reviewedForms":[{"ipa":"sun³³tsɿ³³ɣə³³la³³tʰiau³⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0734-tiao","wordIds":["yubao-60756-v-0734"],"kind":"借词来源","donor":"跳","donorVariety":"汉语（方言待核）","scope":"component","text":"「跳」部分（第 5 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sun³³tsɿ³³ɣə³³la³³tʰiau³⁵","span":[5,5]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1178","wordIds":["yubao-60756-v-1178"],"kind":"借词来源","donor":"横顺","donorVariety":"汉语（方言待核）","scope":"whole","text":"汉语借词，可能对应「横顺」（反正；不论怎样），具体方言来源待核。","reviewedForms":[{"ipa":"xun³³sun³⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1338","wordIds":["yubao-60756-v-1338"],"kind":"借词来源","donor":"闰月","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「闰月」，具体方言来源待核。","reviewedForms":[{"ipa":"zun⁵⁵ʑe⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1639","wordIds":["yubao-60756-v-1639"],"kind":"借词来源","donor":"绿蚊子","donorVariety":"汉语（方言待核）","scope":"whole","text":"汉语借词，可能来自方言称呼「绿蚊子」，具体方言来源待核。","reviewedForms":[{"ipa":"lu³³un³³tsɿ⁵⁵","span":[1,3]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1953","wordIds":["yubao-60756-v-1953"],"kind":"借词来源","donor":"毛绳子","donorVariety":"湘语或西南官话","scope":"whole","text":"借自湘语或西南官话「毛绳子」。","reviewedForms":[{"ipa":"mau³³sun³³tsɿ³³","span":[1,3]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2002","wordIds":["yubao-60756-v-2002"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「粉」，具体方言来源待核。","reviewedForms":[{"ipa":"xun⁵³","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2018","wordIds":["yubao-60756-v-2018"],"kind":"借词来源","donor":"细粉条","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「细粉条」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕi⁵⁵xun⁵³tʰiau⁵⁵","span":[1,3]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2019","wordIds":["yubao-60756-v-2019"],"kind":"借词来源","donor":"米粉","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「米粉」，具体方言来源待核。","reviewedForms":[{"ipa":"mi⁵⁵xun³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2020","wordIds":["yubao-60756-v-2020"],"kind":"借词来源","donor":"粗粉","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「粗粉」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰu⁵⁵xun³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2021","wordIds":["yubao-60756-v-2021"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"component","text":"「粉」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xun⁵⁵pʰiaŋ³³pʰiɚ³³","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2057","wordIds":["yubao-60756-v-2057"],"kind":"借词来源","donor":"面粉","donorVariety":"汉语（方言待核）","scope":"component","text":"「面粉」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"miaŋ³³xun³³xu³³tʰa³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2079","wordIds":["yubao-60756-v-2079"],"kind":"借词来源","donor":"皱纹","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「皱纹」，具体方言来源待核。","reviewedForms":[{"ipa":"tsɔŋ⁵⁵un⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2217","wordIds":["yubao-60756-v-2217"],"kind":"借词来源","donor":"瘟","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「瘟」，具体方言来源待核。","reviewedForms":[{"ipa":"un⁵⁵","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2268","wordIds":["yubao-60756-v-2268"],"kind":"借词来源","donor":"婚、离","donorVariety":"汉语（方言待核）","scope":"whole","text":"两音节分别借自汉语「婚」「离」，按“婚—离”的顺序构词。","reviewedForms":[{"ipa":"xun⁵⁵li³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2285","wordIds":["yubao-60756-v-2285"],"kind":"借词来源","donor":"魂魄","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「魂魄」，具体方言来源待核。","reviewedForms":[{"ipa":"xun³³pʰɛ⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0369","wordIds":["yubao-60823-v-0369"],"kind":"借词来源","donor":"绳子","donorVariety":"湘语或西南官话","scope":"component","text":"「绳子」部分（第 1—2 音节）借自湘语或西南官话。","reviewedForms":[{"ipa":"suɤ̃³³tsɿ³³ɕi⁵³pa³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0396","wordIds":["yubao-60823-v-0396"],"kind":"借词来源","donor":"馄饨","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「馄饨」，具体方言来源待核。","reviewedForms":[{"ipa":"xuɤ̃³³tʰuɤ̃³³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0678-lun","wordIds":["yubao-60823-v-0678"],"kind":"借词来源","donor":"轮子","donorVariety":"汉语（方言待核）","scope":"component","text":"「轮子」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"luɤ̃³³tsɿ³¹na¹³pu⁵⁵nie⁵⁵tsʰɤ⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1389","wordIds":["yubao-60823-v-1389"],"kind":"借词来源","donor":"椿","donorVariety":"汉语（方言待核）","scope":"component","text":"「椿」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰuɤ̃⁵⁵mu³³kʰa³³mu³³","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1953","wordIds":["yubao-60823-v-1953"],"kind":"借词来源","donor":"绳子","donorVariety":"湘语或西南官话","scope":"component","text":"「绳子」部分（第 1—2 音节）借自湘语或西南官话。","reviewedForms":[{"ipa":"suɤ̃³³tsɿ³¹sa⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2018","wordIds":["yubao-60823-v-2018"],"kind":"借词来源","donor":"粉条","donorVariety":"汉语（方言待核）","scope":"component","text":"「粉条」部分（第 4—5 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɕi³³ɕi⁵⁵kai³¹xuɤ̃⁵⁵tʰiau⁵⁵","span":[4,5]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2074","wordIds":["yubao-60823-v-2074"],"kind":"借词来源","donor":"粉","donorVariety":"汉语（方言待核）","scope":"component","text":"「粉」部分（第 4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"u⁵⁵tɕʰi⁵⁵tɕʰi⁵⁵xuɤ̃⁵⁵","span":[4,4]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2217","wordIds":["yubao-60823-v-2217"],"kind":"借词来源","donor":"瘟","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「瘟」，具体方言来源待核。","reviewedForms":[{"ipa":"uɤ̃⁵⁵","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2394","wordIds":["yubao-60823-v-2394"],"kind":"借词来源","donor":"重孙","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「重孙」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰũ³¹suɤ̃¹³","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2443","wordIds":["yubao-60823-v-2443"],"kind":"借词来源","donor":"滚筒","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「滚筒」，具体方言来源待核。","reviewedForms":[{"ipa":"kuɤ̃⁵⁵tʰũ⁵⁵","span":[1,2]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2736","wordIds":["yubao-60823-v-2736"],"kind":"借词来源","donor":"准","donorVariety":"汉语（方言待核）","scope":"component","text":"「准」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsuɤ̃⁵⁵po³³","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2877","wordIds":["yubao-60823-v-2877"],"kind":"借词来源","donor":"润","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「润」，具体方言来源待核。","reviewedForms":[{"ipa":"zuɤ̃¹³","span":[1,1]}],"reviewBatch":"un-wen-sun-2026-10-24"}
);
// Reviewed Northern borrowed rimes, lexical donors and early 官 forms.
for(const replacement of [{"id":"chinese-loan-yubao-60756-v-2044","wordIds":["yubao-60756-v-2044"],"kind":"借词来源","text":"可能借自湘语「浓茶」。","donor":"浓茶","donorVariety":"湘语","scope":"whole","reviewedForms":[{"ipa":"ȵɔŋ³³tsʰa⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"}])Object.assign(EDITORIAL_NOTES.find(note=>note.id===replacement.id),replacement);
EDITORIAL_NOTES.push(
{"id":"chinese-loan-w785","wordIds":["w785"],"kind":"借词来源","donor":"刮","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「刮」，具体方言来源待核。","reviewedForms":[{"ipa":"kua²⁴","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w786","wordIds":["w786"],"kind":"借词来源","donor":"挂","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挂」，具体方言来源待核。","reviewedForms":[{"ipa":"kua²⁴","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w787","wordIds":["w787"],"kind":"借词来源","donor":"呱呱","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「呱呱」，具体方言来源待核。","reviewedForms":[{"ipa":"kua²⁴kua²⁴","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w905","wordIds":["w905"],"kind":"借词来源","donor":"瓜","donorVariety":"汉语（方言待核）","scope":"component","text":"「瓜」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"fɛn²¹kua²¹","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w1184","wordIds":["w1184"],"kind":"借词来源","donor":"垮","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「垮」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰua⁵¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"loan-etymology-w4124","wordIds":["w4124"],"kind":"借词来源","donor":"官","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「官」，属早期借词。","reviewedForms":[{"ipa":"kʰua²⁴","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24","borrowingPeriod":"early"},
{"id":"chinese-loan-stedt-rn-366905","wordIds":["stedt-rn-366905"],"kind":"借词来源","donor":"瓜","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「瓜」，具体方言来源待核。","reviewedForms":[{"ipa":"kua²¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-413857","wordIds":["stedt-rn-413857"],"kind":"借词来源","donor":"耍","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「耍」，具体方言来源待核。","reviewedForms":[{"ipa":"sua⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-407684","wordIds":["stedt-rn-407684"],"kind":"借词来源","donor":"垮","donorVariety":"汉语（方言待核）","scope":"component","text":"「垮」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xa²¹mo²¹ kʰua⁵⁵liau⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-0434","wordIds":["yubao-60757-v-0434"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua²¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-0781","wordIds":["yubao-60757-v-0781"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua²¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"loan-etymology-yubao-60757-v-2317","wordIds":["yubao-60757-v-2317"],"kind":"借词来源","donor":"官","donorVariety":"汉语（方言待核）","scope":"component","text":"第 1、2 音节借自汉语「官」，属早期借词。","reviewedForms":[{"ipa":"kʰua²⁴ kʰua²⁴tʰi⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24","borrowingPeriod":"early"},
{"id":"chinese-loan-yubao-60756-v-0214","wordIds":["yubao-60756-v-0214"],"kind":"借词来源","donor":"瓜","donorVariety":"汉语（方言待核）","scope":"component","text":"「瓜」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiŋ⁵⁵kua³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0253","wordIds":["yubao-60756-v-0253"],"kind":"借词来源","donor":"团鱼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「团鱼」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰuaŋ³³ʑi⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0438","wordIds":["yubao-60756-v-0438"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ʑe³³xuaŋ³³ka³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0674","wordIds":["yubao-60756-v-0674"],"kind":"借词来源","donor":"筐","donorVariety":"汉语（方言待核）","scope":"component","text":"「筐」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"lɔ³³kʰuaŋ³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0695","wordIds":["yubao-60756-v-0695"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ³³tiaŋ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0721","wordIds":["yubao-60756-v-0721"],"kind":"借词来源","donor":"放","donorVariety":"汉语（方言待核）","scope":"component","text":"「放」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ³⁵ɕau⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0810","wordIds":["yubao-60756-v-0810"],"kind":"借词来源","donor":"撞","donorVariety":"汉语（方言待核）","scope":"component","text":"「撞」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰuaŋ⁵⁵tɔ⁵⁵lu⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0871","wordIds":["yubao-60756-v-0871"],"kind":"借词来源","donor":"刷","donorVariety":"汉语（方言待核）","scope":"component","text":"「刷」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sɿ⁵³sɿ³³sua³⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0928","wordIds":["yubao-60756-v-0928"],"kind":"借词来源","donor":"夸","donorVariety":"汉语（方言待核）","scope":"component","text":"「夸」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xɛ⁵⁵kʰəu³³kʰua⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0934","wordIds":["yubao-60756-v-0934"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"component","text":"第 2 音节为汉语借入成分，具体原词待考。","reviewedForms":[{"ipa":"lɛ⁵⁵xuaŋ⁵⁵ɣə³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0944","wordIds":["yubao-60756-v-0944"],"kind":"借词来源","donor":"宽","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「宽」，具体方言来源待核。","reviewedForms":[{"ipa":"kʰuaŋ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0956","wordIds":["yubao-60756-v-0956"],"kind":"借词来源","donor":"团","donorVariety":"汉语（方言待核）","scope":"component","text":"「团」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tuaŋ³³ti³³kʰu⁵⁵lɛ⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0958","wordIds":["yubao-60756-v-0958"],"kind":"借词来源","donor":"方","donorVariety":"汉语（方言待核）","scope":"component","text":"「方」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sɿ³³xuaŋ³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1208","wordIds":["yubao-60756-v-1208"],"kind":"借词来源","donor":"光","donorVariety":"汉语（方言待核）","scope":"component","text":"「光」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kuaŋ⁵⁵ɕaŋ⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1434","wordIds":["yubao-60756-v-1434"],"kind":"借词来源","donor":"瓜","donorVariety":"汉语（方言待核）","scope":"component","text":"「瓜」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kua⁵⁵tʰeŋ⁵⁵tsɿ⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1465","wordIds":["yubao-60756-v-1465"],"kind":"借词来源","donor":"瓜","donorVariety":"汉语（方言待核）","scope":"component","text":"「瓜」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kua⁵⁵tsɿ³³pu³³lɛ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1532","wordIds":["yubao-60756-v-1532"],"kind":"借词来源","donor":"蒜","donorVariety":"汉语（方言待核）","scope":"component","text":"「蒜」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ta⁵⁵suaŋ⁵⁵tʰɛ⁵⁵tʰɛ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1573-rime-review","wordIds":["yubao-60756-v-1573"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"component","text":"第 3 音节为汉语借入成分，具体原词待考。","reviewedForms":[{"ipa":"tsua³³mu⁵⁵kua⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1579","wordIds":["yubao-60756-v-1579"],"kind":"借词来源","donor":"爪子","donorVariety":"汉语（方言待核）","scope":"component","text":"「爪子」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"paŋ³⁵tsua⁵⁵tsɿ³³","span":[2,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1705","wordIds":["yubao-60756-v-1705"],"kind":"借词来源","donor":"爪子","donorVariety":"汉语（方言待核）","scope":"component","text":"「爪子」部分（第 4—5 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"za³³tɕi³³pʰa³³tsua⁵³tsɿ³³","span":[4,5]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1720","wordIds":["yubao-60756-v-1720"],"kind":"借词来源","donor":"房","donorVariety":"汉语（方言待核）","scope":"component","text":"「房」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"mu³³xuaŋ³³tsɿ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1721","wordIds":["yubao-60756-v-1721"],"kind":"借词来源","donor":"砖房子","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「砖房子」，具体方言来源待核。","reviewedForms":[{"ipa":"tsuaŋ⁵⁵xuaŋ⁵⁵tsɿ⁵⁵","span":[1,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1733","wordIds":["yubao-60756-v-1733"],"kind":"借词来源","donor":"椽","donorVariety":"汉语（方言待核）","scope":"component","text":"「椽」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰuaŋ³³kʰɔ³³pʰi⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1739","wordIds":["yubao-60756-v-1739"],"kind":"借词来源","donor":"闩子","donorVariety":"汉语（方言待核）","scope":"component","text":"「闩子」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵suaŋ⁵⁵tsɿ³³","span":[3,4]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1755","wordIds":["yubao-60756-v-1755"],"kind":"借词来源","donor":"砖","donorVariety":"汉语（方言待核）","scope":"component","text":"「砖」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xɔ⁵⁵tsuaŋ⁵⁵tɕʰaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1775","wordIds":["yubao-60756-v-1775"],"kind":"借词来源","donor":"关","donorVariety":"汉语（方言待核）","scope":"component","text":"「关」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰɛ⁵⁵kuaŋ³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1813","wordIds":["yubao-60756-v-1813"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ⁵⁵pʰiau⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1814","wordIds":["yubao-60756-v-1814"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰa⁵⁵xuaŋ⁵⁵pʰiau⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1815","wordIds":["yubao-60756-v-1815"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ⁵⁵pʰiau⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1939","wordIds":["yubao-60756-v-1939"],"kind":"借词来源","donor":"房","donorVariety":"汉语（方言待核）","scope":"component","text":"「房」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ȵaŋ⁵⁵xuaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1959","wordIds":["yubao-60756-v-1959"],"kind":"借词来源","donor":"褂","donorVariety":"汉语（方言待核）","scope":"component","text":"「褂」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"pʰi³³kua³³tsɿ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1999","wordIds":["yubao-60756-v-1999"],"kind":"借词来源","donor":"环","donorVariety":"汉语（方言待核）","scope":"component","text":"「环」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ɛ⁵⁵xuaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2008","wordIds":["yubao-60756-v-2008"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"component","text":"第 2 音节为汉语借入成分，具体原词待考。","reviewedForms":[{"ipa":"ʑau⁵⁵xuaŋ³³lu³³ka³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2069","wordIds":["yubao-60756-v-2069"],"kind":"借词来源","donor":"饭","donorVariety":"汉语（方言待核）","scope":"component","text":"「饭」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ȵi³³pa³³xuaŋ³⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2087","wordIds":["yubao-60756-v-2087"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"component","text":"第 1 音节为汉语借入成分，具体原词待考。","reviewedForms":[{"ipa":"xuaŋ⁵⁵sɿ⁵⁵ku⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2304","wordIds":["yubao-60756-v-2304"],"kind":"借词来源","donor":"凰","donorVariety":"汉语（方言待核）","scope":"component","text":"「凰」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xɔŋ⁵⁵xuaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2339","wordIds":["yubao-60756-v-2339"],"kind":"借词来源","donor":"船","donorVariety":"汉语（方言待核）","scope":"component","text":"「船」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tu⁵⁵tsʰuaŋ⁵⁵lau⁵³paŋ³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2342","wordIds":["yubao-60756-v-2342"],"kind":"借词来源","donor":"寡","donorVariety":"汉语（方言待核）","scope":"component","text":"「寡」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kua⁵³kɔŋ³³tsɿ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2343","wordIds":["yubao-60756-v-2343"],"kind":"借词来源","donor":"寡","donorVariety":"汉语（方言待核）","scope":"component","text":"「寡」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kua⁵⁵pʰau⁵⁵tsɿ⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2449","wordIds":["yubao-60756-v-2449"],"kind":"借词来源","donor":"筐","donorVariety":"汉语（方言待核）","scope":"component","text":"「筐」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"lɔ³³kʰuaŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2487","wordIds":["yubao-60756-v-2487"],"kind":"借词来源","donor":"船","donorVariety":"汉语（方言待核）","scope":"component","text":"「船」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰuaŋ³³xua³⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2532","wordIds":["yubao-60756-v-2532"],"kind":"借词来源","donor":"翻","donorVariety":"汉语（方言待核）","scope":"component","text":"「翻」部分（第 5 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"keŋ⁵⁵tʰəu⁵⁵pu⁵⁵lɛ⁵⁵xuaŋ⁵⁵","span":[5,5]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2650","wordIds":["yubao-60756-v-2650"],"kind":"借词来源","donor":"状、告","donorVariety":"汉语（方言待核）","scope":"whole","text":"两音节均借自汉语，分别对应「状」「告」；具体方言来源待核。","reviewedForms":[{"ipa":"tsuaŋ³⁵kau⁵⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2653","wordIds":["yubao-60756-v-2653"],"kind":"借词来源","donor":"房","donorVariety":"汉语（方言待核）","scope":"component","text":"「房」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"lau³³xuaŋ³³tɔŋ⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2680","wordIds":["yubao-60756-v-2680"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2695","wordIds":["yubao-60756-v-2695"],"kind":"借词来源","donor":"刮","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「刮」，具体方言来源待核。","reviewedForms":[{"ipa":"kua³⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2737","wordIds":["yubao-60756-v-2737"],"kind":"借词来源","donor":"撞","donorVariety":"汉语（方言待核）","scope":"component","text":"「撞」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰuaŋ⁵⁵tɔ⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2759","wordIds":["yubao-60756-v-2759"],"kind":"借词来源","donor":"耍","donorVariety":"汉语（方言待核）","scope":"component","text":"「耍」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sua⁵⁵tɕau⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2768","wordIds":["yubao-60756-v-2768"],"kind":"借词来源","donor":"砖","donorVariety":"汉语（方言待核）","scope":"component","text":"「砖」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsuaŋ⁵⁵ u⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2771","wordIds":["yubao-60756-v-2771"],"kind":"借词来源","donor":"刷","donorVariety":"汉语（方言待核）","scope":"component","text":"「刷」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰaŋ³³sua³⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2778-rime-review","wordIds":["yubao-60756-v-2778"],"kind":"借词来源","donor":"闩","donorVariety":"汉语（方言待核）","scope":"component","text":"「闩」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɔ⁵⁵meŋ⁵⁵ suaŋ⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2828","wordIds":["yubao-60756-v-2828"],"kind":"借词来源","donor":"慌","donorVariety":"汉语（方言待核）","scope":"component","text":"「慌」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuaŋ⁵⁵tsaŋ³³tʰa³³tau³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0368","wordIds":["yubao-60823-v-0368"],"kind":"借词来源","donor":"褂","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「褂」，具体方言来源待核。","reviewedForms":[{"ipa":"kua¹³kua⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0434","wordIds":["yubao-60823-v-0434"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0435","wordIds":["yubao-60823-v-0435"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0804","wordIds":["yubao-60823-v-0804"],"kind":"借词来源","donor":"抓","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「抓」，具体方言来源待核。","reviewedForms":[{"ipa":"tsua⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1705","wordIds":["yubao-60823-v-1705"],"kind":"借词来源","donor":"爪子","donorVariety":"汉语（方言待核）","scope":"component","text":"「爪子」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"za³³nie³³tsua⁵⁵tsɿ³³","span":[3,4]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2289","wordIds":["yubao-60823-v-2289"],"kind":"借词来源","donor":"卦","donorVariety":"汉语（方言待核）","scope":"component","text":"「卦」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kua¹³tsɿ⁵⁵xa⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2587","wordIds":["yubao-60823-v-2587"],"kind":"借词来源","donor":"抓","donorVariety":"汉语（方言待核）","scope":"component","text":"「抓」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰa³³kʰɤe⁵⁵tsua⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2590","wordIds":["yubao-60823-v-2590"],"kind":"借词来源","donor":"挼","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「挼」，具体方言来源待核。","reviewedForms":[{"ipa":"zua³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2715","wordIds":["yubao-60823-v-2715"],"kind":"借词来源","donor":"抓","donorVariety":"汉语（方言待核）","scope":"component","text":"「抓」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕi³¹pʰa³³tsua⁵⁵","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-0571","wordIds":["yubao-60757-v-0571"],"kind":"借词来源","donor":"命、算","donorVariety":"汉语（方言待核）","scope":"component","text":"前两音节分别借自汉语「命」「算」，按“命—算”的顺序构词。","reviewedForms":[{"ipa":"min²⁴suan³³ma³³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-2779","wordIds":["yubao-60757-v-2779"],"kind":"借词来源","donor":"剪","donorVariety":"汉语（方言待核）","scope":"component","text":"「剪」部分（第 6 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tɕie²⁴mi³³tʰi²²kʰuo⁵⁵tʰa⁵⁵tɕiaŋ⁵⁵","span":[6,6]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0314","wordIds":["yubao-60756-v-0314"],"kind":"借词来源","donor":"亮窗儿","donorVariety":"汉语（方言待核）","scope":"whole","text":"汉语借词，可能对应「亮窗儿」，末音节带儿化。","reviewedForms":[{"ipa":"liaŋ³⁵tsʰuɚ⁵³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w1848","wordIds":["w1848"],"kind":"借词来源","donor":"磬","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「磬」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiŋ²⁴","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w1849","wordIds":["w1849"],"kind":"借词来源","donor":"情","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「情」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiŋ²¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2288","wordIds":["yubao-60823-v-2288"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语，具体原词待考。","reviewedForms":[{"ipa":"mĩ¹³sã⁵⁵tai¹³","span":[1,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-289294","wordIds":["stedt-rn-289294"],"kind":"借词来源","donor":"乖","donorVariety":"汉语（方言待核）","scope":"component","text":"「乖」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kuai⁵⁵pau⁵⁵tsi⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1393","wordIds":["yubao-60756-v-1393"],"kind":"借词来源","donor":"槐树","donorVariety":"汉语（方言待核）","scope":"component","text":"「槐树」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuɛ³³su⁵⁵kʰa⁵³mu³³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w433","wordIds":["w433"],"kind":"借词来源","donor":"抻敨","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「抻敨」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɜŋ⁵⁵tʰu⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w434","wordIds":["w434"],"kind":"借词来源","donor":"橙子","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「橙子」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɜŋ²¹tsɨ²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w6","wordIds":["w6"],"kind":"借词来源","donor":"不成","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「不成」，具体方言来源待核。","reviewedForms":[{"ipa":"-pu⁵⁵tsʰɜŋ²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w431","wordIds":["w431"],"kind":"借词来源","donor":"存","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「存」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰɜŋ²¹","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0088","wordIds":["yubao-60756-v-0088"],"kind":"借词来源","donor":"梗天","donorVariety":"西南官话或湘语","scope":"whole","text":"借自西南官话或湘语「梗天」，意为“整天”。","reviewedForms":[{"ipa":"keŋ⁵⁵tʰiaŋ³³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-2532","wordIds":["yubao-60757-v-2532"],"kind":"借词来源","donor":"跟斗","donorVariety":"汉语（方言待核）","scope":"component","text":"「跟斗」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kɘn⁵⁵təu⁵⁵xa²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w751","wordIds":["w751"],"kind":"借词来源","donor":"跟倒","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「跟倒」，具体方言来源待核。","reviewedForms":[{"ipa":"kɜŋ⁵⁵tau⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w2279","wordIds":["w2279"],"kind":"借词来源","donor":"调羹","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「调羹」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰiau²¹kɜŋ²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1160","wordIds":["yubao-60756-v-1160"],"kind":"借词来源","donor":"很","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「很」，具体方言来源待核。","reviewedForms":[{"ipa":"xeŋ⁵³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0164","wordIds":["yubao-60823-v-0164"],"kind":"借词来源","donor":"杏子","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「杏子」，具体方言来源待核。","reviewedForms":[{"ipa":"xɤ̃¹³tsɿ⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0891","wordIds":["yubao-60823-v-0891"],"kind":"借词来源","donor":"恨","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「恨」，具体方言来源待核。","reviewedForms":[{"ipa":"xɤ̃¹³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0772","wordIds":["yubao-60823-v-0772"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"component","text":"表示“喷嚏”的前两音节借自汉语，具体方言词形待核。","reviewedForms":[{"ipa":"pʰɤ̃¹³tɕiau³³xa³³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-1725","wordIds":["yubao-60757-v-1725"],"kind":"借词来源","donor":"窝棚","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「窝棚」，具体方言来源待核。","reviewedForms":[{"ipa":"uo⁵⁵pʰɘŋ³³","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w1714","wordIds":["w1714"],"kind":"借词来源","donor":"碰","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「碰」，具体方言来源待核。","reviewedForms":[{"ipa":"pʰɜŋ²⁴","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0955","wordIds":["yubao-60756-v-0955"],"kind":"借词来源","donor":"浓","donorVariety":"湘语","scope":"whole","text":"可能借自湘语「浓」。","reviewedForms":[{"ipa":"ȵɔŋ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-2860","wordIds":["yubao-60756-v-2860"],"kind":"借词来源","donor":"浓","donorVariety":"湘语","scope":"whole","text":"可能借自湘语「浓」。","reviewedForms":[{"ipa":"ȵɔŋ³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w2047","wordIds":["w2047"],"kind":"借词来源","donor":"婶娘","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「婶娘」，具体方言来源待核。","reviewedForms":[{"ipa":"sɜŋ⁵⁵ȵiɛn²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-357548","wordIds":["stedt-rn-357548"],"kind":"借词来源","donor":"姨娘","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「姨娘」，具体方言来源待核。","reviewedForms":[{"ipa":"ji²¹ȵian⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-196731","wordIds":["stedt-rn-196731"],"kind":"借词来源","donor":"舅娘","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「舅娘」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiu³⁵ȵian²¹","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w723","wordIds":["w723"],"kind":"借词来源","donor":"钢、炼","donorVariety":"汉语（方言待核）","scope":"whole","text":"两音节分别借自汉语「钢」「炼」，按“钢—炼”的名词—动词顺序构词。","reviewedForms":[{"ipa":"kaŋ⁵⁵ liɛn²⁴","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w176","wordIds":["w176"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ai²⁴tʰiɛn⁵⁵liɛ²¹","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w2276","wordIds":["w2276"],"kind":"借词来源","donor":"甜","donorVariety":"汉语（方言待核）","scope":"component","text":"「甜」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tʰiɛn²¹tsei⁵⁵tsei⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w2363","wordIds":["w2363"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"wɛn⁵⁵tʰiɛn²¹","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w3541","wordIds":["w3541"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ei²⁴tʰiɛn⁵⁵liɛ²¹","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-288538","wordIds":["stedt-rn-288538"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ai³⁵tʰiã⁵⁵le²¹","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-289287-rime-review","wordIds":["stedt-rn-289287"],"kind":"借词来源","donor":"甜","donorVariety":"汉语（方言待核）","scope":"component","text":"「甜」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tʰiã²¹","span":[1,1]},{"ipa":"tʰiã²¹tsʰa⁵⁵tsʰa⁵⁵","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0109","wordIds":["yubao-60823-v-0109"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"uã⁵⁵tʰiã³¹nie³³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0111","wordIds":["yubao-60823-v-0111"],"kind":"借词来源","donor":"星期天","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「星期天」，具体方言来源待核。","reviewedForms":[{"ipa":"ɕĩ⁵⁵tɕʰi⁵⁵tʰiã⁵⁵","span":[1,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1241","wordIds":["yubao-60823-v-1241"],"kind":"借词来源","donor":"田","donorVariety":"汉语（方言待核）","scope":"component","text":"「田」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"sɿ³³kʰɤe⁵⁵tʰiã³¹ka¹³","span":[3,3]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1242","wordIds":["yubao-60823-v-1242"],"kind":"借词来源","donor":"秧田","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「秧田」，具体方言来源待核。","reviewedForms":[{"ipa":"ʑiã⁵⁵tʰiã⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1330","wordIds":["yubao-60823-v-1330"],"kind":"借词来源","donor":"热天","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「热天」，具体方言来源待核。","reviewedForms":[{"ipa":"zɤe³³tʰiã⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2711","wordIds":["yubao-60823-v-2711"],"kind":"借词来源","donor":"填","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「填」，具体方言来源待核。","reviewedForms":[{"ipa":"tʰiã³³","span":[1,1]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2761","wordIds":["yubao-60823-v-2761"],"kind":"借词来源","donor":"天","donorVariety":"汉语（方言待核）","scope":"component","text":"「天」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xuã⁵⁵tʰiã³³ŋau³³mo³¹nie¹³","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w196","wordIds":["w196"],"kind":"借词来源","donor":"面","donorVariety":"汉语（方言待核）","scope":"component","text":"「面」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"au²⁴miɛn⁵⁵","span":[2,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"chinese-loan-w1062","wordIds":["w1062"],"kind":"借词来源","donor":"境面","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「境面」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕiŋ²⁴miɛn⁵⁵","span":[1,2]}],"reviewBatch":"rime-supplement-2026-10-24"},
{"id":"etymology-comparison-w1612","wordIds":["w1612"],"kind":"词源比较","text":"词首 /ȵiɛn²¹/ 表示“小”，可能与湘语、西南官话中表示“小”的 niang 同源。","reviewBatch":"rime-supplement-2026-10-24"}
);
// Named Northern loans with reviewed syllable ranges.
EDITORIAL_NOTES.push(
{"id":"chinese-loan-w850","wordIds":["w850"],"kind":"借词来源","donor":"好像","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「好像」，具体方言来源待核。","reviewedForms":[{"ipa":"xau⁵⁵tɕʰiɛn²⁴","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-w1807","wordIds":["w1807"],"kind":"借词来源","donor":"抢","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「抢」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiɛn⁵⁵","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-w1812","wordIds":["w1812"],"kind":"借词来源","donor":"墙壁","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「墙壁」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰiɛn²¹pi²¹","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-355079","wordIds":["stedt-rn-355079"],"kind":"借词来源","donor":"强盗","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「强盗」，具体方言来源待核。","reviewedForms":[{"ipa":"tɕʰian²¹to³⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-w3462","wordIds":["w3462"],"kind":"借词来源","donor":"点","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「点」，具体方言来源待核。","reviewedForms":[{"ipa":"tiɛn⁵⁵","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-370213","wordIds":["stedt-rn-370213"],"kind":"借词来源","donor":"垫","donorVariety":"汉语（方言待核）","scope":"component","text":"「垫」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"lian²¹tian³⁵","span":[2,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-199689","wordIds":["stedt-rn-199689"],"kind":"借词来源","donor":"垫","donorVariety":"汉语（方言待核）","scope":"component","text":"「垫」部分（第 2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"lian²¹tian⁵⁵","span":[2,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60757-v-1701","wordIds":["yubao-60757-v-1701"],"kind":"借词来源","donor":"癫子","donorVariety":"汉语（方言待核）","scope":"component","text":"「癫子」部分（第 3—4 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"xa⁵⁵lie³³tian⁵⁵tsɿ⁵⁵","span":[3,4]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0323","wordIds":["yubao-60823-v-0323"],"kind":"借词来源","donor":"垫","donorVariety":"汉语（方言待核）","scope":"component","text":"「垫」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰo⁵⁵pa³³tiã³³tsʰɿ⁵⁵","span":[3,3]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0327","wordIds":["yubao-60823-v-0327"],"kind":"借词来源","donor":"草垫","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「草垫」，具体方言来源待核。","reviewedForms":[{"ipa":"tsʰau⁵⁵tiã³³","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-411506","wordIds":["stedt-rn-411506"],"kind":"借词来源","donor":"癫","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「癫」，具体方言来源待核。","reviewedForms":[{"ipa":"tian⁵⁵","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1925","wordIds":["yubao-60823-v-1925"],"kind":"借词来源","donor":"垫","donorVariety":"汉语（方言待核）","scope":"component","text":"「垫」部分（第 3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"kʰo⁵⁵pa³³tiã³³tsʰɿ⁵⁵","span":[3,3]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0360","wordIds":["yubao-60823-v-0360"],"kind":"借词来源","donor":"电筒","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「电筒」，具体方言来源待核。","reviewedForms":[{"ipa":"tiã³³tʰũ⁵⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1782","wordIds":["yubao-60823-v-1782"],"kind":"借词来源","donor":"电筒","donorVariety":"汉语（方言待核）","scope":"component","text":"「电筒」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tiã³³tʰũ⁵⁵sɤ⁵³sɿ¹³","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-1701","wordIds":["yubao-60823-v-1701"],"kind":"借词来源","donor":"癫狗","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「癫狗」，具体方言来源待核。","reviewedForms":[{"ipa":"tiã⁵⁵kɤu³³","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2340","wordIds":["yubao-60823-v-2340"],"kind":"借词来源","donor":"癫子","donorVariety":"汉语（方言待核）","scope":"component","text":"「癫子」部分（第 2—3 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"zɤe¹³tiã⁵⁵tsɿ³³","span":[2,3]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-2488","wordIds":["yubao-60823-v-2488"],"kind":"借词来源","donor":"邮电所","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「邮电所」，具体方言来源待核。","reviewedForms":[{"ipa":"ʑiɤu³³tiã¹³so⁵⁵","span":[1,3]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-w4351","wordIds":["w4351"],"kind":"借词来源","donor":"领导","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「领导」，具体方言来源待核。","reviewedForms":[{"ipa":"liŋ⁵⁵tʰau²⁴","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-stedt-rn-289192","wordIds":["stedt-rn-289192"],"kind":"借词来源","donor":"领导","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「领导」，具体方言来源待核。","reviewedForms":[{"ipa":"lĩ⁵⁵tʰau³⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0522","wordIds":["yubao-60756-v-0522"],"kind":"借词来源","donor":"银针","donorVariety":"汉语（方言待核）","scope":"component","text":"「银针」部分（第 1—2 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"ȵiŋ³³tseŋ³³xa³³","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-1185","wordIds":["yubao-60756-v-1185"],"kind":"借词来源","donor":"宁愿","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「宁愿」，具体方言来源待核。","reviewedForms":[{"ipa":"ȵiŋ³³ʑaŋ³⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"}
);
EDITORIAL_NOTES.push({"id":"chinese-loan-w2695","wordIds":["w2695"],"kind":"借词来源","donor":"","donorVariety":"汉语（方言待核）","scope":"whole","text":"整词借自汉语，具体方言来源和原词写法待核。","reviewedForms":[{"ipa":"tsɨ²⁴ai⁵⁵tsɨ²¹","span":[1,3]}],"reviewBatch":"named-supplement-2026-10-24"});
EDITORIAL_NOTES.push(
{"id":"chinese-loan-yubao-60824-v-0529","wordIds":["yubao-60824-v-0529"],"kind":"借词来源","donor":"媒婆","donorVariety":"汉语（方言待核）","scope":"whole","text":"借自汉语「媒婆」，具体方言来源待核。","reviewedForms":[{"ipa":"mei¹³bo³⁵","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60756-v-0523","wordIds":["yubao-60756-v-0523"],"kind":"借词来源","donor":"针","donorVariety":"汉语（方言待核）","scope":"component","text":"「针」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tseŋ⁵⁵xa⁵⁵","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60823-v-0523","wordIds":["yubao-60823-v-0523"],"kind":"借词来源","donor":"针","donorVariety":"汉语（方言待核）","scope":"component","text":"「针」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsɤ̃⁵⁵xa⁵⁵","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"},
{"id":"chinese-loan-yubao-60824-v-0523","wordIds":["yubao-60824-v-0523"],"kind":"借词来源","donor":"针","donorVariety":"汉语（方言待核）","scope":"component","text":"「针」部分（第 1 音节）借自汉语，具体方言来源待核。","reviewedForms":[{"ipa":"tsẽ³³bu¹³","span":[1,1]}],"reviewBatch":"named-supplement-2026-10-24"}
);
EDITORIAL_NOTES.push({"id":"chinese-loan-yubao-60824-v-2650","wordIds":["yubao-60824-v-2650"],"kind":"借词来源","donor":"状、告","donorVariety":"汉语（方言待核）","scope":"whole","text":"两音节均借自汉语，分别对应「状」「告」；具体方言来源待核。","reviewedForms":[{"ipa":"tsuã¹³kau¹³","span":[1,2]}],"reviewBatch":"named-supplement-2026-10-24"});
EDITORIAL_NOTES.push({"id": "chinese-loan-w5728", "wordIds": ["w5728"], "kind": "借词来源", "donor": "寨", "donorVariety": "汉语（方言待核）", "scope": "whole", "borrowingPeriod": "modern", "text": "新借自汉语「寨」。", "reviewedForms": [{"ipa": "tsai²⁴", "span": [1, 1]}]},{"id": "chinese-loan-w61", "wordIds": ["w61"], "kind": "借词来源", "donor": "上", "donorVariety": "汉语（方言待核）", "scope": "whole", "borrowingPeriod": "modern", "text": "新借自汉语「上」。", "reviewedForms": [{"ipa": "-saŋ⁵⁵", "span": [1, 1]}]});
// Index source IDs once; list filtering visits every merged entry.
EDITORIAL_NOTES.push({"id":"chinese-loan-w1329","wordIds":["w1329"],"kind":"借词来源","donor":"里","donorVariety":"汉语（方言待核）","scope":"whole","text":"方位词 lī /li⁵⁵/ 借自汉语「里」，表示「里、里面」。","reviewedForms":[{"ipa":"li⁵⁵","span":[1,1]}]});

// Loan classifications and exact recorded forms.
EDITORIAL_NOTES.push(...[
 {
  "id": "chinese-loan-w1776",
  "wordIds": [
   "w1776"
  ],
  "kind": "借词来源",
  "donor": "七",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「七」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2444",
  "wordIds": [
   "w2444"
  ],
  "kind": "借词来源",
  "donor": "下",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「下」。",
  "reviewedForms": [
   {
    "ipa": "ɕia²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2446",
  "wordIds": [
   "w2446"
  ],
  "kind": "借词来源",
  "donor": "下",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「下」。",
  "reviewedForms": [
   {
    "ipa": "ɕia²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w321",
  "wordIds": [
   "w321"
  ],
  "kind": "借词来源",
  "donor": "不",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「不」。",
  "reviewedForms": [
   {
    "ipa": "pu²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1355",
  "wordIds": [
   "w1355"
  ],
  "kind": "借词来源",
  "donor": "两",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「两」。",
  "reviewedForms": [
   {
    "ipa": "liɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w803",
  "wordIds": [
   "w803"
  ],
  "kind": "借词来源",
  "donor": "个",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「个」。",
  "reviewedForms": [
   {
    "ipa": "kuɔ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1069",
  "wordIds": [
   "w1069"
  ],
  "kind": "借词来源",
  "donor": "九",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「九」。",
  "reviewedForms": [
   {
    "ipa": "tɕiu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2486",
  "wordIds": [
   "w2486"
  ],
  "kind": "借词来源",
  "donor": "些",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「些」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1357",
  "wordIds": [
   "w1357"
  ],
  "kind": "借词来源",
  "donor": "亮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「亮」。",
  "reviewedForms": [
   {
    "ipa": "liɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w5613",
  "wordIds": [
   "w5613"
  ],
  "kind": "借词来源",
  "donor": "休",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「休」。",
  "reviewedForms": [
   {
    "ipa": "ɕiu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w575",
  "wordIds": [
   "w575"
  ],
  "kind": "借词来源",
  "donor": "低",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「低」。",
  "reviewedForms": [
   {
    "ipa": "ti⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0947",
  "wordIds": [
   "yubao-60756-v-0947"
  ],
  "kind": "借词来源",
  "donor": "低",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「低」。",
  "reviewedForms": [
   {
    "ipa": "ti⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2291",
  "wordIds": [
   "yubao-60756-v-2291"
  ],
  "kind": "借词来源",
  "donor": "佛",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「佛」。",
  "reviewedForms": [
   {
    "ipa": "xu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2291",
  "wordIds": [
   "yubao-60823-v-2291"
  ],
  "kind": "借词来源",
  "donor": "佛",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「佛」。",
  "reviewedForms": [
   {
    "ipa": "xu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2713",
  "wordIds": [
   "yubao-60757-v-2713"
  ],
  "kind": "借词来源",
  "donor": "使",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「使」。",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2713",
  "wordIds": [
   "yubao-60823-v-2713"
  ],
  "kind": "借词来源",
  "donor": "使",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「使」。",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w762",
  "wordIds": [
   "w762"
  ],
  "kind": "借词来源",
  "donor": "供",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「供」。",
  "reviewedForms": [
   {
    "ipa": "kɔŋ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3080",
  "wordIds": [
   "w3080"
  ],
  "kind": "借词来源",
  "donor": "保",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「保」。",
  "reviewedForms": [
   {
    "ipa": "pau⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2874",
  "wordIds": [
   "yubao-60756-v-2874"
  ],
  "kind": "借词来源",
  "donor": "倒",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「倒」。",
  "reviewedForms": [
   {
    "ipa": "tau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-290191",
  "wordIds": [
   "stedt-rn-290191"
  ],
  "kind": "借词来源",
  "donor": "假",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「假」。",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2247",
  "wordIds": [
   "w2247"
  ],
  "kind": "借词来源",
  "donor": "停",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「停」。",
  "reviewedForms": [
   {
    "ipa": "tʰɜŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1409",
  "wordIds": [
   "w1409"
  ],
  "kind": "借词来源",
  "donor": "六",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「六」。",
  "reviewedForms": [
   {
    "ipa": "lu²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w955",
  "wordIds": [
   "w955"
  ],
  "kind": "借词来源",
  "donor": "几",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「几」。",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1595",
  "wordIds": [
   "w1595"
  ],
  "kind": "借词来源",
  "donor": "凹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「凹」。",
  "reviewedForms": [
   {
    "ipa": "ŋau²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-403761",
  "wordIds": [
   "stedt-rn-403761"
  ],
  "kind": "借词来源",
  "donor": "刨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「刨」。",
  "reviewedForms": [
   {
    "ipa": "pʰau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-213204",
  "wordIds": [
   "stedt-rn-213204"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「剃」。",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2250",
  "wordIds": [
   "w2250"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「剃」。",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2471",
  "wordIds": [
   "w2471"
  ],
  "kind": "借词来源",
  "donor": "削",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「削」。",
  "reviewedForms": [
   {
    "ipa": "ɕiau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-203463",
  "wordIds": [
   "stedt-rn-203463"
  ],
  "kind": "借词来源",
  "donor": "剪",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「剪」。",
  "reviewedForms": [
   {
    "ipa": "tɕian⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1103",
  "wordIds": [
   "yubao-60756-v-1103"
  ],
  "kind": "借词来源",
  "donor": "副",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「副」。",
  "reviewedForms": [
   {
    "ipa": "xu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1103",
  "wordIds": [
   "yubao-60823-v-1103"
  ],
  "kind": "借词来源",
  "donor": "副",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「副」。",
  "reviewedForms": [
   {
    "ipa": "xu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-422145",
  "wordIds": [
   "stedt-rn-422145"
  ],
  "kind": "借词来源",
  "donor": "劈",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「劈」。",
  "reviewedForms": [
   {
    "ipa": "pʰi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w760",
  "wordIds": [
   "w760"
  ],
  "kind": "借词来源",
  "donor": "功",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「功」。",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2563",
  "wordIds": [
   "yubao-60823-v-2563"
  ],
  "kind": "借词来源",
  "donor": "加",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「加」。",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-219375",
  "wordIds": [
   "stedt-rn-219375"
  ],
  "kind": "借词来源",
  "donor": "化",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「化」。",
  "reviewedForms": [
   {
    "ipa": "xua³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-389636",
  "wordIds": [
   "stedt-rn-389636"
  ],
  "kind": "借词来源",
  "donor": "匹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「匹」。",
  "reviewedForms": [
   {
    "ipa": "pʰi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1086",
  "wordIds": [
   "yubao-60756-v-1086"
  ],
  "kind": "借词来源",
  "donor": "匹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「匹」。",
  "reviewedForms": [
   {
    "ipa": "pʰi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2063",
  "wordIds": [
   "w2063"
  ],
  "kind": "借词来源",
  "donor": "十",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「十」。",
  "reviewedForms": [
   {
    "ipa": "sɿ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2498",
  "wordIds": [
   "yubao-60756-v-2498"
  ],
  "kind": "借词来源",
  "donor": "午",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「午」。",
  "reviewedForms": [
   {
    "ipa": "u⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2495",
  "wordIds": [
   "yubao-60756-v-2495"
  ],
  "kind": "借词来源",
  "donor": "卯",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「卯」。",
  "reviewedForms": [
   {
    "ipa": "mau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w872",
  "wordIds": [
   "w872"
  ],
  "kind": "借词来源",
  "donor": "厚",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「厚」。",
  "reviewedForms": [
   {
    "ipa": "xou²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w353",
  "wordIds": [
   "w353"
  ],
  "kind": "借词来源",
  "donor": "叉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「叉」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-396334",
  "wordIds": [
   "stedt-rn-396334"
  ],
  "kind": "借词来源",
  "donor": "反",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「反」。",
  "reviewedForms": [
   {
    "ipa": "xuan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-215805",
  "wordIds": [
   "stedt-rn-215805"
  ],
  "kind": "借词来源",
  "donor": "发",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「发」。",
  "reviewedForms": [
   {
    "ipa": "xua⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289110",
  "wordIds": [
   "stedt-rn-289110"
  ],
  "kind": "借词来源",
  "donor": "发",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「发」。",
  "reviewedForms": [
   {
    "ipa": "xua²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2599",
  "wordIds": [
   "yubao-60756-v-2599"
  ],
  "kind": "借词来源",
  "donor": "取",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「取」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2686",
  "wordIds": [
   "w2686"
  ],
  "kind": "借词来源",
  "donor": "只",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「只」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1013",
  "wordIds": [
   "w1013"
  ],
  "kind": "借词来源",
  "donor": "叫",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「叫」。",
  "reviewedForms": [
   {
    "ipa": "tɕiau²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3937",
  "wordIds": [
   "w3937"
  ],
  "kind": "借词来源",
  "donor": "叫",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「叫」。",
  "reviewedForms": [
   {
    "ipa": "tɕiau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2225",
  "wordIds": [
   "w2225"
  ],
  "kind": "借词来源",
  "donor": "台",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「台」。",
  "reviewedForms": [
   {
    "ipa": "tʰai²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w844",
  "wordIds": [
   "w844"
  ],
  "kind": "借词来源",
  "donor": "号",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「号」。",
  "reviewedForms": [
   {
    "ipa": "xau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2542",
  "wordIds": [
   "yubao-60756-v-2542"
  ],
  "kind": "借词来源",
  "donor": "号",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「号」。",
  "reviewedForms": [
   {
    "ipa": "xau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2542",
  "wordIds": [
   "yubao-60823-v-2542"
  ],
  "kind": "借词来源",
  "donor": "号",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「号」。",
  "reviewedForms": [
   {
    "ipa": "xau¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2319",
  "wordIds": [
   "w2319"
  ],
  "kind": "借词来源",
  "donor": "吐",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「吐」。",
  "reviewedForms": [
   {
    "ipa": "tʰu⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w482",
  "wordIds": [
   "w482"
  ],
  "kind": "借词来源",
  "donor": "吹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「吹」。",
  "reviewedForms": [
   {
    "ipa": "tsʰuei⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2737",
  "wordIds": [
   "w2737"
  ],
  "kind": "借词来源",
  "donor": "周",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「周」。",
  "reviewedForms": [
   {
    "ipa": "tsou⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2815",
  "wordIds": [
   "yubao-60756-v-2815"
  ],
  "kind": "借词来源",
  "donor": "和",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「和」。",
  "reviewedForms": [
   {
    "ipa": "xɔ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2058",
  "wordIds": [
   "w2058"
  ],
  "kind": "借词来源",
  "donor": "四",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「四」。",
  "reviewedForms": [
   {
    "ipa": "sɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0043",
  "wordIds": [
   "yubao-60823-v-0043"
  ],
  "kind": "借词来源",
  "donor": "坝",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「坝」。",
  "reviewedForms": [
   {
    "ipa": "pa¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w650",
  "wordIds": [
   "w650"
  ],
  "kind": "借词来源",
  "donor": "堆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「堆」。",
  "reviewedForms": [
   {
    "ipa": "tuei⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w652",
  "wordIds": [
   "w652"
  ],
  "kind": "借词来源",
  "donor": "堆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「堆」。",
  "reviewedForms": [
   {
    "ipa": "tuei⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2711",
  "wordIds": [
   "yubao-60756-v-2711"
  ],
  "kind": "借词来源",
  "donor": "填",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「填」。",
  "reviewedForms": [
   {
    "ipa": "tʰiaŋ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2445",
  "wordIds": [
   "w2445"
  ],
  "kind": "借词来源",
  "donor": "夏",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「夏」。",
  "reviewedForms": [
   {
    "ipa": "ɕia²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "ɕia³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w655",
  "wordIds": [
   "w655"
  ],
  "kind": "借词来源",
  "donor": "多",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「多」。",
  "reviewedForms": [
   {
    "ipa": "tuɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w513",
  "wordIds": [
   "w513"
  ],
  "kind": "借词来源",
  "donor": "大",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「大」。",
  "reviewedForms": [
   {
    "ipa": "ta²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1163",
  "wordIds": [
   "yubao-60823-v-1163"
  ],
  "kind": "借词来源",
  "donor": "太",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「太」。",
  "reviewedForms": [
   {
    "ipa": "tʰai¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w878",
  "wordIds": [
   "w878"
  ],
  "kind": "借词来源",
  "donor": "夫",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「夫」。",
  "reviewedForms": [
   {
    "ipa": "ɸu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2677",
  "wordIds": [
   "yubao-60756-v-2677"
  ],
  "kind": "借词来源",
  "donor": "夹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「夹」。",
  "reviewedForms": [
   {
    "ipa": "ka³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2677",
  "wordIds": [
   "yubao-60823-v-2677"
  ],
  "kind": "借词来源",
  "donor": "夹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「夹」。",
  "reviewedForms": [
   {
    "ipa": "ka¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2241",
  "wordIds": [
   "w2241"
  ],
  "kind": "借词来源",
  "donor": "套",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「套」。",
  "reviewedForms": [
   {
    "ipa": "tʰau²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w34",
  "wordIds": [
   "w34"
  ],
  "kind": "借词来源",
  "donor": "好",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「好」。",
  "reviewedForms": [
   {
    "ipa": "-xau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w847",
  "wordIds": [
   "w847"
  ],
  "kind": "借词来源",
  "donor": "好",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「好」。",
  "reviewedForms": [
   {
    "ipa": "xau⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1321",
  "wordIds": [
   "w1321"
  ],
  "kind": "借词来源",
  "donor": "嫩",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「嫩」。",
  "reviewedForms": [
   {
    "ipa": "lɜŋ²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "lən³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2492",
  "wordIds": [
   "yubao-60756-v-2492"
  ],
  "kind": "借词来源",
  "donor": "子",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「子」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2692",
  "wordIds": [
   "w2692"
  ],
  "kind": "借词来源",
  "donor": "字",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「字」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2195",
  "wordIds": [
   "w2195"
  ],
  "kind": "借词来源",
  "donor": "它",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「它」。",
  "reviewedForms": [
   {
    "ipa": "tʰa⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1591",
  "wordIds": [
   "w1591"
  ],
  "kind": "借词来源",
  "donor": "安",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「安」。",
  "reviewedForms": [
   {
    "ipa": "ŋaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2837",
  "wordIds": [
   "yubao-60823-v-2837"
  ],
  "kind": "借词来源",
  "donor": "害",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「害」。",
  "reviewedForms": [
   {
    "ipa": "xai¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w986",
  "wordIds": [
   "w986"
  ],
  "kind": "借词来源",
  "donor": "家",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「家」。",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0944",
  "wordIds": [
   "yubao-60823-v-0944"
  ],
  "kind": "借词来源",
  "donor": "宽",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「宽」。",
  "reviewedForms": [
   {
    "ipa": "kʰuã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w651",
  "wordIds": [
   "w651"
  ],
  "kind": "借词来源",
  "donor": "对",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「对」。",
  "reviewedForms": [
   {
    "ipa": "tuei²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1068",
  "wordIds": [
   "w1068"
  ],
  "kind": "借词来源",
  "donor": "就",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「就」。",
  "reviewedForms": [
   {
    "ipa": "tɕiu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-454698",
  "wordIds": [
   "stedt-rn-454698"
  ],
  "kind": "借词来源",
  "donor": "尺",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「尺」。",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-194487",
  "wordIds": [
   "stedt-rn-194487"
  ],
  "kind": "借词来源",
  "donor": "屁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「屁」。",
  "reviewedForms": [
   {
    "ipa": "pʰi⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2176",
  "wordIds": [
   "w2176"
  ],
  "kind": "借词来源",
  "donor": "岁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「岁」。",
  "reviewedForms": [
   {
    "ipa": "suei²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1948",
  "wordIds": [
   "yubao-60823-v-1948"
  ],
  "kind": "借词来源",
  "donor": "布",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「布」。",
  "reviewedForms": [
   {
    "ipa": "pu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w545",
  "wordIds": [
   "w545"
  ],
  "kind": "借词来源",
  "donor": "带",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「带」。",
  "reviewedForms": [
   {
    "ipa": "tai²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1108",
  "wordIds": [
   "yubao-60756-v-1108"
  ],
  "kind": "借词来源",
  "donor": "座",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「座」。",
  "reviewedForms": [
   {
    "ipa": "tsɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1125",
  "wordIds": [
   "w1125"
  ],
  "kind": "借词来源",
  "donor": "开",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「开」。",
  "reviewedForms": [
   {
    "ipa": "kʰai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-377714",
  "wordIds": [
   "stedt-rn-377714"
  ],
  "kind": "借词来源",
  "donor": "弓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「弓」。",
  "reviewedForms": [
   {
    "ipa": "koŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2689",
  "wordIds": [
   "w2689"
  ],
  "kind": "借词来源",
  "donor": "志",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「志」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2458",
  "wordIds": [
   "w2458"
  ],
  "kind": "借词来源",
  "donor": "想",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「想」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2502",
  "wordIds": [
   "yubao-60756-v-2502"
  ],
  "kind": "借词来源",
  "donor": "戌",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「戌」。",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2548",
  "wordIds": [
   "yubao-60756-v-2548"
  ],
  "kind": "借词来源",
  "donor": "戏",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「戏」。",
  "reviewedForms": [
   {
    "ipa": "ɕi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2548",
  "wordIds": [
   "yubao-60823-v-2548"
  ],
  "kind": "借词来源",
  "donor": "戏",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「戏」。",
  "reviewedForms": [
   {
    "ipa": "ɕi¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1648",
  "wordIds": [
   "w1648"
  ],
  "kind": "借词来源",
  "donor": "我",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「我」。",
  "reviewedForms": [
   {
    "ipa": "ŋɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w4586",
  "wordIds": [
   "w4586"
  ],
  "kind": "借词来源",
  "donor": "我",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「我」。",
  "reviewedForms": [
   {
    "ipa": "ŋɔ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2605",
  "wordIds": [
   "yubao-60756-v-2605"
  ],
  "kind": "借词来源",
  "donor": "扎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「扎」。",
  "reviewedForms": [
   {
    "ipa": "tsa⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2605",
  "wordIds": [
   "yubao-60757-v-2605"
  ],
  "kind": "借词来源",
  "donor": "扎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「扎」。",
  "reviewedForms": [
   {
    "ipa": "tsa²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2805",
  "wordIds": [
   "yubao-60756-v-2805"
  ],
  "kind": "借词来源",
  "donor": "扑",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「扑」。",
  "reviewedForms": [
   {
    "ipa": "pʰu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-454081",
  "wordIds": [
   "stedt-rn-454081"
  ],
  "kind": "借词来源",
  "donor": "打",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「打」。",
  "reviewedForms": [
   {
    "ipa": "ta⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3798",
  "wordIds": [
   "w3798"
  ],
  "kind": "借词来源",
  "donor": "护",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「护」。",
  "reviewedForms": [
   {
    "ipa": "ɸu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w468",
  "wordIds": [
   "w468"
  ],
  "kind": "借词来源",
  "donor": "抽",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「抽」。",
  "reviewedForms": [
   {
    "ipa": "tsʰou⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1802",
  "wordIds": [
   "w1802"
  ],
  "kind": "借词来源",
  "donor": "拃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拃」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰia²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2946",
  "wordIds": [
   "yubao-60823-v-2946"
  ],
  "kind": "借词来源",
  "donor": "拃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拃」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2747",
  "wordIds": [
   "yubao-60756-v-2747"
  ],
  "kind": "借词来源",
  "donor": "拄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拄」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2747",
  "wordIds": [
   "yubao-60823-v-2747"
  ],
  "kind": "借词来源",
  "donor": "拄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拄」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2340",
  "wordIds": [
   "w2340"
  ],
  "kind": "借词来源",
  "donor": "拖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拖」。",
  "reviewedForms": [
   {
    "ipa": "tʰuɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1390",
  "wordIds": [
   "w1390"
  ],
  "kind": "借词来源",
  "donor": "拢",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拢」。",
  "reviewedForms": [
   {
    "ipa": "lɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1565",
  "wordIds": [
   "yubao-60756-v-1565"
  ],
  "kind": "借词来源",
  "donor": "挤",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「挤」。",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2290",
  "wordIds": [
   "w2290"
  ],
  "kind": "借词来源",
  "donor": "捅",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「捅」。",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2586",
  "wordIds": [
   "yubao-60756-v-2586"
  ],
  "kind": "借词来源",
  "donor": "捉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「捉」。",
  "reviewedForms": [
   {
    "ipa": "tsɔ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-219171",
  "wordIds": [
   "stedt-rn-219171"
  ],
  "kind": "借词来源",
  "donor": "捞",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「捞」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0850",
  "wordIds": [
   "yubao-60756-v-0850"
  ],
  "kind": "借词来源",
  "donor": "捞",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「捞」。",
  "reviewedForms": [
   {
    "ipa": "lau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2673",
  "wordIds": [
   "yubao-60756-v-2673"
  ],
  "kind": "借词来源",
  "donor": "捧",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「捧」。",
  "reviewedForms": [
   {
    "ipa": "pʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1689",
  "wordIds": [
   "w1689"
  ],
  "kind": "借词来源",
  "donor": "排",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「排」。",
  "reviewedForms": [
   {
    "ipa": "pʰai²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w356",
  "wordIds": [
   "w356"
  ],
  "kind": "借词来源",
  "donor": "插",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「插」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0821",
  "wordIds": [
   "yubao-60756-v-0821"
  ],
  "kind": "借词来源",
  "donor": "插",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「插」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0821",
  "wordIds": [
   "yubao-60823-v-0821"
  ],
  "kind": "借词来源",
  "donor": "插",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「插」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1017",
  "wordIds": [
   "w1017"
  ],
  "kind": "借词来源",
  "donor": "揭",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「揭」。",
  "reviewedForms": [
   {
    "ipa": "tɕiɛ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2590",
  "wordIds": [
   "yubao-60756-v-2590"
  ],
  "kind": "借词来源",
  "donor": "搓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「搓」。",
  "reviewedForms": [
   {
    "ipa": "tsʰɔ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w727",
  "wordIds": [
   "w727"
  ],
  "kind": "借词来源",
  "donor": "搞",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「搞」。",
  "reviewedForms": [
   {
    "ipa": "kau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1967",
  "wordIds": [
   "w1967"
  ],
  "kind": "借词来源",
  "donor": "撒",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「撒」。",
  "reviewedForms": [
   {
    "ipa": "sa⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0829",
  "wordIds": [
   "yubao-60756-v-0829"
  ],
  "kind": "借词来源",
  "donor": "擦",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「擦」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1102",
  "wordIds": [
   "yubao-60756-v-1102"
  ],
  "kind": "借词来源",
  "donor": "支",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「支」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60757-v-1102",
  "wordIds": [
   "yubao-60757-v-1102"
  ],
  "kind": "借词来源",
  "donor": "支",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「支」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1102",
  "wordIds": [
   "yubao-60823-v-1102"
  ],
  "kind": "借词来源",
  "donor": "支",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「支」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-425537",
  "wordIds": [
   "stedt-rn-425537"
  ],
  "kind": "借词来源",
  "donor": "收",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「收」。",
  "reviewedForms": [
   {
    "ipa": "sou⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2148",
  "wordIds": [
   "w2148"
  ],
  "kind": "借词来源",
  "donor": "收",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「收」。",
  "reviewedForms": [
   {
    "ipa": "sou⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289030",
  "wordIds": [
   "stedt-rn-289030"
  ],
  "kind": "借词来源",
  "donor": "改",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「改」。",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3595",
  "wordIds": [
   "w3595"
  ],
  "kind": "借词来源",
  "donor": "改",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「改」。",
  "reviewedForms": [
   {
    "ipa": "kai⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w775",
  "wordIds": [
   "w775"
  ],
  "kind": "借词来源",
  "donor": "故",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「故」。",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1070",
  "wordIds": [
   "w1070"
  ],
  "kind": "借词来源",
  "donor": "救",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「救」。",
  "reviewedForms": [
   {
    "ipa": "tɕiu²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tɕiu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w4699",
  "wordIds": [
   "w4699"
  ],
  "kind": "借词来源",
  "donor": "旁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「旁」。",
  "reviewedForms": [
   {
    "ipa": "pʰaŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0452",
  "wordIds": [
   "yubao-60823-v-0452"
  ],
  "kind": "借词来源",
  "donor": "旋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「旋」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289272",
  "wordIds": [
   "stedt-rn-289272"
  ],
  "kind": "借词来源",
  "donor": "早",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「早」。",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2641",
  "wordIds": [
   "w2641"
  ],
  "kind": "借词来源",
  "donor": "早",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「早」。",
  "reviewedForms": [
   {
    "ipa": "tsau⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsau⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1004",
  "wordIds": [
   "yubao-60756-v-1004"
  ],
  "kind": "借词来源",
  "donor": "早",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「早」。",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1004",
  "wordIds": [
   "yubao-60823-v-1004"
  ],
  "kind": "借词来源",
  "donor": "早",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「早」。",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2066",
  "wordIds": [
   "w2066"
  ],
  "kind": "借词来源",
  "donor": "时",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「时」。",
  "reviewedForms": [
   {
    "ipa": "sɿ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2054",
  "wordIds": [
   "w2054"
  ],
  "kind": "借词来源",
  "donor": "是",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「是」。",
  "reviewedForms": [
   {
    "ipa": "sɿ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0900",
  "wordIds": [
   "yubao-60823-v-0900"
  ],
  "kind": "借词来源",
  "donor": "是",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「是」。",
  "reviewedForms": [
   {
    "ipa": "sɿ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1198",
  "wordIds": [
   "yubao-60756-v-1198"
  ],
  "kind": "借词来源",
  "donor": "替",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「替」。",
  "reviewedForms": [
   {
    "ipa": "tʰi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2754",
  "wordIds": [
   "w2754"
  ],
  "kind": "借词来源",
  "donor": "最",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「最」。",
  "reviewedForms": [
   {
    "ipa": "tsuei²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1577",
  "wordIds": [
   "w1577"
  ],
  "kind": "借词来源",
  "donor": "木",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「木」。",
  "reviewedForms": [
   {
    "ipa": "mu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-453662",
  "wordIds": [
   "stedt-rn-453662"
  ],
  "kind": "借词来源",
  "donor": "杉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「杉」。",
  "reviewedForms": [
   {
    "ipa": "sa²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1274",
  "wordIds": [
   "w1274"
  ],
  "kind": "借词来源",
  "donor": "来",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「来」。",
  "reviewedForms": [
   {
    "ipa": "lai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w40",
  "wordIds": [
   "w40"
  ],
  "kind": "借词来源",
  "donor": "极",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「极」。",
  "reviewedForms": [
   {
    "ipa": "-tɕi²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2876",
  "wordIds": [
   "yubao-60756-v-2876"
  ],
  "kind": "借词来源",
  "donor": "枯",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「枯」。",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-454155",
  "wordIds": [
   "stedt-rn-454155"
  ],
  "kind": "借词来源",
  "donor": "桐",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「桐」。",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2296",
  "wordIds": [
   "w2296"
  ],
  "kind": "借词来源",
  "donor": "桐",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「桐」。",
  "reviewedForms": [
   {
    "ipa": "tʰɔŋ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-371598",
  "wordIds": [
   "stedt-rn-371598"
  ],
  "kind": "借词来源",
  "donor": "梁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「梁」。",
  "reviewedForms": [
   {
    "ipa": "lian²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-378850",
  "wordIds": [
   "stedt-rn-378850"
  ],
  "kind": "借词来源",
  "donor": "棋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「棋」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2571",
  "wordIds": [
   "yubao-60756-v-2571"
  ],
  "kind": "借词来源",
  "donor": "棋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「棋」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2591",
  "wordIds": [
   "yubao-60756-v-2591"
  ],
  "kind": "借词来源",
  "donor": "榨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「榨」。",
  "reviewedForms": [
   {
    "ipa": "tsa⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w437",
  "wordIds": [
   "w437"
  ],
  "kind": "借词来源",
  "donor": "次",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「次」。",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w800",
  "wordIds": [
   "w800"
  ],
  "kind": "借词来源",
  "donor": "歌",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「歌」。",
  "reviewedForms": [
   {
    "ipa": "kuɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-396295",
  "wordIds": [
   "stedt-rn-396295"
  ],
  "kind": "借词来源",
  "donor": "正",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「正」。",
  "reviewedForms": [
   {
    "ipa": "tsən³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2959",
  "wordIds": [
   "yubao-60756-v-2959"
  ],
  "kind": "借词来源",
  "donor": "步",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「步」。",
  "reviewedForms": [
   {
    "ipa": "pu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w63",
  "wordIds": [
   "w63"
  ],
  "kind": "借词来源",
  "donor": "死",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「死」。",
  "reviewedForms": [
   {
    "ipa": "-sɿ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1777",
  "wordIds": [
   "w1777"
  ],
  "kind": "借词来源",
  "donor": "气",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「气」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1226",
  "wordIds": [
   "yubao-60823-v-1226"
  ],
  "kind": "借词来源",
  "donor": "汽",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「汽」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-346435",
  "wordIds": [
   "stedt-rn-346435"
  ],
  "kind": "借词来源",
  "donor": "洞",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「洞」。",
  "reviewedForms": [
   {
    "ipa": "toŋ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2855",
  "wordIds": [
   "yubao-60756-v-2855"
  ],
  "kind": "借词来源",
  "donor": "活",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「活」。",
  "reviewedForms": [
   {
    "ipa": "xɔ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1686",
  "wordIds": [
   "w1686"
  ],
  "kind": "借词来源",
  "donor": "派",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「派」。",
  "reviewedForms": [
   {
    "ipa": "pʰai²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1011",
  "wordIds": [
   "w1011"
  ],
  "kind": "借词来源",
  "donor": "浇",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「浇」。",
  "reviewedForms": [
   {
    "ipa": "tɕiau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-288466",
  "wordIds": [
   "stedt-rn-288466"
  ],
  "kind": "借词来源",
  "donor": "海",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「海」。",
  "reviewedForms": [
   {
    "ipa": "xai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w836",
  "wordIds": [
   "w836"
  ],
  "kind": "借词来源",
  "donor": "海",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「海」。",
  "reviewedForms": [
   {
    "ipa": "xai⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "xai⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1238",
  "wordIds": [
   "yubao-60823-v-1238"
  ],
  "kind": "借词来源",
  "donor": "海",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「海」。",
  "reviewedForms": [
   {
    "ipa": "xai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-223608",
  "wordIds": [
   "stedt-rn-223608"
  ],
  "kind": "借词来源",
  "donor": "清",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「清」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w876",
  "wordIds": [
   "w876"
  ],
  "kind": "借词来源",
  "donor": "湖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「湖」。",
  "reviewedForms": [
   {
    "ipa": "ɸu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w4353",
  "wordIds": [
   "w4353"
  ],
  "kind": "借词来源",
  "donor": "溜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「溜」。",
  "reviewedForms": [
   {
    "ipa": "liu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-224985",
  "wordIds": [
   "stedt-rn-224985"
  ],
  "kind": "借词来源",
  "donor": "滑",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「滑」。",
  "reviewedForms": [
   {
    "ipa": "xua²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-392140",
  "wordIds": [
   "stedt-rn-392140"
  ],
  "kind": "借词来源",
  "donor": "滴",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「滴」。",
  "reviewedForms": [
   {
    "ipa": "ti²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w574",
  "wordIds": [
   "w574"
  ],
  "kind": "借词来源",
  "donor": "滴",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「滴」。",
  "reviewedForms": [
   {
    "ipa": "ti⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2809",
  "wordIds": [
   "yubao-60823-v-2809"
  ],
  "kind": "借词来源",
  "donor": "漆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「漆」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2877",
  "wordIds": [
   "yubao-60756-v-2877"
  ],
  "kind": "借词来源",
  "donor": "潮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「潮」。",
  "reviewedForms": [
   {
    "ipa": "tsʰau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0305",
  "wordIds": [
   "yubao-60756-v-0305"
  ],
  "kind": "借词来源",
  "donor": "灶",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「灶」。",
  "reviewedForms": [
   {
    "ipa": "tsau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289035",
  "wordIds": [
   "stedt-rn-289035"
  ],
  "kind": "借词来源",
  "donor": "炒",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炒」。",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w392",
  "wordIds": [
   "w392"
  ],
  "kind": "借词来源",
  "donor": "炒",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炒」。",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵¹",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tsʰau⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-201627",
  "wordIds": [
   "stedt-rn-201627"
  ],
  "kind": "借词来源",
  "donor": "炮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炮」。",
  "reviewedForms": [
   {
    "ipa": "pʰau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-212031",
  "wordIds": [
   "stedt-rn-212031"
  ],
  "kind": "借词来源",
  "donor": "炸",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炸」。",
  "reviewedForms": [
   {
    "ipa": "tsa³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0432",
  "wordIds": [
   "yubao-60756-v-0432"
  ],
  "kind": "借词来源",
  "donor": "炸",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炸」。",
  "reviewedForms": [
   {
    "ipa": "tsa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-209991",
  "wordIds": [
   "stedt-rn-209991"
  ],
  "kind": "借词来源",
  "donor": "炼",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炼」。",
  "reviewedForms": [
   {
    "ipa": "lian⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-220395",
  "wordIds": [
   "stedt-rn-220395"
  ],
  "kind": "借词来源",
  "donor": "烂",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「烂」。",
  "reviewedForms": [
   {
    "ipa": "lan³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2612",
  "wordIds": [
   "yubao-60756-v-2612"
  ],
  "kind": "借词来源",
  "donor": "烤",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「烤」。",
  "reviewedForms": [
   {
    "ipa": "kʰau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2423",
  "wordIds": [
   "w2423"
  ],
  "kind": "借词来源",
  "donor": "熄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「熄」。",
  "reviewedForms": [
   {
    "ipa": "ɕi²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2159",
  "wordIds": [
   "w2159"
  ],
  "kind": "借词来源",
  "donor": "熟",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「熟」。",
  "reviewedForms": [
   {
    "ipa": "su²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1596",
  "wordIds": [
   "w1596"
  ],
  "kind": "借词来源",
  "donor": "熬",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「熬」。",
  "reviewedForms": [
   {
    "ipa": "ŋau²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60757-v-2720",
  "wordIds": [
   "yubao-60757-v-2720"
  ],
  "kind": "借词来源",
  "donor": "熬",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「熬」。",
  "reviewedForms": [
   {
    "ipa": "ŋau²²",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1687",
  "wordIds": [
   "w1687"
  ],
  "kind": "借词来源",
  "donor": "牌",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「牌」。",
  "reviewedForms": [
   {
    "ipa": "pʰai²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w376",
  "wordIds": [
   "w376"
  ],
  "kind": "借词来源",
  "donor": "猜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「猜」。",
  "reviewedForms": [
   {
    "ipa": "tsʰai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1551",
  "wordIds": [
   "yubao-60823-v-1551"
  ],
  "kind": "借词来源",
  "donor": "獒",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「獒」。",
  "reviewedForms": [
   {
    "ipa": "ŋau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2456",
  "wordIds": [
   "w2456"
  ],
  "kind": "借词来源",
  "donor": "现",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「现」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w5556",
  "wordIds": [
   "w5556"
  ],
  "kind": "借词来源",
  "donor": "现",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「现」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0053",
  "wordIds": [
   "yubao-60756-v-0053"
  ],
  "kind": "借词来源",
  "donor": "瓦",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「瓦」。",
  "reviewedForms": [
   {
    "ipa": "ua⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0516",
  "wordIds": [
   "yubao-60823-v-0516"
  ],
  "kind": "借词来源",
  "donor": "癣",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「癣」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2690",
  "wordIds": [
   "w2690"
  ],
  "kind": "借词来源",
  "donor": "直",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「直」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0978",
  "wordIds": [
   "yubao-60756-v-0978"
  ],
  "kind": "借词来源",
  "donor": "直",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「直」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1060",
  "wordIds": [
   "yubao-60756-v-1060"
  ],
  "kind": "借词来源",
  "donor": "直",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「直」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0978",
  "wordIds": [
   "yubao-60823-v-0978"
  ],
  "kind": "借词来源",
  "donor": "直",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「直」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0760",
  "wordIds": [
   "yubao-60756-v-0760"
  ],
  "kind": "借词来源",
  "donor": "眨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「眨」。",
  "reviewedForms": [
   {
    "ipa": "tsa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1589",
  "wordIds": [
   "w1589"
  ],
  "kind": "借词来源",
  "donor": "矮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「矮」。",
  "reviewedForms": [
   {
    "ipa": "ŋai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0949",
  "wordIds": [
   "yubao-60823-v-0949"
  ],
  "kind": "借词来源",
  "donor": "矮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「矮」。",
  "reviewedForms": [
   {
    "ipa": "ŋai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-210093",
  "wordIds": [
   "stedt-rn-210093"
  ],
  "kind": "借词来源",
  "donor": "砌",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「砌」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1567",
  "wordIds": [
   "w1567"
  ],
  "kind": "借词来源",
  "donor": "磨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「磨」。",
  "reviewedForms": [
   {
    "ipa": "mɔ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2293",
  "wordIds": [
   "yubao-60756-v-2293"
  ],
  "kind": "借词来源",
  "donor": "祸",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「祸」。",
  "reviewedForms": [
   {
    "ipa": "xɔ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1873",
  "wordIds": [
   "w1873"
  ],
  "kind": "借词来源",
  "donor": "秋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「秋」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰiu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-398224",
  "wordIds": [
   "stedt-rn-398224"
  ],
  "kind": "借词来源",
  "donor": "稀",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「稀」。",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1161",
  "wordIds": [
   "w1161"
  ],
  "kind": "借词来源",
  "donor": "空",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「空」。",
  "reviewedForms": [
   {
    "ipa": "kʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2861",
  "wordIds": [
   "yubao-60756-v-2861"
  ],
  "kind": "借词来源",
  "donor": "空",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「空」。",
  "reviewedForms": [
   {
    "ipa": "kʰɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-396670",
  "wordIds": [
   "stedt-rn-396670"
  ],
  "kind": "借词来源",
  "donor": "竖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「竖」。",
  "reviewedForms": [
   {
    "ipa": "su³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w577",
  "wordIds": [
   "w577"
  ],
  "kind": "借词来源",
  "donor": "第",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「第」。",
  "reviewedForms": [
   {
    "ipa": "ti²⁴-",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1839",
  "wordIds": [
   "yubao-60756-v-1839"
  ],
  "kind": "借词来源",
  "donor": "笼",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「笼」。",
  "reviewedForms": [
   {
    "ipa": "lɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-202647",
  "wordIds": [
   "stedt-rn-202647"
  ],
  "kind": "借词来源",
  "donor": "箍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「箍」。",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2704",
  "wordIds": [
   "yubao-60756-v-2704"
  ],
  "kind": "借词来源",
  "donor": "箍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「箍」。",
  "reviewedForms": [
   {
    "ipa": "ku³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2704",
  "wordIds": [
   "yubao-60823-v-2704"
  ],
  "kind": "借词来源",
  "donor": "箍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「箍」。",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1529",
  "wordIds": [
   "w1529"
  ],
  "kind": "借词来源",
  "donor": "米",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「米」。",
  "reviewedForms": [
   {
    "ipa": "mi⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-454730",
  "wordIds": [
   "stedt-rn-454730"
  ],
  "kind": "借词来源",
  "donor": "纸",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「纸」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2422",
  "wordIds": [
   "w2422"
  ],
  "kind": "借词来源",
  "donor": "细",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「细」。",
  "reviewedForms": [
   {
    "ipa": "ɕi²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "ɕi³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-222945",
  "wordIds": [
   "stedt-rn-222945"
  ],
  "kind": "借词来源",
  "donor": "绿",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「绿」。",
  "reviewedForms": [
   {
    "ipa": "lu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1824",
  "wordIds": [
   "w1824"
  ],
  "kind": "借词来源",
  "donor": "翘",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「翘」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰiau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-410934",
  "wordIds": [
   "stedt-rn-410934"
  ],
  "kind": "借词来源",
  "donor": "翻",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「翻」。",
  "reviewedForms": [
   {
    "ipa": "xuan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-399383",
  "wordIds": [
   "stedt-rn-399383"
  ],
  "kind": "借词来源",
  "donor": "老",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「老」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-399478",
  "wordIds": [
   "stedt-rn-399478"
  ],
  "kind": "借词来源",
  "donor": "老",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「老」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-419149",
  "wordIds": [
   "stedt-rn-419149"
  ],
  "kind": "借词来源",
  "donor": "老",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「老」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1298",
  "wordIds": [
   "w1298"
  ],
  "kind": "借词来源",
  "donor": "老",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「老」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1013",
  "wordIds": [
   "yubao-60756-v-1013"
  ],
  "kind": "借词来源",
  "donor": "老",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「老」。",
  "reviewedForms": [
   {
    "ipa": "lau⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1670",
  "wordIds": [
   "w1670"
  ],
  "kind": "借词来源",
  "donor": "耙",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「耙」。",
  "reviewedForms": [
   {
    "ipa": "pʰa²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "pʰa³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2437",
  "wordIds": [
   "yubao-60756-v-2437"
  ],
  "kind": "借词来源",
  "donor": "耙",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「耙」。",
  "reviewedForms": [
   {
    "ipa": "pʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1117",
  "wordIds": [
   "yubao-60756-v-1117"
  ],
  "kind": "借词来源",
  "donor": "股",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「股」。",
  "reviewedForms": [
   {
    "ipa": "ku³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-351151",
  "wordIds": [
   "stedt-rn-351151"
  ],
  "kind": "借词来源",
  "donor": "胎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「胎」。",
  "reviewedForms": [
   {
    "ipa": "tʰai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2269",
  "wordIds": [
   "yubao-60823-v-2269"
  ],
  "kind": "借词来源",
  "donor": "胎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「胎」。",
  "reviewedForms": [
   {
    "ipa": "tʰai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2687",
  "wordIds": [
   "w2687"
  ],
  "kind": "借词来源",
  "donor": "自",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「自」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1018",
  "wordIds": [
   "w1018"
  ],
  "kind": "借词来源",
  "donor": "节",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「节」。",
  "reviewedForms": [
   {
    "ipa": "tɕiɛ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1550",
  "wordIds": [
   "w1550"
  ],
  "kind": "借词来源",
  "donor": "苗",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「苗」。",
  "reviewedForms": [
   {
    "ipa": "miau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1169",
  "wordIds": [
   "w1169"
  ],
  "kind": "借词来源",
  "donor": "苦",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「苦」。",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1037",
  "wordIds": [
   "yubao-60823-v-1037"
  ],
  "kind": "借词来源",
  "donor": "苦",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「苦」。",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2043",
  "wordIds": [
   "yubao-60756-v-2043"
  ],
  "kind": "借词来源",
  "donor": "茶",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「茶」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2043",
  "wordIds": [
   "yubao-60823-v-2043"
  ],
  "kind": "借词来源",
  "donor": "茶",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「茶」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w304",
  "wordIds": [
   "w304"
  ],
  "kind": "借词来源",
  "donor": "薄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「薄」。",
  "reviewedForms": [
   {
    "ipa": "pɔ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3150",
  "wordIds": [
   "w3150"
  ],
  "kind": "借词来源",
  "donor": "薄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「薄」。",
  "reviewedForms": [
   {
    "ipa": "pɔ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1623",
  "wordIds": [
   "yubao-60756-v-1623"
  ],
  "kind": "借词来源",
  "donor": "蜡",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「蜡」。",
  "reviewedForms": [
   {
    "ipa": "la³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0359",
  "wordIds": [
   "yubao-60823-v-0359"
  ],
  "kind": "借词来源",
  "donor": "蜡",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「蜡」。",
  "reviewedForms": [
   {
    "ipa": "la¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-454607",
  "wordIds": [
   "stedt-rn-454607"
  ],
  "kind": "借词来源",
  "donor": "袍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「袍」。",
  "reviewedForms": [
   {
    "ipa": "pʰau²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2603",
  "wordIds": [
   "yubao-60823-v-2603"
  ],
  "kind": "借词来源",
  "donor": "裁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「裁」。",
  "reviewedForms": [
   {
    "ipa": "tsʰai³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-381359",
  "wordIds": [
   "stedt-rn-381359"
  ],
  "kind": "借词来源",
  "donor": "西",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「西」。",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1369",
  "wordIds": [
   "yubao-60756-v-1369"
  ],
  "kind": "借词来源",
  "donor": "西",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「西」。",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w728",
  "wordIds": [
   "w728"
  ],
  "kind": "借词来源",
  "donor": "觉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「觉」。",
  "reviewedForms": [
   {
    "ipa": "kau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w998",
  "wordIds": [
   "w998"
  ],
  "kind": "借词来源",
  "donor": "讲",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「讲」。",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w704",
  "wordIds": [
   "w704"
  ],
  "kind": "借词来源",
  "donor": "该",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「该」。",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-288548",
  "wordIds": [
   "stedt-rn-288548"
  ],
  "kind": "借词来源",
  "donor": "象",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「象」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2453",
  "wordIds": [
   "w2453"
  ],
  "kind": "借词来源",
  "donor": "象",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「象」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "ɕian³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1568",
  "wordIds": [
   "yubao-60823-v-1568"
  ],
  "kind": "借词来源",
  "donor": "象",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「象」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1000",
  "wordIds": [
   "w1000"
  ],
  "kind": "借词来源",
  "donor": "贱",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「贱」。",
  "reviewedForms": [
   {
    "ipa": "tɕiɛn²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2282",
  "wordIds": [
   "w2282"
  ],
  "kind": "借词来源",
  "donor": "贴",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「贴」。",
  "reviewedForms": [
   {
    "ipa": "tʰiɛ²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289276",
  "wordIds": [
   "stedt-rn-289276"
  ],
  "kind": "借词来源",
  "donor": "贵",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「贵」。",
  "reviewedForms": [
   {
    "ipa": "kuei³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w799",
  "wordIds": [
   "w799"
  ],
  "kind": "借词来源",
  "donor": "贵",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「贵」。",
  "reviewedForms": [
   {
    "ipa": "kuei²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1774",
  "wordIds": [
   "w1774"
  ],
  "kind": "借词来源",
  "donor": "起",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「起」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1783",
  "wordIds": [
   "w1783"
  ],
  "kind": "借词来源",
  "donor": "起",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「起」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2741",
  "wordIds": [
   "w2741"
  ],
  "kind": "借词来源",
  "donor": "足",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「足」。",
  "reviewedForms": [
   {
    "ipa": "tsu²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2857",
  "wordIds": [
   "yubao-60756-v-2857"
  ],
  "kind": "借词来源",
  "donor": "足",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「足」。",
  "reviewedForms": [
   {
    "ipa": "tsu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-214887",
  "wordIds": [
   "stedt-rn-214887"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「跳」。",
  "reviewedForms": [
   {
    "ipa": "tʰiau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2277",
  "wordIds": [
   "w2277"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「跳」。",
  "reviewedForms": [
   {
    "ipa": "tʰiau²⁴",
    "span": [
     1,
     1
    ]
   },
   {
    "ipa": "tʰiau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0792",
  "wordIds": [
   "yubao-60756-v-0792"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「跳」。",
  "reviewedForms": [
   {
    "ipa": "tʰiau³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2683",
  "wordIds": [
   "yubao-60823-v-2683"
  ],
  "kind": "借词来源",
  "donor": "踢",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「踢」。",
  "reviewedForms": [
   {
    "ipa": "tʰi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w761",
  "wordIds": [
   "w761"
  ],
  "kind": "借词来源",
  "donor": "躬",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「躬」。",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2156",
  "wordIds": [
   "w2156"
  ],
  "kind": "借词来源",
  "donor": "输",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「输」。",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2477",
  "wordIds": [
   "yubao-60756-v-2477"
  ],
  "kind": "借词来源",
  "donor": "输",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「输」。",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2477",
  "wordIds": [
   "yubao-60823-v-2477"
  ],
  "kind": "借词来源",
  "donor": "输",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「输」。",
  "reviewedForms": [
   {
    "ipa": "su⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1191",
  "wordIds": [
   "yubao-60823-v-1191"
  ],
  "kind": "借词来源",
  "donor": "边",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「边」。",
  "reviewedForms": [
   {
    "ipa": "piã⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3507",
  "wordIds": [
   "w3507"
  ],
  "kind": "借词来源",
  "donor": "都",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「都」。",
  "reviewedForms": [
   {
    "ipa": "tu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w470",
  "wordIds": [
   "w470"
  ],
  "kind": "借词来源",
  "donor": "醋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「醋」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0419",
  "wordIds": [
   "yubao-60756-v-0419"
  ],
  "kind": "借词来源",
  "donor": "醋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「醋」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0419",
  "wordIds": [
   "yubao-60823-v-0419"
  ],
  "kind": "借词来源",
  "donor": "醋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「醋」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2958",
  "wordIds": [
   "yubao-60756-v-2958"
  ],
  "kind": "借词来源",
  "donor": "里",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「里」。",
  "reviewedForms": [
   {
    "ipa": "li³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2958",
  "wordIds": [
   "yubao-60823-v-2958"
  ],
  "kind": "借词来源",
  "donor": "里",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「里」。",
  "reviewedForms": [
   {
    "ipa": "li⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-214275",
  "wordIds": [
   "stedt-rn-214275"
  ],
  "kind": "借词来源",
  "donor": "钉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「钉」。",
  "reviewedForms": [
   {
    "ipa": "tin⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-434283",
  "wordIds": [
   "stedt-rn-434283"
  ],
  "kind": "借词来源",
  "donor": "钻",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「钻」。",
  "reviewedForms": [
   {
    "ipa": "tsuan⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-288481",
  "wordIds": [
   "stedt-rn-288481"
  ],
  "kind": "借词来源",
  "donor": "铜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「铜」。",
  "reviewedForms": [
   {
    "ipa": "tʰũ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1295",
  "wordIds": [
   "yubao-60823-v-1295"
  ],
  "kind": "借词来源",
  "donor": "铜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「铜」。",
  "reviewedForms": [
   {
    "ipa": "tʰũ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-213459",
  "wordIds": [
   "stedt-rn-213459"
  ],
  "kind": "借词来源",
  "donor": "铺",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「铺」。",
  "reviewedForms": [
   {
    "ipa": "pʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1756",
  "wordIds": [
   "w1756"
  ],
  "kind": "借词来源",
  "donor": "铺",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「铺」。",
  "reviewedForms": [
   {
    "ipa": "pʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1048",
  "wordIds": [
   "yubao-60756-v-1048"
  ],
  "kind": "借词来源",
  "donor": "错",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「错」。",
  "reviewedForms": [
   {
    "ipa": "tsʰɔ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w32",
  "wordIds": [
   "w32"
  ],
  "kind": "借词来源",
  "donor": "间",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「间」。",
  "reviewedForms": [
   {
    "ipa": "-kaŋ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w3521",
  "wordIds": [
   "w3521"
  ],
  "kind": "借词来源",
  "donor": "队",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「队」。",
  "reviewedForms": [
   {
    "ipa": "tuei²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2703",
  "wordIds": [
   "yubao-60756-v-2703"
  ],
  "kind": "借词来源",
  "donor": "雕",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「雕」。",
  "reviewedForms": [
   {
    "ipa": "tiau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2703",
  "wordIds": [
   "yubao-60823-v-2703"
  ],
  "kind": "借词来源",
  "donor": "雕",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「雕」。",
  "reviewedForms": [
   {
    "ipa": "tiau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0017",
  "wordIds": [
   "yubao-60756-v-0017"
  ],
  "kind": "借词来源",
  "donor": "雾",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「雾」。",
  "reviewedForms": [
   {
    "ipa": "u⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1133",
  "wordIds": [
   "w1133"
  ],
  "kind": "借词来源",
  "donor": "靠",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「靠」。",
  "reviewedForms": [
   {
    "ipa": "kʰau²⁴",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2686",
  "wordIds": [
   "yubao-60756-v-2686"
  ],
  "kind": "借词来源",
  "donor": "靠",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「靠」。",
  "reviewedForms": [
   {
    "ipa": "kʰau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-199944",
  "wordIds": [
   "stedt-rn-199944"
  ],
  "kind": "借词来源",
  "donor": "面",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「面」。",
  "reviewedForms": [
   {
    "ipa": "mian⁵³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0391",
  "wordIds": [
   "yubao-60823-v-0391"
  ],
  "kind": "借词来源",
  "donor": "面",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「面」。",
  "reviewedForms": [
   {
    "ipa": "miã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1780",
  "wordIds": [
   "w1780"
  ],
  "kind": "借词来源",
  "donor": "骑",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「骑」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-127261",
  "wordIds": [
   "stedt-rn-127261"
  ],
  "kind": "借词来源",
  "donor": "鳃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鳃」。",
  "reviewedForms": [
   {
    "ipa": "sai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1650",
  "wordIds": [
   "w1650"
  ],
  "kind": "借词来源",
  "donor": "鹅",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鹅」。",
  "reviewedForms": [
   {
    "ipa": "ŋɔ²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-186582",
  "wordIds": [
   "stedt-rn-186582"
  ],
  "kind": "借词来源",
  "donor": "鹿",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鹿」。",
  "reviewedForms": [
   {
    "ipa": "lu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1554",
  "wordIds": [
   "yubao-60823-v-1554"
  ],
  "kind": "借词来源",
  "donor": "鹿",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鹿」。",
  "reviewedForms": [
   {
    "ipa": "lu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2241",
  "wordIds": [
   "yubao-60756-v-2241"
  ],
  "kind": "借词来源",
  "donor": "麻",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「麻」。",
  "reviewedForms": [
   {
    "ipa": "ma³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-2241",
  "wordIds": [
   "yubao-60823-v-2241"
  ],
  "kind": "借词来源",
  "donor": "麻",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「麻」。",
  "reviewedForms": [
   {
    "ipa": "ma³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-1676",
  "wordIds": [
   "yubao-60823-v-1676"
  ],
  "kind": "借词来源",
  "donor": "黄",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「黄」。",
  "reviewedForms": [
   {
    "ipa": "uã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w778",
  "wordIds": [
   "w778"
  ],
  "kind": "借词来源",
  "donor": "鼓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鼓」。",
  "reviewedForms": [
   {
    "ipa": "ku⁵¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60823-v-0741",
  "wordIds": [
   "yubao-60823-v-0741"
  ],
  "kind": "借词来源",
  "donor": "鼓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鼓」。",
  "reviewedForms": [
   {
    "ipa": "ku⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w11",
  "wordIds": [
   "w11"
  ],
  "kind": "借词来源",
  "donor": "不住",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「不住」。",
  "reviewedForms": [
   {
    "ipa": "-pu²⁴tsu²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w8",
  "wordIds": [
   "w8"
  ],
  "kind": "借词来源",
  "donor": "不好",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「不好」。",
  "reviewedForms": [
   {
    "ipa": "-pu⁵⁵xau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w336",
  "wordIds": [
   "w336"
  ],
  "kind": "借词来源",
  "donor": "不得",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「不得」。",
  "reviewedForms": [
   {
    "ipa": "pu²⁴tiɛ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1327",
  "wordIds": [
   "w1327"
  ],
  "kind": "借词来源",
  "donor": "临时",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「临时」。",
  "reviewedForms": [
   {
    "ipa": "lɜŋ²¹sɿ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2046",
  "wordIds": [
   "w2046"
  ],
  "kind": "借词来源",
  "donor": "什么",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「什么」。",
  "reviewedForms": [
   {
    "ipa": "sɜŋ⁵⁵mɔ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289204",
  "wordIds": [
   "stedt-rn-289204"
  ],
  "kind": "借词来源",
  "donor": "侵略",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「侵略」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ³⁵liau²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w766",
  "wordIds": [
   "w766"
  ],
  "kind": "借词来源",
  "donor": "公公",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「公公」。",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵kɔŋ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0623",
  "wordIds": [
   "yubao-60756-v-0623"
  ],
  "kind": "借词来源",
  "donor": "公公",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「公公」。",
  "reviewedForms": [
   {
    "ipa": "kɔŋ⁵⁵kɔŋ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1403",
  "wordIds": [
   "w1403"
  ],
  "kind": "借词来源",
  "donor": "农业",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「农业」。",
  "reviewedForms": [
   {
    "ipa": "lɔŋ²¹ȵiɛ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2465",
  "wordIds": [
   "w2465"
  ],
  "kind": "借词来源",
  "donor": "响亮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「响亮」。",
  "reviewedForms": [
   {
    "ipa": "ɕiɛn⁵⁵liɛn²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1522",
  "wordIds": [
   "w1522"
  ],
  "kind": "借词来源",
  "donor": "妹妹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「妹妹」。",
  "reviewedForms": [
   {
    "ipa": "mei²¹mei⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0624",
  "wordIds": [
   "yubao-60756-v-0624"
  ],
  "kind": "借词来源",
  "donor": "婆婆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「婆婆」。",
  "reviewedForms": [
   {
    "ipa": "pʰɔ³³pʰɔ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-289194",
  "wordIds": [
   "stedt-rn-289194"
  ],
  "kind": "借词来源",
  "donor": "宣传",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「宣传」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã⁵⁵tsʰuã²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w24",
  "wordIds": [
   "w24"
  ],
  "kind": "借词来源",
  "donor": "得好",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「得好」。",
  "reviewedForms": [
   {
    "ipa": "-tiɛ²¹xau⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2699",
  "wordIds": [
   "w2699"
  ],
  "kind": "借词来源",
  "donor": "支持",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「支持」。",
  "reviewedForms": [
   {
    "ipa": "tsɿ⁵⁵tsʰɿ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1272",
  "wordIds": [
   "yubao-60756-v-1272"
  ],
  "kind": "借词来源",
  "donor": "沙漠",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「沙漠」。",
  "reviewedForms": [
   {
    "ipa": "sa³⁵mɔ⁵³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1520",
  "wordIds": [
   "w1520"
  ],
  "kind": "借词来源",
  "donor": "没得",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「没得」。",
  "reviewedForms": [
   {
    "ipa": "mei²⁴tiɛ²¹",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w1016",
  "wordIds": [
   "w1016"
  ],
  "kind": "借词来源",
  "donor": "爵主",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「爵主」。",
  "reviewedForms": [
   {
    "ipa": "tɕiau²⁴tsu⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-w2051",
  "wordIds": [
   "w2051"
  ],
  "kind": "借词来源",
  "donor": "盛重",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「盛重」。",
  "reviewedForms": [
   {
    "ipa": "sɜŋ²⁴tsɔŋ²⁴",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-288676",
  "wordIds": [
   "stedt-rn-288676"
  ],
  "kind": "借词来源",
  "donor": "群众",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「群众」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰĩ²¹tsũ³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-stedt-rn-288704",
  "wordIds": [
   "stedt-rn-288704"
  ],
  "kind": "借词来源",
  "donor": "舅舅",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「舅舅」。",
  "reviewedForms": [
   {
    "ipa": "tɕiu³⁵tɕiu³⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-2757",
  "wordIds": [
   "yubao-60756-v-2757"
  ],
  "kind": "借词来源",
  "donor": "赤膊",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「赤膊」。",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ³³pɔ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-0605",
  "wordIds": [
   "yubao-60756-v-0605"
  ],
  "kind": "借词来源",
  "donor": "驼子",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「驼子」。",
  "reviewedForms": [
   {
    "ipa": "tʰɔ³³tsɿ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-yubao-60756-v-1566",
  "wordIds": [
   "yubao-60756-v-1566"
  ],
  "kind": "借词来源",
  "donor": "骆驼",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「骆驼」。",
  "reviewedForms": [
   {
    "ipa": "lɔ³³tʰɔ⁵⁵",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "north-loan-review-2026-11-17"
 }
]);

// Classified Southern and Northern component loans.
EDITORIAL_NOTES.push(...[
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0842",
  "wordIds": [
   "yubao-60824-v-0842"
  ],
  "kind": "借词来源",
  "donor": "举",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「举」。",
  "reviewedForms": [
   {
    "ipa": "tɕy⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290044",
  "wordIds": [
   "stedt-rn-290044"
  ],
  "kind": "借词来源",
  "donor": "信",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「信」。",
  "reviewedForms": [
   {
    "ipa": "ɕĩ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2867",
  "wordIds": [
   "yubao-60824-v-2867"
  ],
  "kind": "借词来源",
  "donor": "假",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「假」。",
  "reviewedForms": [
   {
    "ipa": "tɕia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290297",
  "wordIds": [
   "stedt-rn-290297"
  ],
  "kind": "借词来源",
  "donor": "再",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「再」。",
  "reviewedForms": [
   {
    "ipa": "tsai¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2749",
  "wordIds": [
   "yubao-60824-v-2749"
  ],
  "kind": "借词来源",
  "donor": "划",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「划」。",
  "reviewedForms": [
   {
    "ipa": "xua¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289058--south",
  "wordIds": [
   "stedt-rn-289058--south"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「剃」。",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0825",
  "wordIds": [
   "yubao-60824-v-0825"
  ],
  "kind": "借词来源",
  "donor": "削",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「削」。",
  "reviewedForms": [
   {
    "ipa": "ɕio²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1103",
  "wordIds": [
   "yubao-60824-v-1103"
  ],
  "kind": "借词来源",
  "donor": "副",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「副」。",
  "reviewedForms": [
   {
    "ipa": "fu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2563",
  "wordIds": [
   "yubao-60824-v-2563"
  ],
  "kind": "借词来源",
  "donor": "加",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「加」。",
  "reviewedForms": [
   {
    "ipa": "tɕia³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1370",
  "wordIds": [
   "yubao-60824-v-1370"
  ],
  "kind": "借词来源",
  "donor": "北",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「北」。",
  "reviewedForms": [
   {
    "ipa": "pe²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2542",
  "wordIds": [
   "yubao-60824-v-2542"
  ],
  "kind": "借词来源",
  "donor": "号",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「号」。",
  "reviewedForms": [
   {
    "ipa": "xau¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-127335",
  "wordIds": [
   "stedt-rn-127335"
  ],
  "kind": "借词来源",
  "donor": "含",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「含」。",
  "reviewedForms": [
   {
    "ipa": "xã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-127320",
  "wordIds": [
   "stedt-rn-127320"
  ],
  "kind": "借词来源",
  "donor": "嗅",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「嗅」。",
  "reviewedForms": [
   {
    "ipa": "ɕiõ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0043",
  "wordIds": [
   "yubao-60824-v-0043"
  ],
  "kind": "借词来源",
  "donor": "坝",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「坝」。",
  "reviewedForms": [
   {
    "ipa": "pa¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1236",
  "wordIds": [
   "yubao-60824-v-1236"
  ],
  "kind": "借词来源",
  "donor": "坝",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「坝」。",
  "reviewedForms": [
   {
    "ipa": "pa¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289680",
  "wordIds": [
   "stedt-rn-289680"
  ],
  "kind": "借词来源",
  "donor": "城",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「城」。",
  "reviewedForms": [
   {
    "ipa": "dzẽ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2688",
  "wordIds": [
   "yubao-60824-v-2688"
  ],
  "kind": "借词来源",
  "donor": "堆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「堆」。",
  "reviewedForms": [
   {
    "ipa": "tuei⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289448",
  "wordIds": [
   "stedt-rn-289448"
  ],
  "kind": "借词来源",
  "donor": "夏",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「夏」。",
  "reviewedForms": [
   {
    "ipa": "ɕia¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1163",
  "wordIds": [
   "yubao-60824-v-1163"
  ],
  "kind": "借词来源",
  "donor": "太",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「太」。",
  "reviewedForms": [
   {
    "ipa": "tʰai¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2837",
  "wordIds": [
   "yubao-60824-v-2837"
  ],
  "kind": "借词来源",
  "donor": "害",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「害」。",
  "reviewedForms": [
   {
    "ipa": "xai²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290127",
  "wordIds": [
   "stedt-rn-290127"
  ],
  "kind": "借词来源",
  "donor": "尖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「尖」。",
  "reviewedForms": [
   {
    "ipa": "tɕiã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289748",
  "wordIds": [
   "stedt-rn-289748"
  ],
  "kind": "借词来源",
  "donor": "弓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「弓」。",
  "reviewedForms": [
   {
    "ipa": "kõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2879",
  "wordIds": [
   "yubao-60824-v-2879"
  ],
  "kind": "借词来源",
  "donor": "弱",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「弱」。",
  "reviewedForms": [
   {
    "ipa": "zo²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2465",
  "wordIds": [
   "yubao-60824-v-2465"
  ],
  "kind": "借词来源",
  "donor": "息",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「息」。",
  "reviewedForms": [
   {
    "ipa": "ɕi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2898",
  "wordIds": [
   "yubao-60824-v-2898"
  ],
  "kind": "借词来源",
  "donor": "慌",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「慌」。",
  "reviewedForms": [
   {
    "ipa": "xuã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2548",
  "wordIds": [
   "yubao-60824-v-2548"
  ],
  "kind": "借词来源",
  "donor": "戏",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「戏」。",
  "reviewedForms": [
   {
    "ipa": "ɕi¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1759",
  "wordIds": [
   "yubao-60824-v-1759"
  ],
  "kind": "借词来源",
  "donor": "房",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「房」。",
  "reviewedForms": [
   {
    "ipa": "fã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1171",
  "wordIds": [
   "yubao-60824-v-1171"
  ],
  "kind": "借词来源",
  "donor": "才",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「才」。",
  "reviewedForms": [
   {
    "ipa": "dzai¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289963",
  "wordIds": [
   "stedt-rn-289963"
  ],
  "kind": "借词来源",
  "donor": "扎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「扎」。",
  "reviewedForms": [
   {
    "ipa": "tsa²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2805",
  "wordIds": [
   "yubao-60824-v-2805"
  ],
  "kind": "借词来源",
  "donor": "扑",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「扑」。",
  "reviewedForms": [
   {
    "ipa": "bu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2678",
  "wordIds": [
   "yubao-60824-v-2678"
  ],
  "kind": "借词来源",
  "donor": "抓",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「抓」。",
  "reviewedForms": [
   {
    "ipa": "tsua³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2592",
  "wordIds": [
   "yubao-60824-v-2592"
  ],
  "kind": "借词来源",
  "donor": "抹",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「抹」。",
  "reviewedForms": [
   {
    "ipa": "ma²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2741",
  "wordIds": [
   "yubao-60824-v-2741"
  ],
  "kind": "借词来源",
  "donor": "拍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「拍」。",
  "reviewedForms": [
   {
    "ipa": "pʰe²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1565",
  "wordIds": [
   "yubao-60824-v-1565"
  ],
  "kind": "借词来源",
  "donor": "挤",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「挤」。",
  "reviewedForms": [
   {
    "ipa": "tɕi⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0434",
  "wordIds": [
   "yubao-60824-v-0434"
  ],
  "kind": "借词来源",
  "donor": "揉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「揉」。",
  "reviewedForms": [
   {
    "ipa": "zua²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0821",
  "wordIds": [
   "yubao-60824-v-0821"
  ],
  "kind": "借词来源",
  "donor": "插",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「插」。",
  "reviewedForms": [
   {
    "ipa": "tsʰa²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289984",
  "wordIds": [
   "stedt-rn-289984"
  ],
  "kind": "借词来源",
  "donor": "揭",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「揭」。",
  "reviewedForms": [
   {
    "ipa": "tɕe⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2559",
  "wordIds": [
   "yubao-60824-v-2559"
  ],
  "kind": "借词来源",
  "donor": "改",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「改」。",
  "reviewedForms": [
   {
    "ipa": "kai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2852",
  "wordIds": [
   "yubao-60824-v-2852"
  ],
  "kind": "借词来源",
  "donor": "斜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「斜」。",
  "reviewedForms": [
   {
    "ipa": "dʑia²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290188",
  "wordIds": [
   "stedt-rn-290188"
  ],
  "kind": "借词来源",
  "donor": "早",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「早」。",
  "reviewedForms": [
   {
    "ipa": "tsau⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1198",
  "wordIds": [
   "yubao-60824-v-1198"
  ],
  "kind": "借词来源",
  "donor": "替",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「替」。",
  "reviewedForms": [
   {
    "ipa": "tʰi¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290098",
  "wordIds": [
   "stedt-rn-290098"
  ],
  "kind": "借词来源",
  "donor": "枯",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「枯」。",
  "reviewedForms": [
   {
    "ipa": "kʰu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2876",
  "wordIds": [
   "yubao-60824-v-2876"
  ],
  "kind": "借词来源",
  "donor": "枯",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「枯」。",
  "reviewedForms": [
   {
    "ipa": "kʰu³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289768",
  "wordIds": [
   "stedt-rn-289768"
  ],
  "kind": "借词来源",
  "donor": "桶",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「桶」。",
  "reviewedForms": [
   {
    "ipa": "tʰõ⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1179",
  "wordIds": [
   "yubao-60824-v-1179"
  ],
  "kind": "借词来源",
  "donor": "没",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「没」。",
  "reviewedForms": [
   {
    "ipa": "mi³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1275",
  "wordIds": [
   "yubao-60824-v-1275"
  ],
  "kind": "借词来源",
  "donor": "洞",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「洞」。",
  "reviewedForms": [
   {
    "ipa": "tõ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290080",
  "wordIds": [
   "stedt-rn-290080"
  ],
  "kind": "借词来源",
  "donor": "浮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「浮」。",
  "reviewedForms": [
   {
    "ipa": "fu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1238",
  "wordIds": [
   "yubao-60824-v-1238"
  ],
  "kind": "借词来源",
  "donor": "海",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「海」。",
  "reviewedForms": [
   {
    "ipa": "xai⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289408",
  "wordIds": [
   "stedt-rn-289408"
  ],
  "kind": "借词来源",
  "donor": "湖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「湖」。",
  "reviewedForms": [
   {
    "ipa": "fu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289793",
  "wordIds": [
   "stedt-rn-289793"
  ],
  "kind": "借词来源",
  "donor": "漆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「漆」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1324",
  "wordIds": [
   "yubao-60824-v-1324"
  ],
  "kind": "借词来源",
  "donor": "漆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「漆」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰi²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2877",
  "wordIds": [
   "yubao-60824-v-2877"
  ],
  "kind": "借词来源",
  "donor": "潮",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「潮」。",
  "reviewedForms": [
   {
    "ipa": "dzau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0973",
  "wordIds": [
   "yubao-60824-v-0973"
  ],
  "kind": "借词来源",
  "donor": "灰",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「灰」。",
  "reviewedForms": [
   {
    "ipa": "xuei³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0432",
  "wordIds": [
   "yubao-60824-v-0432"
  ],
  "kind": "借词来源",
  "donor": "炸",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「炸」。",
  "reviewedForms": [
   {
    "ipa": "tsa¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2610",
  "wordIds": [
   "yubao-60824-v-2610"
  ],
  "kind": "借词来源",
  "donor": "焖",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「焖」。",
  "reviewedForms": [
   {
    "ipa": "mẽ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289910",
  "wordIds": [
   "stedt-rn-289910"
  ],
  "kind": "借词来源",
  "donor": "爬",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「爬」。",
  "reviewedForms": [
   {
    "ipa": "ba³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290048",
  "wordIds": [
   "stedt-rn-290048"
  ],
  "kind": "借词来源",
  "donor": "猜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「猜」。",
  "reviewedForms": [
   {
    "ipa": "tsʰai³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289564",
  "wordIds": [
   "stedt-rn-289564"
  ],
  "kind": "借词来源",
  "donor": "瓜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「瓜」。",
  "reviewedForms": [
   {
    "ipa": "kua³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289565",
  "wordIds": [
   "stedt-rn-289565"
  ],
  "kind": "借词来源",
  "donor": "瓜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「瓜」。",
  "reviewedForms": [
   {
    "ipa": "kua³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289938",
  "wordIds": [
   "stedt-rn-289938"
  ],
  "kind": "借词来源",
  "donor": "畜",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「畜」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2873",
  "wordIds": [
   "yubao-60824-v-2873"
  ],
  "kind": "借词来源",
  "donor": "瘪",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「瘪」。",
  "reviewedForms": [
   {
    "ipa": "pia⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2264",
  "wordIds": [
   "yubao-60824-v-2264"
  ],
  "kind": "借词来源",
  "donor": "瘫",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「瘫」。",
  "reviewedForms": [
   {
    "ipa": "tʰã³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289965",
  "wordIds": [
   "stedt-rn-289965"
  ],
  "kind": "借词来源",
  "donor": "磨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「磨」。",
  "reviewedForms": [
   {
    "ipa": "mo²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289966",
  "wordIds": [
   "stedt-rn-289966"
  ],
  "kind": "借词来源",
  "donor": "磨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「磨」。",
  "reviewedForms": [
   {
    "ipa": "mo²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0682",
  "wordIds": [
   "yubao-60824-v-0682"
  ],
  "kind": "借词来源",
  "donor": "磨",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「磨」。",
  "reviewedForms": [
   {
    "ipa": "mo⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2861",
  "wordIds": [
   "yubao-60824-v-2861"
  ],
  "kind": "借词来源",
  "donor": "空",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「空」。",
  "reviewedForms": [
   {
    "ipa": "kʰõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290015",
  "wordIds": [
   "stedt-rn-290015"
  ],
  "kind": "借词来源",
  "donor": "答",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「答」。",
  "reviewedForms": [
   {
    "ipa": "ta²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2704",
  "wordIds": [
   "yubao-60824-v-2704"
  ],
  "kind": "借词来源",
  "donor": "箍",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「箍」。",
  "reviewedForms": [
   {
    "ipa": "ku³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1481",
  "wordIds": [
   "yubao-60824-v-1481"
  ],
  "kind": "借词来源",
  "donor": "篾",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「篾」。",
  "reviewedForms": [
   {
    "ipa": "mie²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290132",
  "wordIds": [
   "stedt-rn-290132"
  ],
  "kind": "借词来源",
  "donor": "粗",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「粗」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290133",
  "wordIds": [
   "stedt-rn-290133"
  ],
  "kind": "借词来源",
  "donor": "细",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「细」。",
  "reviewedForms": [
   {
    "ipa": "ɕi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2297",
  "wordIds": [
   "yubao-60824-v-2297"
  ],
  "kind": "借词来源",
  "donor": "经",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「经」。",
  "reviewedForms": [
   {
    "ipa": "tɕĩ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290163",
  "wordIds": [
   "stedt-rn-290163"
  ],
  "kind": "借词来源",
  "donor": "绿",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「绿」。",
  "reviewedForms": [
   {
    "ipa": "lu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0795",
  "wordIds": [
   "yubao-60824-v-0795"
  ],
  "kind": "借词来源",
  "donor": "翘",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「翘」。",
  "reviewedForms": [
   {
    "ipa": "tɕʰiau¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289732",
  "wordIds": [
   "stedt-rn-289732"
  ],
  "kind": "借词来源",
  "donor": "耙",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「耙」。",
  "reviewedForms": [
   {
    "ipa": "ba²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-127404",
  "wordIds": [
   "stedt-rn-127404"
  ],
  "kind": "借词来源",
  "donor": "肺",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「肺」。",
  "reviewedForms": [
   {
    "ipa": "fei¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2269",
  "wordIds": [
   "yubao-60824-v-2269"
  ],
  "kind": "借词来源",
  "donor": "胎",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「胎」。",
  "reviewedForms": [
   {
    "ipa": "tʰai³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2814",
  "wordIds": [
   "yubao-60824-v-2814"
  ],
  "kind": "借词来源",
  "donor": "胡",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「胡」。",
  "reviewedForms": [
   {
    "ipa": "fu²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2887",
  "wordIds": [
   "yubao-60824-v-2887"
  ],
  "kind": "借词来源",
  "donor": "脆",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「脆」。",
  "reviewedForms": [
   {
    "ipa": "tsʰuei¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2098",
  "wordIds": [
   "yubao-60824-v-2098"
  ],
  "kind": "借词来源",
  "donor": "脉",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「脉」。",
  "reviewedForms": [
   {
    "ipa": "me²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289590",
  "wordIds": [
   "stedt-rn-289590"
  ],
  "kind": "借词来源",
  "donor": "芽",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「芽」。",
  "reviewedForms": [
   {
    "ipa": "ŋa²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1482",
  "wordIds": [
   "yubao-60824-v-1482"
  ],
  "kind": "借词来源",
  "donor": "芽",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「芽」。",
  "reviewedForms": [
   {
    "ipa": "ŋa²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2813",
  "wordIds": [
   "yubao-60824-v-2813"
  ],
  "kind": "借词来源",
  "donor": "蒙",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「蒙」。",
  "reviewedForms": [
   {
    "ipa": "mõ³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0298",
  "wordIds": [
   "yubao-60824-v-0298"
  ],
  "kind": "借词来源",
  "donor": "街",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「街」。",
  "reviewedForms": [
   {
    "ipa": "kai³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289978",
  "wordIds": [
   "stedt-rn-289978"
  ],
  "kind": "借词来源",
  "donor": "补",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「补」。",
  "reviewedForms": [
   {
    "ipa": "pu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2603",
  "wordIds": [
   "yubao-60824-v-2603"
  ],
  "kind": "借词来源",
  "donor": "裁",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「裁」。",
  "reviewedForms": [
   {
    "ipa": "dzai³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0373",
  "wordIds": [
   "yubao-60824-v-0373"
  ],
  "kind": "借词来源",
  "donor": "裤",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「裤」。",
  "reviewedForms": [
   {
    "ipa": "kʰu⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1369",
  "wordIds": [
   "yubao-60824-v-1369"
  ],
  "kind": "借词来源",
  "donor": "西",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「西」。",
  "reviewedForms": [
   {
    "ipa": "ɕi³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289489",
  "wordIds": [
   "stedt-rn-289489"
  ],
  "kind": "借词来源",
  "donor": "象",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「象」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2682",
  "wordIds": [
   "yubao-60824-v-2682"
  ],
  "kind": "借词来源",
  "donor": "跪",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「跪」。",
  "reviewedForms": [
   {
    "ipa": "kuei¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289899",
  "wordIds": [
   "stedt-rn-289899"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「跳」。",
  "reviewedForms": [
   {
    "ipa": "tʰiau¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290007",
  "wordIds": [
   "stedt-rn-290007"
  ],
  "kind": "借词来源",
  "donor": "输",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「输」。",
  "reviewedForms": [
   {
    "ipa": "su³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290071",
  "wordIds": [
   "stedt-rn-290071"
  ],
  "kind": "借词来源",
  "donor": "退",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「退」。",
  "reviewedForms": [
   {
    "ipa": "tʰuei¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0419",
  "wordIds": [
   "yubao-60824-v-0419"
  ],
  "kind": "借词来源",
  "donor": "醋",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「醋」。",
  "reviewedForms": [
   {
    "ipa": "tsʰu¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2958",
  "wordIds": [
   "yubao-60824-v-2958"
  ],
  "kind": "借词来源",
  "donor": "里",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「里」。",
  "reviewedForms": [
   {
    "ipa": "li⁵⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-1048",
  "wordIds": [
   "yubao-60824-v-1048"
  ],
  "kind": "借词来源",
  "donor": "错",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「错」。",
  "reviewedForms": [
   {
    "ipa": "tsʰo³⁵",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2885",
  "wordIds": [
   "yubao-60824-v-2885"
  ],
  "kind": "借词来源",
  "donor": "闲",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「闲」。",
  "reviewedForms": [
   {
    "ipa": "ɕiã²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0789",
  "wordIds": [
   "yubao-60824-v-0789"
  ],
  "kind": "借词来源",
  "donor": "靠",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「靠」。",
  "reviewedForms": [
   {
    "ipa": "kʰau¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-0391",
  "wordIds": [
   "yubao-60824-v-0391"
  ],
  "kind": "借词来源",
  "donor": "面",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「面」。",
  "reviewedForms": [
   {
    "ipa": "miã¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2893",
  "wordIds": [
   "yubao-60824-v-2893"
  ],
  "kind": "借词来源",
  "donor": "顺",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「顺」。",
  "reviewedForms": [
   {
    "ipa": "suẽ¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289902",
  "wordIds": [
   "stedt-rn-289902"
  ],
  "kind": "借词来源",
  "donor": "骑",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「骑」。",
  "reviewedForms": [
   {
    "ipa": "dʑi¹³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-290123",
  "wordIds": [
   "stedt-rn-290123"
  ],
  "kind": "借词来源",
  "donor": "高",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「高」。",
  "reviewedForms": [
   {
    "ipa": "kau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2305",
  "wordIds": [
   "yubao-60824-v-2305"
  ],
  "kind": "借词来源",
  "donor": "高",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「高」。",
  "reviewedForms": [
   {
    "ipa": "kau³³",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-288561--south",
  "wordIds": [
   "stedt-rn-288561--south"
  ],
  "kind": "借词来源",
  "donor": "鹅",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「鹅」。",
  "reviewedForms": [
   {
    "ipa": "ŋo²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289562",
  "wordIds": [
   "stedt-rn-289562"
  ],
  "kind": "借词来源",
  "donor": "麻",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「麻」。",
  "reviewedForms": [
   {
    "ipa": "ma²¹",
    "span": [
     1,
     1
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60824-v-2908",
  "wordIds": [
   "yubao-60824-v-2908"
  ],
  "kind": "借词来源",
  "donor": "齐心",
  "donorVariety": "汉语",
  "scope": "whole",
  "text": "借自汉语「齐心」。",
  "reviewedForms": [
   {
    "ipa": "dʑi¹³sẽ³³",
    "span": [
     1,
     2
    ]
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w3362",
  "wordIds": [
   "w3362"
  ],
  "kind": "借词来源",
  "donor": "修",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中修（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰuɔ⁵¹ ɕiu⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "修"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w1265",
  "wordIds": [
   "w1265"
  ],
  "kind": "借词来源",
  "donor": "修",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中修（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "la⁵¹ ɕiu⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "修"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w1266",
  "wordIds": [
   "w1266"
  ],
  "kind": "借词来源",
  "donor": "修",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中修（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "la⁵¹ɕiu⁵⁵ma⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "修"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2470",
  "wordIds": [
   "yubao-60823-v-2470"
  ],
  "kind": "借词来源",
  "donor": "铜钱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中铜钱（第1—2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tʰũ³¹tɕʰiã³¹tsʰũ¹³",
    "span": [
     1,
     2
    ],
    "donor": "铜钱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w2268",
  "wordIds": [
   "w2268"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中剃（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵¹tʰi²¹",
    "span": [
     1,
     1
    ],
    "donor": "剃"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60757-v-1919",
  "wordIds": [
   "yubao-60757-v-1919"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中剃（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tʰi⁵⁵tʰi²²",
    "span": [
     1,
     1
    ],
    "donor": "剃"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-1919",
  "wordIds": [
   "yubao-60823-v-1919"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中剃（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "kʰo⁵³pa³¹tʰi⁵⁵tsʰɿ⁵⁵",
    "span": [
     3,
     3
    ],
    "donor": "剃"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-1920",
  "wordIds": [
   "yubao-60823-v-1920"
  ],
  "kind": "借词来源",
  "donor": "剃",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中剃（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "la⁵⁵pʰa⁵⁵tʰi⁵⁵tsʰɿ⁵⁵",
    "span": [
     3,
     3
    ],
    "donor": "剃"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2279",
  "wordIds": [
   "yubao-60756-v-2279"
  ],
  "kind": "借词来源",
  "donor": "唱、歌",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第3音节）、歌（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɕau³³kɔ³³tsʰaŋ³³",
    "span": [
     3,
     3
    ],
    "donor": "唱"
   },
   {
    "ipa": "ɕau³³kɔ³³tsʰaŋ³³",
    "span": [
     2,
     2
    ],
    "donor": "歌"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2279",
  "wordIds": [
   "yubao-60823-v-2279"
  ],
  "kind": "借词来源",
  "donor": "唱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɕiau¹³ko⁵⁵tsʰã³³",
    "span": [
     3,
     3
    ],
    "donor": "唱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2570",
  "wordIds": [
   "yubao-60756-v-2570"
  ],
  "kind": "借词来源",
  "donor": "唱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "saŋ³⁵kɔ⁵³ tsʰaŋ³³",
    "span": [
     3,
     3
    ],
    "donor": "唱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2570",
  "wordIds": [
   "yubao-60823-v-2570"
  ],
  "kind": "借词来源",
  "donor": "唱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "sã⁵⁵ko³³ tsʰã¹³",
    "span": [
     3,
     3
    ],
    "donor": "唱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w805",
  "wordIds": [
   "w805"
  ],
  "kind": "借词来源",
  "donor": "唱、歌",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第2音节）、歌（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "kuɔ⁵⁵ tsʰaŋ²⁴",
    "span": [
     2,
     2
    ],
    "donor": "唱"
   },
   {
    "ipa": "kuɔ⁵⁵ tsʰaŋ²⁴",
    "span": [
     1,
     1
    ],
    "donor": "歌"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-0739",
  "wordIds": [
   "yubao-60823-v-0739"
  ],
  "kind": "借词来源",
  "donor": "唱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中唱（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ko⁵⁵tsʰã¹³",
    "span": [
     2,
     2
    ],
    "donor": "唱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w918",
  "wordIds": [
   "w918"
  ],
  "kind": "借词来源",
  "donor": "开",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中开（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɸuei²⁴ kʰai⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "开"
   },
   {
    "ipa": "xui³⁵ kʰai⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "开"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2196",
  "wordIds": [
   "yubao-60823-v-2196"
  ],
  "kind": "借词来源",
  "donor": "开",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中开（第4音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ʑiau³³tã⁵⁵tsɿ³³kʰai⁵⁵",
    "span": [
     4,
     4
    ],
    "donor": "开"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-289117",
  "wordIds": [
   "stedt-rn-289117"
  ],
  "kind": "借词来源",
  "donor": "打",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中打（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵xa²¹",
    "span": [
     1,
     1
    ],
    "donor": "打"
   },
   {
    "ipa": "ta⁵⁵xa²²",
    "span": [
     1,
     1
    ],
    "donor": "打"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w529",
  "wordIds": [
   "w529"
  ],
  "kind": "借词来源",
  "donor": "打",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中打（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ta⁵¹xa²¹",
    "span": [
     1,
     1
    ],
    "donor": "打"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60757-v-2273",
  "wordIds": [
   "yubao-60757-v-2273"
  ],
  "kind": "借词来源",
  "donor": "胎",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中胎（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tʰai³³xa²¹",
    "span": [
     1,
     1
    ],
    "donor": "胎"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-454082",
  "wordIds": [
   "stedt-rn-454082"
  ],
  "kind": "借词来源",
  "donor": "打",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中打（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ta⁵¹tɔŋ⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "打"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w523",
  "wordIds": [
   "w523"
  ],
  "kind": "借词来源",
  "donor": "打",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中打（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ta⁵⁵tɔŋ⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "打"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2830",
  "wordIds": [
   "yubao-60756-v-2830"
  ],
  "kind": "借词来源",
  "donor": "心",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中心（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰau⁵⁵ɕiŋ³³",
    "span": [
     2,
     2
    ],
    "donor": "心"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2830",
  "wordIds": [
   "yubao-60823-v-2830"
  ],
  "kind": "借词来源",
  "donor": "心",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中心（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɕĩ⁵⁵tɕiau³³",
    "span": [
     1,
     1
    ],
    "donor": "心"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2422",
  "wordIds": [
   "yubao-60756-v-2422"
  ],
  "kind": "借词来源",
  "donor": "米",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中米（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ʑi³³mi³³ kʰɔ³³",
    "span": [
     2,
     2
    ],
    "donor": "米"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-0927",
  "wordIds": [
   "yubao-60756-v-0927"
  ],
  "kind": "借词来源",
  "donor": "撒",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中撒（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ta⁵³sa³³",
    "span": [
     2,
     2
    ],
    "donor": "撒"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2763",
  "wordIds": [
   "yubao-60756-v-2763"
  ],
  "kind": "借词来源",
  "donor": "夹",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中夹（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ka³³tsɿ⁵⁵tʰɔŋ³³",
    "span": [
     1,
     1
    ],
    "donor": "夹"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2763",
  "wordIds": [
   "yubao-60823-v-2763"
  ],
  "kind": "借词来源",
  "donor": "夹",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中夹（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ka³³tsɿ⁵⁵pʰo⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "夹"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-0429",
  "wordIds": [
   "yubao-60756-v-0429"
  ],
  "kind": "借词来源",
  "donor": "炒",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中炒（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "xa⁵³tsʰə³³tsʰau³³",
    "span": [
     3,
     3
    ],
    "donor": "炒"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60757-v-2768",
  "wordIds": [
   "yubao-60757-v-2768"
  ],
  "kind": "借词来源",
  "donor": "砖",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中砖（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsuan³³u²⁴",
    "span": [
     1,
     1
    ],
    "donor": "砖"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2768",
  "wordIds": [
   "yubao-60823-v-2768"
  ],
  "kind": "借词来源",
  "donor": "砖",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中砖（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsuã⁵⁵u¹³",
    "span": [
     1,
     1
    ],
    "donor": "砖"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w504",
  "wordIds": [
   "w504"
  ],
  "kind": "借词来源",
  "donor": "修",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中修（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰuɔ⁵¹ ɕiu⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "修"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-0520",
  "wordIds": [
   "yubao-60823-v-0520"
  ],
  "kind": "借词来源",
  "donor": "病",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中病（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pĩ¹³pa⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "病"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-1832",
  "wordIds": [
   "yubao-60756-v-1832"
  ],
  "kind": "借词来源",
  "donor": "磨",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中磨（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "mɔ³³ŋɛ⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "磨"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w386",
  "wordIds": [
   "w386"
  ],
  "kind": "借词来源",
  "donor": "赶、场",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中赶（第2音节）、场（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰaŋ²¹ kaŋ⁵¹",
    "span": [
     2,
     2
    ],
    "donor": "赶"
   },
   {
    "ipa": "tsʰaŋ²¹ kaŋ⁵¹",
    "span": [
     1,
     1
    ],
    "donor": "场"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-0734",
  "wordIds": [
   "yubao-60823-v-0734"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中跳（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɣɤe¹³la⁵⁵tʰiau⁵⁵",
    "span": [
     3,
     3
    ],
    "donor": "跳"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2534",
  "wordIds": [
   "yubao-60823-v-2534"
  ],
  "kind": "借词来源",
  "donor": "跳、舞",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中跳（第2音节）、舞（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "u⁵⁵tʰiau¹³",
    "span": [
     2,
     2
    ],
    "donor": "跳"
   },
   {
    "ipa": "u⁵⁵tʰiau¹³",
    "span": [
     1,
     1
    ],
    "donor": "舞"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-454728",
  "wordIds": [
   "stedt-rn-454728"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中跳（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "wu⁵¹tʰiau²⁴",
    "span": [
     2,
     2
    ],
    "donor": "跳"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w2416",
  "wordIds": [
   "w2416"
  ],
  "kind": "借词来源",
  "donor": "跳",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中跳（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "wu⁵⁵tʰiau²⁴",
    "span": [
     2,
     2
    ],
    "donor": "跳"
   },
   {
    "ipa": "wu⁵⁵tʰiau³⁵",
    "span": [
     2,
     2
    ],
    "donor": "跳"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2471",
  "wordIds": [
   "yubao-60823-v-2471"
  ],
  "kind": "借词来源",
  "donor": "铜钱",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中铜钱（第1—2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tʰũ³¹tɕʰiã³¹tʰo⁵⁵",
    "span": [
     1,
     2
    ],
    "donor": "铜钱"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2574",
  "wordIds": [
   "yubao-60756-v-2574"
  ],
  "kind": "借词来源",
  "donor": "骑",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中骑（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ma⁵⁵ tɕʰi⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "骑"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-1910",
  "wordIds": [
   "yubao-60756-v-1910"
  ],
  "kind": "借词来源",
  "donor": "刨",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中刨（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pau³⁵ʑe⁵³tsɿ³³",
    "span": [
     1,
     1
    ],
    "donor": "刨"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-1910",
  "wordIds": [
   "yubao-60823-v-1910"
  ],
  "kind": "借词来源",
  "donor": "刨",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中刨（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pau¹³ʑie³³tsɿ³³",
    "span": [
     1,
     1
    ],
    "donor": "刨"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-0438",
  "wordIds": [
   "yubao-60823-v-0438"
  ],
  "kind": "借词来源",
  "donor": "饭",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中饭（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ʑie¹³xuã⁵⁵ ka¹³",
    "span": [
     2,
     2
    ],
    "donor": "饭"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-1799",
  "wordIds": [
   "yubao-60756-v-1799"
  ],
  "kind": "借词来源",
  "donor": "筒",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中筒（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰɿ⁵⁵kʰɔ⁵⁵tʰɔŋ⁵⁵",
    "span": [
     3,
     3
    ],
    "donor": "筒"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2653",
  "wordIds": [
   "yubao-60756-v-2653"
  ],
  "kind": "借词来源",
  "donor": "牢",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中牢（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "lau³³xuaŋ³³tɔŋ⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "牢"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w362",
  "wordIds": [
   "w362"
  ],
  "kind": "借词来源",
  "donor": "裤",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中裤（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰa⁵⁵tsʰa⁵⁵kʰu²¹",
    "span": [
     3,
     3
    ],
    "donor": "裤"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-0536",
  "wordIds": [
   "yubao-60756-v-0536"
  ],
  "kind": "借词来源",
  "donor": "堂",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中堂（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pɛ⁵⁵tʰaŋ⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "堂"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2290",
  "wordIds": [
   "yubao-60756-v-2290"
  ],
  "kind": "借词来源",
  "donor": "菩萨",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中菩萨（第1—2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pʰu³³sa³³pɛ³⁵",
    "span": [
     1,
     2
    ],
    "donor": "菩萨"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2290",
  "wordIds": [
   "yubao-60823-v-2290"
  ],
  "kind": "借词来源",
  "donor": "菩萨",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中菩萨（第1—2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "pʰu³³sa³³ tʰi⁵⁵",
    "span": [
     1,
     2
    ],
    "donor": "菩萨"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-w2481",
  "wordIds": [
   "w2481"
  ],
  "kind": "借词来源",
  "donor": "挑",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中挑（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɕiau²⁴tʰiau⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "挑"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2631",
  "wordIds": [
   "yubao-60823-v-2631"
  ],
  "kind": "借词来源",
  "donor": "晒",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中晒（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "mɤe³³la⁵⁵ sai¹³",
    "span": [
     3,
     3
    ],
    "donor": "晒"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2440",
  "wordIds": [
   "yubao-60823-v-2440"
  ],
  "kind": "借词来源",
  "donor": "谷",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中谷（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ku³³tsɿ⁵⁵na³³na¹³",
    "span": [
     1,
     1
    ],
    "donor": "谷"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-1771",
  "wordIds": [
   "yubao-60823-v-1771"
  ],
  "kind": "借词来源",
  "donor": "洗",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中洗（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "ɕi⁵³pa³¹kʰɤe³³tsɤ³³tsʰɿ⁵⁵",
    "span": [
     1,
     1
    ],
    "donor": "洗"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-1881",
  "wordIds": [
   "yubao-60756-v-1881"
  ],
  "kind": "借词来源",
  "donor": "缝、机",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中缝（第2音节）、机（第3音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰɛ³³xɔŋ³³tɕi⁵⁵tsɿ³³",
    "span": [
     2,
     2
    ],
    "donor": "缝"
   },
   {
    "ipa": "tsʰɛ³³xɔŋ³³tɕi⁵⁵tsɿ³³",
    "span": [
     3,
     3
    ],
    "donor": "机"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2825",
  "wordIds": [
   "yubao-60823-v-2825"
  ],
  "kind": "借词来源",
  "donor": "喜",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中喜（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "xuã⁵⁵ɕi³³",
    "span": [
     2,
     2
    ],
    "donor": "喜"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-stedt-rn-411980",
  "wordIds": [
   "stedt-rn-411980"
  ],
  "kind": "借词来源",
  "donor": "赶",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中赶（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰan²¹kan⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "赶"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-0715",
  "wordIds": [
   "yubao-60823-v-0715"
  ],
  "kind": "借词来源",
  "donor": "赶",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中赶（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "tsʰã³³kã³³",
    "span": [
     2,
     2
    ],
    "donor": "赶"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2649",
  "wordIds": [
   "yubao-60756-v-2649"
  ],
  "kind": "借词来源",
  "donor": "礼",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中礼（第1音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "li⁵³sɿ³³",
    "span": [
     1,
     1
    ],
    "donor": "礼"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60756-v-2575",
  "wordIds": [
   "yubao-60756-v-2575"
  ],
  "kind": "借词来源",
  "donor": "钓",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中钓（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "sɔŋ⁵⁵ tiau⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "钓"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-2575",
  "wordIds": [
   "yubao-60823-v-2575"
  ],
  "kind": "借词来源",
  "donor": "钓",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中钓（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "sũ¹³ tiau⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "钓"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 },
 {
  "id": "chinese-loan-reviewed-yubao-60823-v-1664",
  "wordIds": [
   "yubao-60823-v-1664"
  ],
  "kind": "借词来源",
  "donor": "钓",
  "donorVariety": "汉语",
  "scope": "component",
  "text": "其中钓（第2音节）借自汉语。",
  "reviewedForms": [
   {
    "ipa": "sũ¹³tiau³³tsʰɿ⁵⁵",
    "span": [
     2,
     2
    ],
    "donor": "钓"
   }
  ],
  "reviewBatch": "south-vo-loan-review-2026-11-17"
 }
]);

// 保靖语保调查所记的完整借词；不同调查点保留各自音调。
EDITORIAL_NOTES.push(...[
 {id:'chinese-loan-yubao-60756-v-0310',wordIds:['yubao-60756-v-0310'],kind:'借词来源',
  text:'可能借自西南官话「檩子」。',donor:'檩子',donorVariety:'西南官话',scope:'whole',
  reviewedForms:[{ipa:'leŋ⁵⁵tsɿ³³',span:[1,2]}]},
 {id:'chinese-loan-yubao-60823-v-0310',wordIds:['yubao-60823-v-0310'],kind:'借词来源',
  text:'可能借自西南官话「檩子」。',donor:'檩子',donorVariety:'西南官话',scope:'whole',
  reviewedForms:[{ipa:'lɤ̃⁵⁵tsɿ⁵⁵',span:[1,2]}]},
 {id:'chinese-loan-yubao-60756-v-1783',wordIds:['yubao-60756-v-1783'],kind:'借词来源',
  text:'可能借自西南官话「铃子」。',donor:'铃子',donorVariety:'西南官话',scope:'whole',
  reviewedForms:[{ipa:'leŋ³³tsɿ³³',span:[1,2]}]}
]);

// 借词复核：各调查点和异读分别保留原始音调。
EDITORIAL_NOTES.push(...[
 {"id":"chinese-loan-w1445","wordIds":["w1445"],"kind":"借词来源","text":"可能借自汉语「箩筐」。","donor":"箩筐","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"luɔ²¹kʰuɛn²¹","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-0718","wordIds":["yubao-60823-v-0718"],"kind":"借词来源","text":"可能借自汉语「校堂」。","donor":"校堂","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"ɕiau³³tʰã⁵⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-w2604","wordIds":["w2604"],"kind":"借词来源","text":"可能借自汉语「勇敢」。","donor":"勇敢","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"jɔŋ⁵⁵kaŋ⁵⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-w559","wordIds":["w559"],"kind":"借词来源","text":"可能借自汉语「党员」。","donor":"党员","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"taŋ⁵⁵jɛn²¹","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-0304","wordIds":["yubao-60824-v-0304"],"kind":"借词来源","text":"可能借自汉语「厨房」。","donor":"厨房","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"tsʰu¹³fã³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-1546","wordIds":["yubao-60824-v-1546"],"kind":"借词来源","text":"可能借自汉语「熊猫」。","donor":"熊猫","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"ɕiõ¹³mau³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-stedt-rn-410529","wordIds":["stedt-rn-410529"],"kind":"借词来源","text":"可能借自汉语「发展」。","donor":"发展","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"xua²¹tsan⁵³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-stedt-rn-289330","wordIds":["stedt-rn-289330"],"kind":"借词来源","text":"其中 /ti³⁵ji³⁵/ 可能借自汉语「第一」。","donor":"第一","donorVariety":"汉语（方言待核）","scope":"whole","reviewedForms":[{"ipa":"ti³⁵ji³⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-0390","wordIds":["yubao-60823-v-0390"],"kind":"借词来源","text":"「面」部分（第 2 音节）可能借自汉语。","donor":"面","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"xui⁵⁵miã³³","span":[2,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-0390","wordIds":["yubao-60824-v-0390"],"kind":"借词来源","text":"「面」部分（第 2 音节）可能借自汉语。","donor":"面","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"xuei³³miã¹³","span":[2,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-2146","wordIds":["yubao-60756-v-2146"],"kind":"借词来源","text":"「头子」部分（第 2—3 音节）可能借自汉语。","donor":"头子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"maŋ³³tʰəu³³tsɿ⁵⁵","span":[2,3]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-2144","wordIds":["yubao-60824-v-2144"],"kind":"借词来源","text":"「胡」部分（第 3 音节）可能借自汉语。","donor":"胡","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"liã¹³pĩ³³fu²¹","span":[3,3]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-1710","wordIds":["yubao-60756-v-1710"],"kind":"借词来源","text":"「黄」部分（第 1 音节）可能借自汉语。","donor":"黄","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"uaŋ³³taŋ³⁵","span":[1,1]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-2480","wordIds":["yubao-60756-v-2480"],"kind":"借词来源","text":"「盘子」部分（第 2—3 音节）可能借自汉语。","donor":"盘子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"tɕʰi⁵⁵pʰaŋ⁵⁵tsɿ⁵⁵","span":[2,3]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-1570","wordIds":["yubao-60824-v-1570"],"kind":"借词来源","text":"「象」部分（第 1 音节）可能借自汉语。","donor":"象","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"ɕiã¹³kʉ¹³tɕi⁵⁵","span":[1,1]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-1450","wordIds":["yubao-60824-v-1450"],"kind":"借词来源","text":"「桃子」部分（第 1—2 音节）可能借自汉语。","donor":"桃子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"dau¹³tsi⁵⁵tsu³³pu³⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60824-v-0737","wordIds":["yubao-60824-v-0737"],"kind":"借词来源","text":"「狮子」部分（第 1—2 音节）可能借自汉语。","donor":"狮子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"si³³tsi³³wu³⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-0737","wordIds":["yubao-60823-v-0737"],"kind":"借词来源","text":"「狮子」部分（第 1—2 音节）可能借自汉语。","donor":"狮子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"sɿ⁵⁵tsɿ³³uã³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-0737","wordIds":["yubao-60756-v-0737"],"kind":"借词来源","text":"「狮子」部分（第 1—2 音节）可能借自汉语。","donor":"狮子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"sɿ⁵³tsɿ³³u³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-1847","wordIds":["yubao-60756-v-1847"],"kind":"借词来源","text":"「锤子」部分（第 2—3 音节）可能借自汉语。","donor":"锤子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"ɕe⁵³tsʰui⁵⁵tsɿ⁵⁵","span":[2,3]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-0260","wordIds":["yubao-60756-v-0260"],"kind":"借词来源","text":"「驴子」部分（第 2—3 音节）可能借自汉语。","donor":"驴子","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"mau³³lu³³tsɿ⁵⁵","span":[2,3]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-2471","wordIds":["yubao-60756-v-2471"],"kind":"借词来源","text":"「铜钱」部分（第 1—2 音节）可能借自汉语。","donor":"铜钱","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"tʰɔŋ³³tɕʰaŋ³³tʰɔ³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-2469","wordIds":["yubao-60823-v-2469"],"kind":"借词来源","text":"「铜钱」部分（第 1—2 音节）可能借自汉语。","donor":"铜钱","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"tʰũ³¹tɕʰiã³¹kai⁵⁵ti⁵⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-2458","wordIds":["yubao-60823-v-2458"],"kind":"借词来源","text":"「猪槽」部分（第 1—2 音节）可能借自汉语。","donor":"猪槽","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"tsɿ⁵⁵tsʰau⁵⁵pũ³³","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60756-v-1779","wordIds":["yubao-60756-v-1779"],"kind":"借词来源","text":"「灯芯」部分（第 1—2 音节）可能借自汉语。","donor":"灯芯","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"teŋ⁵⁵ɕiŋ⁵⁵mi⁵⁵sɿ⁵⁵","span":[1,2]}],"reviewBatch":"tone-relaxed-2026-11-24"},
 {"id":"chinese-loan-yubao-60823-v-0740","wordIds":["yubao-60823-v-0740"],"kind":"借词来源","text":"「戏」部分（第 1 音节）可能借自汉语。","donor":"戏","donorVariety":"汉语（方言待核）","scope":"component","reviewedForms":[{"ipa":"ɕi¹³ tsʰã¹³","span":[1,1]}],"reviewBatch":"tone-relaxed-2026-11-24"}
]);

const editorialNotesByWordId=new Map();
for(const note of EDITORIAL_NOTES)for(const id of note.wordIds||[]){
 if(!editorialNotesByWordId.has(id))editorialNotesByWordId.set(id,[]);
 editorialNotesByWordId.get(id).push(note);
}
function editorialNotesFor(w){
 const ids=new Set([w.id,...(w.mergedWordIds||[]),...(w.attestations||[]).map(a=>a.id)]);
 const inferred=typeof WordClasses!=='undefined'&&WordClasses.provenance(w).some(p=>p.origin==='site-ai-assisted');
 const posNote=inferred?[{id:'site-pos-inference',kind:'词性',text:'带虚线的词性由本站借助 AI 根据现有释义和资料推测，可能有误。原文献标签保留在词性说明中。'}]:[];
 return [...(w.editorialNotes||[]),...posNote,...particleToneNotesFor(w),...[...ids].flatMap(id=>editorialNotesByWordId.get(id)||[])].filter((n,i,a)=>a.findIndex(x=>x.id===n.id)===i);
}
const modernChineseLoanCache=new WeakMap();
function loanIPAForms(value){
 // Keep tone and nasalization distinctions. Only separators and spaces are removed.
 return normalizeIPA(value).split(/[~～/／;；]/u).map(s=>s.replace(/[\s|｜◦]/gu,'').normalize('NFC')).filter(Boolean);
}
// Match earlier review symbols only when the entire candidate is independently
// derived from this word's Brassett spelling. Original review records stay intact.
function loanIPAReviewedForms(w,value){
 const forms=loanIPAForms(value);
 if(!w.notations?.brassett?.length)return forms;
 const brassett=new Set(w.notations.brassett.flatMap(v=>loanIPAForms(standardBrassettIPA(v.text)||'')));
 return [...new Set(forms.flatMap(form=>{
  const canonical=normalizeIPA(form,{brassett:true});
  const candidates=[canonical,canonical.replace(/(^|[⁰¹²³⁴⁵⁶⁷⁸⁹-])ɸ(?=[aeɛɔ])/gu,'$1ɸu'),canonical.replace(/(^|[⁰¹²³⁴⁵⁶⁷⁸⁹-])x(?=u)/gu,'$1ɸ')];
  return [form,...candidates.filter(candidate=>brassett.has(candidate))];
 }))];
}
function modernChineseLoanInfo(w){
 if(w._loan)return w._loan;
 if(modernChineseLoanCache.has(w))return modernChineseLoanCache.get(w);
 const notes=editorialNotesFor(w).filter(n=>n.id?.startsWith('chinese-loan-'));
 let scope='';
 if(notes.length){
  const forms=[...new Set(wordIPA(w).flatMap(loanIPAForms))];
  const whole=new Set(notes.filter(n=>n.scope==='whole').flatMap(n=>(n.reviewedForms||[]).flatMap(f=>loanIPAReviewedForms(w,f.ipa))));
  const component=new Set(notes.filter(n=>n.scope==='component').flatMap(n=>(n.reviewedForms||[]).flatMap(f=>loanIPAReviewedForms(w,f.ipa))));
  // A merged entry is hideable only when every recorded variant is fully covered.
  scope=forms.length&&forms.every(f=>whole.has(f))?'whole':
   !forms.some(f=>whole.has(f))&&forms.some(f=>component.has(f))?'component':'mixed';
 }
 const info={scope};modernChineseLoanCache.set(w,info);return info;
}
const MODERN_LOAN_LABELS={whole:'新借',component:'半借',mixed:'含新借词形'};
const MODERN_LOAN_DESCRIPTIONS={whole:'可能整词借自汉语',component:'部分音节可能借自汉语',mixed:'部分词形可能借自汉语'};
function modernChineseLoanBadge(w){
 const {scope}=modernChineseLoanInfo(w);if(!scope)return '';
 return `<span class="loan-badge" data-loan-scope="${scope}">${MODERN_LOAN_LABELS[scope]}</span>`;
}
function modernChineseLoanAccessibleSuffix(w){
 const {scope}=modernChineseLoanInfo(w);return scope?'，'+MODERN_LOAN_DESCRIPTIONS[scope]:'';
}
function editorialNotesHTML(w){
 const notes=editorialNotesFor(w);if(!notes.length)return '';
 return `<section class="editorial-notes"><h3>编者注</h3>${notes.map(n=>`<p>${n.kind?`<strong>${E(n.kind)}</strong>　`:''}${E(n.text)}</p>${n.literalMeaning?`<p>字面义：${E(n.literalMeaning)}</p>`:''}${n.originalMeaning?`<p>来源释义：${E(n.originalMeaning)}</p>`:''}`).join('')}</section>`;
}
