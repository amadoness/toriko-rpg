const KYObAKU={
  "enemies": {
    "waveMackerel": {
      "n": "波切りサバ",
      "cl": 20,
      "hp": 3500,
      "atk": 220,
      "def": 45,
      "spd": 220,
      "xp": 800,
      "food": "waveMackerelMeat",
      "ai": [
        [
          "波切り突進",
          1.6,
          60
        ],
        [
          "高速尾撃",
          0.9,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "ironLobster": {
      "n": "鉄甲イセエビ",
      "cl": 27,
      "hp": 6000,
      "atk": 320,
      "def": 200,
      "spd": 65,
      "xp": 1400,
      "food": "ironLobsterMeat",
      "ai": [
        [
          "鉄甲大鋏",
          2,
          60
        ],
        [
          "双鋏",
          1.2,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "jadeAyu": {
      "n": "翡翠アユ",
      "cl": 18,
      "hp": 2800,
      "atk": 190,
      "def": 35,
      "spd": 180,
      "xp": 650,
      "food": "jadeAyuMeat",
      "ai": [
        [
          "水面突進",
          1.4,
          60
        ],
        [
          "連続体当たり",
          0.8,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "streamCrab": {
      "n": "渓流オオガニ",
      "cl": 25,
      "hp": 5500,
      "atk": 300,
      "def": 180,
      "spd": 60,
      "xp": 1200,
      "food": "streamCrabMeat",
      "ai": [
        [
          "大鋏打撃",
          1.8,
          60
        ],
        [
          "鋏乱打",
          0.9,
          40,
          "multi",
          3
        ]
      ],
      "original": true
    },
    "torrentEel": {
      "n": "激流ウナギ",
      "cl": 30,
      "hp": 7500,
      "atk": 380,
      "def": 90,
      "spd": 190,
      "xp": 1800,
      "food": "torrentEelMeat",
      "ai": [
        [
          "締め付け",
          2,
          40
        ],
        [
          "激流尾撃",
          1.4,
          30,
          "all"
        ],
        [
          "連続噛みつき",
          0.9,
          30,
          "multi",
          3
        ]
      ],
      "original": true
    },
    "rockSoftshell": {
      "n": "岩鎧スッポン",
      "cl": 33,
      "hp": 10000,
      "atk": 420,
      "def": 300,
      "spd": 40,
      "xp": 2200,
      "food": "rockSoftshellMeat",
      "ai": [
        [
          "岩砕き噛撃",
          2.5,
          40
        ],
        [
          "甲羅突進",
          1.8,
          40
        ],
        [
          "硬化",
          0,
          20,
          "armor"
        ]
      ],
      "original": true
    },
    "crystalYamame": {
      "n": "水晶ヤマメ",
      "cl": 36,
      "hp": 9000,
      "atk": 450,
      "def": 110,
      "spd": 320,
      "xp": 4000,
      "food": "crystalYamameMeat",
      "ai": [
        [
          "水晶刃",
          2,
          40
        ],
        [
          "高速連撃",
          1,
          35,
          "multi",
          4
        ],
        [
          "水流砲",
          1.5,
          25,
          "all"
        ]
      ],
      "original": true
    },
    "emperorIwana": {
      "n": "皇帝イワナ",
      "cl": 40,
      "hp": 40000,
      "atk": 650,
      "def": 180,
      "spd": 300,
      "xp": 10000,
      "food": "emperorIwanaMeat",
      "ai": [
        [
          "皇帝突進",
          2,
          35
        ],
        [
          "激流尾撃",
          1.5,
          25,
          "all"
        ],
        [
          "瀑流連撃",
          1.1,
          25,
          "multi",
          4
        ],
        [
          "大瀑水砲",
          3.5,
          15
        ]
      ],
      "original": true
    },
    "kyobakuGT": {
      "n": "GTロボ",
      "hp": 5500,
      "atk": 230,
      "def": 80,
      "spd": 120,
      "xp": 1000,
      "machine": true,
      "ai": [
        [
          "打撃",
          1.05,
          50
        ],
        [
          "光線",
          1.4,
          30
        ],
        [
          "連続攻撃",
          0.55,
          20,
          "multi",
          3
        ]
      ]
    },
    "galdGT": {
      "n": "ガルドのGTロボ",
      "hp": 20000,
      "atk": 700,
      "def": 250,
      "spd": 250,
      "xp": 12000,
      "machine": true,
      "original": true,
      "ai": [
        [
          "通常打撃",
          1.3,
          30
        ],
        [
          "剛拳",
          2.2,
          30
        ],
        [
          "連続打撃",
          0.9,
          25,
          "multi",
          3
        ],
        [
          "高出力ビーム",
          3,
          15
        ]
      ]
    }
  },
  "foods": {
    "waveMackerelMeat": {
      "n": "波切りサバの身",
      "cl": 20,
      "xp": 900,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "spd": 0.08
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "ironLobsterMeat": {
      "n": "鉄甲イセエビの身",
      "cl": 27,
      "xp": 1500,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "def": 0.1
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "jadeAyuMeat": {
      "n": "翡翠アユの身",
      "cl": 18,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "spd": 0.08
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "streamCrabMeat": {
      "n": "渓流オオガニの爪肉",
      "cl": 25,
      "xp": 1400,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "atk": 0.08
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "torrentEelMeat": {
      "n": "激流ウナギの身",
      "cl": 30,
      "xp": 1800,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "hp": 0.15,
          "atk": 0.2,
          "def": 0.1,
          "spd": 0.15,
          "cal": 0.15
        }
      },
      "adaptType": {
        "toriko": "重要適合"
      }
    },
    "rockSoftshellMeat": {
      "n": "岩鎧スッポンの肉",
      "cl": 33,
      "xp": 2200,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "crystalYamameMeat": {
      "n": "水晶ヤマメの身",
      "cl": 36,
      "xp": 4000,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の希少な極上食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "hp": 0.15,
          "atk": 0.2,
          "def": 0.1,
          "spd": 0.25,
          "cal": 0.2
        }
      },
      "adaptType": {
        "coco": "重要適合"
      }
    },
    "emperorIwanaMeat": {
      "n": "皇帝イワナの身",
      "cl": 40,
      "xp": 7000,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の希少な極上食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.2,
          "atk": 0.25,
          "def": 0.15,
          "spd": 0.15,
          "cal": 0.2
        }
      },
      "adaptType": {
        "basil": "重要適合"
      }
    },
    "clearWasabi": {
      "n": "清流ワサビ",
      "cl": 12,
      "xp": 500,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "giantFuki": {
      "n": "巨大フキノトウ",
      "cl": 15,
      "xp": 650,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "waterHoneyFern": {
      "n": "水蜜ゼンマイ",
      "cl": 18,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "cal": 0.08
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "jadeCress": {
      "n": "翡翠クレソン",
      "cl": 21,
      "xp": 1000,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.05,
          "cal": 0.05
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "goldLotus": {
      "n": "黄金レンコン",
      "cl": 25,
      "xp": 1400,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "def": 0.1
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "basinKelp": {
      "n": "滝壺コンブ",
      "cl": 28,
      "xp": 1700,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "hp": 0.08
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "clearMelon": {
      "n": "清流メロン",
      "cl": 30,
      "xp": 2000,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の清らかな水に育まれた食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "centuryWaterlily": {
      "n": "百年水蓮の実",
      "cl": 38,
      "xp": 4500,
      "exactXp": true,
      "price": 0,
      "desc": "巨瀑島の希少な極上食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.15,
          "atk": 0.15,
          "def": 0.2,
          "spd": 0.15,
          "cal": 0.25
        }
      },
      "adaptType": {
        "sunny": "重要適合"
      }
    }
  },
  "yields": {
    "waveMackerel": [
      3,
      5
    ],
    "ironLobster": [
      3,
      5
    ],
    "jadeAyu": [
      3,
      5
    ],
    "streamCrab": [
      4,
      6
    ],
    "torrentEel": [
      4,
      6
    ],
    "rockSoftshell": [
      4,
      6
    ],
    "crystalYamame": [
      2,
      4
    ],
    "emperorIwana": [
      6,
      10
    ]
  },
  "courses": {
    "waveMackerelMeat": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.15,
        "normalPower": 0.1
      }
    },
    "ironLobsterMeat": {
      "slot": "前菜",
      "bonus": {
        "def": 0.2,
        "hp": 0.1
      }
    },
    "jadeAyuMeat": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.18,
        "singlePower": 0.06
      }
    },
    "streamCrabMeat": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.18,
        "multiPower": 0.06
      }
    },
    "torrentEelMeat": {
      "slot": "魚料理",
      "bonus": {
        "atk": 0.2,
        "cal": 0.15
      }
    },
    "rockSoftshellMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.2,
        "damageReduction": 0.08
      }
    },
    "crystalYamameMeat": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.22,
        "skillPower": 0.08
      }
    },
    "emperorIwanaMeat": {
      "slot": "魚料理",
      "bonus": {
        "atk": 0.2,
        "hp": 0.15,
        "skillPower": 0.1
      }
    },
    "clearWasabi": {
      "slot": "前菜",
      "bonus": {
        "normalPower": 0.18
      }
    },
    "giantFuki": {
      "slot": "前菜",
      "bonus": {
        "def": 0.15,
        "cal": 0.1
      }
    },
    "waterHoneyFern": {
      "slot": "サラダ",
      "bonus": {
        "cal": 0.15,
        "refuel": 0.08
      }
    },
    "jadeCress": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.15,
        "heal": 0.08
      }
    },
    "goldLotus": {
      "slot": "サラダ",
      "bonus": {
        "def": 0.2,
        "hp": 0.1
      }
    },
    "basinKelp": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.2,
        "discount": 0.08
      }
    },
    "clearMelon": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.15,
        "cal": 0.15
      }
    },
    "centuryWaterlily": {
      "slot": "デザート",
      "bonus": {
        "cal": 0.25,
        "skillPower": 0.08,
        "allPower": 0.08
      }
    }
  },
  "recipes": {
    "kyobakuSaba": {
      "n": "波切りサバの炙り刺身",
      "factor": 1.3,
      "ingredients": {
        "waveMackerelMeat": 1,
        "clearWasabi": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuLobster": {
      "n": "鉄甲イセエビの姿焼き",
      "factor": 1.4,
      "ingredients": {
        "ironLobsterMeat": 1,
        "giantFuki": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuAyu": {
      "n": "翡翠アユの塩焼き",
      "factor": 1.4,
      "ingredients": {
        "jadeAyuMeat": 1,
        "jadeCress": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuTempura": {
      "n": "渓流ガニと山菜の天ぷら",
      "factor": 1.6,
      "ingredients": {
        "streamCrabMeat": 1,
        "waterHoneyFern": 1,
        "goldLotus": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuEel": {
      "n": "激流ウナギの蒲焼き",
      "factor": 1.6,
      "ingredients": {
        "torrentEelMeat": 1,
        "basinKelp": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuTurtle": {
      "n": "岩鎧スッポン鍋",
      "factor": 1.7,
      "ingredients": {
        "rockSoftshellMeat": 1,
        "goldLotus": 1,
        "basinKelp": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuYamame": {
      "n": "水晶ヤマメの昆布締め",
      "factor": 1.8,
      "ingredients": {
        "crystalYamameMeat": 1,
        "basinKelp": 1,
        "clearWasabi": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuJelly": {
      "n": "清流フルーツゼリー",
      "factor": 1.8,
      "ingredients": {
        "clearMelon": 1,
        "centuryWaterlily": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    },
    "kyobakuFeast": {
      "n": "皇帝イワナ尽くし",
      "factor": 2,
      "ingredients": {
        "emperorIwanaMeat": 1,
        "clearWasabi": 1,
        "basinKelp": 1
      },
      "desc": "巨瀑島の食材を使った小松の料理。",
      "unlockClear": 5
    }
  },
  "dialogues": {
    "pKyobakuIntro": {
      "title": "巨瀑島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "komatsu",
          "トリコさん！ たまには魚料理をお腹いっぱい食べてみませんか？",
          "小松"
        ],
        [
          "toriko",
          "おっ！ 魚か！ そいつはいいなぁ！",
          "トリコ"
        ],
        [
          "basil",
          "何か珍しい魚の情報でもあるんですか？",
          "バジル"
        ],
        [
          "komatsu",
          "はい！ 巨瀑島という島に、皇帝イワナという幻の魚が生息しているそうなんです！",
          "小松"
        ],
        [
          "toriko",
          "皇帝イワナか！ 名前は聞いたことがあるぜ！",
          "トリコ"
        ],
        [
          "komatsu",
          "捕獲レベル40、全長はなんと12メートル！ 巨大な滝を登るほどの遊泳力を持つ魚なんです！",
          "小松"
        ],
        [
          "basil",
          "12メートルのイワナですか！？",
          "バジル"
        ],
        [
          "komatsu",
          "刺身に塩焼き、炙りに煮付け……どんな料理にしても絶品だそうですよ！",
          "小松"
        ],
        [
          "toriko",
          "おおおっ！ たまんねぇなぁ！！",
          "トリコ"
        ],
        [
          "basil",
          "山菜や水辺の食材も探してみたいですね！",
          "バジル"
        ],
        [
          "komatsu",
          "いいですね！ 魚と一緒に調理したら、きっと美味しいですよ！",
          "小松"
        ],
        [
          "toriko",
          "よっしゃ！ テリー、今回は魚だぞ！",
          "トリコ"
        ],
        [
          "",
          "テリーが元気よく吠える。"
        ],
        [
          "toriko",
          "目指すは巨瀑島！ 出発だぁ！！",
          "トリコ"
        ]
      ]
    },
    "pKyobakuLanding": {
      "title": "巨瀑島上陸",
      "bg": "kyobakuShore",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "一行が巨瀑島に上陸する。島の中央には、山から流れ落ちる巨大な滝がそびえている。"
        ],
        [
          "komatsu",
          "うわぁぁ！！ なんて大きな滝なんでしょう！",
          "小松"
        ],
        [
          "basil",
          "すごい水量ですね……ここからでも水しぶきが飛んできますよ！",
          "バジル"
        ],
        [
          "toriko",
          "ハッハッハ！ こりゃ魚もうまく育ちそうだな！",
          "トリコ"
        ],
        [
          "komatsu",
          "この島はミネラルが豊富な水に恵まれているんです！ 魚だけでなく、山菜や水生植物も極上のものが採れるそうですよ！",
          "小松"
        ],
        [
          "basil",
          "魚料理に合う食材も探していきましょうか！",
          "バジル"
        ],
        [
          "komatsu",
          "はい！ 採れたてのワサビで食べるお刺身なんて最高ですよ！",
          "小松"
        ],
        [
          "toriko",
          "おおおっ！！ 想像しただけで腹が減ってきたぜ！",
          "トリコ"
        ],
        [
          "",
          "テリーが水辺に駆け寄り、水の中を覗き込む。"
        ],
        [
          "toriko",
          "どうしたテリー？ おっ、早速魚を見つけたか！",
          "トリコ"
        ],
        [
          "basil",
          "皇帝イワナはどの辺りにいるんでしょう？",
          "バジル"
        ],
        [
          "komatsu",
          "島の最深部にある巨大な滝壺に生息しているそうです！",
          "小松"
        ],
        [
          "toriko",
          "よし！ 道中の食材もたっぷり捕獲していこうぜ！",
          "トリコ"
        ]
      ]
    },
    "pKyobakuForest": {
      "title": "渓流の異変",
      "bg": "kyobakuForest",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "一行は渓流に沿って島の奥へと進んでいく。"
        ],
        [
          "komatsu",
          "あっ！ 清流ワサビです！ こんなに立派なものは初めて見ました！",
          "小松"
        ],
        [
          "basil",
          "こっちにも山菜がたくさん生えてますよ！",
          "バジル"
        ],
        [
          "toriko",
          "ハハハ！ こりゃ豪華な魚料理が食えそうだな！",
          "トリコ"
        ],
        [
          "",
          "突然、テリーが足を止め、低く唸り始める。"
        ],
        [
          "toriko",
          "……どうした、テリー？",
          "トリコ"
        ],
        [
          "basil",
          "トリコさん、あそこを見てください！",
          "バジル"
        ],
        [
          "",
          "渓流のそばに、大きく砕かれた岩と何者かに倒された猛獣が横たわっている。"
        ],
        [
          "komatsu",
          "ひどい……食べるために捕獲したわけじゃないんでしょうか……",
          "小松"
        ],
        [
          "toriko",
          "……この匂い、覚えがあるぜ",
          "トリコ"
        ],
        [
          "basil",
          "まさか……GTロボですか？",
          "バジル"
        ],
        [
          "toriko",
          "ああ。どうやらオレたち以外にも皇帝イワナを狙ってる奴らがいるみてぇだな",
          "トリコ"
        ],
        [
          "komatsu",
          "美食會……！",
          "小松"
        ],
        [
          "toriko",
          "小松、オレたちから離れるなよ",
          "トリコ"
        ],
        [
          "basil",
          "テリー、周囲の警戒を頼むぞ！",
          "バジル"
        ],
        [
          "",
          "一行は警戒を強めながら、滝壺へと向かう。"
        ]
      ]
    },
    "pKyobakuMeet": {
      "title": "美食會との遭遇",
      "bg": "kyobakuMountain",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "一行の前に3体のGTロボが姿を現す。"
        ],
        [
          "toriko",
          "やっぱりお前らか……！",
          "トリコ"
        ],
        [
          "galdGT",
          "四天王トリコか。こんなところで出会うとはな",
          "ガルド"
        ],
        [
          "toriko",
          "お前らも皇帝イワナが目当てか？",
          "トリコ"
        ],
        [
          "galdGT",
          "ああ。邪魔をするなら排除するまでだ",
          "ガルド"
        ],
        [
          "",
          "1体のGTロボが猛烈な勢いでトリコに襲いかかる。トリコがその拳を受け止める。"
        ],
        [
          "toriko",
          "……ほう！ 前のGTロボより性能が上がってやがる！",
          "トリコ"
        ],
        [
          "basil",
          "確かに……以前戦った機体よりも動きが滑らかですね",
          "バジル"
        ],
        [
          "galdGT",
          "当然だ。我々美食會も日々改良を重ねている",
          "ガルド"
        ],
        [
          "toriko",
          "へぇ……厄介なこった",
          "トリコ"
        ],
        [
          "galdGT",
          "そっちにいるのがトリコの弟子か。ウチの下っ端を倒したそうだな",
          "ガルド"
        ],
        [
          "basil",
          "……だったら何だ？",
          "バジル"
        ],
        [
          "galdGT",
          "下っ端を倒した程度でいい気になるなよ。美食會の実力はあんなものではない",
          "ガルド"
        ],
        [
          "basil",
          "お前は何者だ？",
          "バジル"
        ],
        [
          "galdGT",
          "美食會第7支部長、ガルドだ",
          "ガルド"
        ],
        [
          "komatsu",
          "し、支部長！？",
          "小松"
        ],
        [
          "toriko",
          "バジル、気を付けろ。こいつは今までの奴らとは違うぞ",
          "トリコ"
        ],
        [
          "basil",
          "はい。こいつは俺が引き受けます！",
          "バジル"
        ],
        [
          "galdGT",
          "ほう……面白い。ならば私が相手をしてやろう",
          "ガルド"
        ],
        [
          "toriko",
          "任せたぜ、バジル！ テリー、残りの奴らはオレたちで片付けるぞ！",
          "トリコ"
        ],
        [
          "",
          "テリーが低く唸り、GTロボたちを睨みつける。"
        ]
      ]
    },
    "pKyobakuDuel": {
      "title": "支部長との決闘",
      "bg": "kyobakuMountain",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "トリコとテリーがGTロボを破壊する。"
        ],
        [
          "toriko",
          "性能は上がってるが、操縦してる奴らは大したことねぇな！",
          "トリコ"
        ],
        [
          "komatsu",
          "さすがトリコさんとテリーですね！",
          "小松"
        ],
        [
          "",
          "トリコがバジルとガルドの方に目を向ける。"
        ],
        [
          "galdGT",
          "少しは楽しませてくれよ、小僧",
          "ガルド"
        ],
        [
          "basil",
          "後悔しても知らないぞ！",
          "バジル"
        ]
      ]
    },
    "pKyobakuDuelEnd": {
      "title": "支部長との決闘・決着",
      "bg": "kyobakuMountain",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "ガルドのGTロボが大きく損傷し、膝をつく。"
        ],
        [
          "galdGT",
          "ぐっ……この私が……！",
          "ガルド"
        ],
        [
          "basil",
          "どうした？ 美食會の実力はこんなものじゃないんだろ？",
          "バジル"
        ],
        [
          "galdGT",
          "……美食四天王ならまだしも、その弟子までもがこれほどの実力を持っているとはな……",
          "ガルド"
        ],
        [
          "galdGT",
          "バジルといったか……覚えておこう",
          "ガルド"
        ],
        [
          "galdGT",
          "だが、美食會には私など足元にも及ばない化け物が何人もいる",
          "ガルド"
        ],
        [
          "basil",
          "……！",
          "バジル"
        ],
        [
          "galdGT",
          "いずれ思い知ることになるだろう",
          "ガルド"
        ],
        [
          "",
          "GTロボが機能を停止する。"
        ],
        [
          "toriko",
          "やるじゃねぇか、バジル！ 強くなったな！",
          "トリコ"
        ],
        [
          "basil",
          "ありがとうございます！ でも、まだまだですね……",
          "バジル"
        ],
        [
          "komatsu",
          "バジルさん、お怪我はありませんか！？",
          "小松"
        ],
        [
          "basil",
          "大丈夫ですよ、小松さん！",
          "バジル"
        ],
        [
          "toriko",
          "さぁ、余計な邪魔もなくなったことだし、皇帝イワナを捕まえに行こうぜ！",
          "トリコ"
        ],
        [
          "",
          "テリーが元気よく吠える。"
        ]
      ]
    },
    "pKyobakuBoss": {
      "title": "大瀑布の王",
      "bg": "kyobakuBoss",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "一行が島の最深部に到達する。轟音を響かせる巨大な滝と、その下に広がる滝壺。"
        ],
        [
          "komatsu",
          "ここです！ 皇帝イワナが生息する滝壺です！",
          "小松"
        ],
        [
          "toriko",
          "……いるぜ。とんでもなくデカい魚の匂いだ！",
          "トリコ"
        ],
        [
          "",
          "突如、水面が大きく盛り上がり、黄金色に輝く巨大な魚が飛び出す。"
        ],
        [
          "basil",
          "で、でかい！！",
          "バジル"
        ],
        [
          "komatsu",
          "あれが皇帝イワナ！！ なんて美しい魚なんでしょう！",
          "小松"
        ],
        [
          "",
          "皇帝イワナが激流に逆らい、巨大な滝を駆け上がっていく。"
        ],
        [
          "basil",
          "あの巨体で滝を登るのか！？",
          "バジル"
        ],
        [
          "toriko",
          "すげぇ筋力だな！ あれだけ身が引き締まってりゃ、相当うまいぜ！",
          "トリコ"
        ],
        [
          "komatsu",
          "脂の乗った腹身に、弾力のある背身……きっと部位ごとに違った味わいが楽しめますよ！",
          "小松"
        ],
        [
          "toriko",
          "おおおっ！！ 絶対に食いてぇ！！",
          "トリコ"
        ],
        [
          "",
          "皇帝イワナが滝壺へ飛び込み、巨大な水しぶきを上げる。"
        ],
        [
          "basil",
          "来ますよ、トリコさん！",
          "バジル"
        ],
        [
          "toriko",
          "よっしゃ！ バジル、テリー！ 捕獲するぞ！！",
          "トリコ"
        ],
        [
          "toriko",
          "いただきます！！",
          "トリコ・バジル"
        ]
      ]
    },
    "pKyobakuFeast": {
      "title": "皇帝イワナ尽くし",
      "bg": "kyobakuBoss",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "皇帝イワナの捕獲に成功する。"
        ],
        [
          "toriko",
          "よっしゃあ！！ 小松、早速料理してくれ！",
          "トリコ"
        ],
        [
          "komatsu",
          "任せてください！ これだけ大きな魚ですから、部位ごとに調理法を変えてみますね！",
          "小松"
        ],
        [
          "",
          "小松が皇帝イワナを丁寧にさばき、次々と料理を仕上げていく。"
        ],
        [
          "komatsu",
          "お待たせしました！ 皇帝イワナ尽くしです！",
          "小松"
        ],
        [
          "",
          "刺身、腹身の炙り刺身、背身の塩焼き、カマの炭火焼き、ヒレの炙り焼き、あら汁、握り寿司。七品が並ぶ。"
        ],
        [
          "toriko",
          "うおおおお！！ すっげぇごちそうだな！！",
          "トリコ"
        ],
        [
          "basil",
          "どれから食べるか迷いますね！",
          "バジル"
        ],
        [
          "toriko",
          "いただきます！！",
          "一同"
        ],
        [
          "",
          "トリコが刺身を豪快に頬張る。"
        ],
        [
          "toriko",
          "うめぇぇ！！ すげぇ弾力だ！ 噛むたびに旨味が溢れてきやがる！",
          "トリコ"
        ],
        [
          "basil",
          "この炙った腹身……口の中で脂が溶けていく！！ 同じ魚とは思えないほど味が違いますよ！",
          "バジル"
        ],
        [
          "komatsu",
          "激流を泳ぎ続けるための強靭な筋肉と、膨大なエネルギーを蓄える脂肪……その両方が極上の味を生み出しているんです！",
          "小松"
        ],
        [
          "toriko",
          "このカマもうめぇぞ！ 骨の周りに旨味がぎっしり詰まってやがる！",
          "トリコ"
        ],
        [
          "",
          "テリーも焼いた皇帝イワナを夢中で食べている。"
        ],
        [
          "komatsu",
          "ヒレも香ばしく焼き上げました！ あら汁には骨から出た濃厚な出汁がたっぷりですよ！",
          "小松"
        ],
        [
          "basil",
          "ふぅ……魚だけでこんなに満足できるなんて……",
          "バジル"
        ],
        [
          "",
          "突如、バジルの全身に力がみなぎる。"
        ],
        [
          "basil",
          "……！？ 体の奥から力が湧き上がってくる！！",
          "バジル"
        ],
        [
          "toriko",
          "おおっ！ バジル、お前のグルメ細胞が活性化してるぞ！",
          "トリコ"
        ],
        [
          "komatsu",
          "皇帝イワナがバジルさんのグルメ細胞にうまく適合したんですね！",
          "小松"
        ],
        [
          "basil",
          "こんなにうまいものを食べて、さらに強くなれるなんて……最高ですね！",
          "バジル"
        ],
        [
          "toriko",
          "ハッハッハ！！ これだから美食屋はやめられねぇんだ！",
          "トリコ"
        ]
      ]
    },
    "pKyobakuFarewell": {
      "title": "次のお楽しみ",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "皇帝イワナを堪能した一行は港へ帰還する。"
        ],
        [
          "komatsu",
          "皇帝イワナ、本当に素晴らしい食材でしたね！",
          "小松"
        ],
        [
          "basil",
          "魚料理も奥が深いですね。またこういう食材を探しに行きたいです！",
          "バジル"
        ],
        [
          "toriko",
          "ハッハッハ！ 世界にはまだまだうめぇ魚がいるからな！",
          "トリコ"
        ],
        [
          "",
          "トリコが何かを思い出す。"
        ],
        [
          "toriko",
          "そうだ、小松、バジル！ 今度お前らを連れていきてぇ場所があるんだ！",
          "トリコ"
        ],
        [
          "komatsu",
          "えっ？ また食材の捕獲ですか？",
          "小松"
        ],
        [
          "toriko",
          "いや、今回は食いに行くだけだ！",
          "トリコ"
        ],
        [
          "basil",
          "トリコさんの行きつけのお店ですか？",
          "バジル"
        ],
        [
          "toriko",
          "まぁ、楽しみにしとけ！ 特に小松、お前は絶対に喜ぶぜ！",
          "トリコ"
        ],
        [
          "komatsu",
          "えぇ！？ どこなんですか！？ 気になりますよぉ！",
          "小松"
        ],
        [
          "toriko",
          "ハッハッハ！ それは当日までのお楽しみだ！",
          "トリコ"
        ],
        [
          "basil",
          "楽しみにしてます！",
          "バジル"
        ],
        [
          "",
          "トリコは笑みを浮かべ、テリーと共に歩き出す。"
        ]
      ]
    }
  },
  "stages": {
    "kyobakuSea": {
      "n": "巨瀑島への航路",
      "steps": 3,
      "recommended": 70,
      "pool": [
        [
          "waveMackerel",
          60
        ],
        [
          "ironLobster",
          40
        ]
      ]
    },
    "kyobakuIsland": {
      "n": "巨瀑島",
      "steps": 18,
      "bossStep": 18,
      "boss": "emperorIwana",
      "recommended": 70,
      "pool": [
        [
          "jadeAyu",
          30
        ],
        [
          "streamCrab",
          25
        ],
        [
          "torrentEel",
          25
        ],
        [
          "rockSoftshell",
          20
        ]
      ]
    }
  },
  "gather": {
    "kyobakuSea": [
      [
        "clearWasabi",
        40
      ],
      [
        "giantFuki",
        30
      ],
      [
        "basinKelp",
        30
      ]
    ],
    "kyobakuIsland": [
      [
        "clearWasabi",
        20
      ],
      [
        "giantFuki",
        15
      ],
      [
        "waterHoneyFern",
        15
      ],
      [
        "jadeCress",
        15
      ],
      [
        "goldLotus",
        15
      ],
      [
        "basinKelp",
        10
      ],
      [
        "clearMelon",
        10
      ]
    ]
  },
  "rare": {
    "kyobakuSea": [],
    "kyobakuIsland": [
      "centuryWaterlily"
    ]
  },
  "gatherYields": {
    "clearMelon": [
      2,
      3
    ]
  },
  "quests": [
    [
      "waveMackerelMeat",
      5,
      1200,
      "food",
      "kyobakuSea"
    ],
    [
      "ironLobsterMeat",
      5,
      1800,
      "food",
      "kyobakuSea"
    ],
    [
      "jadeAyuMeat",
      5,
      1000,
      "food",
      "kyobakuIsland"
    ],
    [
      "streamCrabMeat",
      5,
      1800,
      "food",
      "kyobakuIsland"
    ],
    [
      "torrentEelMeat",
      5,
      2500,
      "food",
      "kyobakuIsland"
    ],
    [
      "rockSoftshellMeat",
      4,
      2800,
      "food",
      "kyobakuIsland"
    ],
    [
      "goldLotus",
      5,
      1800,
      "gather",
      "kyobakuIsland"
    ],
    [
      "crystalYamameMeat",
      2,
      4000,
      "food",
      "kyobakuIsland"
    ],
    [
      "centuryWaterlily",
      1,
      5000,
      "rare",
      "kyobakuIsland"
    ],
    [
      "emperorIwanaMeat",
      3,
      5000,
      "food",
      "kyobakuIsland"
    ]
  ]
};
