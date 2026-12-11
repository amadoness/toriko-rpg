/* 緑風島: 承認済みの設定 */
const GREENWIND = {
  "enemies": {
    "milkSquid": {
      "n": "ミルクイカ",
      "cl": 10,
      "hp": 1100,
      "atk": 110,
      "def": 20,
      "spd": 70,
      "xp": 180,
      "food": "milkSquidMeat",
      "ai": [
        [
          "触腕打ち",
          1.2,
          60
        ],
        [
          "墨噴射",
          0.8,
          40,
          "all"
        ]
      ],
      "original": true
    },
    "butterSalmon": {
      "n": "バターサーモン",
      "cl": 15,
      "hp": 2100,
      "atk": 175,
      "def": 35,
      "spd": 110,
      "xp": 350,
      "food": "butterSalmonMeat",
      "ai": [
        [
          "高速突進",
          1.6,
          60
        ],
        [
          "尾びれ連撃",
          0.8,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "marbleCrab": {
      "n": "大理石ガニ",
      "cl": 18,
      "hp": 3000,
      "atk": 200,
      "def": 120,
      "spd": 25,
      "xp": 500,
      "food": "marbleCrabLeg",
      "ai": [
        [
          "大鋏撃",
          1.8,
          55
        ],
        [
          "双鋏撃",
          1,
          45,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "creamRabbit": {
      "n": "クリームラビット",
      "cl": 8,
      "hp": 700,
      "atk": 75,
      "def": 15,
      "spd": 110,
      "xp": 120,
      "food": "creamRabbitMeat",
      "ai": [
        [
          "飛び蹴り",
          1.4,
          60
        ],
        [
          "連続引っかき",
          0.7,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "herbPheasant": {
      "n": "ハーブキジ",
      "cl": 12,
      "hp": 1500,
      "atk": 130,
      "def": 25,
      "spd": 120,
      "xp": 250,
      "food": "herbPheasantMeat",
      "ai": [
        [
          "くちばし突き",
          1.3,
          60
        ],
        [
          "翼のなぎ払い",
          0.9,
          40,
          "all"
        ]
      ],
      "original": true
    },
    "cheeseBoar": {
      "n": "チーズボア",
      "cl": 15,
      "hp": 2500,
      "atk": 180,
      "def": 50,
      "spd": 55,
      "xp": 350,
      "food": "cheeseBoarMeat",
      "ai": [
        [
          "猛突進",
          1.8,
          60
        ],
        [
          "牙の一撃",
          1.5,
          40
        ]
      ],
      "original": true
    },
    "honeyHornDeer": {
      "n": "蜜角鹿",
      "cl": 18,
      "hp": 3200,
      "atk": 220,
      "def": 60,
      "spd": 100,
      "xp": 500,
      "food": "honeyHornDeerMeat",
      "ai": [
        [
          "角突き",
          1.5,
          50
        ],
        [
          "跳躍蹴り",
          2,
          30
        ],
        [
          "角のなぎ払い",
          1,
          20,
          "all"
        ]
      ],
      "original": true
    },
    "yogurtYak": {
      "n": "ヨーグルトヤク",
      "cl": 20,
      "hp": 4500,
      "atk": 230,
      "def": 100,
      "spd": 35,
      "xp": 700,
      "food": "yogurtYakMeat",
      "ai": [
        [
          "重突進",
          2,
          50
        ],
        [
          "踏みつけ",
          1.5,
          30
        ],
        [
          "角のなぎ払い",
          1.2,
          20,
          "all"
        ]
      ],
      "original": true
    },
    "goldenHornSheep": {
      "n": "黄金角羊",
      "cl": 23,
      "hp": 8000,
      "atk": 260,
      "def": 85,
      "spd": 65,
      "xp": 1000,
      "food": "goldenHornSheepMeat",
      "ai": [
        [
          "頭突き",
          1,
          35
        ],
        [
          "黄金角突き",
          1.8,
          30
        ],
        [
          "猛突進",
          2.2,
          25
        ],
        [
          "角のなぎ払い",
          1.1,
          10,
          "all"
        ]
      ],
      "original": true
    }
  },
  "foods": {
    "milkSquidMeat": {
      "n": "ミルクイカの身",
      "cl": 10,
      "xp": 250,
      "exactXp": true,
      "price": 0,
      "desc": "乳白色でミルクの甘みがある。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "cal": 0.06
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "butterSalmonMeat": {
      "n": "バターサーモンの身",
      "cl": 15,
      "xp": 450,
      "exactXp": true,
      "price": 0,
      "desc": "焼くとバターの香りがする。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "zebra": {
          "atk": 0.07
        }
      },
      "adaptType": {
        "zebra": "一般適合"
      }
    },
    "marbleCrabLeg": {
      "n": "大理石ガニの脚",
      "cl": 18,
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "濃厚な甘みのある脚肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "zebra": {
          "def": 0.08
        }
      },
      "adaptType": {
        "zebra": "一般適合"
      }
    },
    "creamRabbitMeat": {
      "n": "クリームラビットの肉",
      "cl": 8,
      "xp": 180,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.06
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "herbPheasantMeat": {
      "n": "ハーブキジの肉",
      "cl": 12,
      "xp": 320,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "spd": 0.06
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "cheeseBoarMeat": {
      "n": "チーズボアの肉",
      "cl": 15,
      "xp": 450,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "zebra": {
          "atk": 0.08
        }
      },
      "adaptType": {
        "zebra": "一般適合"
      }
    },
    "honeyHornDeerMeat": {
      "n": "蜜角鹿の肉",
      "cl": 18,
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "atk": 0.07
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "honeyHornHoney": {
      "n": "蜜角鹿の角蜜",
      "cl": 18,
      "xp": 400,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "cal": 0.06
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "yogurtYakMilk": {
      "n": "ヨーグルトヤクの乳",
      "cl": 20,
      "xp": 550,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "cal": 0.08
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "yogurtYakMeat": {
      "n": "ヨーグルトヤクの肉",
      "cl": 20,
      "xp": 700,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "goldenHornSheepMeat": {
      "n": "黄金角羊の肉",
      "cl": 23,
      "xp": 1400,
      "exactXp": true,
      "price": 0,
      "desc": "臭みがなく、柔らかく上品な甘みの羊肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "hp": 0.15,
          "atk": 0.1,
          "def": 0.1,
          "spd": 0.05,
          "cal": 0.15
        },
        "sunny": {
          "hp": 0.1,
          "atk": 0.15,
          "def": 0.15,
          "spd": 0.05,
          "cal": 0.1
        }
      },
      "adaptType": {
        "coco": "重要適合",
        "sunny": "重要適合"
      }
    },
    "milkSeaweed": {
      "n": "ミルク海藻",
      "cl": 8,
      "xp": 180,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "lemonShell": {
      "n": "レモン貝",
      "cl": 12,
      "xp": 300,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "goldenSeaGrape": {
      "n": "黄金海葡萄",
      "cl": 18,
      "xp": 550,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "whitePearlKelp": {
      "n": "白真珠昆布",
      "cl": 22,
      "xp": 900,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "def": 0.08
        }
      },
      "adaptType": {
        "coco": "一般適合"
      },
      "rare": true
    },
    "butterCabbage": {
      "n": "バターキャベツ",
      "cl": 8,
      "xp": 180,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "cheesePotato": {
      "n": "チーズポテト",
      "cl": 10,
      "xp": 220,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "honeyClover": {
      "n": "蜂蜜クローバー",
      "cl": 12,
      "xp": 300,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "herbAsparagus": {
      "n": "香草アスパラ",
      "cl": 14,
      "xp": 380,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "creamMelon": {
      "n": "クリームメロン",
      "cl": 18,
      "xp": 550,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "platinumPeach": {
      "n": "白金桃",
      "cl": 23,
      "xp": 1100,
      "exactXp": true,
      "price": 0,
      "desc": "緑風島の食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.08,
          "spd": 0.06
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      },
      "rare": true
    }
  },
  "courses": {
    "milkSquidMeat": {
      "slot": "前菜",
      "bonus": {
        "cal": 0.1
      }
    },
    "butterSalmonMeat": {
      "slot": "魚料理",
      "bonus": {
        "atk": 0.12
      }
    },
    "marbleCrabLeg": {
      "slot": "前菜",
      "bonus": {
        "def": 0.15
      }
    },
    "creamRabbitMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.1
      }
    },
    "herbPheasantMeat": {
      "slot": "肉料理",
      "bonus": {
        "spd": 0.12
      }
    },
    "cheeseBoarMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.14
      }
    },
    "honeyHornDeerMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.1,
        "spd": 0.08
      }
    },
    "honeyHornHoney": {
      "slot": "ドリンク",
      "bonus": {
        "cal": 0.12
      }
    },
    "yogurtYakMilk": {
      "slot": "ドリンク",
      "bonus": {
        "heal": 0.05,
        "refuel": 0.05
      }
    },
    "yogurtYakMeat": {
      "slot": "主菜",
      "bonus": {
        "hp": 0.15,
        "def": 0.08
      }
    },
    "goldenHornSheepMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.1,
        "atk": 0.12,
        "def": 0.1
      }
    },
    "milkSeaweed": {
      "slot": "サラダ",
      "bonus": {
        "cal": 0.1
      }
    },
    "lemonShell": {
      "slot": "スープ",
      "bonus": {
        "spd": 0.1
      }
    },
    "goldenSeaGrape": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.1,
        "cal": 0.1
      }
    },
    "whitePearlKelp": {
      "slot": "スープ",
      "bonus": {
        "def": 0.15,
        "cal": 0.1
      }
    },
    "butterCabbage": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.12
      }
    },
    "cheesePotato": {
      "slot": "スープ",
      "bonus": {
        "hp": 0.1,
        "cal": 0.08
      }
    },
    "honeyClover": {
      "slot": "サラダ",
      "bonus": {
        "heal": 0.08
      }
    },
    "herbAsparagus": {
      "slot": "サラダ",
      "bonus": {
        "atk": 0.1,
        "spd": 0.08
      }
    },
    "creamMelon": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.12,
        "cal": 0.1
      }
    },
    "platinumPeach": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.12,
        "spd": 0.15
      }
    }
  },
  "yields": {
    "milkSquid": [
      3,
      5
    ],
    "butterSalmon": [
      4,
      6
    ],
    "marbleCrab": [
      4,
      8
    ],
    "creamRabbit": [
      2,
      3
    ],
    "herbPheasant": [
      3,
      5
    ],
    "cheeseBoar": [
      4,
      6
    ],
    "honeyHornDeer": [
      5,
      8
    ],
    "yogurtYak": [
      5,
      8
    ],
    "goldenHornSheep": [
      5,
      8
    ]
  },
  "recipes": {
    "greenwindMarinade": {
      "n": "ミルクイカのレモンマリネ",
      "factor": 1.5,
      "ingredients": {
        "milkSquidMeat": 1,
        "lemonShell": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindSalmon": {
      "n": "バターサーモンの香草焼き",
      "factor": 1.6,
      "ingredients": {
        "butterSalmonMeat": 1,
        "herbAsparagus": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindCrabSoup": {
      "n": "大理石ガニの濃厚スープ",
      "factor": 1.8,
      "ingredients": {
        "marbleCrabLeg": 1,
        "whitePearlKelp": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindRabbitStew": {
      "n": "クリームラビットのシチュー",
      "factor": 1.6,
      "ingredients": {
        "creamRabbitMeat": 1,
        "yogurtYakMilk": 1,
        "butterCabbage": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindPheasant": {
      "n": "ハーブキジのロースト",
      "factor": 1.5,
      "ingredients": {
        "herbPheasantMeat": 1,
        "honeyClover": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindGratin": {
      "n": "チーズボアのグラタン",
      "factor": 1.6,
      "ingredients": {
        "cheeseBoarMeat": 1,
        "cheesePotato": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindDeerSteak": {
      "n": "蜜角鹿のステーキ",
      "factor": 1.7,
      "ingredients": {
        "honeyHornDeerMeat": 1,
        "honeyHornHoney": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindYakStew": {
      "n": "ヨーグルトヤクの煮込み",
      "factor": 1.7,
      "ingredients": {
        "yogurtYakMeat": 1,
        "yogurtYakMilk": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindSalad": {
      "n": "黄金海葡萄のサラダ",
      "factor": 1.5,
      "ingredients": {
        "goldenSeaGrape": 1,
        "milkSeaweed": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindSheepRoast": {
      "n": "黄金角羊の香草ロースト",
      "factor": 1.8,
      "ingredients": {
        "goldenHornSheepMeat": 1,
        "herbAsparagus": 1,
        "cheesePotato": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindMelonParfait": {
      "n": "クリームメロンのヨーグルトパフェ",
      "factor": 1.6,
      "ingredients": {
        "creamMelon": 1,
        "yogurtYakMilk": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    },
    "greenwindPeachParfait": {
      "n": "白金桃の極上パフェ",
      "factor": 2,
      "ingredients": {
        "platinumPeach": 1,
        "creamMelon": 1,
        "honeyHornHoney": 1
      },
      "desc": "緑風島の食材を使った小松の料理。",
      "unlockClear": 3
    }
  },
  "dialogues": {
    "pGreenwindIntro": {
      "title": "緑風島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "coco"
      ],
      "lines": [
        [
          "",
          "港で小松が新たな食材の情報を持ってくる"
        ],
        [
          "komatsu",
          "トリコさん！ 緑風島という島をご存じですか？"
        ],
        [
          "toriko",
          "おお、あそこか！ うまい肉や乳製品が豊富な島だったな！"
        ],
        [
          "komatsu",
          "はい！ 中でも黄金角羊という猛獣の肉は、極上の味わいだそうです！"
        ],
        [
          "basil",
          "捕獲レベルはどのくらいなんですか？"
        ],
        [
          "komatsu",
          "23です。ただ、群れで行動する習性があるので、捕獲は難しいそうですよ"
        ],
        [
          "toriko",
          "群れか……そうだ！ ココも誘ってみるか！"
        ],
        [
          "basil",
          "ココさんですか！？"
        ],
        [
          "",
          "ココに連絡する"
        ],
        [
          "coco",
          "黄金角羊か。僕も一度食べてみたいと思っていた食材だよ"
        ],
        [
          "toriko",
          "じゃあ決まりだな！"
        ],
        [
          "coco",
          "ああ、喜んで同行させてもらうよ"
        ],
        [
          "komatsu",
          "ココさんも一緒なら心強いですね！"
        ],
        [
          "toriko",
          "よーし、出発だ！"
        ],
        [
          "",
          "ココが一時加入し、海上探索開始"
        ]
      ]
    },
    "pGreenwindLanding": {
      "title": "緑風島上陸",
      "bg": "greenwindLanding",
      "left": [
        "basil",
        "toriko",
        "coco"
      ],
      "lines": [
        [
          "komatsu",
          "うわぁ……！ 気持ちのいい風ですね！"
        ],
        [
          "basil",
          "食材のいい香りがあちこちからしますね"
        ],
        [
          "toriko",
          "おお！ こりゃうまそうな食材がたくさんありそうだぜ！"
        ],
        [
          "coco",
          "穏やかな島だけど、油断は禁物だよ。捕獲レベルの高い猛獣も生息しているからね"
        ],
        [
          "basil",
          "洞窟の砂浜でも、ココさんには助けられましたからね。今回もよろしくお願いします！"
        ],
        [
          "coco",
          "ああ。君がどれだけ成長したのか、僕も楽しみだよ"
        ],
        [
          "toriko",
          "ハハハ！ バジルもあれから随分強くなったぜ！"
        ],
        [
          "komatsu",
          "皆さん、黄金角羊は島の奥にある草原に生息しているそうです！"
        ],
        [
          "toriko",
          "よし！ 途中の食材も捕獲しながら向かうぞ！"
        ],
        [
          "",
          "島内探索開始"
        ]
      ]
    },
    "pGreenwindBoss": {
      "title": "黄金角羊との遭遇",
      "bg": "greenwindBoss",
      "left": [
        "basil",
        "toriko",
        "coco"
      ],
      "lines": [
        [
          "",
          "島の奥にある広大な草原に到着する"
        ],
        [
          "komatsu",
          "トリコさん！ あそこを見てください！"
        ],
        [
          "",
          "黄金色の角を持つ羊の群れが草を食べている"
        ],
        [
          "toriko",
          "おおっ！ 黄金角羊だ！ しかも群れでいるじゃねぇか！"
        ],
        [
          "basil",
          "見事な角ですね……"
        ],
        [
          "komatsu",
          "黄金角羊の肉は、上質な乳製品のような甘みと香りが特徴なんです！"
        ],
        [
          "toriko",
          "へぇー！ そりゃ楽しみだぜ！"
        ],
        [
          "coco",
          "気を付けて。こちらに気付いたみたいだ"
        ],
        [
          "",
          "黄金角羊の群れが一斉に角を向け、戦闘態勢に入る"
        ],
        [
          "basil",
          "どうやら群れごと襲ってくるみたいですね……！"
        ],
        [
          "coco",
          "捕獲レベル23の猛獣の群れか。なかなか厄介だね"
        ],
        [
          "toriko",
          "1体でもあのデビル大蛇に匹敵する強さだ！ みんな、気を引き締めてかかれよ！"
        ],
        [
          "basil",
          "はい！"
        ],
        [
          "coco",
          "ああ、分かっているよ"
        ],
        [
          "toriko",
          "よし！ 行くぞ！！"
        ],
        [
          "",
          "黄金角羊の群れとの戦闘開始"
        ]
      ]
    },
    "pGreenwindFeast": {
      "title": "黄金角羊の調理・実食",
      "bg": "greenwindBoss",
      "left": [
        "basil",
        "toriko",
        "coco"
      ],
      "lines": [
        [
          "toriko",
          "ふぅー！ なかなか手強かったな！"
        ],
        [
          "coco",
          "バジル君、洞窟の砂浜で会った時よりも随分強くなったね"
        ],
        [
          "basil",
          "ありがとうございます！ あれからもトリコさんと修行を続けていますから！"
        ],
        [
          "komatsu",
          "皆さん、お疲れ様です！ 早速調理しますね！"
        ],
        [
          "",
          "小松が黄金角羊の肉を切り分ける"
        ],
        [
          "komatsu",
          "すごい……！ こんなにきめ細かい肉質の羊肉は初めてです！"
        ],
        [
          "",
          "小松が香草とともに黄金角羊の肉を焼き上げる"
        ],
        [
          "toriko",
          "くぅ〜！ たまんねぇ匂いだぜ！"
        ],
        [
          "komatsu",
          "お待たせしました！ 黄金角羊の香草ローストです！"
        ],
        [
          "",
          "一同が黄金角羊の肉を口にする"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ 羊肉特有の臭みが全然ねぇぞ！"
        ],
        [
          "basil",
          "噛むたびに肉汁があふれてくる……！ 脂もすごく甘いです！"
        ],
        [
          "komatsu",
          "香草の爽やかな香りが、肉の濃厚な旨味を引き立てているんです！"
        ],
        [
          "coco",
          "これは素晴らしいね……ん？"
        ],
        [
          "",
          "ココの体から力が湧き上がる"
        ],
        [
          "basil",
          "ココさん！ もしかして……！"
        ],
        [
          "toriko",
          "おおっ！ どうやらココの体に合った食材だったみてぇだな！"
        ],
        [
          "coco",
          "さっきまでの疲労が嘘のように消えていく……それどころか、体の奥から今まで以上の力が湧き上がってくるよ"
        ],
        [
          "komatsu",
          "やりましたね、ココさん！"
        ],
        [
          "coco",
          "誘ってくれてありがとう、トリコ"
        ],
        [
          "toriko",
          "ハハハ！ 来てよかったな！"
        ],
        [
          "",
          "実食結果・永久成長を表示"
        ]
      ]
    },
    "pGreenwindFarewell": {
      "title": "帰還・ココとの別れ",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "coco"
      ],
      "lines": [
        [
          "",
          "一行は帰りの船に乗り込む"
        ],
        [
          "coco",
          "トリコ、洞窟の砂浜で遭遇したあの妙な生き物のことなんだけど……"
        ],
        [
          "toriko",
          "ああ、あいつか……"
        ],
        [
          "coco",
          "あの時、僕には生物とは思えない電磁波が見えたんだ"
        ],
        [
          "toriko",
          "ああ、オレも気になってたんだ。あいつからは生き物特有の匂いがまるでしなかったからな"
        ],
        [
          "basil",
          "ということは……生き物ではないんですか？"
        ],
        [
          "coco",
          "その可能性は高いね。ただ、正体までは分からなかったよ"
        ],
        [
          "toriko",
          "妙な野郎だったな……。またどこかで出くわす気がするぜ"
        ],
        [
          "coco",
          "僕もそんな気がしているよ"
        ],
        [
          "",
          "船は港へと向かっていく"
        ],
        [
          "",
          "港に到着する"
        ],
        [
          "coco",
          "さて、僕はそろそろ帰るとするよ"
        ],
        [
          "komatsu",
          "ココさん、ありがとうございました！"
        ],
        [
          "basil",
          "また一緒に食材を捕獲しましょう！"
        ],
        [
          "coco",
          "ああ。次に会う時には、君はもっと強くなっているんだろうね。楽しみにしているよ"
        ],
        [
          "toriko",
          "またな、ココ！"
        ],
        [
          "coco",
          "ああ、みんなも元気でね"
        ],
        [
          "",
          "ココがパーティーから離脱する"
        ],
        [
          "",
          "緑風島 CLEAR！"
        ]
      ]
    }
  },
  "stages": {
    "greenwindSea": {
      "n": "緑風島への航路",
      "steps": 3,
      "recommended": 45,
      "pool": [
        [
          "flyingShark",
          10
        ],
        [
          "milkSquid",
          35
        ],
        [
          "butterSalmon",
          35
        ],
        [
          "marbleCrab",
          20
        ]
      ]
    },
    "greenwindIsland": {
      "n": "緑風島",
      "steps": 12,
      "bossStep": 12,
      "boss": "goldenHornSheep",
      "recommended": 45,
      "pool": [
        [
          "creamRabbit",
          20
        ],
        [
          "herbPheasant",
          25
        ],
        [
          "cheeseBoar",
          25
        ],
        [
          "honeyHornDeer",
          20
        ],
        [
          "yogurtYak",
          10
        ]
      ]
    }
  },
  "gather": {
    "greenwindSea": [
      [
        "milkSeaweed",
        40
      ],
      [
        "lemonShell",
        35
      ],
      [
        "goldenSeaGrape",
        25
      ]
    ],
    "greenwindIsland": [
      [
        "butterCabbage",
        25
      ],
      [
        "cheesePotato",
        25
      ],
      [
        "honeyClover",
        20
      ],
      [
        "herbAsparagus",
        15
      ],
      [
        "creamMelon",
        15
      ]
    ]
  },
  "rare": {
    "greenwindSea": [
      "whitePearlKelp"
    ],
    "greenwindIsland": [
      "platinumPeach"
    ]
  },
  "extraDrops": {
    "honeyHornDeer": [
      [
        "honeyHornHoney",
        1,
        3
      ]
    ],
    "yogurtYak": [
      [
        "yogurtYakMilk",
        3,
        5
      ]
    ]
  }
};
