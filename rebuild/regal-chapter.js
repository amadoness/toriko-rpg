/* Chapter 4 data; selected latest approved dialogue and encounter specifications. */
const REGAL_CHAPTER={
  "enemies": {
    "zebraKong": {
      "n": "ゼブラコング",
      "cl": 9,
      "hp": 1500,
      "atk": 110,
      "def": 35,
      "spd": 85,
      "xp": 350,
      "ai": [
        [
          "殴打",
          1,
          65
        ],
        [
          "両腕打撃",
          1.4,
          35
        ]
      ],
      "food": "zebra_kong_meat"
    },
    "mudDragon": {
      "n": "マッドドラゴン",
      "cl": 13,
      "hp": 1900,
      "atk": 135,
      "def": 45,
      "spd": 70,
      "xp": 450,
      "ai": [
        [
          "噛みつき",
          1,
          60
        ],
        [
          "尾撃",
          1.35,
          40
        ]
      ],
      "food": "mud_dragon_meat"
    },
    "gangHood": {
      "n": "ギャングフッド",
      "cl": 15,
      "hp": 2000,
      "atk": 145,
      "def": 40,
      "spd": 110,
      "xp": 500,
      "ai": [
        [
          "噛みつき",
          1.1,
          60
        ],
        [
          "連続牙",
          0.7,
          40,
          "multi",
          2
        ]
      ],
      "food": "gang_hood_meat"
    },
    "swampMoray": {
      "n": "沼ウツボ",
      "cl": 18,
      "hp": 2300,
      "atk": 155,
      "def": 45,
      "spd": 90,
      "xp": 550,
      "ai": [
        [
          "噛みつき",
          1.1,
          70
        ],
        [
          "巻きつき",
          1.45,
          30
        ]
      ],
      "food": "swamp_moray_eel"
    },
    "eightSnail": {
      "n": "ヤマタノツムリ",
      "cl": 23,
      "hp": 2800,
      "atk": 160,
      "def": 75,
      "spd": 35,
      "xp": 700,
      "ai": [
        [
          "頭突き",
          1,
          60
        ],
        [
          "連続頭突き",
          0.65,
          40,
          "multi",
          3
        ]
      ],
      "food": "eight_headed_snail"
    },
    "megaOctopus": {
      "n": "メガオクトパス",
      "cl": "不明",
      "hp": 3000,
      "atk": 175,
      "def": 50,
      "spd": 85,
      "xp": 750,
      "ai": [
        [
          "触手打撃",
          1,
          50
        ],
        [
          "連続触手",
          0.7,
          35,
          "multi",
          2
        ],
        [
          "触手なぎ払い",
          0.8,
          15,
          "all"
        ]
      ],
      "food": "megaoctopus_meat"
    },
    "rockDrum": {
      "n": "ロックドラム",
      "cl": 27,
      "hp": 3500,
      "atk": 180,
      "def": 90,
      "spd": 45,
      "xp": 850,
      "ai": [
        [
          "体当たり",
          1,
          65
        ],
        [
          "岩の一撃",
          1.45,
          35
        ]
      ],
      "food": "rock_drum_meat"
    },
    "crocShark": {
      "n": "鰐鮫",
      "cl": 27,
      "hp": 3300,
      "atk": 190,
      "def": 60,
      "spd": 95,
      "xp": 850,
      "ai": [
        [
          "噛みつき",
          1.2,
          65
        ],
        [
          "尾撃",
          1,
          35,
          "all"
        ]
      ],
      "food": "crocodile_shark_meat"
    },
    "obsaurus": {
      "n": "オブサウルス",
      "cl": "不明",
      "hp": 3500,
      "atk": 200,
      "def": 60,
      "spd": 120,
      "xp": 900,
      "ai": [
        [
          "牙撃",
          1.1,
          60
        ],
        [
          "突進",
          1.5,
          40
        ]
      ],
      "food": "obsaurus_meat"
    },
    "rubanda": {
      "n": "怪鳥ルバンダ",
      "cl": 30,
      "hp": 3200,
      "atk": 200,
      "def": 50,
      "spd": 150,
      "xp": 950,
      "ai": [
        [
          "急降下",
          1.3,
          70
        ],
        [
          "翼撃",
          0.85,
          30,
          "all"
        ]
      ],
      "food": "rubanda_meat"
    },
    "heavycliff": {
      "n": "ヘビークリフ",
      "cl": 30,
      "hp": 3800,
      "atk": 210,
      "def": 70,
      "spd": 80,
      "xp": 1000,
      "ai": [
        [
          "打撃",
          1,
          65
        ],
        [
          "強打",
          1.4,
          35
        ]
      ],
      "food": "heavycliff_meat"
    },
    "denden": {
      "n": "デンデンヘビ",
      "cl": "不明",
      "hp": 650,
      "atk": 65,
      "def": 15,
      "spd": 60,
      "xp": 100,
      "ai": [
        [
          "噛みつき",
          1,
          100
        ]
      ]
    },
    "devilKeeper": {
      "n": "デビルキーパー",
      "cl": 39,
      "hp": 30000,
      "atk": 620,
      "def": 140,
      "spd": 180,
      "xp": 6000,
      "ai": [
        [
          "爪撃",
          1.5,
          40
        ],
        [
          "角突き",
          2,
          30
        ],
        [
          "巨体突進",
          1.2,
          20,
          "all"
        ],
        [
          "連続爪撃",
          0.9,
          10,
          "multi",
          3
        ]
      ],
      "food": "devil_keeper_meat"
    },
    "regalMammoth": {
      "n": "リーガルマンモス",
      "cl": "不明",
      "hp": 500000,
      "atk": 3000,
      "def": 1000,
      "spd": 50,
      "xp": 150000,
      "ai": [
        [
          "踏みつけ",
          1.5,
          30
        ],
        [
          "鼻の振り回し",
          1,
          30,
          "all"
        ],
        [
          "巨体突進",
          2,
          25,
          "all"
        ],
        [
          "牙による突き上げ",
          2.5,
          15
        ]
      ],
      "food": "regal_mammoth_meat"
    },
    "gido": {
      "n": "大型GTロボ",
      "machine": true,
      "hp": 7500,
      "atk": 300,
      "def": 100,
      "spd": 100,
      "xp": 3500,
      "ai": [
        [
          "通常打撃",
          1,
          45
        ],
        [
          "ピーラーショット",
          0.9,
          35,
          "multi",
          3
        ],
        [
          "ヘルファイア",
          2.8,
          20
        ]
      ]
    },
    "sedoll": {
      "n": "セドルGTロボ",
      "machine": true,
      "hp": 8500,
      "atk": 320,
      "def": 110,
      "spd": 150,
      "xp": 3500,
      "ai": [
        [
          "通常打撃",
          1,
          25
        ],
        [
          "スプレッドビーム",
          0.85,
          50,
          "multi",
          4
        ],
        [
          "セドルラッシュ",
          1.1,
          25,
          "multi",
          3
        ]
      ]
    },
    "rozma": {
      "n": "ロズマGTロボ",
      "machine": true,
      "hp": 6500,
      "atk": 280,
      "def": 80,
      "spd": 230,
      "xp": 3000,
      "ai": [
        [
          "通常斬撃",
          1,
          40
        ],
        [
          "双刃斬",
          1.2,
          40,
          "multi",
          2
        ],
        [
          "高速連続斬",
          0.9,
          20,
          "multi",
          4
        ]
      ]
    },
    "starjun": {
      "n": "GTロボ",
      "machine": true,
      "hp": 30000,
      "atk": 800,
      "def": 220,
      "spd": 300,
      "xp": 15000,
      "ai": [
        [
          "通常打撃",
          1,
          40
        ],
        [
          "ミートハンマー",
          2.2,
          25
        ],
        [
          "ミキサーパンチ",
          3.5,
          20
        ],
        [
          "ビーム発射",
          2.8,
          15
        ]
      ]
    }
  },
  "foods": {
    "black_grass": {
      "n": "黒草",
      "xp": 15,
      "cl": 1,
      "exactXp": true,
      "desc": "黒草"
    },
    "cocoa_mayonnaise": {
      "n": "ココアマヨネーズ",
      "xp": 20,
      "cl": 1,
      "exactXp": true,
      "desc": "ココアマヨネーズ"
    },
    "cream_matsutake": {
      "n": "クリーム松茸",
      "xp": 40,
      "cl": 3,
      "exactXp": true,
      "desc": "クリーム松茸"
    },
    "sirloin_mushroom": {
      "n": "サーロインキノコ",
      "xp": 100,
      "cl": 7,
      "exactXp": true,
      "desc": "サーロインキノコ",
      "compatible": {
        "sunny": {
          "def": 0.04,
          "hp": 0.03
        }
      }
    },
    "soy_sauce_grasshopper": {
      "n": "醤油バッタの醤油",
      "xp": 60,
      "cl": 5,
      "exactXp": true,
      "desc": "醤油バッタの醤油"
    },
    "gang_hood_meat": {
      "n": "ギャングフッドの肉",
      "xp": 200,
      "cl": 15,
      "exactXp": true,
      "desc": "ギャングフッドの肉"
    },
    "rock_drum_meat": {
      "n": "ロックドラムの肉",
      "xp": 400,
      "cl": 27,
      "exactXp": true,
      "desc": "ロックドラムの肉",
      "compatible": {
        "sunny": {
          "hp": 0.05,
          "def": 0.05
        }
      }
    },
    "zebra_kong_meat": {
      "n": "ゼブラコングの肉",
      "xp": 120,
      "cl": 9,
      "exactXp": true,
      "desc": "ゼブラコングの肉"
    },
    "mud_dragon_meat": {
      "n": "マッドドラゴンの肉",
      "xp": 180,
      "cl": 13,
      "exactXp": true,
      "desc": "マッドドラゴンの肉"
    },
    "swamp_moray_eel": {
      "n": "沼ウツボの身",
      "xp": 250,
      "cl": 18,
      "exactXp": true,
      "desc": "沼ウツボの身",
      "compatible": {
        "coco": {
          "atk": 0.04,
          "cal": 0.05
        }
      }
    },
    "eight_headed_snail": {
      "n": "ヤマタノツムリの身",
      "xp": 330,
      "cl": 23,
      "exactXp": true,
      "desc": "ヤマタノツムリの身"
    },
    "crocodile_shark_meat": {
      "n": "鰐鮫の肉",
      "xp": 400,
      "cl": 27,
      "exactXp": true,
      "desc": "鰐鮫の肉",
      "compatible": {
        "toriko": {
          "atk": 0.05,
          "hp": 0.04
        }
      }
    },
    "rubanda_meat": {
      "n": "ルバンダの肉",
      "xp": 450,
      "cl": 30,
      "exactXp": true,
      "desc": "ルバンダの肉"
    },
    "devil_keeper_meat": {
      "n": "デビルキーパーの肉",
      "xp": 650,
      "cl": 39,
      "exactXp": true,
      "desc": "デビルキーパーの肉",
      "compatible": {
        "basil": {
          "atk": 0.06,
          "def": 0.04
        }
      }
    },
    "milk_white_tree_sap": {
      "n": "ミルク白樹の樹液",
      "xp": 130,
      "cl": 10,
      "exactXp": true,
      "desc": "ミルク白樹の樹液"
    },
    "pepper_berry": {
      "n": "胡椒ベリー",
      "xp": 160,
      "cl": 12,
      "exactXp": true,
      "desc": "胡椒ベリー",
      "compatible": {
        "basil": {
          "atk": 0.03,
          "cal": 0.03
        }
      }
    },
    "swamp_lotus_root": {
      "n": "沼レンコン",
      "xp": 190,
      "cl": 14,
      "exactXp": true,
      "desc": "沼レンコン"
    },
    "rock_cheese": {
      "n": "岩石チーズ",
      "xp": 220,
      "cl": 16,
      "exactXp": true,
      "desc": "岩石チーズ"
    },
    "silver_melon": {
      "n": "白銀メロン",
      "xp": 1200,
      "cl": 25,
      "exactXp": true,
      "desc": "白銀メロン",
      "rare": true
    },
    "heavycliff_meat": {
      "n": "ヘビークリフの肉",
      "xp": 500,
      "cl": 30,
      "exactXp": true,
      "desc": "ヘビークリフの肉"
    },
    "megaoctopus_meat": {
      "n": "メガオクトパスの身",
      "xp": 350,
      "cl": "不明",
      "exactXp": true,
      "desc": "メガオクトパスの身"
    },
    "obsaurus_meat": {
      "n": "オブサウルスの肉",
      "xp": 420,
      "cl": "不明",
      "exactXp": true,
      "desc": "オブサウルスの肉"
    },
    "regal_mammoth_meat": {
      "n": "リーガルマンモスの肉",
      "xp": 3000,
      "cl": "不明",
      "exactXp": true,
      "desc": "リーガルマンモスの肉",
      "compatible": {
        "toriko": {
          "hp": 0.05,
          "atk": 0.05
        },
        "basil": {
          "hp": 0.05,
          "def": 0.05
        }
      }
    },
    "jewel_meat": {
      "n": "ジュエルミート",
      "xp": 30000,
      "cl": "不明",
      "exactXp": true,
      "desc": "ジュエルミート",
      "compatible": {
        "basil": {
          "hp": 0.1,
          "atk": 0.12,
          "def": 0.08,
          "spd": 0.08,
          "cal": 0.15
        },
        "toriko": {
          "hp": 0.4,
          "atk": 0.5,
          "def": 0.3,
          "spd": 0.25,
          "cal": 0.5
        },
        "coco": {
          "hp": 0.08,
          "atk": 0.08,
          "def": 0.05,
          "spd": 0.08,
          "cal": 0.1
        },
        "sunny": {
          "hp": 0.35,
          "atk": 0.4,
          "def": 0.25,
          "spd": 0.3,
          "cal": 0.45
        }
      },
      "storyOnly": true,
      "adaptType": {
        "toriko": "原作重要適合",
        "sunny": "原作重要適合"
      }
    }
  },
  "yields": {
    "zebraKong": [
      2,
      2
    ],
    "mudDragon": [
      3,
      3
    ],
    "gangHood": [
      3,
      3
    ],
    "swampMoray": [
      3,
      3
    ],
    "eightSnail": [
      4,
      4
    ],
    "megaOctopus": [
      4,
      4
    ],
    "rockDrum": [
      5,
      5
    ],
    "crocShark": [
      5,
      5
    ],
    "obsaurus": [
      5,
      5
    ],
    "rubanda": [
      4,
      4
    ],
    "heavycliff": [
      6,
      6
    ],
    "devilKeeper": [
      15,
      20
    ],
    "regalMammoth": [
      50,
      80
    ]
  },
  "sales": {
    "zebraKong": 30000,
    "mudDragon": 55000,
    "gangHood": 70000,
    "swampMoray": 100000,
    "eightSnail": 160000,
    "megaOctopus": 190000,
    "rockDrum": 230000,
    "crocShark": 230000,
    "obsaurus": 260000,
    "rubanda": 300000,
    "heavycliff": 300000,
    "denden": 5000
  },
  "stages": {
    "regalBlack": {
      "n": "ブラックカーペット",
      "steps": 6,
      "pool": [
        [
          "zebraKong",
          30
        ],
        [
          "mudDragon",
          25
        ],
        [
          "gangHood",
          25
        ],
        [
          "rockDrum",
          20
        ]
      ],
      "recommended": 55
    },
    "regalWhite": {
      "n": "ホワイトフォレスト",
      "steps": 15,
      "pool": [
        [
          "zebraKong",
          15
        ],
        [
          "mudDragon",
          25
        ],
        [
          "swampMoray",
          25
        ],
        [
          "eightSnail",
          20
        ],
        [
          "rubanda",
          15
        ]
      ],
      "recommended": 65
    },
    "regalInside": {
      "n": "リーガルマンモス体内",
      "steps": 10,
      "pool": [
        [
          "denden",
          20
        ],
        [
          "megaOctopus",
          35
        ],
        [
          "eightSnail",
          20
        ],
        [
          "crocShark",
          25
        ]
      ],
      "recommended": 65
    },
    "regalDeep": {
      "n": "リーガルマンモス体内・深部",
      "steps": 8,
      "pool": [
        [
          "denden",
          20
        ],
        [
          "megaOctopus",
          35
        ],
        [
          "eightSnail",
          20
        ],
        [
          "crocShark",
          25
        ]
      ],
      "recommended": 65
    },
    "regalSolo": {
      "n": "リーガル高原・体内",
      "steps": 1,
      "pool": [],
      "recommended": 65
    },
    "regalFree": {
      "n": "第1ビオトープ",
      "steps": 20,
      "pool": [
        [
          "zebraKong",
          10
        ],
        [
          "mudDragon",
          10
        ],
        [
          "gangHood",
          10
        ],
        [
          "swampMoray",
          10
        ],
        [
          "eightSnail",
          10
        ],
        [
          "rockDrum",
          10
        ],
        [
          "crocShark",
          10
        ],
        [
          "obsaurus",
          10
        ],
        [
          "rubanda",
          10
        ],
        [
          "heavycliff",
          10
        ]
      ],
      "boss": "devilKeeper",
      "recommended": 85
    }
  },
  "gather": {
    "regalBlack": [
      [
        "black_grass",
        20
      ],
      [
        "cocoa_mayonnaise",
        15
      ],
      [
        "cream_matsutake",
        20
      ],
      [
        "sirloin_mushroom",
        15
      ],
      [
        "soy_sauce_grasshopper",
        15
      ],
      [
        "pepper_berry",
        15
      ]
    ],
    "regalWhite": [
      [
        "milk_white_tree_sap",
        25
      ],
      [
        "pepper_berry",
        20
      ],
      [
        "swamp_lotus_root",
        20
      ],
      [
        "cream_matsutake",
        15
      ],
      [
        "rock_cheese",
        20
      ]
    ],
    "regalInside": [
      [
        "soy_sauce_grasshopper",
        30
      ],
      [
        "megaoctopus_meat",
        25
      ],
      [
        "swamp_moray_eel",
        20
      ],
      [
        "eight_headed_snail",
        25
      ]
    ],
    "regalDeep": [
      [
        "soy_sauce_grasshopper",
        30
      ],
      [
        "megaoctopus_meat",
        25
      ],
      [
        "swamp_moray_eel",
        20
      ],
      [
        "eight_headed_snail",
        25
      ]
    ],
    "regalFree": [
      [
        "black_grass",
        1
      ],
      [
        "cocoa_mayonnaise",
        1
      ],
      [
        "cream_matsutake",
        1
      ],
      [
        "sirloin_mushroom",
        1
      ],
      [
        "soy_sauce_grasshopper",
        1
      ],
      [
        "pepper_berry",
        1
      ],
      [
        "milk_white_tree_sap",
        1
      ],
      [
        "swamp_lotus_root",
        1
      ],
      [
        "rock_cheese",
        1
      ]
    ]
  },
  "repeatYields": {
    "devilKeeper": [
      5,
      8
    ],
    "regalMammoth": [
      25,
      40
    ]
  }
};
Object.assign(DIALOGUE,{
  "rMeal": {
    "title": "マンサムのフルコース",
    "bg": "rCafeteria",
    "left": [
      "basil",
      "toriko",
      "komatsu",
      "terry"
    ],
    "lines": [
      [
        "mansam",
        "ガハハハ！ 腹が減っただろう！ 俺のフルコースを食っていけ！",
        "マンサム"
      ],
      [
        "komatsu",
        "所長のフルコースですか！？",
        "小松"
      ],
      [
        "basil",
        "すごい……どの料理からも酒の匂いがするぞ……",
        "バジル"
      ],
      [
        "toriko",
        "相変わらず酒ばっかりだな！",
        "トリコ"
      ],
      [
        "",
        "一行はマンサムのフルコースを堪能する。しかし、テリーは食事に口をつけなかった。"
      ],
      [
        "komatsu",
        "あれ？ テリーは食べないんですか？",
        "小松"
      ],
      [
        "toriko",
        "腹が減ってねぇのかな？",
        "トリコ"
      ],
      [
        "",
        "リンから、サニーがリーガルマンモスを捕獲したとの報告が入った。"
      ]
    ]
  },
  "rSunny": {
    "title": "美食四天王・サニー",
    "bg": "rExterior",
    "left": [
      "basil",
      "toriko",
      "komatsu",
      "terry",
      "rin"
    ],
    "lines": [
      [
        "komatsu",
        "えええっ！？ あんな巨大な猛獣を一人で！？",
        "小松"
      ],
      [
        "basil",
        "……あれが四天王のサニーさんか！",
        "バジル"
      ],
      [
        "sunny",
        "トリコじゃん。久しぶりだな",
        "サニー"
      ],
      [
        "",
        "捕獲されたのは子供のリーガルマンモスだった。一行は親を求めてリーガル高原へ向かう。"
      ]
    ]
  },
  "rStart": {
    "title": "第1ビオトープ",
    "bg": "rBlack",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "マンサムから第1ビオトープの生息地について説明を受けた。"
      ],
      [
        "",
        "子マンモスを狙うギャングフッドが現れたが、サニーが髪でノッキングした。"
      ]
    ]
  },
  "rRock": {
    "title": "ロックドラム",
    "bg": "rBlack",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "ロックドラムが3体現れた！"
      ]
    ]
  },
  "rSplit": {
    "title": "分断",
    "bg": "rWhite",
    "left": [
      "basil",
      "toriko",
      "rin"
    ],
    "lines": [
      [
        "",
        "戦いの後、一行は分断された。バジル、トリコ、リンはホワイトフォレストへ。サニー、小松、テリーは別行動となった。"
      ]
    ]
  },
  "rRin": {
    "title": "ホワイトフォレスト",
    "bg": "rWhite",
    "left": [
      "basil",
      "toriko",
      "rin"
    ],
    "lines": [
      [
        "",
        "リンと共に森の奥へ進む。"
      ],
      [
        "",
        "テリーが姿を現し、道を示した後、別の気配を追って離れた。"
      ]
    ]
  },
  "rHigh": {
    "title": "リーガル高原",
    "bg": "rPlateau",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "サニー、小松と再合流した。"
      ],
      [
        "",
        "巨大なリーガルマンモスが落下してきた。ヘビークリフが3体襲ってくる！"
      ]
    ]
  },
  "rCoco": {
    "title": "ココの登場",
    "bg": "rPlateau",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "さらに3体のヘビークリフが現れたが、ココが毒で無力化した。"
      ],
      [
        "toriko",
        "ココ！",
        "トリコ"
      ],
      [
        "komatsu",
        "ココさん！！",
        "小松"
      ],
      [
        "coco",
        "どうやら間に合ったみたいだね",
        "ココ"
      ]
    ]
  },
  "rPoison": {
    "title": "ココの毒",
    "bg": "rPlateau",
    "left": [
      "basil",
      "toriko",
      "sunny"
    ],
    "lines": [
      [
        "komatsu",
        "あんなに巨大なリーガルマンモスをどうやって捕獲するんですか！？",
        "小松"
      ],
      [
        "toriko",
        "さすがにあの巨体を相手にするのは骨が折れるな……。",
        "トリコ"
      ],
      [
        "coco",
        "僕に任せてくれないか？",
        "ココ"
      ],
      [
        "basil",
        "何か方法があるんですか？",
        "バジル"
      ],
      [
        "coco",
        "毒を使って動きを止めてみるよ。",
        "ココ"
      ],
      [
        "",
        "ココの毒によって、リーガルマンモスの動きが徐々に止まっていく。"
      ],
      [
        "komatsu",
        "す、すごい……！",
        "小松"
      ],
      [
        "sunny",
        "相変わらず便利な毒だし。",
        "サニー"
      ],
      [
        "toriko",
        "よし！ 今のうちに体内に入るぞ！",
        "トリコ"
      ]
    ]
  },
  "rGido": {
    "title": "大型GTロボ襲来",
    "bg": "rWall",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "リーガルマンモスの体内へ入ろうとした一行の前に、巨大なGTロボが現れる。"
      ],
      [
        "komatsu",
        "ま、またあのロボットですか！？",
        "小松"
      ],
      [
        "basil",
        "コロシアムに現れた奴よりも遥かにデカいぞ……！",
        "バジル"
      ],
      [
        "toriko",
        "美食會か……！",
        "トリコ"
      ],
      [
        "gido",
        "ジュエルミートは渡さんぞ。",
        "大型GTロボ"
      ],
      [
        "coco",
        "トリコ、ここは僕に任せてくれ。",
        "ココ"
      ],
      [
        "toriko",
        "大丈夫か、ココ？",
        "トリコ"
      ],
      [
        "coco",
        "ああ。みんなは先に行ってくれ。",
        "ココ"
      ],
      [
        "sunny",
        "じゃ、任せたし。",
        "サニー"
      ],
      [
        "toriko",
        "よし、行くぞ！",
        "トリコ"
      ],
      [
        "",
        "ココを残し、一行はリーガルマンモスの体内へと向かった。"
      ]
    ]
  },
  "rRozIntro": {
    "title": "その頃……",
    "bg": "rDeep",
    "left": [],
    "lines": [
      [
        "",
        "その頃、リーガルマンモスの体内では、すでにセドルとロズマがそれぞれジュエルミートを探していた。"
      ],
      [
        "rozma",
        "随分と広い体内だな……。",
        "ロズマ"
      ],
      [
        "rozma",
        "他の奴らより先にジュエルミートを見つけてやる。",
        "ロズマ"
      ],
      [
        "rozma",
        "そうすれば、俺も支部長に昇格できるかもしれんな。",
        "ロズマ"
      ],
      [
        "",
        "ロズマは体内のさらに奥へと進んでいった。"
      ]
    ]
  },
  "rTerry": {
    "title": "テリーの別行動",
    "bg": "rDevil",
    "left": [
      "terry"
    ],
    "lines": [
      [
        "",
        "その頃、テリーはスタージュンのGTロボと対峙していた。"
      ],
      [
        "terry",
        "グルルル……。",
        "テリー"
      ],
      [
        "starjun",
        "バトルウルフか。……相手をしてやれ。",
        "？？？"
      ],
      [
        "",
        "スタージュンはオブサウルスを残し、リーガルマンモスへ向かった。"
      ]
    ]
  },
  "rGidoFight": {
    "title": "ココ対大型GTロボ",
    "bg": "rWall",
    "left": [
      "coco"
    ],
    "lines": [
      [
        "gido",
        "毒を使う四天王か。だが、このGTロボに毒は効かんぞ。",
        "ギド"
      ],
      [
        "coco",
        "そうだね。普通の毒では倒せそうにない。",
        "ココ"
      ],
      [
        "gido",
        "ならば、お前に勝ち目はない！",
        "ギド"
      ],
      [
        "coco",
        "……それはどうかな。",
        "ココ"
      ]
    ]
  },
  "rGidoWin": {
    "title": "妨害毒",
    "bg": "rWall",
    "left": [
      "coco"
    ],
    "lines": [
      [
        "gido",
        "どうした？ もう毒も尽きたか？",
        "ギド"
      ],
      [
        "coco",
        "……そろそろだね。",
        "ココ"
      ],
      [
        "gido",
        "なに！？",
        "ギド"
      ],
      [
        "",
        "突然、大型GTロボがバランスを崩す。"
      ],
      [
        "coco",
        "妨害毒（ポイズンジャミング）。君のロボットはもうまともに動けないよ。",
        "ココ"
      ],
      [
        "",
        "大型GTロボは地面に倒れ、動かなくなった。"
      ],
      [
        "coco",
        "さて……トリコたちは無事かな。",
        "ココ"
      ]
    ]
  },
  "rInside": {
    "title": "リーガルマンモス体内",
    "bg": "rEntrance",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "ココに大型GTロボを任せ、一行はリーガルマンモスの体内へと侵入した。"
      ],
      [
        "komatsu",
        "ここ、本当にマンモスの体内なんですか！？",
        "小松"
      ],
      [
        "basil",
        "まるで巨大な洞窟だな……。",
        "バジル"
      ],
      [
        "sunny",
        "体内にも猛獣がいるみたいだし。",
        "サニー"
      ],
      [
        "toriko",
        "気をつけろよ。ジュエルミートがどこにあるのかも分からねぇ。",
        "トリコ"
      ],
      [
        "rin",
        "早く見つけようよ、トリコ！",
        "リン"
      ],
      [
        "toriko",
        "よし、奥へ進むぞ！",
        "トリコ"
      ]
    ]
  },
  "rSedoll": {
    "title": "セドルのGTロボ",
    "bg": "rPass",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "体内を進む一行の前に、別のGTロボが姿を現した。"
      ],
      [
        "basil",
        "またGTロボか……！",
        "バジル"
      ],
      [
        "sedoll",
        "ほう、美食四天王が二人もいるとはな。",
        "セドル"
      ],
      [
        "sunny",
        "トリコ、こいつはオレがやるし。",
        "サニー"
      ],
      [
        "toriko",
        "任せたぞ、サニー！",
        "トリコ"
      ],
      [
        "sunny",
        "さっさとジュエルミートを見つけてこいよ。",
        "サニー"
      ],
      [
        "",
        "サニーを残し、一行はさらに奥へと進んだ。"
      ]
    ]
  },
  "rSedollWin": {
    "title": "20万本髪パンチ",
    "bg": "rPass",
    "left": [
      "sunny"
    ],
    "lines": [
      [
        "sedoll",
        "そろそろ触覚を使う力も残っていないようだな。",
        "セドル"
      ],
      [
        "sunny",
        "……そう思うか？",
        "サニー"
      ],
      [
        "",
        "サニーがわずかに残った力を振り絞り、20万本髪パンチを放つ。"
      ],
      [
        "sedoll",
        "なっ！？",
        "セドル"
      ],
      [
        "",
        "サニーの触覚がGTロボの内部に侵入し、核を締め付ける。"
      ],
      [
        "sunny",
        "これで終わりだし。",
        "サニー"
      ],
      [
        "",
        "GTロボは機能を停止した。"
      ]
    ]
  },
  "rRozma": {
    "title": "ロズマとの遭遇",
    "bg": "rDeep",
    "left": [
      "basil",
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "rozma",
        "チッ……IGOの美食屋か。",
        "ロズマ"
      ],
      [
        "toriko",
        "またGTロボかよ……。",
        "トリコ"
      ],
      [
        "basil",
        "トリコさん、ここは俺に任せてください。",
        "バジル"
      ],
      [
        "toriko",
        "……ダメだ。こいつは今のお前には荷が重すぎる。",
        "トリコ"
      ],
      [
        "basil",
        "分かっています。でも、ここで二人とも足止めされるわけにはいきません。",
        "バジル"
      ],
      [
        "rozma",
        "ハッ！ 四天王でもない雑魚が、俺を止めるつもりか？",
        "ロズマ"
      ],
      [
        "basil",
        "トリコさん。俺も今まで、ただついてきただけじゃありません。",
        "バジル"
      ],
      [
        "basil",
        "ガララワニやデビル大蛇との戦いを経て、俺も強くなりました。",
        "バジル"
      ],
      [
        "toriko",
        "……勝てる自信はあるのか？",
        "トリコ"
      ],
      [
        "basil",
        "正直、分かりません。でも、ここは俺が引き受けます。",
        "バジル"
      ],
      [
        "komatsu",
        "バジルさん……。",
        "小松"
      ],
      [
        "",
        "トリコはバジルの目をじっと見つめた。"
      ],
      [
        "toriko",
        "……いい目をするようになったじゃねぇか。",
        "トリコ"
      ],
      [
        "toriko",
        "分かった。ここはお前に任せる。",
        "トリコ"
      ],
      [
        "toriko",
        "ただし、絶対に死ぬなよ。ジュエルミートはみんなで食うんだからな。",
        "トリコ"
      ],
      [
        "basil",
        "……はい！",
        "バジル"
      ],
      [
        "toriko",
        "行くぞ、小松、リン！",
        "トリコ"
      ],
      [
        "rozma",
        "随分と甘い師匠だな。後悔することになるぞ。",
        "ロズマ"
      ],
      [
        "basil",
        "トリコさんが俺を信じてくれたんだ。絶対に負けるわけにはいかねぇ。",
        "バジル"
      ],
      [
        "",
        "バジルはこれまでで最も強大な敵との、単独戦闘に挑む。"
      ]
    ]
  },
  "rHeatFreeze": {
    "title": "熱凍撃の誕生",
    "bg": "rDeep",
    "left": [
      "basil"
    ],
    "lines": [
      [
        "rozma",
        "なかなかしぶといな。だが、その程度の攻撃ではこのGTロボは破壊できんぞ。",
        "ロズマ"
      ],
      [
        "basil",
        "はぁ……はぁ……。",
        "バジル"
      ],
      [
        "basil",
        "（灼拳も凍拳も効いてはいる……。だが、決定打にはならねぇ……。）",
        "バジル"
      ],
      [
        "rozma",
        "そろそろ自分と四天王との実力差が分かったんじゃないか？",
        "ロズマ"
      ],
      [
        "rozma",
        "大人しく師匠の後ろに隠れていればよかったものを。",
        "ロズマ"
      ],
      [
        "basil",
        "……うるせぇよ。",
        "バジル"
      ],
      [
        "basil",
        "（考えろ……俺にしかできないことがあるはずだ。）",
        "バジル"
      ],
      [
        "basil",
        "（トリコさんにはトリコさんの戦い方がある。ココさんにも、サニーさんにも……。）",
        "バジル"
      ],
      [
        "basil",
        "（俺には……温度を操る力がある。）",
        "バジル"
      ],
      [
        "",
        "バジルはこれまでの戦いを思い返した。"
      ],
      [
        "basil",
        "（今までは相手に合わせて熱と冷気を使い分けてきた……。）",
        "バジル"
      ],
      [
        "basil",
        "……使い分ける？",
        "バジル"
      ],
      [
        "basil",
        "（そうか……！ 別々に使う必要なんてねぇんだ！）",
        "バジル"
      ],
      [
        "rozma",
        "何をブツブツ言っている！",
        "ロズマ"
      ],
      [
        "",
        "バジルはロズマの外装に拳を当て、急激に加熱した直後、極限まで冷却した。"
      ],
      [
        "rozma",
        "なっ……！？",
        "ロズマ"
      ],
      [
        "",
        "GTロボの外装に大きな亀裂が走る。"
      ],
      [
        "basil",
        "……やっぱりだ。急激な温度変化に、その頑丈な体が耐えられなかったんだ。",
        "バジル"
      ],
      [
        "rozma",
        "貴様……何をした！？",
        "ロズマ"
      ],
      [
        "basil",
        "トリコさんは俺を信じて、この戦いを任せてくれた。",
        "バジル"
      ],
      [
        "basil",
        "いつまでも守られてばかりの弟子じゃいられねぇ。",
        "バジル"
      ],
      [
        "basil",
        "俺は俺の戦い方で、あんたを倒す！！",
        "バジル"
      ],
      [
        "",
        "バジルは加熱と冷却、相反する二つの力を一つの技へと昇華させた。"
      ],
      [
        "rozma",
        "四天王でもない貴様ごときが……調子に乗るな！！",
        "ロズマ"
      ],
      [
        "basil",
        "さあ、続きをやろうぜ。",
        "バジル"
      ]
    ]
  },
  "rRozWin": {
    "title": "ロズマ撃破",
    "bg": "rDeep",
    "left": [
      "basil"
    ],
    "lines": [
      [
        "rozma",
        "バ、バカな……この俺が……四天王でもない奴に……。",
        "ロズマ"
      ],
      [
        "basil",
        "はぁ……はぁ……。",
        "バジル"
      ],
      [
        "rozma",
        "貴様……名前は……？",
        "ロズマ"
      ],
      [
        "basil",
        "バジルだ。美食屋のバジル。",
        "バジル"
      ],
      [
        "rozma",
        "バジル……覚えておくぞ……。",
        "ロズマ"
      ],
      [
        "",
        "ロズマのGTロボは完全に機能を停止した。"
      ],
      [
        "basil",
        "……勝ったのか……俺が……。",
        "バジル"
      ],
      [
        "",
        "全身に疲労と痛みが押し寄せる。バジルはその場に膝をついた。"
      ],
      [
        "basil",
        "トリコさん……俺、勝ちましたよ……。",
        "バジル"
      ],
      [
        "basil",
        "……って、休んでる場合じゃねぇ！",
        "バジル"
      ],
      [
        "basil",
        "早く追いつかないと……！",
        "バジル"
      ]
    ]
  },
  "rSunnyOut": {
    "title": "マンモスのくしゃみ",
    "bg": "rPlateau",
    "left": [
      "sunny",
      "coco"
    ],
    "lines": [
      [
        "",
        "リーガルマンモスのくしゃみでサニーは体外へ排出された。キッスに拾われ、ココと合流した。バジルは体内に残りトリコを追う。"
      ]
    ]
  },
  "rStarApproach": {
    "title": "不吉な気配",
    "bg": "rPass",
    "left": [
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "トリコは食材にも目をくれず、体内を急いで進んでいた。"
      ],
      [
        "komatsu",
        "いつもなら何か食べながら進むトリコさんが……。何かあったんでしょうか……？",
        "小松"
      ],
      [
        "toriko",
        "オイオイ……まさかだとは思うが……。",
        "トリコ"
      ],
      [
        "toriko",
        "このネットリへばりつくような不吉な気配……。",
        "トリコ"
      ],
      [
        "toriko",
        "そんなバカな……！！ アイツが進入って来てる――！！？",
        "トリコ"
      ],
      [
        "toriko",
        "ならば絶対にはち合うワケにはいかねェ！！",
        "トリコ"
      ]
    ]
  },
  "rStar": {
    "title": "最悪の遭遇",
    "bg": "rDeep",
    "left": [
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "komatsu",
        "どんどん明るくなってきましたね！",
        "小松"
      ],
      [
        "toriko",
        "ジュエルミートは近いぞ！",
        "トリコ"
      ],
      [
        "",
        "小松のすぐ背後に、音もなくGTロボが姿を現した。"
      ],
      [
        "toriko",
        "！！",
        "トリコ"
      ],
      [
        "toriko",
        "どけぇ小松！！！！",
        "トリコ"
      ],
      [
        "komatsu",
        "え……？",
        "小松"
      ],
      [
        "komatsu",
        "ぎゃあああああ！！",
        "小松"
      ],
      [
        "rin",
        "トリコ！！？",
        "リン"
      ],
      [
        "",
        "トリコは渾身の威嚇を放つ。しかし、GTロボは全く動じなかった。"
      ]
    ]
  },
  "rRinHurt": {
    "title": "リンの負傷",
    "bg": "rDeep",
    "left": [
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "スタージュンの攻撃によって、トリコは吹き飛ばされた。"
      ],
      [
        "rin",
        "トリコ！！",
        "リン"
      ],
      [
        "",
        "直後、GTロボの攻撃を受けたリンが崩れ落ちる。"
      ],
      [
        "komatsu",
        "トリコさん！！！ リンさーん！！！",
        "小松"
      ],
      [
        "",
        "トリコの意識は深い闇へと沈んでいった。"
      ]
    ]
  },
  "rDemon": {
    "title": "意識の中",
    "bg": "rDark",
    "left": [
      "toriko"
    ],
    "lines": [
      [
        "",
        "トリコは、何者かが自分自身の肉体を食べている光景を目にした。"
      ],
      [
        "toriko",
        "な……何だ……！？",
        "トリコ"
      ],
      [
        "toriko",
        "誰だこいつは……。",
        "トリコ"
      ],
      [
        "toriko",
        "オレ……！？ オレを食ってるのか？",
        "トリコ"
      ],
      [
        "redDemon",
        "タイムリミットは5分だ。",
        "赤鬼"
      ],
      [
        "redDemon",
        "急いで何か口に入れろ。",
        "赤鬼"
      ],
      [
        "redDemon",
        "そうだな……できれば最高に美味いもんがいい。",
        "赤鬼"
      ],
      [
        "redDemon",
        "細胞は進化する。",
        "赤鬼"
      ]
    ]
  },
  "rAuto": {
    "title": "オートファジー",
    "bg": "rDeep",
    "left": [
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "komatsu",
        "トリコさん！！！ リンさーん！！！",
        "小松"
      ],
      [
        "starjun",
        "邪魔さえしなければ、死ぬことはなかったのに……。",
        "？？？"
      ],
      [
        "starjun",
        "洞窟の砂浜のようにな。",
        "？？？"
      ],
      [
        "",
        "突然、GTロボの肩に手が置かれた。"
      ],
      [
        "toriko",
        "おい。",
        "トリコ"
      ],
      [
        "toriko",
        "誰が死んだって？",
        "トリコ"
      ],
      [
        "starjun",
        "！",
        "？？？"
      ]
    ]
  },
  "rAutoTalk": {
    "title": "自食作用",
    "bg": "rDeep",
    "left": [
      "toriko"
    ],
    "lines": [
      [
        "starjun",
        "オートファジーが発動している?!",
        "？？？"
      ]
    ]
  },
  "rDefeat": {
    "title": "再び敗北",
    "bg": "rDeep",
    "left": [
      "toriko",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "自食作用によって力を増したトリコだったが、それでもスタージュンには及ばなかった。"
      ],
      [
        "",
        "スタージュンの強烈な一撃によって、トリコは体内のさらに奥へと吹き飛ばされた。"
      ]
    ]
  },
  "rBasil": {
    "title": "バジルの合流",
    "bg": "rDeep",
    "left": [
      "basil",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "basil",
        "トリコさん！ 小松さん！",
        "バジル"
      ],
      [
        "komatsu",
        "バジルさん！！",
        "小松"
      ],
      [
        "basil",
        "！！",
        "バジル"
      ],
      [
        "basil",
        "リンさん！？ しっかりしてください！！",
        "バジル"
      ],
      [
        "komatsu",
        "トリコさんも……あのGTロボに……！！",
        "小松"
      ],
      [
        "basil",
        "なに……！？",
        "バジル"
      ],
      [
        "",
        "バジルはスタージュンのGTロボを睨みつけた。"
      ],
      [
        "basil",
        "（なんだ……この気配……。ロズマとは比較にならねぇ……。）",
        "バジル"
      ],
      [
        "",
        "ロズマとの戦いで消耗したバジルには、もはやスタージュンと戦えるだけの力は残っていなかった。"
      ],
      [
        "basil",
        "小松さん、リンさんのそばにいてください。",
        "バジル"
      ],
      [
        "komatsu",
        "は、はい……！",
        "小松"
      ],
      [
        "",
        "バジルは二人を守るようにGTロボの前に立った。"
      ]
    ]
  },
  "rJewel": {
    "title": "ジュエルミート発見",
    "bg": "rJewel",
    "left": [
      "toriko"
    ],
    "lines": [
      [
        "",
        "一方、吹き飛ばされたトリコは、眩い光に包まれていた。"
      ],
      [
        "toriko",
        "……ん……。",
        "トリコ"
      ],
      [
        "toriko",
        "（なんだ……この匂い……。）",
        "トリコ"
      ],
      [
        "",
        "トリコが顔を上げると、そこには美しく輝く巨大な肉の塊があった。"
      ],
      [
        "toriko",
        "……！！",
        "トリコ"
      ],
      [
        "toriko",
        "ジュエル……ミート……！！",
        "トリコ"
      ]
    ]
  },
  "rAwake": {
    "title": "グルメ細胞の進化",
    "bg": "rJewel",
    "left": [
      "toriko"
    ],
    "lines": [
      [
        "toriko",
        "……いただきます。",
        "トリコ"
      ],
      [
        "",
        "トリコはジュエルミートにかぶりついた。"
      ],
      [
        "toriko",
        "！！！",
        "トリコ"
      ],
      [
        "toriko",
        "う……うめェェェ……！！！！",
        "トリコ"
      ],
      [
        "",
        "その瞬間、トリコの全身のグルメ細胞が猛烈な勢いで活性化した。"
      ],
      [
        "",
        "傷ついた肉体が回復し、全身から力が溢れ出す。"
      ],
      [
        "toriko",
        "……すげェ……。",
        "トリコ"
      ],
      [
        "toriko",
        "ごちそうさまでした！！",
        "トリコ"
      ]
    ]
  },
  "rFinal": {
    "title": "覚醒したトリコ",
    "bg": "rDeep",
    "left": [
      "toriko",
      "basil",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "komatsu",
        "トリコさん！？",
        "小松"
      ],
      [
        "basil",
        "（なんだ……この凄まじい気配は……！？）",
        "バジル"
      ],
      [
        "starjun",
        "（間違いない……細胞が進化している。）",
        "スタージュン"
      ],
      [
        "starjun",
        "（ジュエルミートを食べたのか！！）",
        "スタージュン"
      ],
      [
        "starjun",
        "おもしろい！",
        "スタージュン"
      ],
      [
        "",
        "トリコはGTロボの目の前まで歩み寄った。"
      ],
      [
        "toriko",
        "名を……。",
        "トリコ"
      ],
      [
        "starjun",
        "私の名はスタージュン。",
        "スタージュン"
      ],
      [
        "toriko",
        "……スタージュン。",
        "トリコ"
      ],
      [
        "starjun",
        "私にとってGTロボは足手まとい以外の何でもない……。",
        "スタージュン"
      ],
      [
        "starjun",
        "パワーアップしたお前の実力を見せてもらおう。",
        "スタージュン"
      ],
      [
        "toriko",
        "……そうかい……。",
        "トリコ"
      ],
      [
        "toriko",
        "なら……くれぐれも後悔しないようにな。",
        "トリコ"
      ]
    ]
  },
  "rArm": {
    "title": "ミキサーパンチ",
    "bg": "rDeep",
    "left": [
      "toriko"
    ],
    "lines": [
      [
        "starjun",
        "ミキサー！！",
        "スタージュン"
      ],
      [
        "",
        "スタージュンのミキサーパンチがトリコの腹部に直撃した。しかし、その回転は止まった。"
      ],
      [
        "starjun",
        "（止まった……強靭な筋繊維にミキサーが絡まったか。）",
        "スタージュン"
      ],
      [
        "",
        "トリコはGTロボの腕をつかんだ。"
      ],
      [
        "toriko",
        "ナイフ！！！！",
        "トリコ"
      ],
      [
        "",
        "トリコはナイフを連続で放ち、GTロボの片腕を切断した。"
      ]
    ]
  },
  "rFinish": {
    "title": "スタージュン撃破",
    "bg": "rDeep",
    "left": [
      "toriko",
      "basil",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "",
        "トリコは拳に力を込めた。"
      ],
      [
        "toriko",
        "10連……。",
        "トリコ"
      ],
      [
        "starjun",
        "なるほど、ここまでか……。",
        "スタージュン"
      ],
      [
        "starjun",
        "私もジュエルミートを食べてみたかったが……。",
        "スタージュン"
      ],
      [
        "starjun",
        "また会おう、次は生身でな。",
        "スタージュン"
      ],
      [
        "toriko",
        "ああ。",
        "トリコ"
      ],
      [
        "toriko",
        "釘パンチ！！",
        "トリコ"
      ],
      [
        "",
        "10発の衝撃がGTロボの肉体を貫く。"
      ],
      [
        "",
        "GTロボは吹き飛ばされ、機能を停止した。"
      ],
      [
        "komatsu",
        "や……やったぁぁぁ！！！",
        "小松"
      ],
      [
        "basil",
        "トリコさん……すげぇ……。",
        "バジル"
      ],
      [
        "",
        "トリコはすぐにリンのもとへ駆け寄った。"
      ]
    ]
  },
  "rRinSaved": {
    "title": "リンの生還",
    "bg": "rDeep",
    "left": [
      "toriko",
      "basil",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "toriko",
        "リン……！！",
        "トリコ"
      ],
      [
        "komatsu",
        "トリコさん！！ リンさんが……！！",
        "小松"
      ],
      [
        "rin",
        "……トリコ……。",
        "リン"
      ],
      [
        "toriko",
        "！！",
        "トリコ"
      ],
      [
        "basil",
        "リンさん……生きてる！！",
        "バジル"
      ],
      [
        "",
        "リンのグルメ細胞は活性化し、かろうじて命をつなぎ止めていた。"
      ],
      [
        "komatsu",
        "よかった……本当によかった……！！",
        "小松"
      ],
      [
        "toriko",
        "さあ、帰るぞ。ジュエルミートを持ってな！",
        "トリコ"
      ]
    ]
  },
  "rReunion": {
    "title": "再合流",
    "bg": "rPlateau",
    "left": [
      "toriko",
      "basil",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "sunny",
        "おせーじゃん、トリコ！",
        "サニー"
      ],
      [
        "coco",
        "無事だったか……！",
        "ココ"
      ],
      [
        "toriko",
        "ああ。ジュエルミートも手に入れたぜ！",
        "トリコ"
      ],
      [
        "sunny",
        "リン！？ どうしたんだよ！？",
        "サニー"
      ],
      [
        "toriko",
        "大丈夫だ。命に別状はねぇ。",
        "トリコ"
      ],
      [
        "",
        "その時、遠くからテリーが姿を現した。"
      ],
      [
        "komatsu",
        "テリー！！",
        "小松"
      ],
      [
        "basil",
        "あれは……オブサウルス！？",
        "バジル"
      ],
      [
        "sunny",
        "なんか従えてんじゃん！！",
        "サニー"
      ],
      [
        "toriko",
        "ハッハッハ！！ さすがだな、テリー！！",
        "トリコ"
      ],
      [
        "",
        "テリーはオブサウルスを従え、仲間のもとへ帰ってきた。"
      ]
    ]
  },
  "rFeast": {
    "title": "ジュエルミート実食",
    "bg": "rCafeteria",
    "left": [
      "basil",
      "toriko",
      "sunny",
      "coco",
      "terry",
      "komatsu",
      "rin"
    ],
    "lines": [
      [
        "mansam",
        "よくやったな、お前ら！！",
        "マンサム"
      ],
      [
        "komatsu",
        "皆さん、お待たせしました！",
        "小松"
      ],
      [
        "",
        "小松が調理したジュエルミートが食卓に並べられた。"
      ],
      [
        "toriko",
        "いただきます！！",
        "トリコ"
      ],
      [
        "basil",
        "う……うまい！！",
        "バジル"
      ],
      [
        "sunny",
        "美しすぎるじゃん……！！",
        "サニー"
      ],
      [
        "coco",
        "これはすごい……！！",
        "ココ"
      ],
      [
        "",
        "バジル、ココ、サニーのグルメ細胞が活性化した。"
      ],
      [
        "sunny",
        "決めた！ オレのフルコースのメインディッシュはジュエルミートだ！！",
        "サニー"
      ]
    ]
  }
});
