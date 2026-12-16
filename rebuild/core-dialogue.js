/* Shionari Island: original port expedition. */
const SHIONARI={
  "enemies": {
    "flyingShark": {
      "n": "トビウオザメ",
      "cl": 3,
      "hp": 140,
      "atk": 25,
      "def": 5,
      "spd": 35,
      "xp": 45,
      "food": "flyingSharkMeat",
      "ai": [
        [
          "噛みつき",
          1,
          60
        ],
        [
          "飛翔突進",
          1.4,
          40
        ]
      ],
      "original": true
    },
    "sprayOctopus": {
      "n": "潮吹きタコ",
      "cl": 5,
      "hp": 260,
      "atk": 35,
      "def": 10,
      "spd": 18,
      "xp": 80,
      "food": "sprayOctopusLeg",
      "ai": [
        [
          "触手連撃",
          0.45,
          60,
          "multi",
          3
        ],
        [
          "潮吹き",
          0.8,
          40,
          "all"
        ]
      ],
      "original": true
    },
    "armorSeaSnake": {
      "n": "鎧ウミヘビ",
      "cl": 7,
      "hp": 650,
      "atk": 65,
      "def": 35,
      "spd": 25,
      "xp": 130,
      "food": "armorSeaSnakeMeat",
      "ai": [
        [
          "噛みつき",
          1.2,
          45
        ],
        [
          "締め上げ",
          1.5,
          35
        ],
        [
          "防御態勢",
          0,
          20,
          "armor"
        ]
      ],
      "original": true
    },
    "beachHermit": {
      "n": "浜辺ヤドカリ",
      "cl": 4,
      "hp": 220,
      "atk": 24,
      "def": 25,
      "spd": 10,
      "xp": 65,
      "food": "beachHermitMeat",
      "ai": [
        [
          "ハサミ攻撃",
          1.2,
          70
        ],
        [
          "殻にこもる",
          0,
          30,
          "armor"
        ]
      ],
      "original": true
    },
    "coconutGorilla": {
      "n": "ココナッツゴリラ",
      "cl": 6,
      "hp": 450,
      "atk": 60,
      "def": 15,
      "spd": 30,
      "xp": 100,
      "food": "coconutGorillaMeat",
      "ai": [
        [
          "豪腕パンチ",
          1.3,
          50
        ],
        [
          "ヤシの実投げ",
          1,
          30
        ],
        [
          "怒り",
          0,
          20,
          "rage"
        ]
      ],
      "original": true
    },
    "shionariClam": {
      "n": "潮鳴貝",
      "cl": 9,
      "hp": 2400,
      "atk": 100,
      "def": 50,
      "spd": 15,
      "xp": 600,
      "food": "shionariClamMeat",
      "ai": [
        [
          "高圧潮水",
          1,
          100
        ]
      ],
      "original": true
    }
  },
  "yields": {
    "flyingShark": [
      2,
      3
    ],
    "sprayOctopus": [
      3,
      5
    ],
    "armorSeaSnake": [
      4,
      6
    ],
    "beachHermit": [
      1,
      2
    ],
    "coconutGorilla": [
      3,
      5
    ],
    "shionariClam": [
      8,
      12
    ]
  },
  "foods": {
    "flyingSharkMeat": {
      "n": "トビウオザメの肉",
      "cl": 3,
      "xp": 55,
      "exactXp": true,
      "price": 60,
      "desc": "淡白ながら脂が乗り、弾むような歯応え。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "spd": 0.04
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "sprayOctopusLeg": {
      "n": "潮吹きタコの足",
      "cl": 5,
      "xp": 90,
      "exactXp": true,
      "price": 100,
      "desc": "歯応えと潮の旨味が際立つ太い足。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "atk": 0.04
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "armorSeaSnakeMeat": {
      "n": "鎧ウミヘビの肉",
      "cl": 7,
      "xp": 125,
      "exactXp": true,
      "price": 180,
      "desc": "鎧の下にある濃厚で柔らかな肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "def": 0.05
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "beachHermitMeat": {
      "n": "浜辺ヤドカリの身",
      "cl": 4,
      "xp": 75,
      "exactXp": true,
      "price": 80,
      "desc": "甘くぷりぷりとした甲殻類の身。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "coconutGorillaMeat": {
      "n": "ココナッツゴリラの肉",
      "cl": 6,
      "xp": 110,
      "exactXp": true,
      "price": 160,
      "desc": "ナッツのような香りを持つ力強い赤身。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "atk": 0.04
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "shionariClamMeat": {
      "n": "潮鳴貝の身",
      "cl": 9,
      "xp": 300,
      "exactXp": true,
      "price": 350,
      "desc": "噛むたびに異なる海の幸の旨味が広がる。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "atk": 0.05,
          "def": 0.08
        },
        "toriko": {
          "hp": 0.08,
          "def": 0.05
        }
      },
      "adaptType": {
        "basil": "重要適合",
        "toriko": "重要適合"
      }
    },
    "tideButterSeaweed": {
      "n": "潮バター海藻",
      "cl": 3,
      "xp": 75,
      "exactXp": true,
      "price": 75,
      "desc": "海の塩気とバターのようなコクを併せ持つ。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "cal": 0.04
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "honeySeaGrapes": {
      "n": "蜜泡海葡萄",
      "cl": 4,
      "xp": 90,
      "exactXp": true,
      "price": 100,
      "desc": "粒が弾けると甘い蜜が溢れる。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "saltKelpCoral": {
      "n": "塩昆布珊瑚",
      "cl": 5,
      "xp": 110,
      "exactXp": true,
      "price": 140,
      "desc": "珊瑚のような形をした出汁の濃い海藻。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "pearlSeaweed": {
      "n": "真珠海藻",
      "cl": 7,
      "xp": 180,
      "exactXp": true,
      "price": 30000,
      "desc": "真珠色に輝く希少な海藻。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "spd": 0.05
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "saltHoneyPalm": {
      "n": "塩蜜ヤシの実",
      "cl": 2,
      "xp": 60,
      "exactXp": true,
      "price": 60,
      "desc": "塩気と蜜の甘さを含むヤシの実。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "seaGrapeMelon": {
      "n": "海葡萄メロン",
      "cl": 4,
      "xp": 90,
      "exactXp": true,
      "price": 100,
      "desc": "果肉に海葡萄のような粒が詰まっている。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "shoreCheeseMushroom": {
      "n": "磯チーズ茸",
      "cl": 5,
      "xp": 110,
      "exactXp": true,
      "price": 140,
      "desc": "熟成チーズを思わせる濃厚な香り。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "def": 0.04
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "goldenTideHoney": {
      "n": "黄金潮蜜",
      "cl": 8,
      "xp": 280,
      "exactXp": true,
      "price": 350,
      "desc": "潮の香りがほのかに漂う黄金色の蜜。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.08,
          "cal": 0.1
        }
      },
      "adaptType": {
        "basil": "重要適合"
      }
    }
  },
  "courses": {
    "flyingSharkMeat": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.06
      }
    },
    "sprayOctopusLeg": {
      "slot": "魚料理",
      "bonus": {
        "atk": 0.07
      }
    },
    "armorSeaSnakeMeat": {
      "slot": "肉料理",
      "bonus": {
        "def": 0.1
      }
    },
    "beachHermitMeat": {
      "slot": "前菜",
      "bonus": {
        "def": 0.06
      }
    },
    "coconutGorillaMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.09
      }
    },
    "shionariClamMeat": {
      "slot": "主菜",
      "bonus": {
        "hp": 0.05,
        "atk": 0.04,
        "def": 0.05,
        "cal": 0.04
      }
    },
    "tideButterSeaweed": {
      "slot": "サラダ",
      "bonus": {
        "cal": 0.06
      }
    },
    "honeySeaGrapes": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.06
      }
    },
    "saltKelpCoral": {
      "slot": "スープ",
      "bonus": {
        "def": 0.08
      }
    },
    "pearlSeaweed": {
      "slot": "サラダ",
      "bonus": {
        "spd": 0.12
      }
    },
    "saltHoneyPalm": {
      "slot": "ドリンク",
      "bonus": {
        "refuel": 0.05
      }
    },
    "seaGrapeMelon": {
      "slot": "デザート",
      "bonus": {
        "heal": 0.05
      }
    },
    "shoreCheeseMushroom": {
      "slot": "前菜",
      "bonus": {
        "def": 0.08
      }
    },
    "goldenTideHoney": {
      "slot": "ドリンク",
      "bonus": {
        "hp": 0.1,
        "cal": 0.1
      }
    }
  },
  "recipes": {
    "portSharkButter": {
      "n": "トビウオザメのバター焼き",
      "ingredients": {
        "flyingSharkMeat": 1,
        "tideButterSeaweed": 1
      },
      "factor": 1.4,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portOctopusSalad": {
      "n": "潮吹きタコの海藻サラダ",
      "ingredients": {
        "sprayOctopusLeg": 1,
        "honeySeaGrapes": 1
      },
      "factor": 1.4,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portSnakeKelp": {
      "n": "鎧ウミヘビの昆布煮",
      "ingredients": {
        "armorSeaSnakeMeat": 1,
        "saltKelpCoral": 1
      },
      "factor": 1.5,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portHermitCheese": {
      "n": "ヤドカリのチーズ焼き",
      "ingredients": {
        "beachHermitMeat": 1,
        "shoreCheeseMushroom": 1
      },
      "factor": 1.5,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portGorillaSteak": {
      "n": "南国ゴリラステーキ",
      "ingredients": {
        "coconutGorillaMeat": 1,
        "saltHoneyPalm": 1
      },
      "factor": 1.5,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portMelonJuice": {
      "n": "南国メロンジュース",
      "ingredients": {
        "seaGrapeMelon": 1,
        "saltHoneyPalm": 1
      },
      "factor": 1.4,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portClamGrill": {
      "n": "潮鳴貝の浜焼き",
      "ingredients": {
        "shionariClamMeat": 1,
        "tideButterSeaweed": 1
      },
      "factor": 1.7,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    },
    "portClamSoup": {
      "n": "潮鳴貝の濃厚スープ",
      "ingredients": {
        "shionariClamMeat": 1,
        "saltKelpCoral": 1
      },
      "factor": 1.8,
      "unlockClear": 1,
      "komatsuOnly": true,
      "desc": "潮鳴島の食材を使った小松の料理。"
    }
  },
  "dialogues": {
    "pShionariIntro": {
      "title": "潮鳴島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "tom",
          "おう、トリコ！ ちょうどいいところに来たな"
        ],
        [
          "toriko",
          "なんだ十夢。面白そうな食材でも見つかったか？"
        ],
        [
          "basil",
          "十夢さん、俺たちもちょうど次の獲物を探してたんですよ"
        ],
        [
          "tom",
          "ここから船で少し行ったところに潮鳴島って島があるんだが、最近そこででかい貝が見つかったらしい"
        ],
        [
          "komatsu",
          "もしかして、潮鳴貝ですか！？"
        ],
        [
          "basil",
          "小松さん、知ってるんですか？"
        ],
        [
          "komatsu",
          "はい！ 一口食べるだけで、何種類もの海の幸を味わえると言われている幻の貝ですよ！"
        ],
        [
          "toriko",
          "へぇ……そりゃうまそうだな！"
        ],
        [
          "basil",
          "焼いてもうまそうですね。貝の汁もたまらなそうだ……"
        ],
        [
          "komatsu",
          "その汁を使ったスープも絶品でしょうね！"
        ],
        [
          "tom",
          "ただし捕獲レベルは9だ。ガララワニよりも高いぞ"
        ],
        [
          "basil",
          "ガララワニより上か……腕試しにはちょうどいいですね！"
        ],
        [
          "toriko",
          "ハハハ！ いいじゃねぇか、バジル！ 十夢、船を出してくれ！"
        ],
        [
          "tom",
          "おう、任せとけ！"
        ]
      ]
    },
    "pShionariLanding": {
      "title": "潮鳴島上陸",
      "bg": "shionariIsland",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "komatsu",
          "うわぁ……綺麗な島ですね！"
        ],
        [
          "basil",
          "海の水も透き通ってますね。海底まで見えそうだ"
        ],
        [
          "toriko",
          "おっ、いい匂いがするな！ 食材が豊富な島みてぇだ"
        ],
        [
          "komatsu",
          "潮鳴貝は潮が引いたときに姿を現すそうです"
        ],
        [
          "basil",
          "じゃあ、潮が満ちる前に見つけた方がよさそうですね"
        ],
        [
          "toriko",
          "そうだな！ 途中でうまそうな食材も捕まえていこうぜ！"
        ],
        [
          "basil",
          "はい！ せっかく来たんですから、潮鳴貝だけじゃもったいないですもんね"
        ],
        [
          "komatsu",
          "僕も珍しい食材を探してみます！"
        ]
      ]
    },
    "pShionariBoss": {
      "title": "潮鳴貝発見",
      "bg": "shionariIsland",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "basil",
          "トリコさん、あの岩……動いてませんか？"
        ],
        [
          "toriko",
          "岩じゃねぇぞ！ ありゃ貝だ！"
        ],
        [
          "komatsu",
          "あれが潮鳴貝！？ こんなに大きいんですか！？"
        ],
        [
          "",
          "潮鳴貝が巨大な貝殻を閉じる。"
        ],
        [
          "basil",
          "随分と硬そうな貝殻ですね……"
        ],
        [
          "toriko",
          "こりゃ釘パンチでも簡単には壊せそうにねぇな"
        ],
        [
          "komatsu",
          "潮鳴貝は定期的に貝殻を開く習性があります！ その瞬間なら攻撃が通るかもしれません！"
        ],
        [
          "basil",
          "なるほど……無理に貝殻を攻撃するより、開く瞬間を狙った方がよさそうですね"
        ],
        [
          "toriko",
          "おう！ バジル、タイミングを合わせるぞ！"
        ],
        [
          "basil",
          "はい！"
        ],
        [
          "toriko",
          "この世の全ての食材に感謝を込めて……いただきます！"
        ]
      ]
    },
    "pShionariFeast": {
      "title": "潮鳴貝の実食",
      "bg": "shionariIsland",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "toriko",
          "ふぅー！ なかなか頑丈な奴だったな！"
        ],
        [
          "basil",
          "貝殻が開く瞬間を狙って正解でしたね！"
        ],
        [
          "komatsu",
          "お二人とも、お疲れ様です！ 早速調理しますね！"
        ],
        [
          "",
          "小松が潮鳴貝を調理する。"
        ],
        [
          "komatsu",
          "お待たせしました！ 潮鳴貝の浜焼きと、貝の出汁を使ったスープです！"
        ],
        [
          "toriko",
          "うおおっ！ すげぇいい匂いだ！"
        ],
        [
          "basil",
          "これはたまらないな……いただきます！"
        ],
        [
          "",
          "実食。"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ まるでカニとエビとホタテを一度に食ってるみてぇだ！"
        ],
        [
          "basil",
          "噛むたびに違う旨味が出てくる……こんな貝は初めてだ！"
        ],
        [
          "komatsu",
          "スープも飲んでみてください！ 貝の旨味だけで味付けはほとんどしてないんですよ！"
        ],
        [
          "basil",
          "うまい！ これなら何杯でも飲めますね！"
        ],
        [
          "toriko",
          "ハハハ！ 十夢にも土産を持って帰ってやろうぜ！"
        ],
        [
          "komatsu",
          "また来たいですね、この島！"
        ]
      ]
    }
  },
  "fee": 500,
  "stages": {
    "shionariSea": {
      "n": "潮鳴島への航路",
      "steps": 3,
      "pool": [
        [
          "flyingShark",
          45
        ],
        [
          "sprayOctopus",
          35
        ],
        [
          "armorSeaSnake",
          20
        ]
      ],
      "recommended": 20
    },
    "shionariIsland": {
      "n": "潮鳴島",
      "steps": 8,
      "bossStep": 8,
      "boss": "shionariClam",
      "pool": [
        [
          "frog",
          10
        ],
        [
          "tiger",
          15
        ],
        [
          "snake",
          20
        ],
        [
          "beachHermit",
          30
        ],
        [
          "coconutGorilla",
          25
        ]
      ],
      "recommended": 20
    }
  },
  "gather": {
    "shionariSea": [
      [
        "tideButterSeaweed",
        45
      ],
      [
        "honeySeaGrapes",
        35
      ],
      [
        "saltKelpCoral",
        20
      ]
    ],
    "shionariIsland": [
      [
        "saltHoneyPalm",
        25
      ],
      [
        "seaGrapeMelon",
        25
      ],
      [
        "shoreCheeseMushroom",
        25
      ],
      [
        "goldenTideHoney",
        25
      ]
    ]
  },
  "rare": {
    "shionariSea": [
      "pearlSeaweed"
    ],
    "shionariIsland": []
  }
};
Object.assign(DIALOGUE,SHIONARI.dialogues,HIGUI.dialogues,GREENWIND.dialogues,SHOSEKI.dialogues,KYObAKU.dialogues,CHITEI.dialogues);
// Hide only the standalone "実食。" narration. Preserve all other original dialogue.
const FEAST_DIALOGUE_IDS=new Set(["feast","rainbowFeast","fuguFeast","rFeast","c5Feast","pShionariFeast","pHiguiFeast","pGreenwindFeast","pShosekiFeast","pKyobakuFeast"]);
const oldFeastSourceLines={};
for(const id of FEAST_DIALOGUE_IDS){
 const scene=DIALOGUE[id];
 oldFeastSourceLines[id]=scene.lines.map((line,i)=>line[0]||/^一同「[^」]+」$/.test(line[1])?i:-1).filter(i=>i>=0);
 const sourceLines=scene.lines.map((line,i)=>!line[0]&&line[1]==="実食。"?-1:i).filter(i=>i>=0);
 if(sourceLines.length!==scene.lines.length)DIALOGUE[id]={...scene,lines:sourceLines.map(i=>scene.lines[i]),sourceLines};
}
function migrateFeastDialogue(s){
 const d=s.dialogue,scene=d&&DIALOGUE[d.id];
 if(!scene||!FEAST_DIALOGUE_IDS.has(d.id)||d.noFeastNarration===2||!Number.isInteger(d.line)||d.line<0)return;
 const original=d.noFeastNarration===1?(oldFeastSourceLines[d.id][d.line]??d.line):d.line;
 if(scene.sourceLines){
  const next=scene.sourceLines.findIndex(i=>i>=original);
  d.line=next<0?scene.lines.length-1:next;
 }else d.line=Math.min(original,scene.lines.length-1);
 d.noFeastNarration=2;
}
for(const key of ["enemies","foods","yields","courses","recipes","stages","gather","rare"])Object.assign(SHIONARI[key],HIGUI[key],GREENWIND[key],SHOSEKI[key],KYObAKU[key],CHITEI[key]);
const G=(function core(){
 const foods={boar:{n:"岩殻肉",xp:65,price:65,desc:"脂の香りが強く、噛むほどに赤身の甘みが広がる。"},frog:{n:"ヘビガエルの肉",xp:25,price:18,desc:"淡白で弾力があり、焼くと香ばしい。"},tiger:{n:"バロンタイガーの肉",xp:50,price:55,desc:"繊維が太く、濃厚な肉汁があふれる。"},snake:{n:"沼蛇の肉",xp:90,price:75,desc:"白く締まった身は、火を通すとほろりと崩れる。"},herb:{n:"蜜香草",xp:45,price:30,desc:"青い葉から蜜のような香りが立ち、後味は爽やか。"},rare:{n:"灼蜜根",xp:180,price:180,desc:"赤褐色の根。外は硬いが加熱すると柔らかくなり、辛味のあとに濃い甘みが残る。",compatible:{basil:{atk:.12,cal:.15}}},garara:{n:"ガララワニの肉",xp:250,price:550,desc:"厚い肉から芳醇な脂が溶け、力強い旨味が長く残る。"},ration:{n:"携帯食",xp:8,price:12,desc:"干し肉と穀物を固めた保存食。"}};
 const yields={frog:[1,2],tiger:[3,5],boar:[3,5],snake:[4,6],garara:[10,15]};
 const repeatYields={boar:[2,3],garara:[5,8]};
 const recipes={herbFrog:{n:"ヘビガエルの香草焼き",ingredients:{frog:1,herb:1},factor:1.3,desc:"香草の香りをまとった香ばしい焼き肉。"},mushroomTiger:{n:"バロンタイガーの香茸ステーキ",ingredients:{tiger:1,spice:1},factor:1.4,desc:"濃厚な肉汁と霜香茸の香りを生かした一皿。"},snakeSoup:{n:"沼蛇の濃厚骨スープ",ingredients:{snake:1,broth:1},factor:1.3,desc:"白身肉と岩殻骨の旨味を煮出したスープ。"},gararaRoast:{n:"ガララワニの豪快ロースト",ingredients:{garara:1,herb:1,spice:1},factor:1.5,desc:"芳醇なワニ肉を香草と茸で仕上げた特別な料理。"}};
 const slots=["前菜","スープ","魚料理","肉料理","主菜","サラダ","デザート","ドリンク"];
 Object.assign(foods,{
 broth:{n:"岩殻骨のスープ",xp:60,price:44,desc:"澄んだ琥珀色。骨の旨味と香ばしさが溶け込む。"},
 fish:{n:"銀鱗小魚",xp:48,price:32,desc:"銀色の皮はぱりっと焼け、身は柔らかく上品な甘み。"},
 fruit:{n:"蜜露ベリー",xp:55,price:38,desc:"薄い皮が弾けると、甘酸っぱい果汁があふれる。"},
 water:{n:"清涼樹液",xp:30,price:25,desc:"透明な樹液。ほのかな甘みと清涼感が残る。"},
 spice:{n:"霜香茸",xp:170,price:150,desc:"白い傘に霜のような結晶。焼くと香りが濃くなり、歯切れがよい。",compatible:{basil:{hp:.1,spd:.08},toriko:{atk:.08}}},
 amber:{n:"琥珀実",xp:200,price:175,desc:"琥珀色の果肉は粘りが強く、熟した香りが鼻へ抜ける。",compatible:{toriko:{cal:.12,hp:.08}}}
 });
 foods.baconLeaf={n:"ベーコンの葉",cl:2,xp:20,price:20,desc:"ベーコンのような赤身と白い脂の模様を持つ植物。脂肪分と塩気があり、そのままでも他の食材に巻いてもおいしい。",exactXp:true,compatible:{toriko:{atk:.02,cal:.03}},adaptType:{toriko:"一般適合"}};
 foods.bananaCucumber={n:"バナナきゅうり",cl:1,clLabel:"1以下",xp:15,price:15,desc:"バナナのように房になって実る緑色の野菜。きゅうりに似た歯ごたえで、栄養価が高くエネルギー吸収に優れる。",exactXp:true};
 Object.assign(foods,{"butterMush":{"n":"バターマッシュ","cl":3,"xp":30,"price":30,"desc":"バターの香りとコクを持つ肉厚のキノコ。","exactXp":true},"potatoRoot":{"n":"ポテトルート","cl":4,"xp":40,"price":40,"desc":"ほくほくとしたジャガイモのような根。","exactXp":true},"consommeGrass":{"n":"コンソメ草","cl":5,"xp":50,"price":50,"desc":"琥珀色の葉脈と肉厚な茎。煮込むと濃厚な出汁が出る。","exactXp":true},"honeyAlmond":{"n":"ハニーアーモンド","cl":7,"xp":80,"price":85,"desc":"殻の中に蜂蜜のような蜜を蓄えた香ばしい木の実。","exactXp":true},"baconMeat":{"n":"ベーコンボアの肉","cl":6,"xp":65,"price":70,"desc":"焼くだけで燻製の香りが広がる脂の多い肉。","exactXp":true},"nutMeat":{"n":"ナッツアーマジロの肉","cl":7,"xp":80,"price":80,"desc":"香ばしい木の実のような風味を持つ肉。","exactXp":true},"nutFat":{"n":"濃厚ナッツ脂","cl":7,"xp":100,"price":150,"desc":"甲羅の内側から採れる濃厚なナッツ風味の脂。","exactXp":true},"pepperMeat":{"n":"ペッパーラプターの肉","cl":8,"xp":100,"price":100,"desc":"黒胡椒の刺激と鶏肉のような食感を持つ肉。","compatible":{"basil":{"atk":0.06,"spd":0.03}},"adaptType":{"basil":"一般適合"},"exactXp":true},"goldenMango":{"n":"バロン黄金マンゴー","cl":6,"xp":300,"price":500000,"rare":true,"desc":"約30cmの黄金色の果実。完熟マンゴーとパイナップルのような濃厚な甘み。","exactXp":true},"goldenTruffle":{"n":"黄金トリュフ","cl":9,"xp":500,"price":1000000,"rare":true,"desc":"約20cmの黄金色のトリュフ。削って加えるだけで料理を引き立てる濃厚な芳香。","exactXp":true},"rainbowFruit":{"n":"虹の実","cl":12,"xp":800,"price":0,"storyOnly":true,"desc":"次々と異なる果実の味が広がる幻の果実。トリコのフルコースのデザート。","compatible":{"toriko":{"hp":0.2,"cal":0.25,"atk":0.2,"def":0.1,"spd":0.1}},"adaptType":{"toriko":"原作重要適合"},"exactXp":true}});
 const courseData={herb:{slot:"サラダ",bonus:{hp:.05}},broth:{slot:"スープ",bonus:{cal:.06}},fish:{slot:"魚料理",bonus:{def:.06}},boar:{slot:"肉料理",bonus:{atk:.05}},tiger:{slot:"肉料理",bonus:{atk:.07}},snake:{slot:"前菜",bonus:{spd:.05}},frog:{slot:"前菜",bonus:{spd:.03}},garara:{slot:"主菜",bonus:{hp:.06,atk:.06,def:.06,spd:.06,cal:.06}},fruit:{slot:"デザート",bonus:{heal:.03}},water:{slot:"ドリンク",bonus:{refuel:.03}},rare:{slot:"前菜",bonus:{spd:.09,discount:.05}},spice:{slot:"サラダ",bonus:{hp:.09}},amber:{slot:"デザート",bonus:{heal:.06}}};
 courseData.rainbowFruit={slot:"デザート",bonus:{hp:.1,atk:.1,def:.1,spd:.1,cal:.1}};
 Object.assign(foods,{"saltCrabMeat":{"n":"岩塩ガニの身","cl":8,"xp":110,"price":110,"desc":"天然の塩味が染み込んだ甘みの強いカニ肉。","exactXp":true},"butterSalamanderMeat":{"n":"バターサラマンダーの肉","cl":10,"xp":140,"price":140,"desc":"加熱するとバターの香りが広がる白身肉。","exactXp":true},"truffleMoleMeat":{"n":"トリュフモールの肉","cl":12,"xp":170,"price":170,"desc":"黒トリュフの香りを持つ濃厚な肉。","exactXp":true},"pokiMushroom":{"n":"ポキポキキノコ","cl":1,"xp":25,"price":25,"desc":"歯切れのよい洞窟のキノコ。","exactXp":true},"squidTuna":{"n":"イカマグロ","cl":null,"xp":120,"price":120,"desc":"マグロの身とイカのような脚を持つ魚。","exactXp":true},"milkStalactite":{"n":"ミルク鍾乳石","cl":5,"xp":70,"price":70,"desc":"乳の風味を持つ洞窟の鉱物状食材。","exactXp":true},"caveMelon":{"n":"洞窟メロン","cl":8,"xp":110,"price":110,"desc":"洞窟で育つみずみずしい果実。","exactXp":true},"diamondSalt":{"n":"ダイヤモンド岩塩","cl":12,"xp":700,"price":1500000,"desc":"透明な宝石のように輝く幻の岩塩。","exactXp":true,"rare":true},"devilMeat":{"n":"デビル大蛇の肉","cl":21,"xp":300,"price":5000,"desc":"強靭な肉質と濃厚な旨味。","exactXp":true,"compatible":{"basil":{"hp":0.05,"atk":0.06,"def":0.03,"spd":0.03,"cal":0.05},"toriko":{"hp":0.04,"atk":0.05,"def":0.03,"spd":0.02,"cal":0.04},"coco":{"hp":0.15,"atk":0.15,"def":0.1,"spd":0.1,"cal":0.2}},"adaptType":{"basil":"一般適合","toriko":"一般適合","coco":"重要適合"}},"fuguWhale":{"n":"フグ鯨","cl":29,"xp":2000,"price":0,"desc":"毒袋の除去に成功すると黄金に輝く幻の魚。","exactXp":true,"storyOnly":true,"compatible":{"basil":{"hp":0.3,"atk":0.35,"def":0.2,"spd":0.25,"cal":0.4},"toriko":{"hp":0.15,"atk":0.15,"def":0.1,"spd":0.1,"cal":0.2},"coco":{"hp":0.05,"atk":0.05,"def":0.03,"spd":0.05,"cal":0.08}},"adaptType":{"basil":"原作重要適合","toriko":"重要適合","coco":"一般適合"}}}); courseData.fuguWhale={slot:"魚料理",bonus:{hp:.1,atk:.1,def:.1,spd:.1,cal:.1}};
 // All edible field ingredients have a course category; rations are excluded.
 courseData.baconLeaf={slot:"サラダ",bonus:{hp:.05}}; courseData.bananaCucumber={slot:"サラダ",bonus:{cal:.05}};
 Object.assign(courseData,{"butterMush":{"slot":"前菜","bonus":{"spd":0.06}},"potatoRoot":{"slot":"サラダ","bonus":{"hp":0.07}},"consommeGrass":{"slot":"スープ","bonus":{"cal":0.08}},"honeyAlmond":{"slot":"デザート","bonus":{"heal":0.05}},"baconMeat":{"slot":"肉料理","bonus":{"atk":0.08}},"nutMeat":{"slot":"肉料理","bonus":{"atk":0.07,"def":0.04}},"nutFat":{"slot":"ドリンク","bonus":{"refuel":0.05}},"pepperMeat":{"slot":"肉料理","bonus":{"atk":0.1,"spd":0.03}},"goldenMango":{"slot":"デザート","bonus":{"heal":0.08,"hp":0.05}},"goldenTruffle":{"slot":"前菜","bonus":{"spd":0.12,"discount":0.06}},"saltCrabMeat":{"slot":"前菜","bonus":{"def":0.09,"spd":0.04}},"butterSalamanderMeat":{"slot":"肉料理","bonus":{"atk":0.12}},"truffleMoleMeat":{"slot":"主菜","bonus":{"hp":0.07,"atk":0.08,"def":0.07,"spd":0.07,"cal":0.07}},"pokiMushroom":{"slot":"サラダ","bonus":{"hp":0.06}},"squidTuna":{"slot":"魚料理","bonus":{"def":0.1,"spd":0.04}},"milkStalactite":{"slot":"ドリンク","bonus":{"refuel":0.07}},"caveMelon":{"slot":"デザート","bonus":{"heal":0.07,"cal":0.04}},"diamondSalt":{"slot":"前菜","bonus":{"spd":0.13,"discount":0.08}},"devilMeat":{"slot":"主菜","bonus":{"hp":0.08,"atk":0.09,"def":0.08,"spd":0.08,"cal":0.08}}});
 const enemies={
 boar:{n:"岩殻イノシシ",cl:4,hp:230,atk:16,def:7,spd:12,xp:75,food:"boar",ai:[["突進",1.2,60],["牙の払い",.95,40]]},
 frog:{n:"ヘビガエル",cl:1,hp:26,atk:6,def:2,spd:8,xp:18,food:"frog",ai:[["跳びつき",1,65],["噛みつき",.85,35]]},
 tiger:{n:"バロンタイガー",cl:3,hp:105,atk:21,def:5,spd:20,xp:40,food:"tiger",ai:[["爪",1,50],["噛みつき",1.1,35],["飛びかかり",1.35,15]]},
 snake:{n:"沼蛇",cl:5,hp:180,atk:32,def:8,spd:16,xp:75,food:"snake",ai:[["噛みつき",1,50],["締めつけ",1.25,30],["尾の払い",.7,20,"all"]]},
 garara:{n:"ガララワニ",cl:8,hp:1800,atk:85,def:20,spd:30,xp:430,food:"garara",ai:[["噛みつき",1,55],["尾のなぎ払い",.75,25,"all"],["強い噛みつき",1.45,20]]}
 };
 Object.assign(enemies,{"zombieTaipan":{"n":"ゾンビタイパン","cl":1,"hp":110,"atk":9,"def":1,"spd":35,"xp":12,"ai":[["噛みつき",1,100]]},"baconBoar":{"n":"ベーコンボア","cl":6,"hp":715,"atk":86,"def":11,"spd":22,"xp":70,"food":"baconMeat","ai":[["猪突猛進",1.3,65],["牙の払い",1,35]]},"nutArmadillo":{"n":"ナッツアーマジロ","cl":7,"hp":770,"atk":58,"def":28,"spd":13,"xp":80,"food":"nutMeat","ai":[["丸まり",0,30,"armor"],["回転突進",1.25,70]]},"pepperRaptor":{"n":"ペッパーラプター","cl":8,"hp":605,"atk":92,"def":10,"spd":57,"xp":90,"food":"pepperMeat","ai":[["連続爪撃",0.7,70,"multi",2],["飛びかかり",1.2,30]]},"trollKong":{"n":"トロルコング","cl":9,"hp":1100,"atk":115,"def":25,"spd":44,"xp":100,"ai":[["四腕殴打",0.45,55,"multi",4],["岩石投げ",1,45]]},"silverback":{"n":"シルバーバック","cl":10,"hp":2200,"atk":145,"def":32,"spd":50,"xp":600,"ai":[["豪腕連撃",0.5,45,"multi",4],["地面叩き",0.75,35,"all"],["怒り",0,20,"rage"]]}});
 Object.assign(yields,{baconBoar:[2,2],nutArmadillo:[2,2],pepperRaptor:[2,2]});
 Object.assign(enemies,{"millipede":{"n":"巨大ヤスデ","cl":1,"hp":130,"atk":10,"def":5,"spd":30,"xp":15,"ai":[["噛みつき",1,70],["体当たり",1.1,30]]},"swallowBat":{"n":"アゲハコウモリ","cl":2,"hp":180,"atk":20,"def":3,"spd":75,"xp":25,"ai":[["急降下",1.2,65],["噛みつき",1,35]]},"scorpionRoach":{"n":"サソリゴキブリ","cl":7,"hp":850,"atk":100,"def":24,"spd":55,"xp":100,"ai":[["ハサミ攻撃",1.15,60],["尾の一撃",1.4,40]]},"saltCrab":{"n":"岩塩ガニ","cl":8,"hp":1300,"atk":105,"def":50,"spd":26,"xp":120,"ai":[["ハサミ攻撃",1.2,70],["甲羅防御",0,30,"armor"]],"food":"saltCrabMeat"},"butterSalamander":{"n":"バターサラマンダー","cl":10,"hp":1250,"atk":145,"def":18,"spd":105,"xp":150,"ai":[["高速突進",1.25,60],["連続尾撃",0.7,40,"multi",2]],"food":"butterSalamanderMeat"},"truffleMole":{"n":"トリュフモール","cl":12,"hp":1700,"atk":175,"def":30,"spd":65,"xp":200,"ai":[["掘削爪",1.5,60],["岩石飛ばし",0.8,40,"all"]],"food":"truffleMoleMeat"},"devilSerpent":{"n":"デビル大蛇","cl":21,"hp":15000,"atk":280,"def":65,"spd":105,"xp":1500,"ai":[["伸縮腕",1.2,35],["多腕連撃",0.5,20,"multi",4],["強酸消化液",1.2,25,"all"],["毒毛針",1.8,20,"poison"]],"food":"devilMeat"}});Object.assign(yields,{saltCrab:[2,2],butterSalamander:[2,2],truffleMole:[2,2],devilSerpent:[15,15]});repeatYields.devilSerpent=[8,8];
 const actors={basil:{n:"バジル",base:[105,19,4,12,75],growth:[15,4,1,2,2]},toriko:{n:"トリコ",base:[185,48,11,19,150],growth:[22,6,1.5,1.5,3]}};
 actors.coco={n:"ココ",base:actors.toriko.base.map((v,i)=>v*[.85,.8,.8,1.1,.95][i]),growth:actors.toriko.growth.map((v,i)=>v*[.85,.8,.8,1.1,.95][i])};
 actors.terry={n:"テリークロス",base:actors.toriko.base.map((v,i)=>v*[.70,.75,.65,1.30,.80][i]),growth:actors.toriko.growth.slice()};
 Object.assign(enemies,{
 gauchi:{n:"ガウチ",cl:13,hp:1100,atk:125,def:30,spd:55,xp:300,ai:[["牙の一撃",1.15,60],["体当たり",1.3,40]]},
 gerold:{n:"怪鳥ゲロルド",cl:15,hp:1050,atk:135,def:24,spd:100,xp:330,ai:[["五つ首の連撃",.55,60,"multi",3],["翼のなぎ払い",.75,40,"all"]]},
 elephantSaurus:{n:"エレファントサウルス",cl:17,hp:1450,atk:155,def:40,spd:50,xp:400,ai:[["長い首の打撃",1.2,65],["踏みつけ",.8,35,"all"]]},
 regalGT:{n:"GTロボ",machine:true,hp:6000,atk:250,def:85,spd:125,xp:1200,ai:[["打撃",1.05,50],["光線",1.4,30],["連続攻撃",.55,20,"multi",3]]}});
 Object.assign(enemies,REGAL_CHAPTER.enemies);Object.assign(foods,REGAL_CHAPTER.foods);Object.assign(yields,REGAL_CHAPTER.yields);Object.assign(repeatYields,REGAL_CHAPTER.repeatYields);
 Object.assign(enemies,CH5.enemies);Object.assign(foods,CH5.foods);Object.assign(yields,CH5.yields);Object.assign(courseData,CH5.courses);Object.assign(recipes,CH5.recipes);
 Object.assign(enemies,SHIONARI.enemies);Object.assign(foods,SHIONARI.foods);Object.assign(yields,SHIONARI.yields);Object.assign(courseData,SHIONARI.courses);Object.assign(recipes,SHIONARI.recipes);
 // Komatsu-only recipes; restaurant catalogue is deliberately unchanged.
 Object.assign(recipes,{
  "komatsu_fishBone": {
    "n": "銀鱗小魚の骨だし煮",
    "ingredients": {
      "fish": 1,
      "broth": 1
    },
    "factor": 1.3,
    "unlockClear": 1,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_berryJuice": {
    "n": "蜜露ベリーのジュース",
    "ingredients": {
      "fruit": 1,
      "water": 1
    },
    "factor": 1.3,
    "unlockClear": 1,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_frogMush": {
    "n": "ヘビガエルの茸炒め",
    "ingredients": {
      "frog": 1,
      "spice": 1
    },
    "factor": 1.4,
    "unlockClear": 1,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_amberJelly": {
    "n": "琥珀実のゼリー",
    "ingredients": {
      "amber": 1,
      "water": 1
    },
    "factor": 1.4,
    "unlockClear": 1,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_mangoParfait": {
    "n": "黄金マンゴーの特製パフェ",
    "ingredients": {
      "goldenMango": 1,
      "fruit": 1
    },
    "factor": 1.6,
    "unlockClear": 1,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_baconMush": {
    "n": "ベーコンボアの茸炒め",
    "ingredients": {
      "baconMeat": 1,
      "butterMush": 1
    },
    "factor": 1.3,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_nutRoast": {
    "n": "ナッツアーマジロのロースト",
    "ingredients": {
      "nutMeat": 1,
      "nutFat": 1
    },
    "factor": 1.4,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_pepperGrill": {
    "n": "ペッパーラプターの香辛焼き",
    "ingredients": {
      "pepperMeat": 1,
      "consommeGrass": 1
    },
    "factor": 1.4,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_potage": {
    "n": "ポテトルートの濃厚ポタージュ",
    "ingredients": {
      "potatoRoot": 1,
      "consommeGrass": 1,
      "nutFat": 1
    },
    "factor": 1.5,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_almondSweet": {
    "n": "ハニーアーモンドの蜜菓子",
    "ingredients": {
      "honeyAlmond": 1,
      "fruit": 1
    },
    "factor": 1.3,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_truffleSteak": {
    "n": "黄金トリュフの特製ステーキ",
    "ingredients": {
      "goldenTruffle": 1,
      "baconMeat": 1
    },
    "factor": 1.6,
    "unlockClear": 2,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_crabMilk": {
    "n": "岩塩ガニのミルク煮",
    "ingredients": {
      "saltCrabMeat": 1,
      "milkStalactite": 1
    },
    "factor": 1.4,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_tunaGrill": {
    "n": "イカマグロの海鮮焼き",
    "ingredients": {
      "squidTuna": 1,
      "butterMush": 1
    },
    "factor": 1.4,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_salamanderMush": {
    "n": "バターサラマンダーの茸焼き",
    "ingredients": {
      "butterSalamanderMeat": 1,
      "pokiMushroom": 1
    },
    "factor": 1.4,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_melonMilk": {
    "n": "洞窟メロンのミルクデザート",
    "ingredients": {
      "caveMelon": 1,
      "milkStalactite": 1
    },
    "factor": 1.3,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_devilStew": {
    "n": "デビル大蛇の濃厚シチュー",
    "ingredients": {
      "devilMeat": 1,
      "milkStalactite": 1,
      "pokiMushroom": 1
    },
    "factor": 1.5,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_saltRoast": {
    "n": "ダイヤモンド岩塩の特製ロースト",
    "ingredients": {
      "diamondSalt": 1,
      "truffleMoleMeat": 1
    },
    "factor": 1.6,
    "unlockClear": 3,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_gangSoy": {
    "n": "ギャングフッドの醤油焼き",
    "ingredients": {
      "gang_hood_meat": 1,
      "soy_sauce_grasshopper": 1
    },
    "factor": 1.4,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_drumPepper": {
    "n": "ロックドラムの胡椒ステーキ",
    "ingredients": {
      "rock_drum_meat": 1,
      "pepper_berry": 1
    },
    "factor": 1.5,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_morayKabayaki": {
    "n": "沼ウツボの蒲焼き",
    "ingredients": {
      "swamp_moray_eel": 1,
      "soy_sauce_grasshopper": 1
    },
    "factor": 1.4,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_snailCream": {
    "n": "ヤマタノツムリのクリーム煮",
    "ingredients": {
      "eight_headed_snail": 1,
      "cream_matsutake": 1,
      "milk_white_tree_sap": 1
    },
    "factor": 1.5,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_sharkCheese": {
    "n": "鰐鮫のチーズ焼き",
    "ingredients": {
      "crocodile_shark_meat": 1,
      "rock_cheese": 1
    },
    "factor": 1.4,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_rubandaLotus": {
    "n": "ルバンダのレンコン煮",
    "ingredients": {
      "rubanda_meat": 1,
      "swamp_lotus_root": 1
    },
    "factor": 1.4,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_mammothSteak": {
    "n": "リーガルマンモスの豪華ステーキ",
    "ingredients": {
      "regal_mammoth_meat": 1,
      "sirloin_mushroom": 1,
      "pepper_berry": 1
    },
    "factor": 1.5,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_silverParfait": {
    "n": "白銀メロンの特製ミルクパフェ",
    "ingredients": {
      "silver_melon": 1,
      "milk_white_tree_sap": 1
    },
    "factor": 1.6,
    "unlockClear": 4,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_birdButter": {
    "n": "二鉤鳥のバター焼き",
    "ingredients": {
      "hookbirdMeat": 1,
      "butterSap": 1
    },
    "factor": 1.3,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_strawFry": {
    "n": "ストロヘビィーの香辛揚げ",
    "ingredients": {
      "strawMeat": 1,
      "fireChili": 1
    },
    "factor": 1.4,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_aloeAvocado": {
    "n": "アロエとアボカドのサラダ",
    "ingredients": {
      "aloeFrill": 1,
      "giantAvocado": 1
    },
    "factor": 1.4,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_bambooButter": {
    "n": "鋼竹の若芽のバター炒め",
    "ingredients": {
      "bambooShoot": 1,
      "butterSap": 1
    },
    "factor": 1.4,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_mantisFire": {
    "n": "激辛カマ肉の火炎焼き",
    "ingredients": {
      "mantisMeat": 1,
      "fireChili": 1
    },
    "factor": 1.5,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_pantherHoney": {
    "n": "ヴァインパンサーの蜜ソースステーキ",
    "ingredients": {
      "pantherMeat": 1,
      "flowerNectar": 1
    },
    "factor": 1.5,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_cacaoChocolate": {
    "n": "黄金カカオの濃厚チョコレート",
    "ingredients": {
      "goldenCacao": 1,
      "butterSap": 1
    },
    "factor": 1.6,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  },
  "komatsu_mangosteenParfait": {
    "n": "七色マンゴスチンの特製パフェ",
    "ingredients": {
      "rainbowMangosteen": 1,
      "crystalPine": 1,
      "honeyBanana": 1
    },
    "factor": 1.6,
    "unlockClear": 5,
    "komatsuOnly": true,
    "desc": "小松が食材の持ち味を引き出した料理。"
  }
});
 // Capture levels: published story values take precedence; estimates are game-only, not canon.
 const knownCaptureLevels={denden:4,megaOctopus:25,obsaurus:28,regalMammoth:48};
 const machineEnemies=["regalGT","gido","sedoll","rozma","starjun","kyobakuGT","galdGT"];
 for(const [id,cl] of Object.entries(knownCaptureLevels))enemies[id].cl=cl;
 for(const id of machineEnemies){delete enemies[id].cl;delete enemies[id].clLabel;enemies[id].machine=true;}
 for(const [id,enemy] of Object.entries({boar:"boar",frog:"frog",tiger:"tiger",snake:"snake",garara:"garara",megaoctopus_meat:"megaOctopus",obsaurus_meat:"obsaurus",regal_mammoth_meat:"regalMammoth"}))foods[id].cl=enemies[enemy].cl;


 actors.sunny={n:"サニー",base:actors.toriko.base.map((v,i)=>v*[.9,.9,.85,1.05,1][i]),growth:actors.toriko.growth.map((v,i)=>v*[.9,.9,.85,1.05,1][i])};
 const skills={attack:{n:"通常攻撃",cost:1,m:1,h:1},guard:{n:"防御",cost:0},eat:{n:"携帯食",cost:0},heat:{n:"灼拳",cost:8,m:1.6,h:1},kick:{n:"炎脚",cost:15,m:2.15,h:1},fork:{n:"フォーク",cost:12,m:2.0,h:1},knife:{n:"ナイフ",cost:14,m:2.3,h:1}};
 const ranks={
 heat:[{id:"heat",lv:1,ch:1,m:1.6,cost:8},{id:"heat2",lv:18,ch:2,m:1.85,cost:11},{id:"heat3",lv:35,ch:3,m:2.1,cost:14}],
 kick:[{id:"kick",lv:12,ch:2,m:2.15,cost:15},{id:"kick2",lv:30,ch:3,m:2.45,cost:20}],
 fork:[{id:"fork",lv:1,ch:1,m:2.0,cost:12},{id:"fork2",lv:28,ch:2,m:3.6,cost:16}],
 knife:[{id:"knife",lv:1,ch:1,m:2.3,cost:14},{id:"knife2",lv:30,ch:2,m:4.0,cost:18}],
 nail:[{id:"nail3",lv:1,ch:3,m:.8,cost:25,h:3,n:"3連釘パンチ"},{id:"nail5",lv:1,ch:4,m:.85,cost:40,h:5,n:"5連釘パンチ"}]
 };
 ranks.fork.push({id:"forkJewel",lv:1,ch:5,m:5,cost:20,n:"フォーク・3段階",flag:"jewelToriko"});ranks.knife.push({id:"knifeJewel",lv:1,ch:5,m:6,cost:25,n:"ナイフ・3段階",flag:"jewelToriko"});ranks.nail.push({id:"nail10",lv:1,ch:5,m:1,cost:60,h:10,n:"10連釘パンチ",flag:"jewelToriko"});
 const family={basil:["heat","kick"],toriko:["fork","knife","nail"]};
 Object.assign(family,{basil:["heat","kick","freeze","heatWave"],coco:["poisonDress","poisonShot","poisonFilm","poisonRifle"]});
 const fuguSkills={freeze:{n:"凍拳",m:3,cost:25,h:1,desc:"拳の温度を下げて殴る。",flag:"fuguReward"},heatWave:{n:"熱衝波",m:2,cost:35,h:1,all:true,desc:"高温の熱波で敵全体を攻撃。",flag:"fuguReward"},poisonDress:{n:"ポイズンドレッシング",m:1.8,cost:25,h:1,all:true,desc:"毒で敵全体を攻撃。"},poisonShot:{n:"毒砲",m:2.5,cost:18,h:1,desc:"毒を放つ単体攻撃。"},poisonFilm:{n:"毒膜",m:0,cost:30,h:1,self:true,desc:"使用ラウンドを含む3ラウンド被ダメージ半減。",flag:"devilSkills"},poisonRifle:{n:"ポイズンライフル",m:5,cost:45,h:1,desc:"高威力の毒砲撃。",flag:"devilSkills"}};
 for(const [id,k] of Object.entries(fuguSkills)){skills[id]={...k,family:id,rank:1};ranks[id]=[{...k,id,lv:1,ch:4}];}
 const descriptions={heat:"拳を赤熱させて打ち込む。",kick:"脚に熱を集中した強烈な蹴り。",fork:"指をフォークの形にして突く。",knife:"手刀で切り裂く。",nail:"同じ箇所に高速打撃を重ねる。"};
 for(const [f,rs] of Object.entries(ranks))rs.forEach((x,i)=>{skills[x.id]={...skills[f],...x,n:x.n||skills[f].n+(i?"・"+(i+1)+"段階":""),h:x.h||1,family:f,rank:i+1,desc:descriptions[f]||x.desc}});
 const regalSkills={hairPunch:{n:"20万本髪パンチ",m:5.5,cost:50,h:1},flyReturn:{n:"フライ返し",m:0,cost:25,h:1,self:true,desc:"先制・自身半減・敵行動につき反撃"},hairNet:{n:"ヘアネット",m:0,cost:35,h:1,self:true,desc:"先制・味方全員30%軽減"},poisonSword:{n:"ポイズンソード",m:3.5,cost:25,h:1,flag:"regalCoco"},hellPoison:{n:"ヘルポイズン",m:3,cost:45,h:1,all:true,flag:"regalCoco"},heatFreeze:{n:"熱凍撃",m:4.5,cost:45,h:1,flag:"heatFreeze"}};
 family.sunny=["hairPunch","flyReturn","hairNet"];family.coco.push("poisonSword","hellPoison");family.basil.push("heatFreeze");for(const [id,k] of Object.entries(regalSkills)){skills[id]={...k,family:id,rank:1,desc:k.desc||k.n};ranks[id]=[{...k,id,lv:1,ch:5}]}
 // Basil's post-Jewel Meat technique ranks.
 for(const [f,id,m,cost] of [["heat","heat4",3,18],["kick","kick3",3.4,25],["freeze","freeze2",3.8,30],["heatWave","heatWave2",2.7,40],["heatFreeze","heatFreeze2",5.8,50]]){const old=ranks[f].at(-1),rank=ranks[f].length+1,k={...old,id,lv:1,ch:5,m,cost,flag:"jewelFeast",n:skills[f].n+"・"+rank+"段階"};ranks[f].push(k);skills[id]={...skills[old.id],...k,family:f,rank};}
 family.terry=["terryBite","terryClaw","terryRush"];
 for(const [id,k] of Object.entries({terryBite:{n:"噛みつき",m:2.5,cost:15,h:1,desc:"牙で単体を攻撃。"},terryClaw:{n:"爪撃",m:1.8,cost:30,h:2,desc:"爪による2連撃。"},terryRush:{n:"高速突進",m:2,cost:40,h:1,all:true,desc:"敵全体に高速で突進。"}})){skills[id]={...k,family:id,rank:1};ranks[id]=[{...k,id,lv:1,ch:5}]}
 // Stages are arrays of data, independent of the generic encounter generator.
 const stages={intro:{n:"始まりの町近郊・杉の谷",steps:4,pool:[["frog",100]],gather:"herb",rare:"rare",boss:"boar",recommended:10},baron1:{n:"バロン諸島・鬼の口から湿地",steps:4,pool:[["frog",55],["tiger",20],["snake",25]],gather:"herb",rare:"rare",next:"baron2",event:"巨大な足跡を発見。普段は奥にいる猛獣が湿地まで追いやられている。",recommended:15},baron2:{n:"バロン諸島・ババリア島奥地",steps:6,pool:[["frog",35],["tiger",40],["snake",25]],gather:"herb",rare:"rare",boss:"garara",recommended:20}};
 stages.biotope8={n:"第8ビオトープ",steps:8,pool:[["zombieTaipan",10],["baconBoar",25],["nutArmadillo",25],["pepperRaptor",25],["trollKong",15]],gather:"butterMush",rare:"goldenTruffle",recommended:25};
 stages.baron1.rare=stages.baron2.rare="goldenMango";
 stages.fuguCave={n:"洞窟の砂浜",steps:12,bossStep:11,pool:[["millipede",5],["swallowBat",5],["scorpionRoach",20],["saltCrab",25],["butterSalamander",25],["truffleMole",20]],gather:"pokiMushroom",rare:"diamondSalt",boss:"devilSerpent",recommended:40};
 stages.colosseum={n:"グルメコロシアム",steps:1,pool:[],recommended:40};
 Object.assign(stages,REGAL_CHAPTER.stages);courseData.jewel_meat={slot:"主菜",bonus:{hp:.10,atk:.10,def:.10,spd:.10,cal:.10}};
 Object.assign(courseData,{"black_grass":{"slot":"サラダ","bonus":{"hp":0.065}},"cocoa_mayonnaise":{"slot":"前菜","bonus":{"def":0.07}},"cream_matsutake":{"slot":"スープ","bonus":{"cal":0.09}},"sirloin_mushroom":{"slot":"肉料理","bonus":{"atk":0.11}},"soy_sauce_grasshopper":{"slot":"スープ","bonus":{"cal":0.08,"discount":0.03}},"gang_hood_meat":{"slot":"肉料理","bonus":{"atk":0.12,"spd":0.04}},"rock_drum_meat":{"slot":"肉料理","bonus":{"def":0.15,"hp":0.05}},"zebra_kong_meat":{"slot":"肉料理","bonus":{"atk":0.1,"hp":0.04}},"mud_dragon_meat":{"slot":"肉料理","bonus":{"hp":0.1,"def":0.07}},"swamp_moray_eel":{"slot":"魚料理","bonus":{"atk":0.08,"def":0.11}},"eight_headed_snail":{"slot":"前菜","bonus":{"def":0.14,"cal":0.06}},"crocodile_shark_meat":{"slot":"魚料理","bonus":{"atk":0.13,"def":0.07}},"rubanda_meat":{"slot":"肉料理","bonus":{"atk":0.12,"spd":0.1}},"devil_keeper_meat":{"slot":"主菜","bonus":{"hp":0.13,"atk":0.13,"def":0.12,"skillPower":0.04,"allPower":0.05}},"milk_white_tree_sap":{"slot":"ドリンク","bonus":{"refuel":0.09,"cal":0.05}},"pepper_berry":{"slot":"サラダ","bonus":{"atk":0.07,"spd":0.09}},"swamp_lotus_root":{"slot":"サラダ","bonus":{"hp":0.12,"def":0.05}},"rock_cheese":{"slot":"前菜","bonus":{"def":0.12,"hp":0.05}},"silver_melon":{"slot":"デザート","bonus":{"heal":0.1,"hp":0.1}},"heavycliff_meat":{"slot":"肉料理","bonus":{"atk":0.15,"def":0.1,"normalPower":0.08}},"megaoctopus_meat":{"slot":"魚料理","bonus":{"def":0.12,"spd":0.08}},"obsaurus_meat":{"slot":"肉料理","bonus":{"atk":0.13,"spd":0.1,"singlePower":0.04}},"regal_mammoth_meat":{"slot":"主菜","bonus":{"hp":0.15,"atk":0.15,"def":0.13,"normalPower":0.1,"singlePower":0.05}}});
 stages.wooJungle=CH5.stage;Object.assign(stages,SHIONARI.stages);Object.assign(repeatYields,CHITEI.repeatYields);
 Object.assign(DIALOGUE,CH6_DIALOGUE);
 const CH6_FREE=["iceField","iceMountain"];
 for(const [id,e] of Object.entries(CH6_APPROVED.enemies)){enemies[id]={...e,ai:(e.ai||e.phases[0].ai).map(m=>[m.n,m.m,m.w])};}
 Object.assign(foods,CH6_APPROVED.foods);Object.assign(courseData,CH6_APPROVED.courses);Object.assign(yields,CH6_APPROVED.yields);Object.assign(recipes,CH6_APPROVED.recipes);Object.assign(stages,CH6_APPROVED.stages);
 foods.centurySoup={n:"センチュリースープ",xp:50000,exactXp:true,desc:"小松が完成させたスープ。",compatible:{toriko:{hp:.4,atk:.4,def:.3,spd:.2,cal:.4},basil:{hp:.25,atk:.25,def:.2,spd:.15,cal:.25},coco:{hp:.25,atk:.25,def:.2,spd:.15,cal:.25},sunny:{hp:.25,atk:.25,def:.2,spd:.15,cal:.25}},adaptType:{toriko:"原作重要適合",basil:"重要適合",coco:"重要適合",sunny:"重要適合"}};
 const SETSUNO_ROWS=[["butterBeef","バタービーフ","とろける霜降り牛のステーキ","バターのようにとろける牛肉。","肉料理",{"atk":0.2,"singlePower":0.1},{"toriko":{"atk":0.25}},400000,30000,15000],["millefeuilleCabbage","ミルフィーユキャベツ","千層キャベツのロール煮","葉の一枚一枚に異なる旨味がある。","サラダ",{"def":0.2,"damageReduction":0.1},{"sunny":{"def":0.25}},350000,25000,12500],["milkSeaBream","ミルク鯛","ミルク鯛の濃厚ポタージュ","濃厚な乳脂肪を蓄えた鯛。","魚料理",{"hp":0.25,"turnHeal":0.03},{"basil":{"hp":0.25}},400000,30000,15000],["sodaGrape","ソーダグレープ","弾ける炭酸葡萄のジュース","果汁が天然の炭酸になっている葡萄。","ドリンク",{"spd":0.2,"turnRefuel":0.03},{"coco":{"spd":0.25}},350000,25000,12500],["custardChestnut","カスタード栗","カスタード栗のモンブラン","中身が濃厚なカスタード状の栗。","デザート",{"cal":0.25,"discount":0.1},{"basil":{"cal":0.15},"toriko":{"cal":0.15},"coco":{"cal":0.15},"sunny":{"cal":0.15}},500000,40000,20000]];const setsunoFoods=new Set(SETSUNO_ROWS.map(x=>x[0])),setsunoRecipes=SETSUNO_ROWS.map(x=>"setsuno_"+x[0]);
 for(const [id,n,dish,desc,slot,bonus,compatible,price,first,repeat] of SETSUNO_ROWS){foods[id]={n,desc,xp:first,exactXp:true,setsunoOnly:true,compatible,adaptType:Object.fromEntries(Object.keys(compatible).map(k=>[k,"一般適合"]))};courseData[id]={slot,bonus};recipes["setsuno_"+id]={n:dish,ingredients:{[id]:1},factor:1,priceG:price,menuXp:{first,repeat},restaurantOnly:true,setsunoOnly:true,unlockClear:5};}
 courseData.centurySoup={slot:"スープ",bonus:{hp:.2,cal:.3,skillPower:.1,discount:.1,refuel:.1}};
 recipes.centurySoupMeal={n:"センチュリースープ",ingredients:{centurySoup:1},factor:1,priceG:1000000,restaurantOnly:true,limited:true,unlockClear:6,menuXp:{first:50000,repeat:50000}};

 for(const id of Object.keys(CH6_APPROVED.recipes)){const f=recipes[id];const rare=Object.keys(f.ingredients).find(k=>["auroraBerry","iceCrystalMelon"].includes(k));if(rare)f.rareIngredient=rare;else delete f.rareIngredient;f.komatsuOnly=true;}
 const ch6Bosses=new Set(["tundraDragon","parasiteEmperor","helboros"]);
 function ch6Move(e,r){const src=CH6_APPROVED.enemies[e.id];if(!src)return null;const phases=src.phases;const list=phases?(e.id==="razuro"?phases[Math.max(0,Math.min(2,(e.razuroPhase||1)-1))]:(e.hp<=src.hp*.5?phases[2]:e.hp<=src.hp*.8?phases[1]:phases[0])).ai:src.ai;if(e.ch6Charged){const m=e.ch6Charged;delete e.ch6Charged;return {...m,charge:0};}const m=weighted(list.map(m=>[m,m.w]),r);if(m.charge){e.ch6Charged={...m};return {...m,charging:true};}return m;}
 function ch6Random(s,r,nearby){const d=CH6_APPROVED.encounters[s.stage];if(!d)return false;const p=r(),free=!s.story&&!s.special,weak=free&&s.stage==="iceField"&&s.freeRun?.bossDone&&!nearby,hidden=free&&s.stage==="iceMountain"&&!nearby,normal=weak||hidden?.63:.65;
 if(p<normal){const first=weighted(d.pool,r),count=weighted(first==="toroMammoth"?CH6_APPROVED.encounters.mammothCounts:CH6_APPROVED.encounters.counts,r);battle(s,Array(count).fill(first));return true;}
 if(p<normal+.34){const f=weighted(CH6_APPROVED.gather[s.stage],r);s.lastFind=collectFood(s,f,randomInt(...CH6_APPROVED.foodYields[f],r));return true;}
 if(p<normal+.35){const f=weighted(CH6_APPROVED.rare[s.stage],r);s.lastFind=collectFood(s,f,randomInt(...CH6_APPROVED.foodYields[f],r),true);s.rareFound=f;return true;}
 if(weak){battle(s,["tundraDragon"],true,{freeBoss:"repeat"});return true;}
 if(hidden){battle(s,[p<.99?"parasiteEmperor":"helboros"],true,{freeBoss:"repeat"});return true;}return false;
 }

 function addCh5Rank(f,id,m,cost,flag,h=1,n=null,extra={}){const old=ranks[f].at(-1),rank=ranks[f].length+1,k={...old,id,lv:1,ch:6,m,cost,h,flag,n:n||skills[f].n+"・"+rank+"段階",...extra};ranks[f].push(k);skills[id]={...skills[old.id],...k,family:f,rank};}
 for(const [f,id,m,cal] of [["heat","heat5",3.6,20],["kick","kick4",4.2,28],["freeze","freeze3",4.6,33],["heatWave","heatWave3",3.3,45],["heatFreeze","heatFreeze3",7,55],["fork","fork4",5.8,22],["knife","knife4",7,28]])addCh5Rank(f,id,m,cal,"ch5Clear");
 addCh5Rank("nail","nail10Ch5",1.1,60,"ch5Clear",10,"10連釘パンチ");
 for(const [f,id,m,cal,h] of [["terryBite","terryBite2",3.5,20,1],["terryClaw","terryClaw2",2.5,35,2],["terryRush","terryRush2",3,45,1]])addCh5Rank(f,id,m,cal,"bbCornEaten",h);
 function ch5NewSkill(actorId,id,k,flag){family[actorId].push(id);skills[id]={...k,family:id,rank:1,h:k.h||1,flag};ranks[id]=[{...skills[id],id,lv:1,ch:6}];}
 ch5NewSkill("toriko","flyingFork",{n:"フライングフォーク",m:5.5,cost:25,penetrate:.5,desc:"遠距離単体攻撃・防御力50%無視。"},"ch5Flying");
 ch5NewSkill("toriko","flyingKnife",{n:"フライングナイフ",m:5,cost:35,all:true,desc:"遠距離全体攻撃。"},"ch5Flying");
 ch5NewSkill("basil","heatShot",{n:"熱弾",m:2.5,cost:45,h:3,desc:"熱を弾丸にして3連射する。"},"ch5Clear");
 addCh5Rank("nail","nail13",1.3,150,"ch6Nail13",13,"13連釘パンチ");
 ch5NewSkill("toriko","legKnife",{n:"レッグナイフ",m:12,cost:100,all:true,desc:"足から放つ全体斬撃。"},"ch6LegSkills");
 ch5NewSkill("toriko","legFork",{n:"レッグフォーク",m:20,cost:200,penetrate:.5,desc:"単体・防御力50%無視。"},"ch6LegSkills");
 ch5NewSkill("basil","heatImpactFist",{n:"熱衝拳",m:10,cost:60,penetrate:.5,reductionPierce:.15,desc:"単体・防御力50%無視・相手の被ダメージ軽減率を15ポイント無視（軽減なしの場合は追加効果なし）。"},"ch6HeatImpact");
 for(const [f,[m,cal,h]] of Object.entries(CH6_APPROVED.skills.chapterEnd))addCh5Rank(f,f+"Ch6",m,cal,"centurySoupClear",h,f==="nail"?"13連釘パンチ":ranks[f].at(-1).n);
 for(const [f,[m,cal,m2,cal2]] of Object.entries(CH6_APPROVED.skills.cocoSunny)){if(!ranks[f]||f==="flyReturn"||f==="hairNet")continue;addCh5Rank(f,f+"Port",m,cal,f==="hairPunch"?"ch6SunnyPort":"ch6CocoPort",1,ranks[f].at(-1).n,{ch:5});addCh5Rank(f,f+"Ch6",m2,cal2,"centurySoupClear",1,ranks[f].at(-1).n);}

 const copy=o=>JSON.parse(JSON.stringify(o));
 const oldNeed=l=>Math.floor(2.5*Math.floor(40+7*(l-1)+.25*(l-1)**2)); const need=l=>Math.ceil(oldNeed(l)*(l<20?1:l<25?2+.4*(l-20):l<100?4:l<105?8+.4*(l-100):10));
 const rnd=(n,r=Math.random)=>Math.floor(r()*n);
 const weighted=(a,r=Math.random)=>{let q=r()*a.reduce((v,x)=>v+x[1],0);for(const x of a){q-=x[1];if(q<0)return x[0]}return a[a.length-1][0]};
 const firstCourseLegacy={"heavycliff_meat":{"atk":0.15,"def":0.1},"obsaurus_meat":{"atk":0.13,"spd":0.08},"devil_keeper_meat":{"hp":0.11,"atk":0.12,"def":0.11,"spd":0.1,"cal":0.1},"regal_mammoth_meat":{"hp":0.14,"atk":0.14,"def":0.12,"spd":0.1,"cal":0.12},"seedropSeed":{"spd":0.03},"hookbirdMeat":{"atk":0.08},"strawMeat":{"atk":0.05,"spd":0.05},"aloeFrill":{"hp":0.1},"bambooShoot":{"def":0.15},"mantisMeat":{"atk":0.18},"pantherMeat":{"atk":0.12,"spd":0.08},"flowerNectar":{"refuel":0.12},"butterSap":{"cal":0.1},"honeyBanana":{"heal":0.08},"fireChili":{"atk":0.1,"spd":0.05},"giantAvocado":{"hp":0.08,"cal":0.08},"crystalPine":{"def":0.1,"hp":0.05},"goldenCacao":{"atk":0.15,"cal":0.15},"rainbowMangosteen":{"hp":0.12,"def":0.18},"bbCorn":{"cal":0.1,"refuel":0.1,"discount":0.1}};
 const powerKeys=new Set(["normalPower","skillPower","singlePower","allPower","multiPower"]);
 function courseBonus(a,legacy=false){const out={};let newDiscount=1;for(const id of Object.values(a.course||{})){const entry=courseData[id];if(!entry)continue;const resonance=a.adapted.includes(id)?1.5:1;for(const [k,v] of Object.entries(legacy&&firstCourseLegacy[id]?firstCourseLegacy[id]:entry.bonus)){const q=v*resonance;if(k==="damageReduction")out[k]=1-(1-(out[k]||0))*(1-q);else if(powerKeys.has(k))out[k]=(1+(out[k]||0))*(1+q)-1;else if(!legacy&&id==="bbCorn"&&k==="discount")newDiscount*=1-q;else out[k]=(out[k]||0)+q}}if(out.discount||newDiscount!==1)out.discount=1-(1-Math.min(.3,out.discount||0))*newDiscount;return out}
 function coursePower(a,k){const skill=skills[k];if(!skill||!(skill.m>0))return 1;const b=courseBonus(a);return (1+(b[k==="attack"?"normalPower":"skillPower"]||0))*(1+(b[skill.all?"allPower":"singlePower"]||0))*(skill.h>1?1+(b.multiPower||0):1)}
 function coursePowerForSpecial(a){const b=courseBonus(a);return (1+(b.skillPower||0))*(1+(b.singlePower||0))}
 function migrateCourseActor(a){if(a.courseEffectVersion===2)return;const before=stats(a,a.courseEffectVersion!==1,true),after=stats(a);for(const k of ["hp","cal"])if(a[k]>0)a[k]=Math.max(1,Math.min(after[k],a[k]+after[k]-before[k]));a.courseEffectVersion=2}
 function migrateCourseState(s,visited=new Set()){if(!s||visited.has(s))return;visited.add(s);for(const a of [...(s.party||[]),...(s.reserve||[])])migrateCourseActor(a);for(const nested of [s.checkpoint,s.chainRetry?.state,s.battle?.localRetry?.state,s.ch6RetryChoice?.chain?.state,s.ch6RetryChoice?.local?.state,s.storyPause?.chainRetry?.state])migrateCourseState(nested,visited)}
 const preJoinGrowth={sunny:{hp:.35,atk:.35,def:.25,spd:.35,cal:.40},coco:{hp:.30,atk:.25,def:.20,spd:.30,cal:.35}};
 function ensurePreJoinGrowth(a){if(a.preJoinGrowth||!preJoinGrowth[a.id])return;growth(a,()=>{a.preJoinGrowth={...preJoinGrowth[a.id]}})}
 // All permanent food growth and ordinary course stats add. Old mixed calculation is only for save migration.
 function stats(a,legacy=false,previousAdaptationFormula=false){const d=actors[a.id],b=courseBonus(a,legacy),stage=a.growthStage||0,newGrowth=previousAdaptationFormula?Object.entries(a.adaptGrowth||{}).filter(([id])=>Object.hasOwn(KYObAKU.foods,id)||Object.hasOwn(CH6_APPROVED.foods,id)||id==="centurySoup"||setsunoFoods.has(id)).map(([,v])=>v):[];return Object.fromEntries(["hp","atk","def","spd","cal"].map((k,i)=>{const sum=newGrowth.reduce((v,g)=>v+(g[k]||0),0),mult=newGrowth.reduce((v,g)=>v*(1+(g[k]||0)),1);return [k,Math.floor((d.base[i]+(a.lv-1)*d.growth[i]*(1+stage*.25)+(a.joinBaseAdjustment?.[i]||0))*(1+(a.bonus[k]||0)-sum+(a.preJoinGrowth?.[k]||0)+(b[k]||0))*(a.jewelEvolved?1.2:1)*mult*(a.ch6Regen?.[k]||1))]}))}
 function cost(a,k){if(k==="knock")return 5;return Math.max(0,Math.ceil((a.ch6ChapterEnd&&k==="flyReturn"?30:a.ch6ChapterEnd&&k==="hairNet"?40:skills[k].cost)*(1-(courseBonus(a).discount||0))))}
 function basilJewelReady(s,a){return a.id==="basil"&&s.chapter>=5&&!!(s.flags?.jewelFeast||s.flags?.regalClear||a.eaten?.jewel_meat>0||a.jewelEvolved)}
 function learned(s,a,f){if(["poisonSword","hellPoison"].includes(f)&&!s.flags?.regalCoco)return [];if(["poisonRifle","poisonFilm"].includes(f)&&!s.flags?.devilSkills)return [];return (ranks[f]||[]).filter(k=>!(s.flags?.ch5Clear&&k.id==="nail10")).filter(k=>!(a.id==="toriko"&&a.jewelEvolved&&["nail3","nail5"].includes(k.id))).filter(k=>s.chapter>=k.ch&&a.lv>=k.lv&&(k.id!=="nail3"||s.flags?.nail3||s.chapter>=4)&&(k.id!=="nail5"||s.flags?.devilSkills||s.chapter>=5)&&(!k.flag||s.flags?.[k.flag]||k.flag==="jewelFeast"&&basilJewelReady(s,a))).map(k=>k.id)}
 function sync(s,a){if(s.flags?.greenwindClear||s.portRun?.id==="greenwind"&&s.portRun.first)s.flags.ch6CocoPort=true;if(s.flags?.shosekiClear||s.portRun?.id==="shoseki"&&s.portRun.first)s.flags.ch6SunnyPort=true;if(s.flags?.centurySoupClear)a.ch6ChapterEnd=true;a.selected??={};a.known??={};const applyBasilUpgrade=basilJewelReady(s,a)&&a.basilJewelRankVersion!==2;for(const f of family[a.id]||[]){const list=learned(s,a,f);if(!list.length)continue;const latest=list[list.length-1];if(applyBasilUpgrade||a.known[f]!==latest||!list.includes(a.selected[f])){if(a.known[f]&&a.known[f]!==latest)log(s,actors[a.id].n+"："+skills[latest].n+"を習得");a.known[f]=latest;a.selected[f]=latest}}if(applyBasilUpgrade){a.basilJewelRankVersion=2;log(s,"バジル：ジュエルミートによる全5技の段階強化を適用！")}}
 function selectRank(s,a,f,id){if(s.phase!=="town"||!learned(s,a,f).includes(id))return false;sync(s,a);a.selected[f]=id;return true}
 function canSetCourse(s,a,slot,id){return s.phase==="town"&&!!a&&(a.id==="basil"||s.flags?.setsunoOpen&&a.id!=="terry")&&slots.includes(slot)&&(!id||!!a.eaten[id]&&courseData[id]?.slot===slot)}
 function previewCourse(s,a,slot,id){if(!canSetCourse(s,a,slot,id))return null;const next={...a,course:{...a.course}};if(id)next.course[slot]=id;else delete next.course[slot];const before=courseBonus(a),after=courseBonus(next),baseStats=stats(a),nextStats=stats(next),changes=[...new Set([...Object.keys(before),...Object.keys(after)])].map(k=>({key:k,before:before[k]||0,after:after[k]||0,delta:(after[k]||0)-(before[k]||0)})).filter(x=>Math.abs(x.delta)>1e-9);return {before,after,baseStats,nextStats,changes}}
 function setCourse(s,a,slot,id){if(!canSetCourse(s,a,slot,id))return false;const old=stats(a);a.course??={};if(id)a.course[slot]=id;else delete a.course[slot];const st=stats(a);if(a.hp>0)a.hp=Math.max(1,Math.min(st.hp,a.hp+st.hp-old.hp));if(a.cal>0)a.cal=Math.max(1,Math.min(st.cal,a.cal+st.cal-old.cal));return true}
 function resetPrematureJewel(s){const t=allJoined(s).find(a=>a.id==="toriko");if(!t)return false;const had=!!(s.flags?.jewelToriko||t.jewelEvolved||t.eaten?.jewel_meat||t.adaptGrowth?.jewel_meat);if(!had)return false;s.flags??={};s.flags.jewelLegacyExpKept=true;delete s.flags.jewelToriko;const old=stats(t),gain=t.adaptGrowth?.jewel_meat||(t.adapted?.includes("jewel_meat")?foods.jewel_meat.compatible.toriko:{});for(const [k,v] of Object.entries(gain)){t.bonus[k]=Math.max(0,(t.bonus[k]||0)-v)}delete t.jewelEvolved;if(t.eaten)delete t.eaten.jewel_meat;if(t.adaptGrowth)delete t.adaptGrowth.jewel_meat;t.adapted=(t.adapted||[]).filter(id=>id!=="jewel_meat");const st=stats(t);for(const k of ["hp","cal"])if(t[k]>0)t[k]=Math.max(1,Math.min(st[k],t[k]+st[k]-old[k]));sync(s,t);return true}
 function repairStarRetry(s){if(!s.story||s.flags?.regalClear)return;const phase=s.battle?.foes?.[0]?.id==="starjun"?s.battle.starPhase:0;const pre=s.retryEncounter?.scene==="rStar"||s.dialogue?.id==="rStar"||phase===1||phase===2;if(pre){resetPrematureJewel(s);if(phase!==2)delete s.flags.auto_toriko;}if(s.chainRetry?.id==="starjun"&&s.chainRetry.state){const old=s.chainRetry.state;if(resetPrematureJewel(old))s.flags.jewelLegacyExpKept=true;delete old.flags.auto_toriko;}}
 function migrate(s){migrateCourseState(s);repairShionariFirstParty(s);if(s.dialogue?.id==="rSunny"&&!s.dialogue.sunnyIntroVersion){s.dialogue.line=0;s.dialogue.sunnyIntroVersion=1}if(!SHIONARI.stages[s.stage])s.portRun=null;s.huntMode=s.phase!=="town"&&s.huntMode===true;s.reserve??=[];for(const a of s.reserve)if(typeof a.away!=="boolean")a.away=true;for(const a of s.party)delete a.away;s.flags??={};if(s.dialogue&&!s.dialogue.feastVersion&&["meetToriko","apprentice","feast","rainbowFeast","fuguDevilVictory","fuguFeast","rJewel","rAwake","rFeast","c5Feast"].includes(s.dialogue.id)){s.dialogue.line=0;s.dialogue.feastVersion=1}migrateFeastDialogue(s);if(s.dialogue?.id==="c6S22_1"&&!s.dialogue.alfaroRetreatVersion){if(Number.isInteger(s.dialogue.line)&&s.dialogue.line>11)s.dialogue.line++;s.dialogue.alfaroRetreatVersion=1}if(s.dialogue&&["c5EndD","c5EndC","c5EndB","c5EndA","c5EndS"].includes(s.dialogue.id)&&!s.dialogue.grinEndVersion){if(Number.isInteger(s.dialogue.line)&&s.dialogue.line>=5)s.dialogue.line=Math.min(DIALOGUE[s.dialogue.id].lines.length-1,s.dialogue.line===5?5:s.dialogue.line-1);s.dialogue.grinEndVersion=1}if(s.dialogue?.id==="c6S21_2"&&!s.dialogue.alfaroNarrationVersion){if(Number.isInteger(s.dialogue.line)&&s.dialogue.line>=4)s.dialogue.line=Math.min(DIALOGUE.c6S21_2.lines.length-1,s.dialogue.line===4?4:s.dialogue.line-1);s.dialogue.alfaroNarrationVersion=1}if(s.dialogue&&["rainbowKnock","fuguEntry","pGreenwindLanding","pGreenwindFeast","pShosekiLanding","pShosekiFeast","c6S02_1","c6S03_1","c6S07_2","c6S08_2","c6S09_1","c6S17_1","c6S19_1","c6S21_2","c6S26_1"].includes(s.dialogue.id)&&s.dialogue.line===DIALOGUE[s.dialogue.id]?.lines.length)s.dialogue.line--;if(!s.dialogue||!DIALOGUE[s.dialogue.id]||!Number.isInteger(s.dialogue.line)||s.dialogue.line<0||s.dialogue.line>=DIALOGUE[s.dialogue.id].lines.length)s.dialogue=null;s.course??={};for(const a of allJoined(s)){a.course??={};a.selected??={};a.known??={};a.growthStage??=0;a.adaptGrowth??={};for(const [id,n] of Object.entries(a.eaten||{})){if(Number.isFinite(n)&&n>0&&!Number.isInteger(n))a.eaten[id]=Math.max(1,Math.floor(n+1e-9))}for(const id of a.adapted||[]){if(!a.adaptGrowth[id]&&legacyAdaptations[id]?.[a.id])a.adaptGrowth[id]={...legacyAdaptations[id][a.id]}}backfillAddedAdaptations(a);if(!a.rainbowCourseBalance){if(a.course?.["デザート"]==="rainbowFruit"){const st=stats(a),factor=a.adapted.includes("rainbowFruit")?.15:.1,d=actors[a.id],stage=a.growthStage||0;for(const [k,i] of [["hp",0],["cal",4]]){const base=d.base[i]+(a.lv-1)*d.growth[i]*(1+stage*.25),old=Math.floor(base*(1+(a.bonus[k]||0)+(a.preJoinGrowth?.[k]||0)+(courseBonus(a)[k]||0)-factor));if(a[k]>0)a[k]=Math.min(st[k],a[k]+st[k]-old)}}a.rainbowCourseBalance=true}ensurePreJoinGrowth(a);sync(s,a)}repairStarRetry(s);if(s.battle){s.battle.auto??={};for(const e of s.battle.foes){e.history??=[];if(e.id==="razuro"&&!e.razuroBalance20261215){e.hp=e.hp>0?Math.max(1,Math.min(enemies.razuro.hp,Math.ceil(e.hp*enemies.razuro.hp/40000))):0;e.razuroPhase=s.flags.ch6HeatImpact?(e.hp<=enemies.razuro.hp*.4?3:e.hp<=enemies.razuro.hp*.7?2:1):1;e.razuroBalance20261215=true;}if(!e.balance20261207){const old={garara:3300,silverback:1375}[e.id];if(old&&e.hp>0)e.hp=Math.min(enemies[e.id].hp,Math.max(1,Math.ceil(e.hp*enemies[e.id].hp/old)));e.balance20261207=true}if(e.id==="boar"&&!e.foodBalance){e.hp=e.hp>0?Math.max(1,Math.min(230,Math.ceil(e.hp*230/350))):0;e.foodBalance=true}if(e.id==="snake"&&e.hpVersion!==2){e.hp=e.hp>0?Math.min(enemies.snake.hp,Math.ceil(e.hp*enemies.snake.hp/50)):0;e.hpVersion=2}}for(const a of s.party){const o=s.battle.orders[a.id];if(o&&!available(s,a).includes(o.skill))delete s.battle.orders[a.id]}}const legacyEconomy=!s.economy;if(s.checkpoint)migrate(s.checkpoint);if(s.battle){s.battle.foes=s.battle.foes.slice(0,3);for(const a of s.party){delete a.poisonUntil;delete a.smokeUntil;delete s.battle.ch5Poison;const o=s.battle.orders[a.id];if(o&&["knock"].includes(o.skill)&&!s.battle.foes.some(e=>e.key===o.target&&e.hp>0))delete s.battle.orders[a.id];else if(o&&skills[o.skill]?.m&&!skills[o.skill]?.all&&!s.battle.foes.some(e=>e.key===o.target&&e.hp>0))delete s.battle.orders[a.id]}}initEconomy(s);if(s.flags.regalClear)repairRegalQuestPlaces(s);if(["iceParasite","iceHelboros"].includes(s.stage)){returnTown(s,false);log(s,"裏ボス専用探索は廃止されました。氷山内部でランダム遭遇できます。");}if(isFreeExplore(s)){s.freeRun??={bossDone:false,bossWins:0};if(s.battle?.boss&&s.battle.foes.length===1&&s.battle.foes[0].id===freeBossId(s.stage)){const b=s.battle,e=b.foes[0],mode=b.freeBoss==="fixed"||b.freeBoss==="repeat"?b.freeBoss:s.freeRun.bossDone?"repeat":"fixed";if(!e.bossBalance20261208||e.freeBoss!==mode){const old=e.bossBalance20261208?foeData(e).hp:e.freeBoss?Math.round(enemies[e.id].hp*.8):enemies[e.id].hp;e.freeBoss=mode;const max=foeData(e).hp;e.hp=e.hp>0?Math.max(1,Math.min(max,Math.ceil(e.hp*max/old))):0;e.bossBalance20261208=true}b.freeBoss=mode}}else s.freeRun=null;if(legacyEconomy&&s.checkpoint&&s.checkpoint.economy)s.economy=copy(s.checkpoint.economy);repairBasilChainIntro(s);repairRazuroRetry(s);repairRetryParty(s);return s}
 function unlockAuto(s,id){s.flags??={};s.flags["auto_"+id]=true}
 function unlockGrowth(s,a,stage){growth(a,()=>{a.growthStage=Math.max(a.growthStage||0,stage)});sync(s,a)}
 function allJoined(s){return [...s.party,...(s.reserve||[]).filter(a=>!s.party.some(p=>p.id===a.id))]}
 function companions(s){return allJoined(s).filter(a=>s.party.includes(a)||a.away===false)}
 function join(s,id,level,previous=null){if(s.party.length>=4||s.party.some(a=>a.id===id)||!actors[id])return false;s.reserve??=[];const a=s.reserve.find(a=>a.id===id)||previous||actor(id,level);s.reserve=s.reserve.filter(a=>a.id!==id);delete a.away;s.party.push(a);backfillAddedAdaptations(a);ensurePreJoinGrowth(a);sync(s,a);return true}
 function leave(s,id){s.reserve??=[];const a=allJoined(s).find(a=>a.id===id);if(a){s.party=s.party.filter(p=>p.id!==id);if(!s.reserve.includes(a))s.reserve.push(a);a.away=true}return a}
 function bench(s,id){const a=s.party.find(a=>a.id===id);if(!a||s.party.length<=1)return false;s.reserve??=[];s.party=s.party.filter(p=>p.id!==id);a.away=false;s.reserve.push(a);return true}

  function actor(id,lv=1){const a={id,lv,xp:0,hp:0,cal:0,courseEffectVersion:2,eaten:{},bonus:{},adapted:[],course:{},selected:{},known:{},growthStage:0};if(preJoinGrowth[id])a.preJoinGrowth={...preJoinGrowth[id]};if(id==="terry")a.joinBaseAdjustment=actors.toriko.growth.map((v,i)=>(lv-1)*v*([.70,.75,.65,1.30,.80][i]-1));const st=stats(a);a.hp=st.hp;a.cal=st.cal;return a}
 function fresh(){return initEconomy({v:1,chapter:0,phase:"town",huntMode:false,dialogue:null,party:[actor("basil")],reserve:[],bag:{ration:8},gold:100,stage:null,step:0,battle:null,checkpoint:null,log:["小松とトリコが出会う約1年前。バジルの美食屋としての冒険が始まる。"],quests:{active:false,done:0},seen:{},kills:{},course:{},flags:{},speed:1,special:null,freeRun:null,portRun:null})}
 const log=(s,m)=>{s.log.push(m);if(s.log.length>80)s.log.shift()};
 function markFood(s,id){const fresh=!foodDiscovered(s,id);s.seen??={};s.seen[id]=true;if(fresh)log(s,"NEW！ "+(foods[id]?.n||specialFoods[id]?.n||id)+" 初入手");return fresh}
 function add(s,id,n=1){if(n>0&&foods[id])markFood(s,id);s.bag[id]=(s.bag[id]||0)+n}
 function growth(a,fn){const old=stats(a);fn();const now=stats(a);if(a.hp>0)a.hp+=now.hp-old.hp;if(a.cal>0)a.cal+=now.cal-old.cal}
 function xp(s,a,n){const from=a.lv,before=stats(a);growth(a,()=>{a.xp+=n;while(a.xp>=need(a.lv)){a.xp-=need(a.lv);a.lv++}});sync(s,a);if(a.lv===from)return null;const after=stats(a),delta=Object.fromEntries(Object.keys(before).map(k=>[k,after[k]-before[k]])),gain={from,to:a.lv,delta};log(s,actors[a.id].n+" LEVEL UP！ Lv."+from+" → "+a.lv);if(s._roundGrowth){const old=s._roundGrowth[a.id];if(old){old.to=a.lv;for(const k of Object.keys(delta))old.delta[k]+=delta[k]}else s._roundGrowth[a.id]=copy(gain)}return gain}
 function harvest(id,freeBoss=false,r=Math.random){const base=yields[id]||[1,1],q=freeBoss===true||freeBoss==="fixed"||freeBoss==="repeat"?base.map(n=>Math.max(1,Math.round(n*.5))):base;return q[0]+Math.min(q[1]-q[0],Math.max(0,Math.floor(r()*(q[1]-q[0]+1))))}
 function components(id,cook=false){return cook?recipes[id]?.ingredients:foods[id]?{[id]:1}:null}
 function diners(s,ids){return s.party.filter(a=>ids.includes(a.id)&&a.id!=="terry")}
 function komatsuGrowth(s){if(!s)return 1;if(s.flags?.melkClear)return 2;if(s.flags?.centurySoupClear)return 1.75;return [1,1,1.1,1.25,1.4,1.5][diningClear(s)]||1}
 function komatsuRecipeUnlocked(s,id){if(Object.hasOwn(CHITEI.recipes,id)&&!s.flags?.chiteiClear)return false;const f=recipes[id];return !!(f&&!f.restaurantOnly&&s.chapter>=2&&(f.unlockClear??0)<=diningClear(s))}
 function komatsuFactor(s,id){const n=Math.round((recipes[id]?.factor||1)*komatsuGrowth(s)*1000)/1000;return s.flags?.centurySoupClear&&!s.flags?.melkClear?Math.min(2.4,n):n}
 function maxMeals(s,id,ids,cook=false){const parts=components(id,cook),selected=diners(s,ids),n=selected.length;if(!parts||!n||!cook&&rationInfo[id]&&selected.some(a=>!alive(a))||cook&&(s.phase!=="town"||!komatsuRecipeUnlocked(s,id)))return 0;return Math.max(0,Math.min(...Object.entries(parts).map(([k,v])=>Math.floor((s.bag[k]||0)/(v*n)))))}
 function firstFoodXp(id){const f=foods[id];return f?f.xp*(f.exactXp?1:2):0}
 function repeatFoodXp(id){return Math.floor(firstFoodXp(id)*.5)}
 function mealXp(a,id,n=1,cook=false,komatsuState=null){const parts=components(id,cook);if(!parts||n<=0)return 0;const fixed=cook&&recipes[id]?.menuXp;if(fixed){const weight=Object.keys(parts).reduce((v,k)=>v+firstFoodXp(k)*parts[k],0),fresh=Object.keys(parts).reduce((v,k)=>v+(a.eaten?.[k]>0?0:firstFoodXp(k)),0);return Math.floor(fixed.repeat*n+(fixed.first-fixed.repeat)*fresh/Math.max(1,weight)+1e-9)}return Math.floor(Object.entries(parts).reduce((sum,[k,v])=>{const count=n*v,first=a.eaten?.[k]>0?0:Math.min(1,count);return sum+firstFoodXp(k)*first+repeatFoodXp(k)*(count-first)},0)*(cook?(komatsuState&&!recipes[id].restaurantOnly?komatsuFactor(komatsuState,id):recipes[id].factor):1)+1e-9)}
 const addedGeneralAdaptations={"snake":{"basil":{"atk":0.03,"def":0.02},"coco":{"atk":0.03,"spd":0.03}},"butterMush":{"basil":{"cal":0.04}},"milkStalactite":{"basil":{"def":0.03,"cal":0.03}},"boar":{"toriko":{"hp":0.03,"atk":0.03}},"garara":{"toriko":{"hp":0.05,"atk":0.05}},"baconMeat":{"toriko":{"cal":0.05}},"truffleMoleMeat":{"toriko":{"atk":0.05,"hp":0.03},"zebra":{"atk":0.05,"def":0.03}},"herb":{"coco":{"cal":0.03}},"water":{"coco":{"hp":0.03,"cal":0.04}},"consommeGrass":{"coco":{"cal":0.05}},"squidTuna":{"coco":{"atk":0.04,"spd":0.03}},"fruit":{"sunny":{"spd":0.04}},"goldenMango":{"sunny":{"hp":0.05,"spd":0.06}},"honeyAlmond":{"sunny":{"def":0.03,"cal":0.04}},"caveMelon":{"sunny":{"spd":0.05}},"diamondSalt":{"sunny":{"def":0.06,"spd":0.05}},"tiger":{"zebra":{"hp":0.04,"atk":0.04}},"potatoRoot":{"zebra":{"hp":0.03}},"nutFat":{"zebra":{"cal":0.06}},"pepperMeat":{"zebra":{"atk":0.05}},"saltCrabMeat":{"zebra":{"def":0.05}}};
 for(const [id,entries] of Object.entries(addedGeneralAdaptations)){foods[id].compatible={...foods[id].compatible,...entries};}
 // Chapter adaptation balance: includes future Four Heavenly Kings, without changing join timing.
 const legacyAdaptations=Object.fromEntries(Object.entries(foods).map(([id,f])=>[id,copy(f.compatible||{})]));
 const chapterAdaptations={"rare":{"basil":["重要適合",{"atk":0.12,"cal":0.15}]},"amber":{"toriko":["重要適合",{"cal":0.15,"hp":0.12}],"zebra":["一般適合",{"cal":0.04}]},"water":{"coco":["重要適合",{"hp":0.08,"cal":0.1}]},"fruit":{"sunny":["重要適合",{"spd":0.1,"cal":0.07}]},"boar":{"zebra":["重要適合",{"hp":0.1,"def":0.1}]},"spice":{"sunny":["一般適合",{"spd":0.04}]},"fish":{"basil":["一般適合",{"spd":0.03,"cal":0.02}],"coco":["一般適合",{"spd":0.03}],"sunny":["一般適合",{"def":0.03}]},"broth":{"toriko":["一般適合",{"hp":0.03,"cal":0.03}],"zebra":["一般適合",{"hp":0.04}]},"goldenMango":{"basil":["重要適合",{"hp":0.12,"cal":0.15}]},"garara":{"toriko":["重要適合",{"hp":0.1,"atk":0.12}]},"tiger":{"toriko":["一般適合",{"atk":0.04}],"zebra":["重要適合",{"hp":0.1,"atk":0.12}]},"snake":{"zebra":["一般適合",{"atk":0.03,"def":0.02}]},"goldenTruffle":{"basil":["重要適合",{"atk":0.12,"spd":0.1,"cal":0.1}],"sunny":["一般適合",{"spd":0.05}]},"consommeGrass":{"coco":["重要適合",{"cal":0.13,"hp":0.08}]},"honeyAlmond":{"sunny":["重要適合",{"def":0.08,"cal":0.12}]},"nutFat":{"zebra":["重要適合",{"cal":0.15,"atk":0.08}]},"butterMush":{"coco":["一般適合",{"cal":0.04}]},"baconLeaf":{"coco":["一般適合",{"hp":0.03}]},"potatoRoot":{"sunny":["一般適合",{"hp":0.04}]},"diamondSalt":{"sunny":["重要適合",{"def":0.12,"spd":0.12}]},"saltCrabMeat":{"zebra":["重要適合",{"def":0.12,"hp":0.08}]},"milkStalactite":{"sunny":["一般適合",{"cal":0.04}]},"devilMeat":{"zebra":["一般適合",{"atk":0.05,"hp":0.04}]},"silver_melon":{"basil":["重要適合",{"hp":0.12,"spd":0.1,"cal":0.15}]},"eight_headed_snail":{"coco":["重要適合",{"atk":0.12,"spd":0.1,"cal":0.15}]},"zebra_kong_meat":{"toriko":["一般適合",{"atk":0.04,"hp":0.03}]},"heavycliff_meat":{"toriko":["一般適合",{"hp":0.05,"def":0.04}],"zebra":["一般適合",{"atk":0.05,"def":0.04}]},"swamp_lotus_root":{"coco":["一般適合",{"cal":0.04,"def":0.03}]},"megaoctopus_meat":{"coco":["一般適合",{"atk":0.04,"spd":0.04}]},"rock_cheese":{"sunny":["一般適合",{"def":0.04,"cal":0.04}]},"rubanda_meat":{"sunny":["一般適合",{"spd":0.05,"atk":0.03}]},"regal_mammoth_meat":{"zebra":["重要適合",{"hp":0.15,"atk":0.18,"def":0.1}]},"rock_drum_meat":{"zebra":["一般適合",{"hp":0.04,"def":0.05}]},"gang_hood_meat":{"zebra":["一般適合",{"atk":0.04,"spd":0.03}]},"obsaurus_meat":{"zebra":["一般適合",{"hp":0.05,"atk":0.05}]}};
 for(const [id,entries] of Object.entries(chapterAdaptations)){const f=foods[id];if(!f)throw Error("Unknown adaptation food: "+id);f.compatible??={};f.adaptType??={};for(const [a,[type,bonus]] of Object.entries(entries)){f.compatible[a]={...f.compatible[a],...bonus};f.adaptType[a]=type;}}
 function adaptationFactor(type,count){return count<=0?0:1+(type==="原作重要適合"?0:Math.max(0,Math.min(4,Math.floor(count)-1))*.05)}

 function revealedAdaptation(a,id){return a?.eaten?.[id]>0?adaptationType(id,a.id):"未判明"}
 function backfillAddedAdaptations(a){for(const [id,count] of Object.entries(a.eaten||{})){if(id==="jewel_meat"&&a.recoveredJewelEaten)continue;const b=foods[id]?.compatible?.[a.id];if(!b||count<=0)continue;a.adaptGrowth??={};a.adapted??=[];a.bonus??={};const factor=adaptationFactor(adaptationType(id,a.id),count),actual=a.adaptGrowth[id]??={};growth(a,()=>{for(const [k,v] of Object.entries(b)){const target=v*factor,delta=Math.max(0,target-(actual[k]||0));if(delta>1e-10){a.bonus[k]=(a.bonus[k]||0)+delta;actual[k]=target}}if(!a.adapted.includes(id))a.adapted.push(id)})}}
 function adaptationType(id,actorId){const f=foods[id];return f?.adaptType?.[actorId]||(f?.compatible?.[actorId]?(id==="rare"?"重要適合":"一般適合"):"非適合")}
 function adaptationGain(id,actorId,count,actor=null){if(actor?.adaptGrowth?.[id])return actor.adaptGrowth[id];const b=foods[id]?.compatible?.[actorId];if(!b)return {};const type=adaptationType(id,actorId),factor=adaptationFactor(type,count);return Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v*factor]))}
 function tasteRecoveredJewel(s,a,n){const id="jewel_meat",prev=a.eaten[id]||0,first=!a.recoveredJewelEaten,before=stats(a),keys=["hp","atk","def","spd","cal"],record={id,type:"再入手ジュエルミート",from:prev,to:prev+n,amount:n,gain:{},delta:{},total:{},limit:1};markFood(s,id);a.eaten[id]=prev+n;if(first){growth(a,()=>{a.recoveredJewelEaten=true;a.adaptGrowth??={};const actual=a.adaptGrowth[id]??={};for(const k of keys){record.gain[k]=.05;a.bonus[k]=(a.bonus[k]||0)+.05;actual[k]=(actual[k]||0)+.05}if(!a.adapted.includes(id))a.adapted.push(id)});log(s,actors[a.id].n+"：再入手ジュエルミート初食、全能力+5%（一度限り）")}const after=stats(a);record.delta=Object.fromEntries(keys.filter(k=>record.gain[k]).map(k=>[k,after[k]-before[k]]));record.total={...(a.adaptGrowth?.[id]||{})};return record}
 function taste(s,a,id,n){if(n<=0)return;if(id==="jewel_meat"&&s.flags?.regalClear)return tasteRecoveredJewel(s,a,n);const f=foods[id],prev=a.eaten[id]||0,first=!prev; markFood(s,id);a.eaten[id]=prev+n;if(first)log(s,actors[a.id].n+"：初めての"+f.n+"。"+f.desc);const b=f.compatible?.[a.id],type=adaptationType(id,a.id),record={id,type,from:prev,to:prev+n,amount:n,gain:{},delta:{},total:{},limit:type==="原作重要適合"?1:5};if(!b)return record;const before=stats(a),factor=adaptationFactor(type,prev+n)-adaptationFactor(type,prev);if(factor){growth(a,()=>{a.adaptGrowth??={};const actual=a.adaptGrowth[id]??={};for(const k in b){const gain=b[k]*factor;record.gain[k]=gain;a.bonus[k]=(a.bonus[k]||0)+gain;actual[k]=(actual[k]||0)+gain}if(!a.adapted.includes(id))a.adapted.push(id)});log(s,actors[a.id].n+"："+type+" "+f.n+(first?"（初回）":"（追加成長）"))}const after=stats(a);record.delta=Object.fromEntries(Object.keys(record.gain).map(k=>[k,after[k]-before[k]]));record.total={...adaptationGain(id,a.id,a.eaten[id],a)};return record}
 function feed(s,a,id,n=1,cook=false,rec=false,share=true,komatsu=false){const before={lv:a.lv,hp:a.hp,cal:a.cal,xp:a.xp},first=Object.keys(components(id,cook)).filter(k=>!a.eaten[k]),adapted=a.adapted.slice(),newFoods=Object.keys(components(id,cook)).filter(k=>!foodDiscovered(s,k)),exp=mealXp(a,id,n,cook,komatsu?s:null),levelGain=xp(s,a,exp);if(share)for(const p of allJoined(s))if(p.id!==a.id)xp(s,p,exp);const intake=Object.entries(components(id,cook)).map(([k,v])=>taste(s,a,k,n*v)).filter(Boolean);if(s._roundIntake)(s._roundIntake[a.id]??=[]).push(...intake);let hp=0,cal=0;if(!cook&&id==="jewel_meat"&&s.flags?.regalClear){const st=stats(a);hp=st.hp-a.hp;cal=st.cal-a.cal;a.hp=st.hp;a.cal=st.cal}else if(rec&&a.hp>0&&a.cal>0){const st=stats(a),oldHp=a.hp,oldCal=a.cal;const rr=!cook&&rationInfo[id]?.rate;a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*(rr||.18)*n));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*(rr||.2)*n));hp=a.hp-oldHp;cal=a.cal-oldCal}return {id:a.id,before,lv:a.lv,xp:a.xp,need:need(a.lv),exp,hp,cal,first,newFoods,levelGain,intake,adapted:a.adapted.filter(k=>!adapted.includes(k))}}
 function eatMeals(s,id,ids,n=1,cook=false){if(!["town","explore"].includes(s.phase)||!Array.isArray(ids)||!Number.isSafeInteger(n)||n<1||n>maxMeals(s,id,ids,cook))return null;const a=diners(s,ids),parts=components(id,cook);for(const [k,v] of Object.entries(parts))s.bag[k]-=v*n*a.length;if(cook){s.cooked??={};s.cooked[id]=(s.cooked[id]||0)+n*a.length}const results=groupFeed(s,a,id,n,cook,true,cook);log(s,(cook?recipes[id].n:foods[id].n)+"を"+a.length+"人で"+n+"食ずつ食べた。");return {id,n,cook,results}}
 function meal(s,id,rec=false){return groupFeed(s,companions(s),id,1,false,rec)}
 function groupFeed(s,people,id,n=1,cook=false,rec=false,komatsu=false){people=people.filter(a=>a.id!=="terry");if(!people.length||n<=0)return [];const out=people.map(a=>feed(s,a,id,n,cook,rec,false,komatsu)),common=Math.max(...out.map(z=>z.exp));for(const a of allJoined(s)){const row=out.find(z=>z.id===a.id),extra=common-(row?.exp||0);if(extra>0){const gain=xp(s,a,extra);if(row){row.exp=common;row.lv=a.lv;row.xp=a.xp;row.need=need(a.lv);row.levelGain=gain||row.levelGain}}}if(s.flags.bbCornEaten){const t=s.party.find(a=>a.id==="terry");if(t&&rec&&alive(t)){const st=stats(t);t.hp=Math.min(st.hp,t.hp+Math.ceil(st.hp*.18*n));t.cal=Math.min(st.cal,t.cal+Math.ceil(st.cal*.2*n));log(s,"テリーはBBコーンを食べた。")}}return out}
 function recover(s){for(const a of s.party){const st=stats(a),ko=a.hp<=0||a.cal<=0,b=courseBonus(a),h=Math.ceil(st.hp*(.1+(b.heal||0))),cal=Math.ceil(st.cal*(.1+(b.refuel||0)));a.hp=ko?Math.ceil(st.hp*.1):Math.min(st.hp,a.hp+h);a.cal=ko?Math.ceil(st.cal*.1):Math.min(st.cal,a.cal+cal)}}
 function fullRecover(s){for(const a of allJoined(s)){const st=stats(a);a.hp=st.hp;a.cal=st.cal}log(s,"町で休息。全員のHP・カロリーが全回復した。")}
 function snapshot(s){const p=copy(s);p.checkpoint=null;p.battle=null;p.dialogue=null;delete p.chainRetry;return p}
 function beginStoryChain(s,id,route,state=snapshot(s)){if(s.chainRetry?.id===id)return;delete state.chainRetry;delete state.retryEncounter;delete state.victory;delete state._roundGrowth;delete state._roundMealExp;delete state._roundIntake;state.dialogue=null;state.battle=null;s.chainRetry={id,route,state}}
 function endStoryChain(s,id){if(s.chainRetry?.id===id)delete s.chainRetry}
 function retryStep(s,route,at){
 const fixed={rGidoFight:15,rSedoll:10,rRozma:8,rStar:8,rFinal:8,rainbowBoss:7,c5Goblin:8,c5Grin:15,fuguBoss:11,boar:stages.intro.steps,garara:stages.baron2.steps,rRock:6,rHigh:15};
 const target=Number.isInteger(route?.step)?route.step:Number.isInteger(at)?at:fixed[route?.scene]??s.step;
 return Math.max(1,s.story?Math.min(stages[s.stage]?.steps||Math.max(1,target),target):target);
 }
 function ch6SoloRetryActor(route){
 if(!route)return null;
 if(["basil1","basil2","basil3","razuro"].includes(route.ch6Fight)||["c6S10_2","c6S12_1","c6S13_1"].includes(route.scene))return "basil";
 if(["tommy1","tommyInsects2","tommy2","tommy3"].includes(route.ch6Fight)||["c6S16_1","c6S16_2","c6S16_3"].includes(route.scene))return "toriko";
 return null;
 }
 function retryExploreRoster(stage,route,portRun){
 if(stage==="iceMountain"&&ch6SoloRetryActor(route))return ["basil","toriko"];
 if(stage==="regalDeep"&&route?.scene==="rFinal")return ["basil","toriko"];
 if(portRun?.id==="kyobaku"&&["pKyobakuMeet","pKyobakuDuel"].includes(route?.scene))return ["basil","toriko","terry"];
 return null;
 }
 function repairRetryParty(s){
 const people=allJoined(s),has=ids=>ids&&ids.every(id=>people.some(a=>a.id===id));
 if(s.phase==="explore"&&!s.battle&&!s.dialogue){
 const ids=retryExploreRoster(s.stage,s.retryEncounter||s.storyReplay?.route,s.portRun);
 if(has(ids)&&s.party.map(a=>a.id).join(",")!==ids.join(","))ch5Party(s,ids);
 }
 const pause=s.storyPause,ids=pause&&retryExploreRoster(pause.stage,pause.route,null);
 if(has(ids)){pause.party=ids.slice();pause.reserve=people.filter(a=>!ids.includes(a.id)).map(a=>({id:a.id,away:true}));}
 }
 function repairBasilChainIntro(s){
 const normalize=route=>{if(route?.scene==="c6S12_1")route.scene="c6S10_2";};
 for(const route of [s.retryEncounter,s.storyReplay?.route,s.storyPause?.route,s.chainRetry?.route,s.storyPause?.chainRetry?.route,s.ch6RetryChoice?.chain?.route,s.ch6RetryChoice?.local?.route])normalize(route);
 // An old whole-chain retry already opened the one-line insect scene instead of the conversation.
 // Do not rewind a normal first visit or the new replay that has already shown the conversation.
 if(s.story&&s.stage==="iceMountain"&&s.phase==="explore"&&!s.battle&&!s.victory&&!s.chainRetry&&!s.ch6BasilIntroReplay&&s.dialogue?.id==="c6S12_1"&&s.log?.some(l=>l.startsWith("ボス戦前に戻る：連戦開始前")||l.startsWith("ボス戦をやり直す：連戦開始前")||l.startsWith("連戦敗北：連戦開始前"))){
 s.ch6BasilIntroReplay=true;openDialogue(s,"c6S10_2");
 }
 }
 function repairRazuroRetry(s){
 // A completed Razuro intro, with no Razuro victory, cannot lead back to earlier scripted insects.
 if(!s.story||s.stage!=="iceMountain"||s.victory||s.dialogue||s.ch6RetryChoice||!s.flags?.dialogue_c6S13_1||s.flags.dialogue_c6S14_1||s.kills?.razuro)return;
 const route=s.retryEncounter||s.storyReplay?.route;
 if(route?.scene==="c6S13_1")return;
 // Do not interfere with an intentional whole-chain restart or normal hunting.
 if(["c6S10_2","c6S12_1"].includes(route?.scene)&&!s.chainRetry)return;
 if(s.phase==="battle"){
  if(s.battle?.nearbyHunt||!["pairInsects","basil1","basil2","basil3"].includes(s.ch6Fight)||!s.battle?.localRetry?.state)return;
  restoreLocalRetry(s,s.battle.localRetry,s.chainRetry);
 }else if(s.phase!=="explore"||s.battle||s.step<9)return;
 if(s.storyReplay?.route)delete s.storyReplay.route;
 prepareRetryRoute(s,{scene:"c6S13_1",ch6Fight:"razuro",step:10},10);
 s.huntMode=false;
 log(s,"ラズロ戦の再戦地点を復元した。獲得済みの成長・報酬は維持。");
 }
 function restoreStoryBossRetryScene(s,route){
 if(!s.story||!route||route.scene||!route.boss||!route.ids?.length)return route;
 const byStage={intro:["boar","boar"],baron2:["garara","garara"],fuguCave:["devilSerpent","fuguBoss"],colosseum:["regalGT","regalAttack"],regalBlack:["rockDrum","rRock"],regalWhite:["heavycliff","rHigh"]};
 const pair=byStage[s.stage];if(pair&&route.ids.every(id=>id===pair[0]))return {...route,scene:pair[1]};
 return route;
 }
 function prepareRetryRoute(s,route,at,context){
 if(!route){s.retryEncounter=null;return;}
 const next=restoreStoryBossRetryScene(s,copy(route));
 if(next.scene==="c6S12_1")next.scene="c6S10_2";
 if(next.scene==="rFinal"&&s.stage==="regalSolo"){s.stage="regalDeep";s.step=8;}
 next.step=retryStep(s,next,at);
 if(context?.ch6Fight)next.ch6Fight=context.ch6Fight;
 if(context?.ch6TommyDamage!==undefined)next.ch6TommyDamage=context.ch6TommyDamage;
 s.step=Math.max(0,next.step-1);s.retryEncounter=next;
 delete s.ch6Fight;delete s.ch6TommyDamage;
 repairRetryParty(s);
 }
 function restoreStoryChain(s,chain,legacy=false){
 const cp=s.checkpoint,old=copy(chain.state);Object.assign(s,old);
 delete s.ch6Fight;delete s.ch6TommyDamage;delete s._roundGrowth;delete s._roundMealExp;delete s._roundIntake;delete s.chainRetry;delete s.ch6RetryChoice;delete s.retryingFinal;
 s.checkpoint=old.phase==="town"?null:cp;s.battle=null;s.dialogue=null;s.victory=null;s.rareFound=null;s.lastFind=null;s.huntMode=false;
 if(old.phase==="town"){s.phase="town";s.retryEncounter=null;}else{s.phase="explore";prepareRetryRoute(s,chain.route,chain.id==="rainbow"?7:undefined);}
 if(s.retryEncounter?.scene==="rStar"){resetPrematureJewel(s);delete s.flags.auto_toriko;}
 if(legacy)for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal;}
 log(s,legacy?"連戦敗北：旧セーブの準備地点へ戻った。戦闘開始時の値がないためHP・CALを回復した。":"ボス戦前に戻る：連戦開始前のHP・CAL・経験値・食材を復元した。準備してから進める。");return true;
 }
 function restoreLocalRetry(s,retry,chain,nearby=false,direct=false){
 if(!retry?.state)return false;
 const cp=s.checkpoint,old=copy(retry.state);Object.assign(s,old);
 if(!old.ch6Fight)delete s.ch6Fight;if(old.ch6TommyDamage===undefined)delete s.ch6TommyDamage;
 delete s.ch6RetryChoice;delete s._roundGrowth;delete s._roundMealExp;delete s._roundIntake;delete s.retryingFinal;
 if(chain)s.chainRetry=copy(chain);else delete s.chainRetry;
 s.checkpoint=cp;s.battle=null;s.dialogue=null;s.victory=null;s.rareFound=null;s.lastFind=null;s.phase="explore";s.huntMode=false;
 if(retry.route){prepareRetryRoute(s,retry.route,retry.at,old);}else{s.retryEncounter=old.retryEncounter||null;if(nearby){delete s.ch6Fight;delete s.ch6TommyDamage;}}
 repairRetryParty(s);log(s,direct?"戦いをやり直す：敗北した戦闘の開始時のHP・CAL・経験値・食材を復元した。":"戦闘直前のマスに戻った。戦闘開始時のHP・CAL・経験値・食材を復元した。");return true;
 }
 function selectCh6Retry(s,choice){
 const pending=s.ch6RetryChoice;if(!pending||s.phase!=="explore"||!["local","first"].includes(choice))return false;
 if(choice==="first")return restoreStoryChain(s,pending.chain);
 if(!pending.local?.route||!restoreLocalRetry(s,pending.local,pending.chain,false,true))return false;
 // Resume the saved encounter immediately, without exposing the exploration menu.
 forwardStep(s);return true;
 }
 function retryStoryChain(s,b){
 if(b.nearbyHunt)return false;
 if(s.chainRetry?.state){
 const chain=s.chainRetry,key=s.ch6Fight,id=b.foes[0]?.id;
 const inChain=chain.id==="ch6Tommy"?["tommy1","tommyInsects2","tommy2","tommy3"].includes(key):chain.id==="ch6Basil"?["basil1","basil2","basil3","razuro"].includes(key):chain.id==="rainbow"?b.boss&&["trollKong","silverback"].includes(id):chain.id==="starjun"?id==="starjun":chain.id==="colosseum"?b.boss&&["gauchi","regalGT"].includes(id):false;
 if(!inChain)return false;
 const later=chain.id==="ch6Tommy"?["tommyInsects2","tommy2","tommy3"].includes(key):chain.id==="ch6Basil"?["basil2","basil3","razuro"].includes(key):chain.id==="rainbow"?id==="silverback":chain.id==="starjun"?b.starPhase===3:chain.id==="colosseum"?id==="regalGT":false;
 if(later&&b.localRetry?.state&&b.localRetry?.route){
 const pending={key,chain:copy(chain),local:copy(b.localRetry)};
 s.phase="explore";s.battle=null;s.dialogue=null;s.victory=null;s.huntMode=false;s.ch6RetryChoice=pending;return true;
 }
 return restoreStoryChain(s,chain);
 }

 // Compatibility for saves made before the chain checkpoint existed.
 if(s.story&&b.foes[0]?.id==="starjun"&&b.starPhase===3){const old=copy(b.localRetry?.state||snapshot(s));const people=allJoined(old);old.party=["basil","toriko"].map(id=>people.find(a=>a.id===id)).filter(Boolean);old.reserve=people.filter(a=>!old.party.includes(a));for(const a of old.party)delete a.away;for(const a of old.reserve)a.away=true;old.stage="regalDeep";old.step=8;old.phase="explore";old.story=true;for(const k of ["starHp","starFinalStart","starAutoDefeat","dialogue_rAutoTalk","dialogue_rArm"])delete old.flags[k];return restoreStoryChain(s,{state:old,route:{scene:"rStar"}},true)}
 if(s.story&&s.stage==="colosseum"&&s.checkpoint?.phase==="town")return restoreStoryChain(s,{state:s.checkpoint,route:null});
 return false
 }
 function nearbyHuntPool(s){return (stages[s.stage]?.pool||[]).filter(([id,w])=>w>0&&enemies[id]&&!enemies[id].machine&&id!==freeBossId(s.stage))}
 function canNearbyHunt(s){return s.phase==="explore"&&!s.dialogue&&!s.victory&&!s.special&&s.party.some(alive)&&nearbyHuntPool(s).length>0}
 function nearbyHunt(s,r=Math.random){repairRazuroRetry(s);if(!canNearbyHunt(s))return false;const retry=!s.special?snapshot(s):null,pending=s.retryEncounter?copy(s.retryEncounter):null;s.rareFound=null;s.lastFind=null;randomEvent(s,r,true);if(pending)s.retryEncounter=pending;if(s.battle){s.battle.nearbyHunt=true;if(retry)s.battle.localRetry={state:retry,route:null};}return true}
 function retryLocalBattle(s,b){return restoreLocalRetry(s,b.localRetry,s.chainRetry,!!b.nearbyHunt)}
 function retryLegacyStory(s,b){if(!s.story||s.special||s.stage==="regalSolo")return false;const stage=stages[s.stage];if(!stage)return false;const step=s.step;const forced=b.boss||s.stage==="regalWhite"&&step===6&&b.foes[0]?.id==="rubanda";s.battle=null;s.dialogue=null;s.victory=null;s.phase="explore";s.rareFound=null;s.lastFind=null;if(forced)s.retryEncounter={ids:b.foes.map(e=>e.id),boss:b.boss,extra:{localRetry:!b.boss}};else if(!b.nearbyHunt)s.step=Math.max(0,step-1);for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal}log(s,"敗北：直前の探索地点へ戻った。旧セーブのため戦闘中の消費分は復元できない。");return true}
 function retryLegacySolo(s,b){const id=b.foes[0]?.id;if(!s.story||s.stage!=="regalSolo"||!["gido","rozma"].includes(id))return false;const people=allJoined(s),ids=id==="gido"?["basil","toriko","sunny","coco"]:["basil","toriko"];s.party=ids.map(k=>people.find(a=>a.id===k)).filter(Boolean);s.reserve=people.filter(a=>!s.party.includes(a));for(const a of s.party)delete a.away;for(const a of s.reserve)a.away=true;s.stage=id==="gido"?"regalWhite":"regalDeep";s.step=id==="gido"?15:7;s.phase="explore";s.battle=null;s.dialogue=null;s.victory=null;s.retryEncounter={scene:id==="gido"?"rGidoFight":"rRozma"};if(id==="rozma")delete s.flags.heatFreeze;for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal}log(s,"敗北：直前の準備地点へ戻った。旧セーブのため戦闘中の消費分は復元できない。");return true}
 function retrySunnyPreparation(s,b){if(!s.story||!(b.sunnyPreparationRetry||s.stage==="regalSolo"&&b.foes[0]?.id==="sedoll"))return false;const retry=b.sunnyPreparationRetry,cp=s.checkpoint;if(retry){Object.assign(s,copy(retry));s.checkpoint=cp;}else{const people=allJoined(s);s.party=["basil","toriko","sunny"].map(id=>people.find(a=>a.id===id)).filter(Boolean);s.reserve=people.filter(a=>!s.party.includes(a));for(const a of s.party)delete a.away;}
 s.stage="regalInside";s.phase="explore";s.story=true;s.step=b.sunnyPreparationRetry&&!b.boss?Math.max(0,Math.min(9,s.step)):9;s.battle=null;s.dialogue=null;s.victory=null;s.rareFound=null;s.lastFind=null;for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal;}log(s,"敗北：セドル戦の準備地点に戻った。HP・カロリーを回復し、狩りで強化して再挑戦できる。");return true}

 function enter(s,id,story){if(s.victory||s.dialogue||s.phase!=="town"||!stages[id]||!story&&!freeStages(s).includes(id))return;initEconomy(s);closeSetsuno(s);delete s.retryEncounter;s.huntMode=false;s.rareFound=null;s.lastFind=null;s.checkpoint=snapshot(s);s.stage=id;s.step=0;s.story=story;s.freeRun=story?null:{bossDone:false,bossWins:0};s.phase="explore";log(s,stages[id].n+"へ出発")}
 function encounter(stage,r=Math.random,pool=stages[stage].pool){
 const regal=!!REGAL_CHAPTER.gather[stage],inside=stage==="regalInside"||stage==="regalDeep",white=stage==="regalWhite";
 const count=regal?weighted(inside?[[1,70],[2,25],[3,5]]:white?[[1,65],[2,30],[3,5]]:[[1,50],[2,35],[3,15]],r):["biotope8","fuguCave"].includes(stage)?weighted([[1,40],[2,40],[3,20]],r):1+rnd(3,r);
 let ids=Array.from({length:count},()=>weighted(pool,r));
 if(regal){if(ids.includes("crocShark")&&inside)ids=["crocShark"];else if(ids.includes("rubanda")&&white)ids=["rubanda"];else if(ids.some(x=>["rockDrum","rubanda","heavycliff"].includes(x)))ids=ids.slice(0,2);}
 return ids
 }
 function battle(s,ids,boss=false,extra={}){const {retryState,retryScene,localRetry:forceRetry,...battleExtra}=extra;let retry=null;if(!s.special&&(!ids.includes("starjun")||retryScene==="rFinal")){const state=retryState||snapshot(s);delete state.victory;delete state._roundGrowth;delete state._roundMealExp;delete state._roundIntake;delete state.retryEncounter;state.phase="explore";const at=s.stage===state.stage?Math.max(1,s.step):Math.max(1,state.step+1);retry={state,at,route:retryScene?{scene:retryScene}:boss||forceRetry?{ids:[...ids],boss,extra:{...battleExtra,localRetry:forceRetry}}:null}}s.phase="battle";s.battle={boss,round:1,foes:ids.slice(0,3).map((id,i)=>{const e={id,key:i,variant:extra.variant||null,freeBoss:extra.freeBoss||null,portRepeat:!!extra.portRepeat,portRandom:!!extra.portRandom,shellOpen:false,portHeat:0,bossBalance20261208:true,hp:0,history:[],hpVersion:2,foodBalance:true,balance20261207:true};e.hp=foeData(e).hp;return e}),orders:{},auto:{},questFinal:!!extra.questFinal,freeBoss:extra.freeBoss||null};if(retry)s.battle.localRetry=retry;log(s,s.battle.foes.map(e=>foeData(e).n).join("、")+" が現れた！")}
 function randomEvent(s,r=Math.random,nearby=false){if(ch6Random(s,r,nearby))return;if(s.portRun&&SHIONARI.stages[s.stage])return portRandom(s,r,nearby);if(s.stage==="wooJungle"){const p=r(),free=!nearby&&isFreeExplore(s);if(free&&p>=.63&&p<.65){battle(s,["goblinplant"],true,{freeBoss:"repeat"});return}if(p<.65){battle(s,encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool));return}if(p<.99){const f=weighted(CH5.gather,r),[lo,hi]=CH5.gatherYields[f];s.lastFind=collectFood(s,f,randomInt(lo,hi,r));return}const f=CH5.rare[rnd(CH5.rare.length,r)];s.lastFind=collectFood(s,f,1,true);s.rareFound=f;return}if(REGAL_CHAPTER.gather[s.stage])return regalRandom(s,r,nearby);const p=r(),repeat=!nearby&&isFreeExplore(s)&&s.freeRun?.bossDone&&freeBossId(s.stage);if(repeat&&p>=.58&&p<.60){battle(s,[repeat],true,{freeBoss:"repeat"});return}if(p<.60)battle(s,encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool));else if(p<.85){const f=weighted(gatherPool(s.stage),r);s.lastFind=collectFood(s,f,2);log(s,foods[f].n+"を2個入手")}else if(p<.86){const f=s.stage==="fuguCave"?"diamondSalt":s.stage==="biotope8"?"goldenTruffle":s.stage.startsWith("baron")?"goldenMango":weighted([["rare",40],["spice",35],["amber",25]],r);s.lastFind=collectFood(s,f,1,true);s.rareFound=f;log(s,"レア食材発見！！ "+foods[f].n+" を1個入手！")}else if(p<.93)battle(s,encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool));else{const f=weighted(gatherPool(s.stage),r);s.lastFind=collectFood(s,f,2);log(s,foods[f].n+"を2個入手")}}
 // Keep this predicate aligned with the deterministic boss gates in forward / regalForward.
 function nextStepHasBoss(s){if(s.phase!=="explore"||s.dialogue||s.victory)return false;if(s.story&&s.storyReplay?.stage===s.stage&&s.storyReplay.route&&s.step+1>=s.storyReplay.target)return true;const st=stages[s.stage];if(!st)return false;if(s.retryEncounter)return true;
 if(s.portRun?.id==="kyobaku"&&s.portRun.first&&!s.portRun.gtDone&&s.stage==="kyobakuIsland"&&s.step===12)return true;if(s.portRun)return !!st.boss&&!s.portRun.bossDone&&s.step>=st.bossStep-1;
 if(s.special)return s.step>=s.special.distance&&s.special.type!=="specialFood";
 if(isFreeExplore(s))return !!freeBossId(s.stage)&&!s.freeRun?.bossDone&&s.step+1>=(st.bossStep||st.steps);
 if(s.story){
  if(s.stage==="iceField")return s.step+1===6&&!seenDialogue(s,"c6S08_2");if(s.stage==="iceMountain")return s.step+1>=10;if(s.stage==="wooJungle")return s.step+1===8&&!s.flags.dialogue_c5GoblinFinish||s.step+1>=15;
  if(s.stage==="regalBlack")return s.step+1>=6;
  if(s.stage==="regalWhite")return s.step+1===6&&!(s.storyReplay?.stage===s.stage&&s.storyReplay.passed>=6)||s.step+1>=15;
  if(s.stage==="regalInside")return s.step+1>=10;
  if(s.stage==="regalDeep")return s.step+1>=8;
  if(s.stage.startsWith("regal"))return false;
  if(s.stage==="fuguCave")return s.step+1===11&&!s.flags.devilDefeated;
  if(s.stage==="biotope8"&&s.chapter===3)return s.step>=6&&seenDialogue(s,"rainbowKnock");
  if(s.stage==="baron1"&&s.chapter===2&&((s.step>=1&&!seenDialogue(s,"trouble"))||(s.step>=2&&!seenDialogue(s,"leech"))))return false;
  if(s.stage==="baron2"&&s.chapter===2&&!seenDialogue(s,"camp"))return false;
 }
 return !!st.boss&&s.step>=st.steps;
 }
 function forward(s,r=Math.random){
 repairBasilChainIntro(s);repairRazuroRetry(s);
 if(s.phase!=="explore"||s.dialogue||s.victory)return;
 const before=!s.special?snapshot(s):null,route=s.retryEncounter;
 if(s.portRun&&!route)portForward(s,r);else forwardStep(s,r);
 if(before&&s.phase==="battle"&&s.battle?.localRetry&&before.stage===s.stage){
  const b=s.battle,retry=b.localRetry;
  if(!b.boss&&!route&&!retry.route){retry.state=before;}
  else if(s.step!==before.step&&!retry.route?.scene){retry.state.step=before.step;if(retry.route)retry.route.step=s.step;}
 }
 }
 function forwardStep(s,r=Math.random){if(s.phase!=="explore"||s.dialogue||s.victory)return;s.rareFound=null;s.lastFind=null;const st=stages[s.stage];if(s.storyReplay&&s.storyReplay.stage!==s.stage)delete s.storyReplay;const replay=s.story&&s.storyReplay;if(replay?.route&&s.step+1>=replay.target&&!s.retryEncounter){s.step=replay.target;s.retryEncounter=replay.route;delete replay.route;delete replay.target;}if(s.retryEncounter){const route=restoreStoryBossRetryScene(s,s.retryEncounter);delete s.retryEncounter;if(Number.isInteger(route.step))s.step=route.step;if(route.ch6Fight)s.ch6Fight=route.ch6Fight;if(route.ch6TommyDamage!==undefined)s.ch6TommyDamage=route.ch6TommyDamage;if(route.scene){if(route.scene==="rFinal")s.retryingFinal=true;if(route.scene==="c6S10_2")s.ch6BasilIntroReplay=true;openDialogue(s,route.scene);}else{const solo=ch6SoloRetryActor(route);if(solo)ch5Party(s,[solo]);battle(s,route.ids,route.boss,route.extra||{});}return}if(s.special){if(s.step>=s.special.distance){startSpecialFinal(s);return}s.step++;randomEvent(s,r);return}if(isFreeExplore(s)){s.freeRun??={bossDone:false,bossWins:0};if(["iceParasite","iceHelboros"].includes(s.stage)&&s.freeRun.bossDone){returnTown(s,true);return}const boss=freeBossId(s.stage);if(boss&&!s.freeRun.bossDone&&s.step>=(st.bossStep||st.steps)){battle(s,[boss],true,{freeBoss:"fixed"});return}s.step++;if(boss&&!s.freeRun.bossDone&&s.step===(st.bossStep||st.steps)){battle(s,[boss],true,{freeBoss:"fixed"});return}randomEvent(s,r);return}if(ch6.forward(s,r,randomEvent))return;if(s.story&&s.stage==="wooJungle"){if(s.step>=15){openDialogue(s,s.flags.bbCornEaten?"c5Grin":"c5Corn");return} s.step++;if(s.step===8&&!s.flags.dialogue_c5GoblinFinish){openDialogue(s,"c5Goblin");return}if(s.step===15){openDialogue(s,s.flags.bbCornEaten?"c5Grin":"c5Corn");return}randomEvent(s,r);return}if(s.story&&s.stage.startsWith("regal")){regalForward(s,r);return}if(s.stage==="fuguCave"&&s.story){s.step++;if(s.step===7&&!s.flags.dialogue_fuguKidnap){openDialogue(s,"fuguKidnap");return}if(s.step===11&&!s.flags.devilDefeated){openDialogue(s,"fuguBoss");return}if(s.step>=12){s.step=12;openDialogue(s,"fuguReunion");return}randomEvent(s,r);return}if(s.stage==="biotope8"){if(s.story&&s.chapter===3){if(s.step>=5&&!seenDialogue(s,"rainbowKnock")){s.step=6;openDialogue(s,"rainbowKnock");return}if(s.step>=6){s.step=7;openDialogue(s,"rainbowBoss");return}}else if(s.step>=8){returnTown(s,true);return}}if(s.story&&s.chapter===2){if(s.stage==="baron1"&&s.step>=1&&!seenDialogue(s,"trouble")){openDialogue(s,"trouble");return}if(s.stage==="baron1"&&s.step>=2&&!seenDialogue(s,"leech")){openDialogue(s,"leech");return}if(s.stage==="baron2"&&!seenDialogue(s,"camp")){openDialogue(s,"camp");return}}if(s.step>=st.steps){if(st.boss){const scene=s.story&&s.chapter===0&&s.stage==="intro"?"boar":s.story&&s.chapter===2&&s.stage==="baron2"?"garara":null;if(scene&&!seenDialogue(s,scene)){openDialogue(s,scene);return}battle(s,[st.boss],true);return}if(st.next&&s.story){log(s,st.event);s.stage=st.next;s.step=0;return}returnTown(s,true);return}s.step++;randomEvent(s,r)}

 const alive=a=>a.hp>0&&a.cal>0;
 const damage=(atk,m,def,guard=false,r=Math.random,power=1)=>Math.max(1,Math.round((atk*m-def)*(.95+.1*r())*(guard?.5:1)*power*Math.max(0,1-Math.log10(Math.max(1,def))/100)));
 function available(s,a){sync(s,a);const canAuto=s.phase==="battle"&&a.hp>0&&s.flags?.["auto_"+a.id]&&!s.battle?.auto?.[a.id]&&a.cal<=Math.floor(stats(a).cal*.1);if(s.story&&s.ch6Fight==="tommy3")return ["attack","guard",...(canAuto?["autophagy"]:[]),"eat",...Object.keys(rationSkills).filter(k=>k!=="eat"&&s.bag[rationSkills[k]]>0)];if(a.id==="toriko"&&s.battle?.nailCharge)return ["nail5"];return ["attack","guard",...(canAuto?["autophagy"]:[]),...(a.id!=="terry"&&(s.battle&&s.battle.foes.some(e=>knockAllowed(s,e))||s.phase!=="battle")?["knock"]:[]),"eat",...Object.keys(rationSkills).filter(k=>k!=="eat"&&s.bag[rationSkills[k]]>0),...(family[a.id]||[]).filter(f=>learned(s,a,f).length).map(f=>a.selected[f])]}
 function auto(s,a,manual=false){if(a.hp<=0||(!manual&&a.cal>0)||manual&&a.cal>Math.floor(stats(a).cal*.1))return;const b=s.battle;b.auto??={};if(s.flags?.["auto_"+a.id]&&!b.auto[a.id]){a.hp=Math.max(a.hp,Math.ceil(stats(a).hp*.5));a.cal=stats(a).cal;b.auto[a.id]={end:b.round+4,used:true};const message=actors[a.id].n+"：オートファジー発動！ "+autoBuffText()+"（5ラウンド）／HP50%以上・CAL全回復";log(s,message);return true}else log(s,actors[a.id].n+"はカロリー切れで戦闘不能")}
 function combo(s,plan){const a=plan.find(p=>p.a.id==="basil"&&skills[p.o.skill]?.family==="heat"),b=plan.find(p=>p.a.id==="toriko"&&skills[p.o.skill]?.family==="nail");return a&&b?{name:"灼熱釘パンチ",ids:[a.a.id,b.a.id],factor:1.25}:null}
 function enemyChoice(s,e,r,moveOnly=false){const d=foeData(e),living=s.party.filter(alive);let moves=d.ai.map(z=>[z,z[2]]);if(e.id==="starjun"&&s.story&&s.battle.starPhase===3)moves=moves.filter(([z])=>z[0]!=="ミキサーパンチ");if(e.id==="garara"&&e.hp<d.hp*.35)moves=moves.map(([z,w])=>[z,z[0]==="強い噛みつき"?w*2:w]);if(e.id==="snake"&&living.length===1)moves=moves.filter(([z])=>z[3]!=="all");if(e.id==="boar"&&e.charge){e.charge=false;return {move:["岩殻突進",1.65,1],targets:[living[rnd(living.length,r)]]}}if(e.id==="boar"&&e.hp<d.hp*.55&&!e.history.includes("溜め")&&r()<.25){e.charge=true;e.history.push("溜め");return {charge:true}}
 const move=weighted(moves,r);e.history.push(move[0]);return moveOnly?{move}:enemyTargets(s,e,move,r)}
 function enemyTargets(s,e,move,r){const living=s.party.filter(alive);let target=living[rnd(living.length,r)];if(e.id==="tiger"&&living.length>1&&r()<.55)target=living.slice().sort((a,b)=>a.hp/stats(a).hp-b.hp/stats(b).hp)[0];return {move,targets:move[3]==="all"?living:[target]}}

  function victoryResult(s,b,total){const captured={};for(const e of b.foes)if(e.captured){const n=foeData(e).n;captured[n]=(captured[n]||0)+1}return {version:1,battleExp:total,actors:allJoined(s).map(a=>({id:a.id,lvBefore:s._roundGrowth?.[a.id]?.from??a.lv,battleExp:total,mealExp:s._roundMealExp?.[a.id]||0,adapted:[]})),food:[],captured:Object.entries(captured).map(([name,n])=>({name,n})),goldBefore:s.gold,gold:0,sales:[],noRecovery:false,nextLabel:"次へ"}}
 function saveVictoryResult(s,result){for(const row of result.actors){const a=allJoined(s).find(x=>x.id===row.id);row.lvAfter=a.lv;row.xp=a.xp;row.need=need(a.lv);row.levelGain=row.levelGain||s._roundGrowth?.[a.id]||null;row.intake=row.intake||s._roundIntake?.[a.id]||[]}result.gold=s.gold-result.goldBefore;delete result.goldBefore;result.nextLabel=s.dialogue?"次の会話へ":s.phase==="battle"?"次の戦闘へ":s.phase==="town"?"町へ戻る":"探索へ戻る";s.victory=result}
 function dismissVictory(s){if(!s.victory)return false;delete s.victory;return true}
 function win(s,r=Math.random){const b=s.battle;if(b.nearbyHunt&&b.localRetry?.state?.retryEncounter&&!s.retryEncounter)s.retryEncounter=copy(b.localRetry.state.retryEncounter);if(s.story&&s.ch6Fight&&!b.nearbyHunt)return ch6.win(s,r);if(s.portRun?.id==="chitei"&&b.foes[0]?.id==="drillMole")return chiteiBossWin(s,b,r);if(s.portRun?.id==="kyobaku"&&s.portRun.gtPhase&&b.foes.every(e=>KYObAKU.enemies[e.id]?.machine))return kyobakuGTWin(s,b);if(s.portRun&&["shionariClam","gurenBull","goldenHornSheep","jewelPeacock","emperorIwana"].includes(b.foes[0]?.id))return portClamWin(s,b,r);if(s.story&&s.stage==="wooJungle"&&b.foes[0]?.id==="goblinplant"){s.battle=null;s.phase="explore";openDialogue(s,"c5GoblinFinish");return}if(s.stage?.startsWith("regal")&&!s.special){regalWin(s,r);return}if(s.story&&s.stage==="colosseum"&&b.boss){const gt=b.foes[0].id==="regalGT",total=b.foes.reduce((v,e)=>v+foeData(e).xp,0),result=victoryResult(s,b,total);result.noRecovery=true;for(const a of allJoined(s)){const hp=a.hp,cal=a.cal;xp(s,a,total);a.hp=hp;a.cal=cal}for(const e of b.foes)s.kills[e.id]=(s.kills[e.id]||0)+1;s.battle=null;s.phase="explore";result.note="食材獲得なし／連戦回復なし";if(gt)endStoryChain(s,"colosseum");openDialogue(s,gt?"regalFinish":"regalBirth");log(s,"戦闘EXP "+total+"／連戦回復なし");saveVictoryResult(s,result);return}if(s.stage==="biotope8"&&s.story&&s.chapter===3&&b.boss){const silver=b.foes[0].id==="silverback",reward=b.foes.reduce((v,e)=>v+foeData(e).xp,0),result=victoryResult(s,b,reward);result.noRecovery=true;for(const a of allJoined(s)){const hp=a.hp,cal=a.cal;xp(s,a,reward);a.hp=hp;a.cal=cal}for(const e of b.foes)s.kills[e.id]=(s.kills[e.id]||0)+1;log(s,"勝利！ 戦闘EXP "+reward+"／殺さず決着・連戦回復なし");if(!silver){s.step=8;battle(s,["silverback"],true)}else{endStoryChain(s,"rainbow");s.battle=null;s.phase="explore";openDialogue(s,"rainbowVictory")}saveVictoryResult(s,result);return}
 const chain=!!(s.special&&b.questFinal&&s.special.type==="group"),before=chain?s.party.map(a=>[a.hp,a.cal]):null,total=b.foes.reduce((v,e)=>v+foeData(e).xp,0),result=victoryResult(s,b,total);result.noRecovery=chain;for(const a of allJoined(s))xp(s,a,total);const quantities={};for(const e of b.foes){if(e.captured)continue;const previous=s.kills[e.id]||0;s.kills[e.id]=previous+1;allocate(s,"kill",e.id,1);if(e.id==="nutArmadillo"&&r()<.2){quantities.nutFat=(quantities.nutFat||0)+1}for(const [food,lo,hi] of [...(CH5.extraDrops[e.id]||[]),...(GREENWIND.extraDrops[e.id]||[]),...(CH6_APPROVED.extraDrops[e.id]||[])])quantities[food]=(quantities[food]||0)+randomInt(lo,hi,r);const f=enemies[e.id].food;if(f){const n=harvest(e.id,!!e.freeBoss&&!ch6Bosses.has(e.id),r);quantities[f]=(quantities[f]||0)+n}}
 for(const [f,n] of Object.entries(quantities)){if(f==="devilMeat"&&s.story&&s.stage==="fuguCave"&&b.boss&&!b.freeBoss&&!s.special&&!s.flags.fuguReward){const isNew=!foodDiscovered(s,f),reserved=allocateFood(s,f,n),left=n-reserved;s.flags.devilMealPending=true;markFood(s,f);if(left)add(s,f,left);result.food.push({id:f,n,isNew,reserved,consumed:0,left,fieldMeal:0,diners:0,deferredMeal:true});log(s,"デビル大蛇の肉を回収。実食は小松との合流後。")}else fieldFood(s,f,n,result)}
 if(chain){s.party.forEach((a,i)=>{a.hp=before[i][0];a.cal=before[i][1]})}else recover(s);log(s,"勝利！ 戦闘EXP "+total+(chain?"／連戦回復なし":"／食事・小休憩で回復"));s.battle=null;
 if(s.special&&b.questFinal){if(s.special.type==="group"&&s.special.remaining>0){nextGroup(s)}else if(s.special.type==="specialCapture"&&!b.foes[0].captured){result.note="生け捕り依頼失敗：対象を倒してしまった。";log(s,result.note);const q=s.special;result.quest={name:questName(q),type:q.type,need:q.need,success:false,reward:0,before:result.goldBefore};returnTown(s,false);result.sales=copy(s.economy.lastSale);result.quest.after=s.gold}else{completeSpecial(s,result)}}
 else if(b.freeBoss){s.freeRun??={bossDone:false,bossWins:0};if(b.freeBoss==="fixed")s.freeRun.bossDone=true;s.freeRun.bossWins++;s.phase="explore";result.note=b.freeBoss==="fixed"?"確定ボス戦クリア！ このまま探索を続けられる。":"再出現ボス戦クリア！ 探索を続けられる。"}else if(s.stage==="fuguCave"&&s.story&&b.boss){s.phase="explore";s.step=11;s.flags.devilDefeated=true;result.note="デビル大蛇撃破！ 肉を回収して小松を探す。";openDialogue(s,"fuguDevilVictory")}else if(b.boss){const intro=s.story&&s.stage==="intro"&&s.chapter===0,garara=s.story&&s.stage==="baron2"&&s.chapter===2;if(intro||garara){s.phase="town";s.stage=null;s.checkpoint=null;openDialogue(s,intro?"meetToriko":"feast")}else{ returnTown(s,true);result.sales=copy(s.economy.lastSale)}}else s.phase="explore";
 saveVictoryResult(s,result)}
 
function resolve(s,r=Math.random){const b=s.battle;if(!b||s.phase!=="battle"||s.dialogue||s.victory)return [];const active=s.party.filter(alive);if(!active.length||active.some(a=>!b.orders[a.id]))return [];const plan=active.map(a=>({a,o:b.orders[a.id]}));if(plan.some(({a,o})=>!available(s,a).includes(o.skill)||cost(a,o.skill)>a.cal))return [];
 const guards=new Set(plan.filter(p=>p.o.skill==="guard").map(p=>p.a.id));const fly=new Set(plan.filter(p=>p.o.skill==="flyReturn").map(p=>p.a.id)),net=plan.some(p=>p.o.skill==="hairNet");const stock={...s.bag};for(const p of plan){const f=rationSkills[p.o.skill];if(f&&((stock[f]=(stock[f]||0)-1)<0))return [];if(p.o.skill==="knock"&&!b.foes.some(e=>e.key===p.o.target&&knockAllowed(s,e)&&knockChance(s,p.a,e)>0))return []}
 s._roundGrowth={};s._roundMealExp={};s._roundIntake={};const actions=[...plan.map(p=>({type:"p",spd:["flyReturn","hairNet"].includes(p.o.skill)?1e9:combatStats(s,p.a).spd,...p})),...b.foes.filter(e=>e.hp>0).map(e=>({type:"e",spd:foeData(e).spd,e}))].sort((a,b)=>b.spd-a.spd);const pops=[],link=combo(s,plan),acted=new Set(),ch6Moves=new Map();for(const e of b.foes.filter(e=>e.hp>0&&CH6_APPROVED.enemies[e.id]))ch6Moves.set(e,ch6Move(e,r));
 function announce(label){pops.push({type:"action",label})}
 function status(a){pops.push({type:"status",side:"ally",key:a.id,hp:a.hp,cal:a.cal,maxHp:stats(a).hp,maxCal:stats(a).cal})}
 function triggerAuto(a){if(auto(s,a)){status(a);pops.push({type:"auto-buff",label:actors[a.id].n+"：オートファジー発動！",detail:autoBuffText()+"（5ラウンド）"});}}
 function hit(target,n,label,side,fx="hit",reductionPierce=0){const floor=side==="enemy"&&s.story&&s.stage==="wooJungle"&&target.id==="goblinplant"?900:side==="enemy"&&s.story&&target.id==="grinpatch"?1:side==="enemy"&&s.stage?.startsWith("regal")&&s.story?regalFloor(s,target):side==="enemy"&&s.story&&s.stage==="biotope8"&&b.boss&&target.id==="silverback"?Math.ceil(enemies.silverback.hp*.5):side==="enemy"&&s.story&&s.stage==="colosseum"&&target.id==="regalGT"?Math.ceil(foeData(target).hp*.2):0;if(side==="enemy"){const guarding=!!ch6Moves.get(target)?.guard,serious=target.id==="razuro"&&(target.razuroPhase||1)>=2;if(reductionPierce>0){const rate=1-(guarding?.5:1)*(serious?.5:1);n=Math.max(1,Math.round(n*(1-Math.max(0,rate-reductionPierce))));}else{if(guarding)n=Math.max(1,Math.round(n*.5));if(serious)n=Math.max(1,Math.round(n*.5));}}if(side==="enemy"&&target.id==="tommyRod"&&s.ch6Fight==="tommy2")target.ch6Damage=(target.ch6Damage||0)+n;target.hp=Math.max(floor,target.hp-n);pops.push({type:"damage",side,key:side==="enemy"?target.key:target.id,n,fx,hp:target.hp,maxHp:side==="enemy"?foeData(target).hp:stats(target).hp});log(s,label+" "+n+"ダメージ")}
 const won=()=>b.foes.every(e=>e.hp<=0)||s.story&&s.ch6Fight==="tommy2"&&b.foes[0]?.hp<=60000||s.story&&s.stage==="wooJungle"&&b.foes[0]?.id==="goblinplant"&&b.foes[0].hp<=900||s.story&&s.stage?.startsWith("regal")&&["gido","sedoll"].includes(b.foes[0].id)&&b.foes[0].hp<=regalFloor(s,b.foes[0])||s.stage==="biotope8"&&s.story&&b.boss&&b.foes[0].id==="silverback"&&b.foes[0].hp<=Math.ceil(enemies.silverback.hp*.5)||s.story&&s.stage==="colosseum"&&b.foes[0].id==="regalGT"&&b.foes[0].hp<=Math.ceil(foeData(b.foes[0]).hp*.2);
 const targetFor=o=>b.foes.find(t=>t.key===o.target&&t.hp>0)||(o.autoTarget?chooseTarget(s,null,o.skill):b.foes.find(t=>t.hp>0));
 // Guard actions are resolved and announced before any speed-ordered attack.
 const plannedArmorMoves=new Map(),defendedEnemies=new Set();
 const enemyLabel=e=>foeData(e).n+(b.foes.length>1?" "+String.fromCharCode(65+e.key):"");
 for(const {a,o} of plan)if(o.skill==="guard"){const label=actors[a.id].n+"は防御した";announce(label);log(s,label);}
 for(const e of b.foes.filter(e=>e.hp>0)){
 const m6=ch6Moves.get(e),en=enemyLabel(e);
 if(m6?.guard&&!m6.charging){announce(en+(m6.n==="防御"?"は防御した":"の"+m6.n+"（防御）"));log(s,en+"は防御した");defendedEnemies.add(e);continue;}
 if(!m6&&foeData(e).ai.some(m=>m[3]==="armor")){e.history??=[];const q=enemyChoice(s,e,r,true);plannedArmorMoves.set(e,q);if(q.move?.[3]==="armor"){e.armorUntil=b.round+1;announce(en+"の"+q.move[0]+"（防御）");log(s,en+"の防御力が"+(HIGUI.enemies[e.id]?20:50)+"%上昇！");defendedEnemies.add(e);}}
 }
 // Rations consume the selected action, but resolve before speed-ordered actions.
 for(const {a,o} of plan){if(!s.party.some(alive)||won()||regalInterruption(s))break;if(!alive(a)||!rationSkills[o.skill])continue;announce(actors[a.id].n+"の"+skills[o.skill].n);if(rationSkills[o.skill]){const f=rationSkills[o.skill];s.bag[f]--;const meal=feed(s,a,f,1,false,true);for(const p of allJoined(s))s._roundMealExp[p.id]=(s._roundMealExp[p.id]||0)+meal.exp;log(s,actors[a.id].n+"は"+foods[f].n+"で回復");status(a);continue}}
 for(const x of actions){if(!s.party.some(alive)||won()||regalInterruption(s))break;if(x.type==="p"){const {a,o}=x;if(!alive(a)||o.skill==="guard"||rationSkills[o.skill])continue;const k=skills[o.skill];announce(actors[a.id].n+"の"+k.n);if(o.skill==="autophagy"){if(auto(s,a,true)){status(a);pops.push({type:"auto-buff",label:actors[a.id].n+"：オートファジー発動！",detail:autoBuffText()+"（5ラウンド）"});}continue}if(["flyReturn","hairNet"].includes(o.skill)){a.cal-=cost(a,o.skill);status(a);triggerAuto(a);continue}if(k.self){a.cal-=cost(a,o.skill);b.poisonFilmUntil??={};b.poisonFilmUntil[a.id]=b.round+2;log(s,actors[a.id].n+"：毒膜（3ラウンド被ダメージ半減）");status(a);triggerAuto(a);continue}if(o.skill==="nail5"&&s.stage==="fuguCave"&&s.story&&b.boss&&!b.nailCharge){b.nailCharge={round:b.round,target:o.target};log(s,"トリコは5連釘パンチの力を溜める！");status(a);continue}if(o.skill==="knock"){const e=b.foes.find(t=>t.key===o.target&&knockAllowed(s,t)&&knockChance(s,a,t)>0)||(o.autoTarget?chooseTarget(s,a,"knock"):null);if(!e){log(s,"対象はすでに戦闘から離脱している");continue}const chance=knockChance(s,a,e);a.cal-=5;if(r()*100<chance){e.captured=true;e.hp=0;recordCapture(s,e);log(s,foeData(e).n+"をノッキング！ 生け捕り成功");pops.push({type:"status",side:"enemy",key:e.key,hp:0,maxHp:foeData(e).hp})}else log(s,foeData(e).n+"のノッキング失敗（"+chance+"%）");triggerAuto(a);status(a);continue}
 if(o.skill==="nail5"&&b.nailCharge)delete b.nailCharge;a.cal-=cost(a,o.skill);status(a);const other=link?.ids.find(id=>id!==a.id),linked=link?.ids.includes(a.id)&&acted.has(other)&&s.party.some(p=>p.id===other&&alive(p));const e=targetFor(o);for(const target of (k.all?b.foes.filter(t=>t.hp>0):[e]))for(let i=0;i<k.h;i++){if(!target||target.hp<=0||won()||regalInterruption(s))break;hit(target,damage(combatStats(s,a).atk,k.m*(o.skill==="attack"?(s.flags.centurySoupClear?(a.id==="terry"?1.1:1.5):s.flags.ch5Clear?(a.id==="terry"?1.1:1.3):a.jewelEvolved?1.2:1):1),foeData(target).def*(target.armorUntil>=b.round?(HIGUI.enemies[target.id]?1.2:1.5):1)*(1-(k.penetrate||0)),false,r,coursePower(a,o.skill)),actors[a.id].n+"の"+k.n+" → "+foeData(target).n,"enemy",k.family==="heat"||k.family==="kick"?"heat":k.family==="knife"?"slash":"hit",k.reductionPierce||0)}
 acted.add(a.id);if(linked){if(e&&e.hp>0&&!won()){const partner=s.party.find(p=>p.id===other);announce(link.name);hit(e,damage((combatStats(s,a).atk+combatStats(s,partner).atk)/2,link.factor,foeData(e).def,false,r,(coursePowerForSpecial(a)+coursePowerForSpecial(partner))/2),link.name,"enemy","heat")}}
 triggerAuto(a);status(a);
 }else{const e=x.e;if(e.hp<=0||defendedEnemies.has(e))continue;e.history??=[];const d=foeData(e),m6=ch6Moves.get(e),living=s.party.filter(alive),q=m6?{charge:m6.charging,move:[m6.n,m6.m,m6.w,m6.guard?"ch6guard":m6.hits?"multi":m6.all?"all":"single",m6.hits],targets:m6.all?living:[living[rnd(living.length,r)]]}:plannedArmorMoves.has(e)?(plannedArmorMoves.get(e).charge?plannedArmorMoves.get(e):enemyTargets(s,e,plannedArmorMoves.get(e).move,r)):enemyChoice(s,e,r),en=enemyLabel(e);if(q.charge){announce(en+"は力を溜めている！");log(s,d.n+"が力を溜めている！ 次のラウンドに大技の予兆。");continue}announce(en+"の"+q.move[0]);const kind=q.move[3];if(kind==="ch6guard"){log(s,en+"は防御");continue}if(kind==="wait"){const words=["もっと本気で来いよぉ","スタージュンはお前の何を気に入ったんだぁ？","ほらほら、どうしたぁ？"];const word=words[rnd(words.length,r)];announce(en+"「"+word+"」");log(s,en+"「"+word+"」");continue}if(kind==="heal"){const old=e.hp;e.hp=Math.min(d.hp,e.hp+Math.floor(d.hp*.1));log(s,en+"：HP "+(e.hp-old)+" 回復");pops.push({type:"status",side:"enemy",key:e.key,hp:e.hp,maxHp:d.hp});continue}if(kind==="armor"){e.armorUntil=b.round+1;log(s,en+"の防御力が"+(HIGUI.enemies[e.id]?20:50)+"%上昇！");continue}if(kind==="rage"){e.rageUntil=b.round+2;log(s,en+"の攻撃力が"+(HIGUI.enemies[e.id]?20:30)+"%上昇！");continue}for(const a of q.targets){for(let i=0;i<(kind==="multi"?q.move[4]:1)&&alive(a);i++)hit(a,Math.max(1,Math.round(damage(d.atk*(e.rageUntil>=b.round?(HIGUI.enemies[e.id]?1.2:1.3):1),q.move[1],combatStats(s,a).def*(1-(m6?.penetrate||0)),guards.has(a.id),r)*(a.id==="coco"&&kind==="poison"?.5:1)*(b.poisonFilmUntil?.[a.id]>=b.round?.5:1)*(fly.has(a.id)?(s.flags.centurySoupClear?.49:.5):1)*(net?(s.flags.centurySoupClear?.69:.7):1)*(1-Math.min(.9,courseBonus(a).damageReduction||0)))),d.n+"の"+q.move[0]+" → "+actors[a.id].n,"ally");if(fly.has(a.id)&&alive(a)&&e.hp>0){announce("サニーのフライ返し");hit(e,Math.max(1,Math.round(combatStats(s,a).atk*coursePowerForSpecial(a))),"フライ返し","enemy")}}}}

 // Victory on the last active round takes precedence over autophagy expiry.
 if(!won()&&s.party.some(alive)){for(const e of b.foes.filter(e=>e.id==="devilSerpent"&&e.hp>0)){const max=foeData(e).hp,old=e.hp;e.hp=Math.min(max,e.hp+Math.floor(max*.05));if(e.hp>old){announce("デビル大蛇が再生！ +"+(e.hp-old));log(s,"デビル大蛇が"+(e.hp-old)+"回復");pops.push({type:"status",side:"enemy",key:e.key,hp:e.hp,maxHp:max})}}}if(!won()){for(const a of s.party.filter(alive)){const cb=courseBonus(a),st=stats(a),hp=a.hp,cal=a.cal;a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*(cb.turnHeal||0)));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*(cb.turnRefuel||0)));if(a.hp>hp||a.cal>cal){log(s,actors[a.id].n+"：フルコース毎ターン回復 HP+"+(a.hp-hp)+" CAL+"+(a.cal-cal));status(a);}}for(const a of s.party){const z=b.auto?.[a.id];if(z&&b.round===z.end&&alive(a)){log(s,actors[a.id].n+"：オートファジー終了、通常能力に戻る")}}}
 if(s.story&&s.stage==="wooJungle"&&b.foes[0]?.id==="grinpatch"&&s.party.some(alive)&&b.round>=7){ch5FinishGrin(s,b);}else if(ch6.afterRound(s,r)){/* chapter 6 scripted interruption */}else if(regalAfterRound(s,r)){/* scripted interruption */}else if(!s.party.some(alive)&&(retryStoryChain(s,b)||retryLocalBattle(s,b)||retrySunnyPreparation(s,b)||retryLegacySolo(s,b)||retryLegacyStory(s,b))){/* local retry; never restart the chapter */}else if(!s.party.some(alive)){const failedSpecial=!!s.special;const cp=s.checkpoint;if(cp){Object.assign(s,copy(cp));s.special=null;s.checkpoint=null;migrate(s);log(s,failedSpecial?"特別依頼失敗：全滅。出発時点へ戻った。":"全滅……出発時点へ戻った。");if(s.phase==="town")fullRecover(s)}else{Object.assign(s,fresh());s.special=null;s.checkpoint=null;log(s,"全滅……最初の町へ戻った。")}}else if(won())win(s,r);else{b.round++;for(const e of b.foes)if(e.id==="gurenBull"){e.portHeat=Math.min(10,b.round-1);log(s,"紅蓮牛：体温上昇！ 攻撃力 "+foeData(e).atk+"（+"+(e.portHeat*10)+"%）")}for(const e of b.foes)if(e.id==="shionariClam"){e.shellOpen=b.round%3===0;log(s,e.shellOpen?"潮鳴貝：貝殻開放中！":"潮鳴貝：貝殻閉鎖中")}b.orders={};if(s.story&&s.stage==="wooJungle"&&b.foes[0]?.id==="grinpatch"&&b.round===3&&!s.flags.ch5Flying)openDialogue(s,"c5Flying");if(b.nailCharge&&s.party.some(a=>a.id==="toriko"&&alive(a)))b.orders.toriko={skill:"nail5",target:b.nailCharge.target};if(s.story&&s.chapter===2&&s.stage==="baron2"&&b.boss&&b.round>=2&&!seenDialogue(s,"gararaLeech"))openDialogue(s,"gararaLeech");if(Object.keys(s._roundGrowth).length){const result={kind:"roundGrowth",version:1,battleExp:0,actors:allJoined(s).filter(a=>s._roundGrowth[a.id]).map(a=>({id:a.id,lvBefore:s._roundGrowth[a.id].from,battleExp:0,mealExp:s._roundMealExp[a.id]||0,adapted:[]})),food:[],captured:[],sales:[],goldBefore:s.gold,noRecovery:false};saveVictoryResult(s,result);result.nextLabel=s.dialogue?"次の会話へ":"戦闘を続ける"}}delete s._roundGrowth;delete s._roundMealExp;delete s._roundIntake;return pops}

  function canStoryReturn(s){return s.phase==="explore"&&s.story&&!s.dialogue&&!s.victory&&!s.special&&!s.portRun&&!!stages[s.stage]&&s.stage!=="regalSolo"&&(s.stage!=="colosseum"||!!s.retryEncounter||!!s.storyReplay?.route)}
 function suspendStory(s){const previous=s.storyReplay?.stage===s.stage?s.storyReplay:null,route=s.retryEncounter||previous?.route||null;const point=Math.max(s.step,previous?.passed||0);const target=s.retryEncounter?Math.max(2,s.retryEncounter.step||s.step+1):previous?.target||null;const routeTargets={rGidoFight:15,rSedoll:10,rRozma:8,rStar:8,rainbowBoss:7,c5Goblin:8,c5Grin:15,fuguBoss:11,boar:stages.intro.steps,garara:stages.baron2.steps,rRock:6,rHigh:15};s.storyPause={stage:s.stage,chapter:s.chapter,party:s.party.map(a=>a.id),reserve:(s.reserve||[]).map(a=>({id:a.id,away:a.away!==false})),passed:point,route:route?copy(route):null,target:route?(Number.isInteger(route.step)?route.step:routeTargets[route.scene]||Math.min(stages[s.stage].steps,target||point+1)):null,chainRetry:s.chainRetry?copy(s.chainRetry):null};delete s.storyReplay;returnTown(s,false);log(s,"物語を一時中断。経験値・食材・成長は維持され、再開時は同じステージの1マス目から。");return true}
 function resumeStory(s){const p=s.storyPause;if(!p||!stages[p.stage]||p.chapter!==s.chapter)return false;const people=allJoined(s),party=p.party.map(id=>people.find(a=>a.id===id)).filter(Boolean);if(!party.length)return false;s.party=party;s.reserve=people.filter(a=>!party.includes(a));for(const a of party)delete a.away;for(const a of s.reserve)a.away=p.reserve.find(x=>x.id===a.id)?.away!==false;delete s.storyPause;enter(s,p.stage,true);s.step=1;s.storyReplay={stage:p.stage,passed:p.passed,route:p.route,target:p.target};if(p.chainRetry)s.chainRetry=copy(p.chainRetry);repairRetryParty(s);log(s,stages[p.stage].n+"の1マス目から物語を再開。");return true}
 function retreat(s){if(s.dialogue||s.victory)return;if(s.phase==="battle"){if(s.battle.boss)return;s.battle=null;s.phase="explore";log(s,"逃走成功。戦闘報酬なし。消費したHP・カロリーは戻らない。")}else if(canStoryReturn(s))suspendStory(s);else if(s.phase==="explore"&&!s.story)returnTown(s,s.portRun?!!s.portRun.bossDone:freeComplete(s))}
 function seenDialogue(s,id){return !!s.flags?.["dialogue_"+id]}
 function openDialogue(s,id){if(!DIALOGUE[id])return false;s.dialogue={id,line:0,feastVersion:1,...(id==="c6S22_1"?{alfaroRetreatVersion:1}:{}),...(/^c5End[DCBAS]$/.test(id)?{grinEndVersion:1}:{}),...(id==="c6S21_2"?{alfaroNarrationVersion:1}:{}),...(FEAST_DIALOGUE_IDS.has(id)?{noFeastNarration:2}:{}),...(id==="rSunny"?{sunnyIntroVersion:1}:{})};return true}
 function dialogueNext(s,skip=false){if(s.victory)return false;const d=s.dialogue,scene=d&&DIALOGUE[d.id];if(!scene)return false;
 if(d.id==="rainbowWall"&&(skip||d.line>=6)&&!s.flags.nail3){s.flags.nail3=true;for(const a of s.party)sync(s,a);log(s,"トリコが3連釘パンチを習得！")}if(!skip&&d.line+1<scene.lines.length){d.line++;return true}
 s.flags??={};s.flags["dialogue_"+d.id]=true;s.dialogue=null;
 if(/^c6S/.test(d.id)){ch6.dialogueNext(s,d.id);return true}if(/^p(?:Shionari|Higui|Greenwind|Shoseki|Kyobaku|Chitei)/.test(d.id)){portDialogueNext(s,d.id);return true}if(/^c5/.test(d.id)){ch5DialogueNext(s,d.id);return true}if(/^r[A-Z]/.test(d.id)){regalDialogueNext(s,d.id);return true}
 switch(d.id){
 case "intro":enter(s,"intro",true);break;
 case "boar":battle(s,["boar"],true,{retryScene:"boar"});break;
 case "meetToriko":openDialogue(s,"apprentice");break;
 case "apprentice":s.chapter=1;join(s,"toriko",20);log(s,"トリコが仲間に加わった！");openDialogue(s,"heat");break;
 case "heat":for(const a of s.party)sync(s,a);log(s,"バジルが灼拳を習得した！");storyReturn(s);break;
 case "year":openDialogue(s,"meetKomatsu");break;
 case "meetKomatsu":openDialogue(s,"ship");break;
 case "ship":s.chapter=2;ensureOpenMarket(s);for(const a of s.party)sync(s,a);log(s,"小松が同行。バロン諸島へ向かう。");enter(s,"baron1",true);break;
 case "garara":battle(s,["garara"],true,{retryScene:"garara"});break;
 case "rainbowRequest":openDialogue(s,"rainbowWall");break;
 case "rainbowWall":enter(s,"biotope8",true);s.step=1;break;
 case "rainbowKnock":break;
 case "rainbowBoss":{const state=snapshot(s);state.step=6;beginStoryChain(s,"rainbow",{scene:"rainbowBoss"},state);s.step=7;battle(s,["trollKong","trollKong","trollKong"],true);break;}
 case "rainbowVictory":s.rainbowNew=markFood(s,"rainbowFruit");s.flags.rainbowCaptured=true;s.phase="town";s.stage=null;s.checkpoint=null;openDialogue(s,"rainbowFeast");break;
 case "rainbowFeast":if(!s.flags.rainbowReward){const result={kind:"rainbowFeast",version:1,food:[],newRainbow:!!s.rainbowNew,captured:[],sales:[],goldBefore:s.gold,battleExp:0,actors:[]};for(const a of s.party){const before=stats(a),lvBefore=a.lv,meal=feed(s,a,"rainbowFruit",1,false,false,false),afterMeal=stats(a);result.actors.push({id:a.id,lvBefore,battleExp:0,mealExp:meal.exp,adapted:meal.adapted,levelGain:meal.levelGain,intake:meal.intake,before,afterMeal,adaptGain:meal.adapted.includes("rainbowFruit")?adaptationGain("rainbowFruit",a.id,a.eaten.rainbowFruit,a):{}})}const t=s.party.find(a=>a.id==="toriko");if(t){t.course??={};t.course["デザート"]="rainbowFruit"}for(const a of s.party){a.rainbowCourseBalance=true;result.actors.find(x=>x.id===a.id).after=stats(a);sync(s,a)}s.gold+=1000000;s.flags.rainbowReward=true;delete s.rainbowNew;s.chapter=4;log(s,"第2章クリア！ 依頼報酬100万円／虹の実をフルコースに登録。");storyReturn(s);saveVictoryResult(s,result)}break;
 case "fuguTrain":openDialogue(s,"fuguCoco");break;
 case "fuguCoco":join(s,"coco",Math.max(1,(s.party.find(a=>a.id==="toriko")?.lv||20)-5));openDialogue(s,"fuguEntry");break;
 case "fuguEntry":enter(s,"fuguCave",true);s.step=1;break;
 case "fuguKidnap":break;
 case "fuguBoss":s.flags.devilSkills=true;for(const a of allJoined(s))sync(s,a);battle(s,["devilSerpent"],true,{retryScene:"fuguBoss"});break;
 case "fuguDevilVictory":break;
 case "fuguReunion":openDialogue(s,"fuguCapture");break;
 case "fuguCapture":openDialogue(s,"fuguCook");break;
 case "fuguCook":openDialogue(s,"fuguFeast");break;
 case "fuguFeast":if(!s.flags.fuguReward){const rows=s.party.map(a=>({id:a.id,lvBefore:a.lv,before:stats(a),battleExp:0}));s._roundGrowth={};s._roundIntake={};const devilMeals=s.flags.devilMealPending?groupFeed(s,companions(s),"devilMeat",1):[];delete s.flags.devilMealPending;const devilExp=Math.max(0,...devilMeals.map(m=>m.exp));const meals=groupFeed(s,s.party,"fuguWhale",1);for(const row of rows){const a=s.party.find(p=>p.id===row.id),m=meals.find(p=>p.id===row.id),dm=devilMeals.find(p=>p.id===row.id);Object.assign(row,{mealExp:m.exp+devilExp,adapted:[...new Set([...(dm?.adapted||[]),...m.adapted])],levelGain:s._roundGrowth[row.id]||null,intake:[...(dm?.intake||[]),...m.intake],afterMeal:stats(a),adaptGain:adaptationGain("fuguWhale",a.id,a.eaten.fuguWhale,a)})}const a=s.party.find(p=>p.id==="basil");growth(a,()=>{a.course["魚料理"]="fuguWhale"});s.flags.fuguReward=true;for(const p of s.party){sync(s,p);rows.find(x=>x.id===p.id).after=stats(p)}openDialogue(s,"fuguGT");saveVictoryResult(s,{kind:"fuguFeast",version:1,food:[],captured:[],sales:[],goldBefore:s.gold,battleExp:0,actors:rows});delete s._roundGrowth;delete s._roundIntake;}else openDialogue(s,"fuguGT");break;
 case "fuguGT":openDialogue(s,"fuguFarewell");break;
 case "regalLab":openDialogue(s,"regalSpectate");break;
 case "regalSpectate":openDialogue(s,"regalArena");break;
 case "regalArena":beginStoryChain(s,"colosseum",null);enter(s,"colosseum",true);battle(s,["gauchi","gerold","elephantSaurus"],true);break;
 case "regalBirth":openDialogue(s,"regalAttack");break;
 case "regalAttack":battle(s,["regalGT"],true,{retryScene:"regalAttack"});break;
 case "regalFinish":openDialogue(s,"regalTerry");break;
 case "regalTerry":if(!s.flags.colosseumDone){if(!join(s,"terry",Math.max(1,(s.party.find(a=>a.id==="toriko")?.lv||20)-10))&&!s.party.some(a=>a.id==="terry"))throw Error("テリー加入失敗");s.flags.colosseumDone=true;log(s,"テリークロスが仲間に加わった！")}s.phase="town";s.stage=null;s.checkpoint=null;s.story=false;s.freeRun=null;storyReturn(s);log(s,"第4章前半：グルメコロシアム終了。リーガル島へ向かおう。");break;
 case "fuguFarewell":delete s.storyPause;delete s.storyReplay;fullRecover(s);leave(s,"coco");s.chapter=5;s.phase="town";s.stage=null;s.checkpoint=null;s.story=false;s.freeRun=null;refreshTown(s);log(s,"第3章 フグ鯨編 CLEAR！ ココが離脱。経験値共有は継続。");break;
 case "feast":s.chapter=3;for(const a of s.party)sync(s,a);log(s,"第1章クリア。ガララワニを捕獲！");storyReturn(s);break;
 }
 return true}
 function story(s){if(s.victory||s.dialogue||s.phase!=="town")return;if(s.storyPause&&resumeStory(s))return;if(!s.flags?.centurySoupClear)closeSetsuno(s);if(s.chapter===0){if(seenDialogue(s,"intro"))enter(s,"intro",true);else openDialogue(s,"intro")}else if(s.chapter===1){openDialogue(s,"year")}else if(s.chapter===2)enter(s,"baron1",true);else if(s.chapter===3)openDialogue(s,"rainbowRequest");else if(s.chapter===4){if(s.flags.dialogue_fuguCoco&&s.party.some(a=>a.id==="coco")){delete s.flags.dialogue_fuguKidnap;delete s.flags.dialogue_fuguBoss;delete s.flags.devilDefeated;openDialogue(s,"fuguEntry")}else openDialogue(s,"fuguTrain")}else if(s.chapter===5&&!s.flags.regalClear){openDialogue(s,s.flags.colosseumDone?"rMeal":"regalLab")}else if(s.flags.regalClear&&!s.flags.ch5Clear){s.chapter=6;ch5Party(s,["basil","toriko","terry"]);openDialogue(s,"c5Start")}else if(s.flags.ch5Clear&&!s.flags.centurySoupClear){ch6.start(s)}}

 // Economy revision: quest progress is allocated only from new field acquisitions.
 const salePrices={frog:500,zombieTaipan:500,tiger:3000,boar:5000,snake:8000,baconBoar:12000,nutArmadillo:18000,pepperRaptor:25000,trollKong:35000};
 Object.assign(salePrices,REGAL_CHAPTER.sales);Object.assign(salePrices,{millipede:500,swallowBat:1000,scorpionRoach:25000,saltCrab:30000,butterSalamander:45000,truffleMole:65000});
 // Capture value by capture level; existing eligible targets only.
 Object.assign(salePrices,CH5.sales);
 const captureValue=cl=>{const bands=[[1,3,500,2000],[4,9,3000,10000],[10,19,12000,25000],[20,29,30000,50000],[30,39,55000,80000],[40,49,85000,120000],[50,99,130000,300000]];const b=bands.find(x=>cl>=x[0]&&cl<=x[1]);return b?Math.round((b[2]+(cl-b[0])/(b[1]-b[0])*(b[3]-b[2]))/100)*100:null};
 for(const id of Object.keys(salePrices)){const p=captureValue(enemies[id]?.cl);if(p!==null&&!Object.hasOwn(CH5.sales,id))salePrices[id]=p}
 const variants={giant:["巨大",2,1.5,1.2,.9],wild:["狂暴",1.5,2,1,1.2],steel:["鋼殻",1.8,1.2,2,.8],fast:["高速",1.2,1.4,1,2],veteran:["歴戦の",1.7,1.7,1.7,1.7],mutant:["突然変異",3,2,2,1.5]};
 const variantPool={frog:["giant","fast","mutant"],zombieTaipan:["giant","fast","mutant"],tiger:["wild","fast","veteran","mutant"],boar:["giant","steel","wild","mutant"],snake:["giant","fast","veteran","mutant"],baconBoar:["giant","wild","veteran","mutant"],nutArmadillo:["steel","giant","veteran","mutant"],pepperRaptor:["fast","wild","veteran","mutant"],trollKong:["giant","wild","veteran","mutant"]};
 function freeBossId(id){return id==="biotope8"?"silverback":stages[id]?.boss||null}
 function isFreeExplore(s){return !!stages[s.stage]&&!s.story&&!s.special&&!s.portRun&&(s.phase==="explore"||s.phase==="battle")}
 function freeComplete(s){return isFreeExplore(s)&&s.step>=stages[s.stage].steps&&(!freeBossId(s.stage)||!!s.freeRun?.bossDone)}
 function freeProgress(s){return {boss:freeBossId(s.stage),minimum:stages[s.stage]?.steps||0,bossDone:!!s.freeRun?.bossDone,ready:freeComplete(s)}}
 function foeData(e){const base=enemies[e.id];if(e.id==="razuro"&&(e.razuroPhase||1)>=2)return {...base,atk:Math.ceil(base.atk*1.2/10)*10};if(e.id==="drillMole"){const rate=e.portRandom?CHITEI.bossRandomScale:1;return {...base,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.round(base[k]*rate)])),xp:e.portRepeat?CHITEI.bossRepeatXp:base.xp};}if(e.id==="emperorIwana"){const rate=e.portRandom?.8:1;return {...base,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.round(base[k]*rate)])),xp:e.portRepeat?5000:10000}}if(e.id==="jewelPeacock"){const rate=e.portRandom?.8:1;return {...base,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.round(base[k]*rate)])),xp:e.portRepeat?4000:8000}}if(e.id==="goldenHornSheep"){const rate=e.portRandom?.8:1;return {...base,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.round(base[k]*rate)])),xp:e.portRepeat?500:1000}}if(e.id==="gurenBull"){const rate=e.portRandom?.8:1;return {...base,hp:Math.round(base.hp*rate),atk:Math.round(base.atk*rate*(1+Math.min(10,e.portHeat||0)/10)),def:Math.round(base.def*rate),spd:Math.round(base.spd*rate),xp:e.portRepeat?750:1500}}if(e.id==="shionariClam"){const rate=e.portRandom?.8:1;return {...base,hp:Math.round(base.hp*rate),atk:Math.round(base.atk*rate),spd:Math.round(base.spd*rate),def:e.shellOpen?25:150,xp:e.portRepeat?300:600,ai:e.shellOpen?[["貝殻プレス",1.4,60],["大潮噴射",.9,40,"all"]]:[["高圧潮水",1,100]]}}const d=e.id==="starjun"&&e.armCut?{...base,atk:560,ai:[["通常打撃",1,50],["ミートハンマー",2.2,30],["ビーム発射",2.8,20]]}:base,v=variants[e.variant];if(e.id==="devilKeeper"||e.id==="regalMammoth"||e.id==="goblinplant")return d;if(ch6Bosses.has(e.id)){const rate=e.id==="tundraDragon"&&e.freeBoss==="repeat"?.8:1;return {...d,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.round(d[k]*rate)])),xp:Math.round(d.xp*rate)}}if(e.freeBoss){const rate=e.freeBoss==="fixed"?1:.8;return {...d,...Object.fromEntries(["hp","atk","def","spd"].map(k=>[k,Math.max(1,Math.round(d[k]*rate))])),xp:Math.round(d.xp*(d.food ? .5 : .75))}};if(!v)return d;return {...d,n:v[0]+d.n,hp:Math.round(d.hp*v[1]),atk:Math.round(d.atk*v[2]),def:Math.max(1,Math.round(d.def*v[3])),spd:Math.max(1,Math.round(d.spd*v[4])),xp:d.xp*(e.variant==="mutant"?5:3)}}
 function power(d){return Math.sqrt(d.hp*d.atk)*(1+d.def/20)**.25*(1+d.spd/30)**.15}
 function chooseTarget(s,a,k){const foes=(s.battle?.foes||[]).filter(e=>e.hp>0&&!e.captured);if(k==="knock")return foes.filter(e=>knockChance(s,a,e)>0).sort((x,y)=>knockChance(s,a,y)-knockChance(s,a,x)||x.hp-y.hp||x.key-y.key)[0];return foes.sort((x,y)=>x.hp-y.hp||x.key-y.key)[0]}
 function knockAllowed(s,e){return !!e&&!ch6Bosses.has(e.id)&&!["gurenBull","goldenHornSheep","jewelPeacock","emperorIwana","kyobakuGT","galdGT","drillMole"].includes(e.id)&&!e.captured&&e.hp>0&&!!salePrices[e.id]&&!(s.story&&s.battle?.boss)&&!(s.battle?.questFinal&&s.special?.type!=="specialCapture")}
 function knockChance(s,a,e){if(!knockAllowed(s,e))return 0;const d=foeData(e),ratio=power(stats(a))/power(d);if(ratio<=.2)return 0;if(ratio>=5)return 100;const p=e.hp/d.hp,b=p>.8?5:p>.6?15:p>.4?35:p>.2?60:p>.1?85:100,bonus=ratio>=3?40:ratio>=1.5?20:ratio>=.75?0:ratio>=.5?-20:-40;return Math.min(100,Math.max(0,b+bonus))}
 skills.knock={n:"ノッキング",cost:5,h:1};skills.autophagy={n:"オートファジー",cost:0,h:1,self:true,desc:"残CAL10%以下・1戦闘1回。HP50%以上、CAL全回復、5ターン能力強化。"};
 const rationInfo={ration:{rate:.1,price:500},rationHigh:{rate:.3,price:2500},rationPremium:{rate:.5,price:6500},rationMax:{rate:1,price:20000}};
 const rationSkills={eat:"ration",eatHigh:"rationHigh",eatPremium:"rationPremium",eatMax:"rationMax"};
 for(const [k,id] of Object.entries(rationSkills)){if(k==="eat")continue;foods[id]={n:{eatHigh:"高級携帯食",eatPremium:"特上携帯食",eatMax:"最高級携帯食"}[k],xp:8,exactXp:true,desc:"HP・カロリーを"+Math.round(rationInfo[id].rate*100)+"%回復する携帯食。"};skills[k]={n:foods[id].n,cost:0}}
 foods.ration.desc="HP・カロリーを10%回復する携帯食。";
 const gatherPool=id=>CH6_APPROVED.gather[id]||SHIONARI.gather[id]|| (id==="wooJungle"?CH5.gather:REGAL_CHAPTER.gather[id]||(id==="fuguCave"?[["pokiMushroom",40],["squidTuna",20],["milkStalactite",20],["caveMelon",20]]:id==="biotope8"?[["butterMush",12],["potatoRoot",12],["consommeGrass",13],["honeyAlmond",13],["baconLeaf",25],["bananaCucumber",25]]:[["herb",35],["fish",20],["fruit",20],["water",15],["broth",10]]));
 const rarePool=id=>CH6_APPROVED.rare[id]?.map(x=>x[0])||SHIONARI.rare[id]|| (id==="wooJungle"?CH5.rare:id==="regalFree"||id==="regalPlateau"||id==="regalBlack"||id==="regalWhite"?["silver_melon"]:id==="regalInside"||id==="regalDeep"?[]:id==="fuguCave"?["diamondSalt"]:id==="biotope8"?["goldenTruffle"]:id.startsWith("baron")?["goldenMango"]:["rare","spice","amber"]);
 const rareIds=new Set(["auroraBerry","iceCrystalMelon","rare","spice","amber","goldenMango","goldenTruffle","diamondSalt","silver_melon",...CH5.rare,"pearlSeaweed","rubyNori","sunFruit","whitePearlKelp","platinumPeach",...SHOSEKI.rare.shosekiIsland,...KYObAKU.rare.kyobakuIsland,"crystalYamameMeat"]);
 const regalFreeAreas=["regalBlack","regalWhite","regalPlateau","regalInside","regalDeep","regalFree"];
 function freeStages(s){return ["intro",...(s.chapter>=2?["baron1"]:[]),...(s.chapter>=3?["baron2"]:[]),...(s.chapter>=4?["biotope8"]:[]),...(s.chapter>=5?["fuguCave"]:[]),...(s.flags?.regalClear?regalFreeAreas:[]),...(s.flags?.ch5Clear?["wooJungle"]:[]),...(s.flags?.centurySoupClear?CH6_FREE:[])]}
 function freeChapterGroups(s){const unlocked=new Set(freeStages(s));return [{id:"0",label:"序章｜狩りの前に",areas:["intro"]},{id:"1",label:"第1章｜ガララワニ",areas:["baron1","baron2"]},{id:"2",label:"第2章｜虹の実",areas:["biotope8"]},{id:"3",label:"第3章｜フグ鯨（洞窟の砂浜）",areas:["fuguCave"]},{id:"4",label:"第4章｜ジュエルミート",areas:regalFreeAreas},{id:"5",label:"第5章｜BBコーン",areas:["wooJungle"]},{id:"6",label:"第6章｜センチュリースープ",areas:CH6_FREE}].map(g=>({...g,areas:g.areas.filter(id=>unlocked.has(id))})).filter(g=>g.areas.length)}
 function clearedStages(s){return [...(s.chapter>=1?["intro"]:[]),...(s.chapter>=3?["baron1","baron2"]:[]),...(s.chapter>=4?["biotope8"]:[]),...(s.chapter>=5?["fuguCave"]:[]),...(s.flags?.regalClear?regalFreeAreas:[]),...(s.flags?.ch5Clear?["wooJungle"]:[]),...(s.flags?.centurySoupClear?CH6_FREE:[])]}
 function stageEnemies(id){const st=stages[id];return [...new Set([...st.pool.map(x=>x[0]),...(st.boss?[st.boss]:[]),...(id==="shosekiIsland"?["opalButterfly"]:[]),...(id==="kyobakuIsland"?["crystalYamame"]:[]),...(id==="iceMountain"?["parasiteEmperor","helboros"]:[])])]}
 function stageFood(id){return [...new Set([...gatherPool(id).map(x=>x[0]),...stageEnemies(id).flatMap(k=>[enemies[k].food,...(k==="nutArmadillo"?["nutFat"]:[]),...(CH5.extraDrops[k]||[]).map(x=>x[0]),...(GREENWIND.extraDrops[k]||[]).map(x=>x[0]),...(CH6_APPROVED.extraDrops[k]||[]).map(x=>x[0])].filter(Boolean)),...(id==="regalPlateau"?["regal_mammoth_meat"]:[]),...(["regalInside","regalDeep"].includes(id)?["rock_cheese"]:[])])]}
 function areaFoodIds(id,story=false){if(!stages[id])return [];return [...new Set([...stageFood(id),...rarePool(id),...(story&&id==="biotope8"?["rainbowFruit"]:[]),...(story&&id==="fuguCave"?["fuguWhale"]:[]),...(story&&id==="wooJungle"?["bbCorn"]:[])])]}
 function foodDiscovered(s,id){return !!(s.seen?.[id]||s.bag?.[id]>0||allJoined(s).some(a=>a.eaten?.[id]>0)||s.economy?.active?.some(q=>["food","gather","rare"].includes(q.type)&&q.target===id&&q.progress>0))}
 function eligibleRareDining(s){return [...new Set(freeStages(s).flatMap(rarePool))].filter(id=>rareIds.has(id)&&!foods[id]?.storyOnly)}
 function eligibleRareAuction(s){const cleared=new Set(clearedStages(s)),areas=freeStages(s),groups=areas.filter(id=>!regalFreeAreas.includes(id)&&id!=="wooJungle").map(id=>[id]);if(areas.some(id=>regalFreeAreas.includes(id)))groups.push(regalFreeAreas.filter(id=>areas.includes(id)));if(areas.includes("wooJungle"))groups.push(["wooJungle"]);const last=new Map();groups.forEach((g,i)=>g.forEach(id=>rarePool(id).forEach(f=>last.set(f,i))));return [...new Set(areas.filter(id=>cleared.has(id)).flatMap(rarePool))].filter(id=>rareIds.has(id)&&!foods[id]?.storyOnly&&foodDiscovered(s,id)&&last.get(id)<=groups.length-3)}
 function isRareFood(id){return rareIds.has(id)}
 function isRareMenu(id){return !!(recipes[id]?.limited||recipes[id]?.rareIngredient)}
 function marketAlerts(s){if(!storeOpen(s))return {auction:[],dining:[]};const ec=s.economy,eligible=new Set(eligibleRareAuction(s));return {auction:(ec.auction||[]).filter(x=>x.n>0&&eligible.has(x.id)),dining:ec.restaurantUsed?[]:(ec.menu||[]).filter(isRareMenu)}}
 function shopFoods(s){return [...new Set(clearedStages(s).flatMap(stageFood))].filter(id=>!rareIds.has(id)&&!foods[id]?.storyOnly)}
 const storeOpen=s=>s.chapter>=2;
 function stockPrice(id){if(CH5.foods[id]&&!CH5.rare.includes(id))return CH5.foods[id].price;const n=foods[id].xp;return n*(n<=30?100:n<=60?90:n<=100?80:70)}
 function stockRange(s,id){const e=foods[id].xp,t=e<=30?0:e<=60?1:e<=100?2:3,k=Math.max(0,s.chapter-4),upper=(s.chapter<4?[3,2,1,1]:[7,4,2,1])[t]+Math.floor(k/[2,3,4,5][t]);return [1,upper]}
 function randomInt(lo,hi,r=Math.random){return lo+Math.min(hi-lo,Math.floor(r()*(hi-lo+1)))}
 const round100=n=>Math.ceil(n/100)*100;
 const questFoodPrice={frog:600,baconMeat:6000,butterMush:3000,consommeGrass:4000,honeyAlmond:6000,goldenMango:500000,goldenTruffle:1000000,rare:180000,spice:170000,amber:200000};
 function foodReward(id){return rareIds.has(id)?firstFoodXp(id)*80:Math.round(stockPrice(id)*1.2)}
 function revisedQuestReward(q){const boss=CH6_APPROVED.specialQuests.find(x=>x[0]===q.target&&x[2]===q.type&&q.need===1);if(boss)return boss[1];const fixed=[...SHOSEKI.quests,...KYObAKU.quests,...CH6_APPROVED.quests,...CHITEI.quests].find(x=>x[0]===q.target&&x[1]===q.need&&x[3]===q.type);if(fixed)return fixed[2];const factor={kill:.8,capture:1.5,specialKill:3,specialCapture:5,group:1.5}[q.type];return factor?Math.round(salePrices[q.target]*factor*q.need):q.type==="specialFood"?specialFoods[q.target].reward:foodReward(q.target)*q.need}
 const specialFoods={intro:{n:"大樹の蜜雫",reward:15000},baron1:{n:"バロン極上蜜果",reward:75000},baron2:{n:"深沼の宝珠果",reward:120000},biotope8:{n:"七彩香茸",reward:300000}};
 const questTypes={kill:"討伐",capture:"生け捕り",food:"食材納品",gather:"採取",rare:"希少食材",specialKill:"特殊個体討伐",specialCapture:"特殊個体生け捕り",group:"群れの討伐",specialFood:"特殊食材捕獲"};
 function questName(q){const base=q.type==="specialFood"?specialFoods[q.target].n:["food","gather","rare"].includes(q.type)?foods[q.target].n:enemies[q.target].n;return (q.variant?variants[q.variant][0]:"")+base+"の"+questTypes[q.type]}
 function questCandidates(s,type){const out=new Map();for(const st of freeStages(s)){let ids=[];if(["kill","capture","specialKill","specialCapture","group"].includes(type))ids=stageEnemies(st).filter(k=>salePrices[k]);else if(type==="food")ids=stageEnemies(st).flatMap(k=>[enemies[k].food,...(k==="nutArmadillo"?["nutFat"]:[])].filter(Boolean));else if(type==="gather")ids=gatherPool(st).map(x=>x[0]);else if(type==="rare")ids=rarePool(st);else if(type==="specialFood")ids=specialFoods[st]?[st]:[];for(const id of ids){if(["parasiteEmperor","helboros"].includes(id)&&type!=="kill")continue;if(!out.has(id))out.set(id,[]);out.get(id).push(st)}}return [...out].map(([target,places])=>({type,target,places}))}
 function repairRegalQuestPlaces(s){if(!s.economy||s.economy.regalAreasV2)return;const cache={};for(const q of [...s.economy.active,...s.economy.board]){if(!q.places?.some(id=>regalFreeAreas.includes(id))&& !regalFreeAreas.includes(q.stage))continue;const options=cache[q.type]??=questCandidates(s,q.type);const found=options.find(x=>x.target===q.target);if(!found)continue;q.places=found.places;if(!q.places.includes(q.stage))q.stage=q.places[0]}s.economy.regalAreasV2=true}
 function questBoardLimits(s){return s.flags?.centurySoupClear?[7,2]:s.flags?.regalClear?[5,1]:[3,0]}
 function limitQuestBoard(s,r=Math.random){const ec=s.economy,[normal,special]=questBoardLimits(s);const choose=(pool,n)=>{const priority=pool.filter(q=>q.oneTimeStock),rest=pool.filter(q=>!q.oneTimeStock),out=priority.slice(0,n);while(out.length<n&&rest.length)out.push(rest.splice(rnd(rest.length,r),1)[0]);return out};ec.board=[...choose(ec.board.filter(q=>!q.special),normal),...choose(ec.board.filter(q=>q.special),special)];ec.questBoardLimitVersion=1;ec.questBoardTier=normal}
 function refreshBoard(s,r=Math.random){const ec=s.economy,seen=new Set(ec.active.map(q=>q.type+":"+q.target));ec.board=[];const types=[["kill",30],["capture",25],["food",20],["gather",20],["rare",5]],special=[["specialKill",35],["specialCapture",25],["group",30],["specialFood",10]];
 for(const [list,count] of [[types,questBoardLimits(s)[0]],[special,questBoardLimits(s)[1]]])for(let i=0;i<count;i++){const options=list.map(([type,w])=>[{type,choices:questCandidates(s,type).filter(q=>!seen.has(type+":"+q.target))},w]).filter(([o])=>o.choices.length);if(!options.length)break;const o=weighted(options,r),q=copy(o.choices[rnd(o.choices.length,r)]);q.id="q"+(++ec.serial);q.progress=0;q.special=list===special;q.need=q.type==="capture"?randomInt(1,3,r):["kill","food","gather"].includes(q.type)?randomInt(2,5,r):q.type==="group"?randomInt(4,9,r):1;q.stage=q.places[rnd(q.places.length,r)];if(["specialKill","specialCapture"].includes(q.type)){const pool=variantPool[q.target]||["giant"];q.variant=pool[rnd(pool.length,r)]}q.distance=stages[q.stage].steps;
 q.reward=revisedQuestReward(q);seen.add(q.type+":"+q.target);ec.board.push(q)}ensureShosekiQuests(s);ensureKyobakuQuests(s);ensureCh6Quests(s);ensureChiteiQuests(s);limitQuestBoard(s,r)}
 Object.assign(recipes,{
  cafeFish:{n:"銀鱗小魚の塩焼き",ingredients:{fish:1},factor:1.5,restaurantOnly:true},
  cafeFruit:{n:"蜜露ベリーの盛り合わせ",ingredients:{fruit:1},factor:1.4,restaurantOnly:true},
  cafeBoar:{n:"岩殻肉の炙り焼き",ingredients:{boar:1},factor:1.5,restaurantOnly:true},
  cafeTiger:{n:"バロンタイガーステーキ",ingredients:{tiger:1,herb:1},factor:1.4,restaurantOnly:true},
  cafeBacon:{n:"ベーコンボアの炙り焼き",ingredients:{baconMeat:1},factor:1.5,priceG:5200,restaurantOnly:true},
  cafePepper:{n:"ペッパーラプターの香辛焼き",ingredients:{pepperMeat:1},factor:1.5,priceG:8000,restaurantOnly:true},
  cafeGarara:{n:"ガララワニのステーキ",ingredients:{garara:1},factor:1.5,restaurantOnly:true},
  cafeIntro:{n:"杉の谷特製コース",ingredients:{frog:1,boar:1,herb:1,fish:1,fruit:1},factor:2,limited:true,restaurantOnly:true},
  cafeBio:{n:"第8ビオトープ特製コース",ingredients:{pepperMeat:1,nutFat:1,nutMeat:1,honeyAlmond:1,potatoRoot:1},factor:2,priceG:38000,limited:true,restaurantOnly:true}
 });
 Object.assign(recipes,{"caveMilkSoup":{"n":"ポキポキキノコのミルクスープ","ingredients":{"pokiMushroom":1,"milkStalactite":1},"factor":1,"priceG":9000,"restaurantOnly":true,"tier":"normal","unlockClear":3,"menuXp":{"first":304,"repeat":150}},"caveMelonDessert":{"n":"洞窟メロンのデザート","ingredients":{"caveMelon":1},"factor":1,"priceG":10000,"restaurantOnly":true,"tier":"normal","unlockClear":3,"menuXp":{"first":330,"repeat":164}},"caveCrabGrill":{"n":"岩塩ガニの炭火焼き","ingredients":{"saltCrabMeat":1},"factor":1,"priceG":13000,"restaurantOnly":true,"tier":"normal","unlockClear":3,"menuXp":{"first":396,"repeat":198}},"caveTunaSashimi":{"n":"イカマグロの刺身","ingredients":{"squidTuna":1},"factor":1,"priceG":15000,"restaurantOnly":true,"tier":"normal","unlockClear":3,"menuXp":{"first":432,"repeat":216}},"caveButterMeuniere":{"n":"バターサラマンダーのムニエル","ingredients":{"butterSalamanderMeat":1,"butterMush":1},"factor":1,"priceG":22000,"restaurantOnly":true,"tier":"high","unlockClear":3,"menuXp":{"first":630,"repeat":314}},"caveTruffleSteak":{"n":"トリュフモールのステーキ","ingredients":{"truffleMoleMeat":1},"factor":1,"priceG":25000,"restaurantOnly":true,"tier":"high","unlockClear":3,"menuXp":{"first":680,"repeat":340}},"caveDevilRoast":{"n":"デビル大蛇の豪快ロースト","ingredients":{"devilMeat":1},"factor":1,"priceG":50000,"restaurantOnly":true,"tier":"high","unlockClear":3,"menuXp":{"first":1200,"repeat":600}},"caveFullCourse":{"n":"洞窟特製フルコース","ingredients":{"saltCrabMeat":1,"butterSalamanderMeat":1,"truffleMoleMeat":1,"squidTuna":1,"milkStalactite":1,"caveMelon":1,"devilMeat":1},"factor":1,"priceG":120000,"restaurantOnly":true,"tier":"limited","unlockClear":3,"menuXp":{"first":3700,"repeat":1850},"limited":true},"regalMatsuSoup":{"n":"クリーム松茸のポタージュ","ingredients":{"cream_matsutake":1},"factor":1,"priceG":6000,"restaurantOnly":true,"tier":"normal","unlockClear":4,"menuXp":{"first":120,"repeat":60}},"regalMushSteak":{"n":"サーロインキノコのステーキ","ingredients":{"sirloin_mushroom":1},"factor":1,"priceG":12000,"restaurantOnly":true,"tier":"normal","unlockClear":4,"menuXp":{"first":340,"repeat":170}},"regalKongGrill":{"n":"ゼブラコングの炙り焼き","ingredients":{"zebra_kong_meat":1},"factor":1,"priceG":18000,"restaurantOnly":true,"tier":"normal","unlockClear":4,"menuXp":{"first":432,"repeat":216}},"regalDragonTeriyaki":{"n":"マッドドラゴンの照り焼き","ingredients":{"mud_dragon_meat":1,"soy_sauce_grasshopper":1},"factor":1,"priceG":25000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":864,"repeat":432}},"regalMorayKabayaki":{"n":"沼ウツボの蒲焼き","ingredients":{"swamp_moray_eel":1,"soy_sauce_grasshopper":1},"factor":1,"priceG":35000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":1116,"repeat":558}},"regalSnailCream":{"n":"ヤマタノツムリのクリーム煮","ingredients":{"eight_headed_snail":1,"cream_matsutake":1},"factor":1,"priceG":48000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":1480,"repeat":740}},"regalOctopusGrill":{"n":"メガオクトパスの鉄板焼き","ingredients":{"megaoctopus_meat":1},"factor":1,"priceG":50000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":1400,"repeat":700}},"regalDrumSteak":{"n":"ロックドラムの胡椒ステーキ","ingredients":{"rock_drum_meat":1,"pepper_berry":1},"factor":1,"priceG":80000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":2240,"repeat":1120}},"regalSharkCheese":{"n":"鰐鮫のチーズ焼き","ingredients":{"crocodile_shark_meat":1,"rock_cheese":1},"factor":1,"priceG":85000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":2480,"repeat":1240}},"regalBirdRoast":{"n":"ルバンダの丸焼き","ingredients":{"rubanda_meat":1},"factor":1,"priceG":90000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":1800,"repeat":900}},"regalKeeperSteak":{"n":"デビルキーパーの特製ステーキ","ingredients":{"devil_keeper_meat":1,"pepper_berry":1},"factor":1,"priceG":150000,"restaurantOnly":true,"tier":"high","unlockClear":4,"menuXp":{"first":3240,"repeat":1620}},"regalFullCourse":{"n":"リーガル高原特製フルコース","ingredients":{"sirloin_mushroom":1,"rock_drum_meat":1,"crocodile_shark_meat":1,"rubanda_meat":1,"rock_cheese":1,"milk_white_tree_sap":1,"devil_keeper_meat":1},"factor":1,"priceG":300000,"restaurantOnly":true,"tier":"limited","unlockClear":4,"menuXp":{"first":9840,"repeat":4920},"limited":true}});
 for(const f of Object.values(recipes)){if(!f.desc)f.desc="食材の持ち味を引き出した料理。"}
 recipes.herbFrog.priceG=7000;recipes.snakeSoup.priceG=12600;
 function recipeExp(id){const f=recipes[id];if(f.menuXp)return f.menuXp.first;return Math.floor(Object.entries(f.ingredients).reduce((v,[k,n])=>v+foods[k].xp*n,0)*f.factor+1e-9)}
 function recipePrice(id){const f=recipes[id];if(f.rareIngredient)return firstFoodXp(f.rareIngredient)*100;return f.priceG??Object.entries(f.ingredients).reduce((v,[k,n])=>v+stockPrice(k)*n,0)}
 function chooseSome(ids,n,r){const x=ids.slice(),o=[];while(x.length&&o.length<n)o.push(x.splice(rnd(x.length,r),1)[0]);return o}
 for(const id of rareIds){if(!foods[id]||foods[id].storyOnly)continue;recipes["rareMenu_"+id]={n:foods[id].n+"の特製料理",ingredients:{[id]:1},factor:4,menuXp:{first:firstFoodXp(id)*4,repeat:firstFoodXp(id)*2},rareIngredient:id,restaurantOnly:true,desc:"希少食材を使った特製料理。"};}
 function diningClear(s){return s.flags?.centurySoupClear?6:s.flags?.ch5Clear?5:s.flags?.regalClear?4:Math.max(0,Math.min(3,s.chapter-2))}
 function refreshDiningMenu(s,r=Math.random){const ec=s.economy,clear=diningClear(s),ids=shopFoods(s),[normalCount,highCount,limitedRate]=[[3,1,.1],[4,1,.1],[4,2,.15],[5,2,.15],[5,3,.2],[6,3,.25],[6,3,.25]][clear];const possible=Object.keys(recipes).filter(id=>!recipes[id].komatsuOnly&&!recipes[id].setsunoOnly&&(recipes[id].unlockClear??0)<=clear&&Object.keys(recipes[id].ingredients).every(k=>ids.includes(k))),normal=possible.filter(id=>!recipes[id].limited&&(recipes[id].tier?recipes[id].tier==="normal":recipeExp(id)<180)),high=possible.filter(id=>!recipes[id].limited&&(recipes[id].tier?recipes[id].tier==="high":recipeExp(id)>=180)),limited=possible.filter(id=>recipes[id].limited);ec.menu=[...chooseSome(normal,normalCount,r),...chooseSome(high,highCount,r),...(r()<limitedRate?chooseSome(limited,1,r):[]),...(r()<.05?chooseSome(eligibleRareDining(s).map(id=>"rareMenu_"+id).filter(id=>recipes[id]),1,r):[])];if(s.flags.centurySoupClear&&r()<.01)ec.menu.push("centurySoupMeal");ec.diningMenuVersion=2;ec.diningClear=clear}
 function refreshMarket(s,r=Math.random){const ec=s.economy;ec.stock={};ec.menu=[];ec.auction=[];ec.restaurantUsed=false;ec.marketChapter=s.chapter;if(!storeOpen(s))return;const ids=shopFoods(s);const k=Math.max(0,s.chapter-4);for(const [i,id] of Object.keys(rationInfo).entries()){if(i>0&&s.chapter<(i===1?3:4))continue;const max=(s.chapter<4?[3,1,1,1]:[7,3,2,1])[i]+Math.floor(k/[2,3,4,5][i]);ec.stock[id]={n:randomInt(1,max,r),price:rationInfo[id].price}}
 refreshDiningMenu(s,r);
 ec.auction=chooseSome(ids.filter(id=>foods[id].xp>=80&&!["tundraDragonMeat","helborosMeat","centurySoup"].includes(id)),2,r).map(id=>({id,price:round100(stockPrice(id)*1.5),n:1}));const rares=eligibleRareAuction(s);if(rares.length&&r()<.1){const id=rares[rnd(rares.length,r)];ec.auction.push({id,price:firstFoodXp(id)*120,n:1})}}
 function closeSetsuno(s){if(s.economy){s.economy.setsunoOpenNow=false;s.economy.setsunoUsed=false;s.economy.setsunoMenu=[];}}function rollSetsuno(s,r=Math.random){closeSetsuno(s);if(s.flags?.setsunoOpen&&r()<.05){s.economy.setsunoOpenNow=true;s.economy.setsunoMenu=setsunoRecipes.length<=5?[...setsunoRecipes]:chooseSome(setsunoRecipes,5,r);log(s,"節乃食堂が開店した！");}}function orderSetsuno(s,id){const ec=s.economy;if(s.phase!=="town"||s.dialogue||!s.flags?.setsunoOpen||!ec?.setsunoOpenNow||ec.setsunoUsed||!ec.setsunoMenu?.includes(id)||!s.party.some(a=>a.id!=="terry")||s.gold<recipePrice(id))return null;s.gold-=recipePrice(id);ec.setsunoUsed=true;const result=groupFeed(s,s.party,id,1,true,true);log(s,"節乃食堂："+recipes[id].n);return result;}
 function refreshTown(s,r=Math.random){refreshBoard(s,r);refreshMarket(s,r);rollSetsuno(s,r);s.economy.cycles++;log(s,"探索完了：酒場・施設の品揃えが更新された。")}
 function ensureKyobakuQuests(s){if(!s.flags?.ch5Clear||!s.economy)return;const ec=s.economy;for(const [target,need,reward,type,stage] of KYObAKU.quests){if([...ec.active,...ec.board].some(q=>q.target===target&&q.type===type))continue;ec.board.push({id:"q"+(++ec.serial),target,need,reward,type,stage,places:[stage],progress:0,special:false,distance:stages[stage].steps})}} function ensureShosekiQuests(s){if(!s.flags?.regalClear||!s.economy)return;const ec=s.economy;for(const [target,need,reward,type,stage] of SHOSEKI.quests){if([...ec.active,...ec.board].some(q=>q.target===target&&q.type===type))continue;ec.board.push({id:"q"+(++ec.serial),target,need,reward,type,stage,places:[stage],progress:0,special:false,distance:stages[stage].steps})}} function ensureGreatLegQuest(s){const ec=s.economy;if(!ec||!s.flags?.centurySoupClear)return;const matches=q=>q.target==="greatLegMeat"&&q.type==="food";ec.board=ec.board.filter(q=>!matches(q));if(s.flags.ch6GreatLegQuestDone||ec.active.some(matches)||(s.bag.greatLegMeat||0)<5)return;ec.board.push({id:"q"+(++ec.serial),target:"greatLegMeat",need:5,reward:1200,type:"food",stage:"iceShip",places:["iceShip"],progress:0,special:false,distance:0,oneTimeStock:true})}
 function ensureCh6Quests(s){if(!s.flags?.centurySoupClear||!s.economy)return;const ec=s.economy;for(const [target,need,reward,type,sourceStage] of CH6_APPROVED.quests){if(target==="greatLegMeat")continue;const stage=target==="helborosMeat"?"iceMountain":sourceStage;const matches=q=>q.target===target&&["food","gather","rare"].includes(q.type);if(ec.active.some(matches))continue;ec.board=ec.board.filter(q=>!matches(q));ec.board.push({id:"q"+(++ec.serial),target,need,reward,type,stage,places:[stage],progress:0,special:false,distance:stages[stage].steps});}ensureGreatLegQuest(s);for(const [target,reward,type,stage] of CH6_APPROVED.specialQuests){const hidden=["parasiteEmperor","helboros"].includes(target);ec.board=ec.board.filter(q=>!(q.target===target&&(hidden||q.special)));if(hidden){if(!ec.active.some(q=>q.target===target&&q.type==="kill"))ec.board.push({id:"q"+(++ec.serial),target,need:1,reward,type:"kill",stage:"iceMountain",places:["iceMountain"],progress:0,special:false,distance:stages.iceMountain.steps});continue;}ec.board.push({id:"q"+(++ec.serial),target,need:1,reward,type,stage,places:[stage],progress:0,special:true,distance:stage==="iceField"?stages[stage].steps:0});}}
 function initEconomy(s){if(!s.economy||s.economy.version!==1){s.economy={version:1,serial:0,cycles:0,active:[],board:[],stock:{},menu:[],auction:[],restaurantUsed:false,captures:{},lastSale:[],done:0};s.quests={active:false,done:s.quests?.done||0};refreshBoard(s);refreshMarket(s)}s.economy.caught??={};if(storeOpen(s)&&s.economy.diningMenuVersion!==2)refreshDiningMenu(s);if(!s.economy.priceRevisionCh5){for(const q of s.economy.board||[])q.reward=revisedQuestReward(q);for(const x of s.economy.auction||[])if(rareIds.has(x.id))x.price=firstFoodXp(x.id)*120;s.economy.priceRevisionCh5=true;}const eligible=new Set(eligibleRareAuction(s));s.economy.auction=(s.economy.auction||[]).filter(x=>!isRareFood(x.id)||eligible.has(x.id));if(!s.economy.shosekiQuestVersion&&s.flags?.regalClear){ensureShosekiQuests(s);s.economy.shosekiQuestVersion=1}if(s.flags?.ch5Clear&&!s.economy.kyobakuQuestVersion){ensureKyobakuQuests(s);s.economy.kyobakuQuestVersion=1}if(s.flags?.centurySoupClear&&s.economy.ch6QuestVersion!==3){for(const q of s.economy.active){if(q.target==="helborosMeat"||["parasiteEmperor","helboros"].includes(q.target)){q.stage="iceMountain";q.places=["iceMountain"];q.distance=stages.iceMountain.steps;}}ensureCh6Quests(s);s.economy.ch6QuestVersion=3}if(s.flags?.centurySoupClear&&!s.economy.chiteiQuestVersion){ensureChiteiQuests(s);s.economy.chiteiQuestVersion=1}const [normalLimit,specialLimit]=questBoardLimits(s),ec=s.economy;if(ec.questBoardLimitVersion!==1||ec.questBoardTier!==normalLimit)refreshBoard(s);else if(ec.board.filter(q=>!q.special).length>normalLimit||ec.board.filter(q=>q.special).length>specialLimit)limitQuestBoard(s);return s}
 function ensureOpenMarket(s){if(storeOpen(s)&&s.economy.marketChapter<2)refreshMarket(s);for(const id of Object.keys(s.economy.stock||{}))if(!Object.hasOwn(rationInfo,id))delete s.economy.stock[id];}
 function allocate(s,type,id,n){if(s.special||!s.economy)return 0;let used=0;for(const q of s.economy.active){if(q.type!==type||q.target!==id||q.progress>=q.need)continue;const take=Math.min(n-used,q.need-q.progress);q.progress+=take;used+=take;if(take)log(s,"依頼進捗："+questName(q)+" "+q.progress+"/"+q.need);if(used>=n)break}return used}
 function allocateFood(s,id,n){if(n>0&&foods[id])markFood(s,id);if(s.special||!s.economy)return 0;let used=0;for(const q of s.economy.active){if(!["food","gather","rare"].includes(q.type)||q.target!==id||q.progress>=q.need)continue;const take=Math.min(n-used,q.need-q.progress);q.progress+=take;used+=take;if(take)log(s,"依頼用に確保："+foods[id].n+" "+q.progress+"/"+q.need);if(used>=n)break}return used}
 function fieldFood(s,f,n,result){const isNew=!foodDiscovered(s,f),reserved=allocateFood(s,f,n),left=n-reserved;const meals=groupFeed(s,companions(s),f,1),exp=Math.max(0,...meals.map(z=>z.exp));for(const row of result.actors){row.mealExp+=exp;const m=meals.find(z=>z.id===row.id);if(m){row.adapted.push(...m.adapted);if(f==="jewel_meat"&&s.flags?.regalClear)row.fullRecovery=true}}if(left)add(s,f,left);result.food.push({id:f,n,isNew,reserved,consumed:0,left,fieldMeal:1,diners:meals.length});log(s,foods[f].n+"：同行者全員が1食ずつ実食（持ち帰り分とは別）／依頼用 "+reserved+"／持ち帰り "+left);return result.food[result.food.length-1]}
 function collectFood(s,id,n,rare=false){s._roundGrowth={};s._roundIntake={};const result=victoryResult(s,{foes:[]},0);result.kind="fieldFind";result.rare=rare;const found=fieldFood(s,id,n,result);saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;return found}
 function recordCapture(s,e){const ec=s.economy;ec.caught[e.id]=(ec.caught[e.id]||0)+1;if(s.special)return;const used=allocate(s,"capture",e.id,1);if(!used)s.economy.captures[e.id]=(s.economy.captures[e.id]||0)+1}
 function settleCaptures(s){const ec=s.economy;ec.lastSale=Object.entries(ec.captures).filter(([id,n])=>salePrices[id]&&n>0).map(([id,n])=>({id,n,total:n*salePrices[id]}));const total=ec.lastSale.reduce((v,x)=>v+x.total,0);ec.captures={};s.gold+=total;if(total)log(s,"生け捕り自動売却："+ec.lastSale.map(x=>enemies[x.id].n+"×"+x.n+" "+x.total.toLocaleString()+"G").join("／")+"　合計 "+total.toLocaleString()+"G")}
 function returnTown(s,complete){if(!s.storyPause)delete s.storyReplay;if(s.portRun){restorePortParty(s);s.portRun=null;}delete s.chainRetry;delete s.retryEncounter;s.huntMode=false;const special=s.special;if(special&&!complete)log(s,"特別依頼失敗。罰金なし・再挑戦可能。");s.special=null;s.freeRun=null;s.rareFound=null;s.lastFind=null;s.phase="town";s.stage=null;s.battle=null;s.checkpoint=null;s.story=false;settleCaptures(s);fullRecover(s);if(complete)refreshTown(s);else log(s,"途中帰還：施設の更新なし。")}
 function storyReturn(s){delete s.storyPause;delete s.storyReplay;delete s.chainRetry;s.story=false;s.freeRun=null;settleCaptures(s);fullRecover(s);refreshTown(s)}
 function acceptQuest(s,id){if(s.phase!=="town"||s.dialogue)return false;const ec=s.economy,q=ec.board.find(x=>x.id===id);if(!q)return false;if(q.special){if(["parasiteEmperor","helboros"].includes(q.target)||s.special||!freeStages(s).includes(q.stage))return false;enter(s,q.stage,false);if(s.phase!=="explore")return false;s.freeRun=null;s.special={...copy(q),remaining:q.need};log(s,"特別依頼："+questName(q));return true}if(ec.active.length>=3)return false;if(q.oneTimeStock){if(s.flags.ch6GreatLegQuestDone||(s.bag[q.target]||0)<q.need)return false;s.bag[q.target]-=q.need;q.progress=q.need;log(s,"所持食材から依頼用に "+q.need+"個確保。");}ec.board=ec.board.filter(x=>x.id!==id);ec.active.push(q);log(s,"依頼受注："+questName(q));return true}
 function reportQuest(s,id){if(s.phase!=="town")return false;const ec=s.economy,q=ec.active.find(x=>x.id===id);if(!q||q.progress<q.need||q.oneTimeStock&&s.flags.ch6GreatLegQuestDone)return false;if(q.oneTimeStock)s.flags.ch6GreatLegQuestDone=true;s.gold+=q.reward;ec.done++;ec.active=ec.active.filter(x=>x.id!==id);log(s,"依頼達成："+questName(q)+" ＋"+q.reward.toLocaleString()+"G");return true}
 function discardQuest(s,id){if(s.phase!=="town")return false;const ec=s.economy,q=ec.active.find(x=>x.id===id);if(!q)return false;if(["food","gather","rare"].includes(q.type)&&q.progress)add(s,q.target,q.progress);if(q.type==="capture"&&q.progress)ec.captures[q.target]=(ec.captures[q.target]||0)+q.progress;ec.active=ec.active.filter(x=>x.id!==id);log(s,"依頼を破棄。確保分は通常の所持品・次回帰還売却へ戻した。");if(q.oneTimeStock){ensureGreatLegQuest(s);const [normal]=questBoardLimits(s);if(ec.board.filter(q=>!q.special).length>normal)limitQuestBoard(s)}return true}
 function nextGroup(s){const q=s.special,n=Math.min(3,q.remaining);q.remaining-=n;battle(s,Array(n).fill(q.target),true,{questFinal:true});log(s,"群れの連戦：残り "+q.remaining+"体（回復なし）")}
 function startSpecialFinal(s){const q=s.special;if(!q)return;if(q.type==="specialFood"){const isNew=markFood(s,q.target),label=specialFoods[q.target].n;log(s,label+"を捕獲・依頼用に確保！");completeSpecial(s);s.lastFind={id:q.target,label,n:1,isNew,reserved:1,left:0};return}if(q.type==="group")nextGroup(s);else battle(s,[q.target],true,{variant:q.variant,questFinal:true})}
 function completeSpecial(s,result=null){const q=s.special;if(!q)return;const standalone=!result;result??={kind:"questComplete",version:1,actors:[],food:[],captured:[],sales:[],battleExp:0,goldBefore:s.gold};result.quest={name:questName(q),type:q.type,need:q.need,success:true,reward:q.reward,before:result.goldBefore};s.gold+=q.reward;s.economy.done++;log(s,"特別依頼達成："+questName(q)+" ＋"+q.reward.toLocaleString()+"G");returnTown(s,true);result.sales=copy(s.economy.lastSale);result.quest.after=s.gold;if(standalone)saveVictoryResult(s,result)}
 function buyFood(s,id,n=1,auction=false){if(setsunoFoods.has(id))return false;if(!auction&&!Object.hasOwn(rationInfo,id))return false;if(s.phase!=="town"||!storeOpen(s)||!Number.isSafeInteger(n)||n<1)return false;ensureOpenMarket(s);if(auction&&isRareFood(id)&&!eligibleRareAuction(s).includes(id))return false;if(auction&&["tundraDragonMeat","helborosMeat","centurySoup"].includes(id))return false;const item=auction?s.economy.auction.find(x=>x.id===id):s.economy.stock[id];if(!item||item.n<n||s.gold<item.price*n)return false;s.gold-=item.price*n;item.n-=n;add(s,id,n);log(s,foods[id].n+" ×"+n+" 購入");return true}
 function orderMeal(s,id){if(s.phase!=="town"||!storeOpen(s))return null;ensureOpenMarket(s);const ec=s.economy,price=ec.menu.includes(id)?recipePrice(id):Infinity;if(ec.restaurantUsed||!s.party.length||s.gold<price)return null;s.gold-=price;ec.restaurantUsed=true;const results=groupFeed(s,s.party,id,1,true,true);if(id==="centurySoupMeal")for(const a of s.party.filter(a=>a.id!=="terry")){const q=stats(a);a.hp=q.hp;a.cal=q.cal;}log(s,"レストラン："+recipes[id].n+"／全員で1食ずつ／"+results.map(z=>actors[z.id].n+" EXP+"+z.exp).join("、"));return results}

 
 function ch5Party(s,ids){
 const people=allJoined(s);const next=ids.map(id=>people.find(a=>a.id===id));if(next.some(a=>!a))throw Error("第5章の同行者が不足しています。");s.party=next;s.reserve=people.filter(a=>!next.includes(a));for(const a of next)delete a.away;for(const a of s.reserve)a.away=true;
 }
 function ch5Solo(s,id,enemy,scene){const old=snapshot(s);if(enemy==="goblinplant")old.step=7;delete old.retryEncounter;ch5Party(s,[id]);battle(s,[enemy],true,{retryState:old,retryScene:scene});}
 function ch5FinishGrin(s,b){const damage=enemies.grinpatch.hp-b.foes[0].hp;const grade=damage>=60000?"S":damage>=40000?"A":damage>=20000?"B":damage>=10000?"C":"D";s.ch5GrinResult={damage,grade,xp:{D:5000,C:10000,B:20000,A:35000,S:50000}[grade]};s.battle=null;s.phase="explore";openDialogue(s,"c5End"+grade);}
 function ch5DialogueNext(s,id){
 if(id==="c5Start"){enter(s,"wooJungle",true);openDialogue(s,"c5Entry");return;}
 if(id==="c5Entry")return;
 if(id==="c5Goblin"){s.step=8;ch5Solo(s,"terry","goblinplant","c5Goblin");return;}
 if(id==="c5GoblinFinish"){ch5Party(s,["basil","toriko","terry"]);s._roundGrowth={};const result=victoryResult(s,{foes:[]},5000);for(const a of allJoined(s))xp(s,a,5000);s.kills.goblinplant=(s.kills.goblinplant||0)+1;recover(s);result.note="テリーがゴブリンプラントを撃破！ 食材なし";saveVictoryResult(s,result);delete s._roundGrowth;return;}
 if(id==="c5Corn"){openDialogue(s,"c5Feast");return;}
 if(id==="c5Feast"){if(s.flags.bbCornEaten){openDialogue(s,"c5Grin");return;}s._roundGrowth={};s._roundIntake={};const result=victoryResult(s,{foes:[]},0);result.kind="bbFeast";s.flags.bbCornEaten=true;markFood(s,"bbCorn");for(const a of allJoined(s)){xp(s,a,15000);const row=result.actors.find(x=>x.id===a.id);row.mealExp=15000;if(s.party.includes(a)){const intake=taste(s,a,"bbCorn",1);row.intake=intake?[intake]:[];if(a.id==="toriko"){a.course??={};a.course["前菜"]="bbCorn";}sync(s,a);const st=stats(a);a.hp=st.hp;a.cal=st.cal;}}result.note="BBコーン実食！ テリーの技強化・トリコの前菜登録";openDialogue(s,"c5Grin");saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;return;}
 if(id==="c5Grin"){ch5Solo(s,"toriko","grinpatch","c5Grin");return;}
 if(id==="c5Flying"){s.flags.ch5Flying=true;for(const a of s.party)sync(s,a);return;}
 if(/^c5End[DCBAS]$/.test(id)){const q=s.ch5GrinResult;if(!q||s.flags.ch5Clear)return;ch5Party(s,["basil","toriko","terry"]);s._roundGrowth={};const result=victoryResult(s,{foes:[]},q.xp);result.kind="ch5Clear";s.flags.ch5Clear=true;for(const a of allJoined(s)){xp(s,a,q.xp);sync(s,a);}result.note="第5章クリア！ 評価 "+q.grade+"／累計与ダメージ "+q.damage.toLocaleString()+"／全加入者 EXP+"+q.xp.toLocaleString();s.phase="town";s.stage=null;s.step=0;s.checkpoint=null;s.battle=null;storyReturn(s);saveVictoryResult(s,result);delete s._roundGrowth;delete s.ch5GrinResult;return;}
 }


 const PORT_ROUTES={chitei:CHITEI.route,
  shionari:{name:"潮鳴島",fee:500,unlock:3,sea:"shionariSea",island:"shionariIsland",boss:"shionariClam",food:"shionariClamMeat",flag:"shionariClear",prefix:"pShionari",firstYield:[8,12],repeatYield:[4,6]},
  higui:{name:"火喰島",fee:1000,unlock:4,sea:"higuiSea",island:"higuiIsland",boss:"gurenBull",food:"gurenBullMeat",flag:"higuiClear",prefix:"pHigui",firstYield:[10,15],repeatYield:[5,8]},
  greenwind:{name:"緑風島",fee:2000,unlock:5,sea:"greenwindSea",island:"greenwindIsland",boss:"goldenHornSheep",food:"goldenHornSheepMeat",flag:"greenwindClear",prefix:"pGreenwind",firstYield:[5,8],repeatYield:[3,5]},
  shoseki:{name:"晶石島",fee:3000,unlock:5,sea:"shosekiSea",island:"shosekiIsland",boss:"jewelPeacock",food:"jewelPeacockMeat",flag:"shosekiClear",prefix:"pShoseki",firstYield:[5,8],repeatYield:[3,5]},kyobaku:{name:"巨瀑島",fee:4000,unlock:5,sea:"kyobakuSea",island:"kyobakuIsland",boss:"emperorIwana",food:"emperorIwanaMeat",flag:"kyobakuClear",prefix:"pKyobaku",firstYield:[6,10],repeatYield:[4,6]}
 };
 function portRoute(s){return PORT_ROUTES[s.portRun?.id]||(s.stage?.startsWith("kyobaku")?PORT_ROUTES.kyobaku:s.stage?.startsWith("shoseki")?PORT_ROUTES.shoseki:s.stage?.startsWith("greenwind")?PORT_ROUTES.greenwind:s.stage?.startsWith("higui")?PORT_ROUTES.higui:PORT_ROUTES.shionari)}
 function canStartPort(s,id="shionari"){id=id||"shionari";if(id==="chitei"&&!s.flags?.centurySoupClear)return false;const route=PORT_ROUTES[id];if(!route||s.phase!=="town"||s.dialogue||s.victory||s.chapter<route.unlock||!s.party?.length)return false;if(id==="kyobaku"&&!s.flags?.ch5Clear||id==="shoseki"&&!s.flags?.regalClear)return false;if(s.flags?.[route.flag])return true;const joined=new Set(allJoined(s).map(a=>a.id));return joined.has("basil")&&joined.has("toriko")&&(id!=="kyobaku"||joined.has("terry"))&&(id!=="shoseki"||["sunny","terry"].every(k=>joined.has(k)))&&(id!=="chitei"||["coco","sunny","terry"].every(k=>joined.has(k)))}
 function startPort(s,id="shionari",segment=null){
  id=id||"shionari";const route=PORT_ROUTES[id];if(!canStartPort(s,id)||s.gold<route.fee||id==="chitei"&&segment&&(!s.flags.chiteiClear||!["surface","depths"].includes(segment)))return false;
  closeSetsuno(s);s.checkpoint=snapshot(s);s.gold-=route.fee;
  const first=!s.flags[route.flag],people=allJoined(s),original={party:s.party.map(a=>a.id),reserve:(s.reserve||[]).map(a=>({id:a.id,away:a.away!==false}))};
  if(first&&id==="greenwind"&&!people.some(a=>a.id==="coco")){const coco=actor("coco",Math.max(1,(people.find(a=>a.id==="toriko")?.lv||45)-5));people.push(coco);original.reserve.push({id:"coco",away:true})}
  const ids=!first?original.party:id==="chitei"?["basil","toriko","coco","sunny"]:id==="kyobaku"?["basil","toriko","terry"]:id==="shoseki"?["basil","toriko","sunny","terry"]:id==="greenwind"?["basil","toriko","coco"]:["basil","toriko"];
  s.party=ids.map(id=>people.find(a=>a.id===id));s.reserve=people.filter(a=>!ids.includes(a.id));for(const a of s.party)delete a.away;for(const a of s.reserve)a.away=first?true:original.party.includes(a.id)?true:original.reserve.find(p=>p.id===a.id)?.away!==false;
  s.portRun={id,first,bossDone:false,original};if(id==="chitei"){s.portRun.segment=first?"all":segment||"surface";if(first){const t=s.reserve.find(a=>a.id==="terry");if(t)t.away=false;}}if(first&&id==="greenwind")s.flags.ch6CocoPort=true;if(first&&id==="shoseki")s.flags.ch6SunnyPort=true;for(const a of s.party)sync(s,a);s.stage=id==="chitei"&&s.portRun.segment==="depths"?route.island:route.sea;s.step=0;s.story=false;s.freeRun=null;s.huntMode=false;s.rareFound=null;s.lastFind=null;s.phase="explore";delete s.retryEncounter;
  log(s,route.name+"へ出航。船代 "+route.fee+"G");if(s.portRun.first)openDialogue(s,route.prefix+"Intro");return true
 }
 function repairShionariFirstParty(s){if(s?.portRun?.id!=="shionari"||!s.portRun.first)return;const people=allJoined(s),party=["basil","toriko"].map(id=>people.find(a=>a.id===id));if(party.some(a=>!a))return;const changed=s.party.length!==2||s.party.some((a,i)=>a.id!==party[i].id);s.party=party;s.reserve=people.filter(a=>!party.includes(a));for(const a of party)delete a.away;for(const a of s.reserve)a.away=true;if(s.battle){for(const field of ["orders","auto","poisonFilmUntil"])if(s.battle[field])for(const id of Object.keys(s.battle[field]))if(!party.some(a=>a.id===id))delete s.battle[field][id];if(s.battle.localRetry?.state)repairShionariFirstParty(s.battle.localRetry.state)}if(changed)log(s,"潮鳴島の初回同行者をバジル・トリコに修正。育成状態は保持。")}
 function restorePortParty(s){const original=s.portRun?.original;if(!original)return;const people=allJoined(s),oldParty=original.party.map(id=>people.find(a=>a.id===id)).filter(Boolean);s.party=oldParty;s.reserve=people.filter(a=>!oldParty.includes(a));for(const a of oldParty)delete a.away;for(const a of s.reserve)a.away=original.reserve.find(p=>p.id===a.id)?.away!==false;}

 function ensureChiteiQuests(s){
  if(!s.flags?.centurySoupClear||!s.economy)return;
  const ec=s.economy;
  for(const [target,need,reward,type,stage] of CHITEI.quests){
   if(ec.active.some(q=>q.target===target&&q.type===type))continue;
   if(ec.board.some(q=>q.target===target&&q.type===type))continue;
   ec.board.push({id:"q"+(++ec.serial),target,need,reward,type,stage,places:target==="glowingAsparagus"?["chiteiSurface","chiteiDepths"]:[stage],progress:0,special:false,distance:stages[stage].steps});
  }
 }
 function chiteiZone(s){
  return s.stage==="chiteiSea"?"sea":s.stage==="chiteiSurface"?"surface":s.step>5||s.portRun?.forestEntered?"forest":"cave";
 }
 function chiteiRandom(s,r=Math.random,nearby=false){
  const zone=chiteiZone(s),def=CHITEI.zones[zone],p=r(),state=snapshot(s);
  const randomBoss=zone==="forest"&&s.flags.chiteiClear&&!nearby&&p<CHITEI.bossRandomRate;
  if(randomBoss){battle(s,["drillMole"],true,{portRepeat:true,portRandom:true});s.battle.localRetry={state,route:null};return}
  if(p<def.rate){
   const count=weighted(CHITEI.countWeights,r);
   const ids=Array.from({length:count},()=>weighted(def.pool,r));
   battle(s,ids);s.battle.localRetry={state,route:null};return;
  }
  s.lastFind=collectFood(s,weighted(def.gather,r),randomInt(2,4,r));
 }
 function chiteiForward(s,r=Math.random){
  const run=s.portRun,route=CHITEI.route,state=snapshot(s);
  s.rareFound=null;s.lastFind=null;
  if(s.stage===route.sea&&s.step>=5){
   s.stage=route.surface;s.step=0;s.huntMode=false;
   if(run.first)openDialogue(s,"pChiteiLanding");return;
  }
  if(s.stage===route.surface&&s.step>=4){
   if(run.segment==="surface"){returnTown(s,true);return;}
   s.stage=route.island;s.step=0;s.huntMode=false;
   if(run.first)openDialogue(s,"pChiteiCave");return;
  }
  if(s.stage===route.island){
   if(run.first&&s.step===5&&!run.forestEntered){run.forestEntered=true;openDialogue(s,"pChiteiForest");return;}
   if(s.step>=11&&!run.bossDone){s.step=12;if(run.first)openDialogue(s,"pChiteiBoss");else portBoss(s,r);return;}
  }
  s.step=Math.min(stages[s.stage].steps,s.step+1);
  if(run.segment==="surface"&&s.stage===route.surface&&s.step===4)run.bossDone=true;
  chiteiRandom(s,r);
  if(s.battle?.localRetry)s.battle.localRetry.state=state;
 }
 function chiteiBossWin(s,b,r){
  const e=b.foes[0],total=foeData(e).xp,quantity=randomInt(4,6,r);
  const bamboo=e.portRandom?0:randomInt(...(s.portRun.first?CHITEI.bambooYield.first:CHITEI.bambooYield.repeat),r);
  s.battle=null;s.phase="explore";if(!e.portRandom)s.portRun.bossDone=true;
  if(s.portRun.first&&!s.flags.chiteiClear&&!e.portRandom){
   s.portRun.firstVictory={total,quantity,bamboo,count:1};openDialogue(s,"pChiteiFeast");return;
  }
  const result=victoryResult(s,b,total);
  for(const a of allJoined(s))xp(s,a,total);
  s.kills.drillMole=(s.kills.drillMole||0)+1;allocate(s,"kill","drillMole",1);
  fieldFood(s,"drillMoleMeat",quantity,result);
  if(bamboo)fieldFood(s,"platinumBamboo",bamboo,result);
  recover(s);result.note="ドリルモールを捕獲！ このまま探索を続けられる。";saveVictoryResult(s,result);
 }
 function finishChiteiFeast(s){
  const v=s.portRun.firstVictory;if(!v||s.flags.chiteiClear)return;
  s._roundGrowth={};s._roundMealExp={};s._roundIntake={};
  const result=victoryResult(s,{foes:[]},v.total);result.kind="chiteiFeast";
  for(const a of allJoined(s))xp(s,a,v.total);
  s.kills.drillMole=(s.kills.drillMole||0)+1;allocate(s,"kill","drillMole",1);
  const meals=groupFeed(s,s.party,"chiteiFeast",1,true,false);
  const exp=Math.max(0,...meals.map(z=>z.exp));
  for(const row of result.actors){row.mealExp+=exp;const m=meals.find(z=>z.id===row.id);if(m){row.adapted.push(...m.adapted);row.fullRecovery=true;}}
  for(const [id,n] of [["drillMoleMeat",v.quantity],["platinumBamboo",v.bamboo]]){
   const reserved=allocateFood(s,id,n),left=n-reserved;
   if(left)add(s,id,left);result.food.push({id,n,isNew:true,reserved,consumed:0,left,fieldMeal:1,diners:meals.length});
  }
  for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal;}
  s.flags.chiteiClear=true;delete s.portRun.firstVictory;result.note="ドリルモールと白金タケノコの旨煮を実食！";
  openDialogue(s,"pChiteiFarewell");saveVictoryResult(s,result);
  delete s._roundGrowth;delete s._roundMealExp;delete s._roundIntake;
 }
  function portRandom(s,r=Math.random,nearby=false){if(s.portRun.id==="chitei")return chiteiRandom(s,r,nearby);
  const route=portRoute(s),sea=s.stage===route.sea,p=r(),state=snapshot(s);if(s.portRun.id==="kyobaku"){const post=!sea&&!nearby&&(s.portRun.bossDone||s.flags.kyobakuClear);let ids=null,opts={};if(!sea&&post&&p>=.53&&p<.55){ids=["emperorIwana"];opts={portRepeat:true,portRandom:true}}else if(!sea&&post&&p>=.55&&p<.57){ids=weighted([[["kyobakuGT","kyobakuGT"],30],[["kyobakuGT","kyobakuGT","kyobakuGT"],40],[["galdGT","kyobakuGT"],20],[["galdGT","kyobakuGT","kyobakuGT"],10]],r)}else if(!sea&&p>=.57&&p<.60){ids=["crystalYamame"]}else if(p<(sea?.75:post?.53:.57)){ids=encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool);if(sea&&ids.includes("ironLobster")||ids.some(id=>["torrentEel","rockSoftshell"].includes(id)))ids=ids.slice(0,2)}if(ids){battle(s,ids,!!opts.portRandom,opts);s.battle.localRetry={state,route:null};return}if(!sea&&p>=.98){s.lastFind=collectFood(s,"centuryWaterlily",1,true);s.rareFound="centuryWaterlily";return}const f=weighted(KYObAKU.gather[s.stage],r);s.lastFind=collectFood(s,f,randomInt(...(KYObAKU.gatherYields[f]||[2,4]),r));return}if(s.portRun.id==="shoseki"){if(!sea&&!nearby&&(s.portRun.bossDone||s.flags.shosekiClear)&&p>=.55&&p<.57){battle(s,["jewelPeacock"],true,{portRepeat:true,portRandom:true});s.battle.localRetry={state,route:null};return}if(!sea&&p>=.57&&p<.60){battle(s,["opalButterfly"]);s.battle.localRetry={state,route:null};return}if(p<(sea?.75:.57)){let ids=encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool);if(ids.some(id=>["sapphireLobster","rubyCrocodile"].includes(id)))ids=ids.slice(0,2);battle(s,ids);s.battle.localRetry={state,route:null};return}if(p>=(sea?.99:.98)){const f=SHOSEKI.rare[s.stage][rnd(SHOSEKI.rare[s.stage].length,r)];s.lastFind=collectFood(s,f,1,true);s.rareFound=f;return}const f=weighted(SHOSEKI.gather[s.stage],r);s.lastFind=collectFood(s,f,randomInt(...(SHOSEKI.gatherYields[f]||[2,4]),r));return}const green=route.boss==="goldenHornSheep",battleRate=green?(sea?.75:.60):(sea?.8:.65);
  if(!sea&&(s.portRun.bossDone||green&&s.flags[route.flag])&&!nearby&&p>=battleRate-.02&&p<battleRate){const count=green?weighted([[1,50],[2,30],[3,20]],r):1;battle(s,Array(count).fill(route.boss),true,{portRepeat:true,portRandom:true});s.battle.localRetry={state,route:null};return}
  if(p<battleRate){battle(s,encounter(s.stage,r,nearby?nearbyHuntPool(s):stages[s.stage].pool));s.battle.localRetry={state,route:null};return}
  const rare=SHIONARI.rare[s.stage]?.[0];if(rare&&p>=.99){s.lastFind=collectFood(s,rare,1,true);s.rareFound=rare;return}
  s.lastFind=collectFood(s,weighted(SHIONARI.gather[s.stage],r),randomInt(2,3,r));
 }
 function portForward(s,r=Math.random){if(s.portRun.id==="chitei")return chiteiForward(s,r);
  const route=portRoute(s),state=snapshot(s),last=stages[route.island].bossStep;s.rareFound=null;s.lastFind=null;
  if(s.stage===route.sea&&s.step>=stages[route.sea].steps){s.stage=route.island;s.step=0;s.huntMode=false;if(s.portRun.first)openDialogue(s,route.prefix+"Landing");else log(s,route.name+"に上陸した。");return}
  if(s.stage===route.island&&!s.portRun.bossDone&&s.step>=last-1){s.step=last;if(s.portRun.first)openDialogue(s,route.prefix+"Boss");else portBoss(s,r);return}
  s.step=Math.min(stages[s.stage].steps,s.step+1);if(s.portRun.id==="kyobaku"&&s.portRun.first&&s.stage===route.island){if(s.step===8&&!s.flags.dialogue_pKyobakuForest){openDialogue(s,"pKyobakuForest");return}if(s.step===13&&!s.portRun.gtDone){openDialogue(s,"pKyobakuMeet");return}}if(s.portRun.id==="shoseki"&&s.portRun.first&&s.stage===route.island&&s.step===5&&!s.flags.dialogue_pShosekiForest){openDialogue(s,"pShosekiForest");return}portRandom(s,r);if(s.battle?.localRetry)s.battle.localRetry.state=state;
 }
 function portBoss(s,r=Math.random){
  const route=portRoute(s),last=stages[route.island].bossStep,retry=snapshot(s);retry.step=last-1;s.step=last;
  const count=route.boss==="goldenHornSheep"?(s.portRun.first?3:weighted([[1,20],[2,40],[3,40]],r)):1;
  battle(s,Array(count).fill(route.boss),true,{portRepeat:!s.portRun.first,localRetry:true,retryState:retry,retryScene:s.portRun.first?route.prefix+"Boss":null});
  if(s.battle.localRetry?.route&&!s.portRun.first)s.battle.localRetry.route.step=last;
  if(!["goldenHornSheep","jewelPeacock","emperorIwana","drillMole"].includes(route.boss))log(s,route.boss==="gurenBull"?"紅蓮牛：攻撃力180（+0%）":"潮鳴貝：貝殻閉鎖中");
 }
 function kyobakuParty(s,ids){const people=allJoined(s);s.party=ids.map(k=>people.find(a=>a.id===k)).filter(Boolean);s.reserve=people.filter(a=>!s.party.includes(a));for(const a of s.party)delete a.away;for(const a of s.reserve)a.away=true;} function kyobakuGTWin(s,b){const total=b.foes.reduce((v,e)=>v+foeData(e).xp,0),result=victoryResult(s,b,total);result.noRecovery=true;for(const a of allJoined(s)){const hp=a.hp,cal=a.cal;xp(s,a,total);a.hp=hp;a.cal=cal}for(const e of b.foes)s.kills[e.id]=(s.kills[e.id]||0)+1;s.battle=null;s.phase="explore";if(s.portRun.gtPhase==="mob"){kyobakuParty(s,["basil"]);s.portRun.gtPhase="duel";openDialogue(s,"pKyobakuDuel")}else{kyobakuParty(s,["basil","toriko","terry"]);delete s.portRun.gtPhase;s.portRun.gtDone=true;openDialogue(s,"pKyobakuDuelEnd")}result.note="食材獲得なし／連戦回復なし";saveVictoryResult(s,result)} function portDialogueNext(s,id){if(id.startsWith("pChitei")){if(id==="pChiteiBoss")portBoss(s);else if(id==="pChiteiFeast"&&s.portRun?.firstVictory)finishChiteiFeast(s);else if(id==="pChiteiFarewell")returnTown(s,true);return;}if(id==="pKyobakuMeet"){const retry=snapshot(s);kyobakuParty(s,["toriko","terry"]);s.portRun.gtPhase="mob";battle(s,["kyobakuGT","kyobakuGT"],true,{localRetry:true,retryState:retry,retryScene:"pKyobakuMeet"});return}if(id==="pKyobakuDuel"){const retry=snapshot(s);kyobakuParty(s,["basil"]);battle(s,["galdGT"],true,{localRetry:true,retryState:retry,retryScene:"pKyobakuDuel"});return}if(id==="pKyobakuForest"){return}if(id==="pKyobakuFarewell"){returnTown(s,true);return}
  const route=portRoute(s);if(id===route.prefix+"Boss")portBoss(s);
  if(id===route.prefix+"Feast"&&s.portRun?.firstVictory)finishPortFeast(s);
  if(id==="pShosekiForest"){portRandom(s);return}if(id==="pGreenwindFarewell"||id==="pShosekiFarewell"){returnTown(s,true);}
 }
 function portClamWin(s,b,r){
  const route=portRoute(s),e=b.foes[0],total=b.foes.reduce((n,f)=>n+foeData(f).xp,0),quantity=b.foes.reduce((n,f)=>n+randomInt(...(f.portRepeat?route.repeatYield:route.firstYield),r),0);
  s.battle=null;s.phase="explore";if(!e.portRandom)s.portRun.bossDone=true;
  if(s.portRun.first&&!s.flags[route.flag]&&!e.portRandom){s.portRun.firstVictory={total,quantity,count:b.foes.length};openDialogue(s,route.prefix+"Feast");return}
  const result=victoryResult(s,b,total);for(const a of allJoined(s))xp(s,a,total);s.kills[route.boss]=(s.kills[route.boss]||0)+b.foes.length;allocate(s,"kill",route.boss,b.foes.length);fieldFood(s,route.food,quantity,result);recover(s);result.note=enemies[route.boss].n+"を捕獲！ このまま探索を続けられる。";saveVictoryResult(s,result)
 }
 function finishPortFeast(s){
  const route=portRoute(s),v=s.portRun.firstVictory;s._roundGrowth={};s._roundIntake={};const result=victoryResult(s,{foes:[]},v.total);result.kind=route.boss==="emperorIwana"?"kyobakuFeast":route.boss==="jewelPeacock"?"shosekiFeast":route.boss==="goldenHornSheep"?"greenwindFeast":route.boss==="gurenBull"?"higuiFeast":"shionariFeast";
  for(const a of allJoined(s))xp(s,a,v.total);s.kills[route.boss]=(s.kills[route.boss]||0)+(v.count||1);allocate(s,"kill",route.boss,v.count||1);
  if(["gurenBull","goldenHornSheep","jewelPeacock","emperorIwana"].includes(route.boss)){
   const f=route.food,n=v.quantity,isNew=!foodDiscovered(s,f),reserved=allocateFood(s,f,n),left=n-reserved,meals=groupFeed(s,s.party,route.boss==="emperorIwana"?"kyobakuFeast":route.boss==="jewelPeacock"?"shosekiPeacockRoast":route.boss==="goldenHornSheep"?"greenwindSheepRoast":"higuiSteak",1,true,false),exp=Math.max(0,...meals.map(z=>z.exp));
   for(const row of result.actors){row.mealExp+=exp;const m=meals.find(z=>z.id===row.id);if(m)row.adapted.push(...m.adapted)}
   if(left)add(s,f,left);result.food.push({id:f,n,isNew,reserved,consumed:0,left,fieldMeal:1,diners:meals.length});
  }else fieldFood(s,route.food,v.quantity,result);
  s.flags[route.flag]=true;if(route.boss==="emperorIwana"){delete s.portRun.firstVictory;result.note="皇帝イワナ尽くしを実食！";openDialogue(s,"pKyobakuFarewell");saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;return;}if(route.boss==="jewelPeacock"){delete s.portRun.firstVictory;result.note="宝晶孔雀の黄金ローストを実食！";openDialogue(s,"pShosekiFarewell");saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;return;}if(route.boss==="goldenHornSheep"){delete s.portRun.firstVictory;result.note="黄金角羊の香草ローストを実食！";openDialogue(s,"pGreenwindFarewell");saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;return;}result.note=route.name+"の初回遠征完了！ "+enemies[route.boss].n+"を実食して帰港。";returnTown(s,true);result.sales=copy(s.economy.lastSale);saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;
 }

 const {combatStats,autoBuffText,autoRemaining,regalFloor,regalInterruption,regalAfterRound,regalRandom,regalForward,regalWin,regalDialogueNext}=createRegalRuntime({allJoined,actor,sync,log,stages,openDialogue,battle,stats,foeData,alive,unlockAuto,weighted,rnd,collectFood,victoryResult,xp,allocate,enemies,repeatYields,yields,randomInt,harvest,fieldFood,recover,saveVictoryResult,need,markFood,taste,growth,adaptationGain,fullRecover,storyReturn,enter,damage,snapshot,encounter,nearbyHuntPool,beginStoryChain,endStoryChain,resetPrematureJewel});
 const ch6=createCh6Runtime({scenes:CH6_DIALOGUE,dialogues:DIALOGUE,allJoined,party:ch5Party,stats,growth,xp,sync,fullRecover,taste,victoryResult,saveVictoryResult,openDialogue,battle,beginStoryChain,endStoryChain,foeData,allocate,harvest,fieldFood,recover,combatStats,damage,courseBonus,coursePower,alive,storyReturn,log});
 return {selectCh6Retry,canStoryReturn,canStartPort,startPort,freeChapterGroups,regalFreeAreas,combatStats,autoBuffText,autoRemaining,nextStepHasBoss,canNearbyHunt,nearbyHunt,chooseTarget,companions,bench,revealedAdaptation,firstFoodXp,repeatFoodXp,eligibleRareAuction,isRareFood,isRareMenu,marketAlerts,allJoined,leave,freeProgress,isFreeExplore,freeBossId,areaFoodIds,foodDiscovered,dismissVictory,salePrices,variants,foeData,knockAllowed,knockChance,rationInfo,rationSkills,freeStages,clearedStages,storeOpen,ensureOpenMarket,questTypes,questName,acceptQuest,reportQuest,discardQuest,recipeExp,recipePrice,buyFood,orderMeal,orderSetsuno,rollSetsuno,adaptationType,adaptationGain,dialogueNext,seenDialogue,foods,recipes,yields,repeatYields,harvest,maxMeals,mealXp,eatMeals,komatsuGrowth,komatsuFactor,komatsuRecipeUnlocked,enemies,actors,skills,stages,need,stats,fresh,actor,alive,available,log,add,meal,enter,encounter,battle,forward,resolve,retreat,story,damage,slots,courseData,courseBonus,coursePower,cost,learned,sync,selectRank,setCourse,previewCourse,migrate,unlockAuto,unlockGrowth,join,ranks,family,combo};
})();
