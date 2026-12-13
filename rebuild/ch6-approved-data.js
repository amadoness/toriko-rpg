/* Chapter 6 approved data; runtime integration in staging branch. */
const CH6_APPROVED = {
  "enemies": {
    "greatLeg": {
      "n": "グレイトレッグ",
      "cl": 6,
      "hp": 750,
      "atk": 85,
      "def": 15,
      "spd": 65,
      "xp": 80,
      "ai": [
        {
          "n": "噛みつき",
          "m": 1.2,
          "w": 60
        },
        {
          "n": "蹴り",
          "m": 1.4,
          "w": 40
        }
      ],
      "food": "greatLegMeat"
    },
    "freezerBison": {
      "n": "フリーザバイソン",
      "cl": 11,
      "hp": 2000,
      "atk": 140,
      "def": 40,
      "spd": 45,
      "xp": 200,
      "ai": [
        {
          "n": "角突き",
          "m": 1.2,
          "w": 60
        },
        {
          "n": "突進",
          "m": 1.6,
          "w": 40
        }
      ],
      "food": "freezerBisonMeat"
    },
    "iceGauchi": {
      "n": "ガウチ",
      "cl": 13,
      "hp": 2200,
      "atk": 180,
      "def": 35,
      "spd": 85,
      "xp": 300,
      "ai": [
        {
          "n": "噛みつき",
          "m": 1.2,
          "w": 50
        },
        {
          "n": "連続攻撃",
          "m": 0.8,
          "w": 50,
          "hits": 2
        }
      ],
      "food": "iceGauchiMeat"
    },
    "iceJaguar": {
      "n": "アイスジャガー",
      "cl": 17,
      "hp": 2800,
      "atk": 220,
      "def": 45,
      "spd": 200,
      "xp": 450,
      "ai": [
        {
          "n": "爪撃",
          "m": 1.2,
          "w": 40
        },
        {
          "n": "高速連撃",
          "m": 0.7,
          "w": 40,
          "hits": 3
        },
        {
          "n": "飛びかかり",
          "m": 1.8,
          "w": 20
        }
      ],
      "food": "iceJaguarMeat"
    },
    "silverGrizzly": {
      "n": "白銀グリズリー",
      "cl": 22,
      "hp": 5000,
      "atk": 320,
      "def": 90,
      "spd": 70,
      "xp": 750,
      "ai": [
        {
          "n": "豪腕打撃",
          "m": 1.5,
          "w": 50
        },
        {
          "n": "連続爪撃",
          "m": 1,
          "w": 30,
          "hits": 2
        },
        {
          "n": "叩きつけ",
          "m": 2.2,
          "w": 20
        }
      ],
      "food": "silverGrizzlyMeat"
    },
    "sherbetCrab": {
      "n": "シャーベットクラブ",
      "cl": 28,
      "hp": 6500,
      "atk": 260,
      "def": 250,
      "spd": 35,
      "xp": 1100,
      "ai": [
        {
          "n": "ハサミ斬り",
          "m": 1.3,
          "w": 45
        },
        {
          "n": "氷殻プレス",
          "m": 2,
          "w": 30
        },
        {
          "n": "殻の硬化",
          "m": 0,
          "w": 25,
          "guard": true
        }
      ],
      "food": "sherbetCrabMeat"
    },
    "softcreamSnake": {
      "n": "ソフトクリームヘビー",
      "cl": 33,
      "hp": 8500,
      "atk": 420,
      "def": 120,
      "spd": 150,
      "xp": 1400,
      "ai": [
        {
          "n": "噛みつき",
          "m": 1.3,
          "w": 40
        },
        {
          "n": "締めつけ",
          "m": 2,
          "w": 35
        },
        {
          "n": "尾のなぎ払い",
          "m": 1.2,
          "w": 25,
          "all": true
        }
      ],
      "food": "softcreamSnakeMeat"
    },
    "sirloinWolf": {
      "n": "サーロインウルフ",
      "cl": 34,
      "hp": 8000,
      "atk": 450,
      "def": 100,
      "spd": 280,
      "xp": 1500,
      "ai": [
        {
          "n": "飛びかかり",
          "m": 1.5,
          "w": 40
        },
        {
          "n": "連続牙撃",
          "m": 0.9,
          "w": 40,
          "hits": 3
        },
        {
          "n": "高速突進",
          "m": 2.2,
          "w": 20
        }
      ],
      "food": "sirloinWolfMeat"
    },
    "toroMammoth": {
      "n": "トロマンモス",
      "cl": 38,
      "hp": 20000,
      "atk": 600,
      "def": 220,
      "spd": 55,
      "xp": 2500,
      "ai": [
        {
          "n": "巨牙突き",
          "m": 1.8,
          "w": 35
        },
        {
          "n": "鼻のなぎ払い",
          "m": 1.4,
          "w": 30,
          "all": true
        },
        {
          "n": "踏みつぶし",
          "m": 2.5,
          "w": 25
        },
        {
          "n": "猛突進",
          "m": 3.2,
          "w": 10
        }
      ],
      "food": "toroMammothMeat"
    },
    "tundraDragon": {
      "n": "ツンドラドラゴン",
      "cl": 55,
      "hp": 100000,
      "atk": 1500,
      "def": 450,
      "spd": 180,
      "xp": 30000,
      "ai": [
        {
          "n": "大牙噛みつき",
          "m": 1.8,
          "w": 35
        },
        {
          "n": "巨尾のなぎ払い",
          "m": 1.4,
          "w": 30,
          "all": true
        },
        {
          "n": "連続爪撃",
          "m": 0.9,
          "w": 20,
          "hits": 4
        },
        {
          "n": "巨竜の猛突進",
          "m": 3.5,
          "w": 15
        }
      ],
      "food": "tundraDragonMeat"
    },
    "jamGrasshopper": {
      "n": "ジャムグラスホッパー",
      "cl": 40,
      "hp": 7000,
      "atk": 360,
      "def": 100,
      "spd": 220,
      "xp": 1500,
      "ai": [
        {
          "n": "跳躍蹴り",
          "m": 1.3,
          "w": 55
        },
        {
          "n": "連続蹴り",
          "m": 0.7,
          "w": 30,
          "hits": 2
        },
        {
          "n": "飛びかかり",
          "m": 1.8,
          "w": 15
        }
      ]
    },
    "jongalStag": {
      "n": "ジョンガルクワガタ",
      "cl": 38,
      "hp": 9000,
      "atk": 260,
      "def": 260,
      "spd": 75,
      "xp": 1500,
      "ai": [
        {
          "n": "大顎挟撃",
          "m": 1.4,
          "w": 50
        },
        {
          "n": "角突き",
          "m": 1.8,
          "w": 30
        },
        {
          "n": "防御",
          "m": 0,
          "w": 20,
          "guard": true
        }
      ]
    },
    "butterflyWorm": {
      "n": "バタフライワーム",
      "cl": 40,
      "hp": 13000,
      "atk": 420,
      "def": 130,
      "spd": 110,
      "xp": 2200,
      "ai": [
        {
          "n": "体当たり",
          "m": 1.3,
          "w": 50
        },
        {
          "n": "押しつぶし",
          "m": 2,
          "w": 30
        },
        {
          "n": "なぎ払い",
          "m": 1.1,
          "w": 20,
          "all": true
        }
      ]
    },
    "parasiteEmperor": {
      "n": "パラサイトエンペラー",
      "cl": 81,
      "hp": 600000,
      "atk": 2300,
      "def": 750,
      "spd": 500,
      "xp": 200000,
      "ai": [
        {
          "n": "高速鎌撃",
          "m": 0.9,
          "w": 20,
          "hits": 5
        },
        {
          "n": "氷点下の息",
          "m": 1.6,
          "w": 20,
          "all": true
        },
        {
          "n": "高温ガス",
          "m": 1.8,
          "w": 15,
          "all": true
        },
        {
          "n": "捕食の糸",
          "m": 3,
          "w": 15
        },
        {
          "n": "毒針",
          "m": 2,
          "w": 15,
          "penetrate": 0.5
        },
        {
          "n": "大鎌の乱舞",
          "m": 1.2,
          "w": 15,
          "hits": 5
        }
      ]
    },
    "helboros": {
      "n": "ヘルボロス",
      "cl": 72,
      "hp": 550000,
      "atk": 2000,
      "def": 650,
      "spd": 400,
      "xp": 150000,
      "ai": [
        {
          "n": "獄炎ブレス",
          "m": 2,
          "w": 20,
          "all": true
        },
        {
          "n": "多頭連撃",
          "m": 0.8,
          "w": 20,
          "hits": 8
        },
        {
          "n": "灼熱弾",
          "m": 1.3,
          "w": 15,
          "hits": 3
        },
        {
          "n": "強酸ブレス",
          "m": 2.5,
          "w": 15,
          "penetrate": 0.5
        },
        {
          "n": "捕食乱舞",
          "m": 2.2,
          "w": 15,
          "all": true
        },
        {
          "n": "地獄の咆哮",
          "m": 3,
          "w": 10,
          "all": true
        },
        {
          "n": "獄炎放射",
          "m": 4,
          "w": 5,
          "all": true,
          "charge": 1
        }
      ],
      "food": "helborosMeat"
    },
    "tommyRod": {
      "n": "トミーロッド",
      "hp": 120000,
      "atk": 1200,
      "def": 450,
      "spd": 400,
      "xp": 30000,
      "ai": [
        {
          "n": "通常攻撃",
          "m": 1,
          "w": 25
        },
        {
          "n": "左手刀",
          "m": 1.5,
          "w": 20
        },
        {
          "n": "バイティング",
          "m": 1.8,
          "w": 15
        },
        {
          "n": "マッスルパンチ",
          "m": 2.2,
          "w": 15
        },
        {
          "n": "チェストバースト",
          "m": 0.8,
          "w": 10,
          "hits": 4
        },
        {
          "n": "ボムエッグ",
          "m": 2.8,
          "w": 15
        }
      ]
    },
    "tommyRodFull": {
      "n": "トミーロッド（全力）",
      "hp": 700000,
      "atk": 2500,
      "def": 800,
      "spd": 650,
      "xp": 70000,
      "ai": [
        {
          "n": "通常攻撃",
          "m": 1,
          "w": 20
        },
        {
          "n": "左手刀",
          "m": 1.5,
          "w": 15
        },
        {
          "n": "バイティング",
          "m": 1.8,
          "w": 10
        },
        {
          "n": "マッスルパンチ",
          "m": 2.2,
          "w": 15
        },
        {
          "n": "チェストバースト",
          "m": 0.8,
          "w": 15,
          "hits": 4
        },
        {
          "n": "ボムエッグ",
          "m": 2.8,
          "w": 15
        },
        {
          "n": "渾身の一撃",
          "m": 3.5,
          "w": 10,
          "charge": 1
        }
      ]
    },
    "razuro": {
      "n": "ラズロ",
      "hp": 40000,
      "atk": 900,
      "def": 260,
      "spd": 320,
      "xp": 30000,
      "phases": [
        {
          "threshold": 1,
          "reduction": 0.5,
          "ai": [
            {
              "n": "振動拳",
              "m": 1.3,
              "w": 50
            },
            {
              "n": "震脚",
              "m": 1.1,
              "w": 30,
              "all": true
            },
            {
              "n": "連震拳",
              "m": 0.6,
              "w": 20,
              "hits": 4
            }
          ]
        },
        {
          "threshold": 0.8,
          "reduction": 0,
          "unlock": "heatImpactFist",
          "ai": [
            {
              "n": "振動拳",
              "m": 1.3,
              "w": 35
            },
            {
              "n": "震脚",
              "m": 1.1,
              "w": 25,
              "all": true
            },
            {
              "n": "連震拳",
              "m": 0.6,
              "w": 25,
              "hits": 4
            },
            {
              "n": "浸透震撃",
              "m": 1.5,
              "w": 15,
              "penetrate": 0.5
            }
          ]
        },
        {
          "threshold": 0.5,
          "reduction": 0,
          "ai": [
            {
              "n": "振動拳",
              "m": 1.3,
              "w": 25
            },
            {
              "n": "震脚",
              "m": 1.1,
              "w": 15,
              "all": true
            },
            {
              "n": "連震拳",
              "m": 0.6,
              "w": 30,
              "hits": 4
            },
            {
              "n": "浸透震撃",
              "m": 1.5,
              "w": 20,
              "penetrate": 0.5
            },
            {
              "n": "共振崩壊",
              "m": 3,
              "w": 10,
              "charge": 1
            }
          ]
        }
      ]
    }
  },
  "encounters": {
    "iceField": {
      "steps": 12,
      "pool": [
        [
          "freezerBison",
          25
        ],
        [
          "iceGauchi",
          25
        ],
        [
          "iceJaguar",
          20
        ],
        [
          "silverGrizzly",
          20
        ],
        [
          "sirloinWolf",
          10
        ]
      ],
      "story": [
        65,
        34,
        1
      ],
      "freeBefore": [
        65,
        34,
        1
      ],
      "freeAfter": [
        63,
        34,
        1,
        2
      ],
      "boss": "tundraDragon",
      "bossStep": 12
    },
    "iceMountain": {
      "steps": 10,
      "pool": [
        [
          "sherbetCrab",
          40
        ],
        [
          "softcreamSnake",
          40
        ],
        [
          "toroMammoth",
          20
        ]
      ],
      "story": [
        65,
        34,
        1
      ],
      "free": [
        63,
        34,
        1,
        1,
        1
      ],
      "rareBosses": [
        "parasiteEmperor",
        "helboros"
      ]
    },
    "counts": [
      [
        1,
        50
      ],
      [
        2,
        35
      ],
      [
        3,
        15
      ]
    ],
    "mammothCounts": [
      [
        1,
        70
      ],
      [
        2,
        30
      ]
    ]
  },
  "tommy": {
    "phase1": [
      "jamGrasshopper",
      "jongalStag",
      "butterflyWorm"
    ],
    "phase2": "tommyRod",
    "phase3": "tommyRodFull",
    "phase2Threshold": 0.5,
    "phase3Turns": 3,
    "phase3HPFloor": 0.75,
    "carryDamage": true,
    "eventCalCost": 0,
    "recoveryBetween": false,
    "phase3Allowed": [
      "attack",
      "guard",
      "eat",
      "autophagy"
    ]
  },
  "skills": {
    "nail13": {
      "m": 1.3,
      "h": 13,
      "cost": 150,
      "endM": 1.5,
      "endCost": 180
    },
    "legKnife": {
      "m": 12,
      "cost": 100,
      "all": true,
      "endM": 14.5,
      "endCost": 200
    },
    "legFork": {
      "m": 20,
      "cost": 200,
      "penetrate": 0.5,
      "endM": 24,
      "endCost": 240
    },
    "heatImpactFist": {
      "m": 10,
      "cost": 60,
      "penetrate": 0.5,
      "endM": 12,
      "endCost": 120
    },
    "chapterEnd": {
      "knife": [
        8.5,
        35,
        1
      ],
      "fork": [
        9,
        30,
        1
      ],
      "flyingKnife": [
        6,
        45,
        1
      ],
      "flyingFork": [
        8.5,
        35,
        1
      ],
      "nail": [
        1.5,
        180,
        13
      ],
      "legKnife": [
        14.5,
        200,
        1
      ],
      "legFork": [
        24,
        240,
        1
      ],
      "heat": [
        4.5,
        30,
        1
      ],
      "kick": [
        5,
        45,
        1
      ],
      "freeze": [
        5.5,
        50,
        1
      ],
      "heatWave": [
        4,
        100,
        1
      ],
      "heatFreeze": [
        8.5,
        115,
        1
      ],
      "heatShot": [
        3,
        100,
        3
      ],
      "heatImpactFist": [
        12,
        120,
        1
      ]
    },
    "cocoSunny": {
      "poisonDress": [
        2.8,
        35,
        3.5,
        40
      ],
      "poisonShot": [
        3.8,
        25,
        4.5,
        30
      ],
      "poisonRifle": [
        6,
        55,
        7,
        65
      ],
      "poisonSword": [
        5,
        35,
        6,
        40
      ],
      "hellPoison": [
        4.5,
        60,
        5.5,
        70
      ],
      "hairPunch": [
        8,
        65,
        9.5,
        80
      ],
      "flyReturn": [
        0,
        25,
        0,
        30
      ],
      "hairNet": [
        0,
        35,
        0,
        40
      ]
    }
  },
  "foods": {
    "greatLegMeat": {
      "n": "グレイトレッグの脚肉",
      "xp": 100,
      "exactXp": true,
      "desc": "グレイトレッグの脚肉",
      "compatible": {},
      "adaptType": {}
    },
    "freezerBisonMeat": {
      "n": "フリーザバイソンの肉",
      "xp": 250,
      "exactXp": true,
      "desc": "フリーザバイソンの肉",
      "compatible": {
        "toriko": {
          "hp": 0.15
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "iceGauchiMeat": {
      "n": "ガウチの肉",
      "xp": 300,
      "exactXp": true,
      "desc": "ガウチの肉",
      "compatible": {},
      "adaptType": {}
    },
    "iceJaguarMeat": {
      "n": "アイスジャガーの肉",
      "xp": 400,
      "exactXp": true,
      "desc": "アイスジャガーの肉",
      "compatible": {
        "basil": {
          "spd": 0.15
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "silverGrizzlyMeat": {
      "n": "白銀グリズリーの肉",
      "xp": 600,
      "exactXp": true,
      "desc": "白銀グリズリーの肉",
      "compatible": {
        "sunny": {
          "def": 0.18
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "sherbetCrabMeat": {
      "n": "シャーベットクラブの身",
      "xp": 800,
      "exactXp": true,
      "desc": "シャーベットクラブの身",
      "compatible": {},
      "adaptType": {}
    },
    "fruitIce": {
      "n": "果汁氷",
      "xp": 500,
      "exactXp": true,
      "desc": "果汁氷",
      "compatible": {
        "basil": {
          "cal": 0.15
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "softcreamSnakeMeat": {
      "n": "ソフトクリームヘビーの肉",
      "xp": 1000,
      "exactXp": true,
      "desc": "ソフトクリームヘビーの肉",
      "compatible": {
        "coco": {
          "atk": 0.15
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "sirloinWolfMeat": {
      "n": "サーロインウルフの肉",
      "xp": 1200,
      "exactXp": true,
      "desc": "サーロインウルフの肉",
      "compatible": {},
      "adaptType": {}
    },
    "toroMammothMeat": {
      "n": "トロマンモスの大トロ",
      "xp": 1500,
      "exactXp": true,
      "desc": "トロマンモスの大トロ",
      "compatible": {
        "toriko": {
          "atk": 0.18
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "snowLettuce": {
      "n": "スノーレタス",
      "xp": 300,
      "exactXp": true,
      "desc": "雪の中に育つ甘いレタス。",
      "compatible": {
        "coco": {
          "def": 0.15
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "iceHoneyApple": {
      "n": "氷蜜リンゴ",
      "xp": 400,
      "exactXp": true,
      "desc": "凍っても蜜がとろけるリンゴ。",
      "compatible": {
        "sunny": {
          "hp": 0.15
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "hotGinger": {
      "n": "ホットジンジャー",
      "xp": 500,
      "exactXp": true,
      "desc": "極寒でも温かいショウガ。",
      "compatible": {
        "basil": {
          "atk": 0.15
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "creamSnowMushroom": {
      "n": "クリーム雪茸",
      "xp": 600,
      "exactXp": true,
      "desc": "煮込むと濃厚なクリーム状になるキノコ。",
      "compatible": {
        "toriko": {
          "cal": 0.15
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "auroraBerry": {
      "n": "オーロラベリー",
      "xp": 1200,
      "exactXp": true,
      "desc": "七色に輝く希少な果実。",
      "compatible": {
        "coco": {
          "cal": 0.1,
          "spd": 0.1
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "iceCrystalMelon": {
      "n": "氷晶メロン",
      "xp": 1500,
      "exactXp": true,
      "desc": "透明な果肉を持つ希少なメロン。",
      "compatible": {
        "sunny": {
          "cal": 0.1,
          "atk": 0.1
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "tundraDragonMeat": {
      "n": "ツンドラドラゴンの肉",
      "xp": 5000,
      "exactXp": true,
      "desc": "ツンドラドラゴンの肉",
      "compatible": {},
      "adaptType": {}
    },
    "helborosMeat": {
      "n": "ヘルボロスの肉",
      "xp": 15000,
      "exactXp": true,
      "desc": "ヘルボロスの肉",
      "compatible": {},
      "adaptType": {}
    }
  },
  "courses": {
    "greatLegMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.06
      }
    },
    "freezerBisonMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.1,
        "def": 0.06
      }
    },
    "iceGauchiMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.1,
        "normalPower": 0.08
      }
    },
    "iceJaguarMeat": {
      "slot": "肉料理",
      "bonus": {
        "spd": 0.15,
        "singlePower": 0.05
      }
    },
    "silverGrizzlyMeat": {
      "slot": "肉料理",
      "bonus": {
        "def": 0.18,
        "hp": 0.08
      }
    },
    "sherbetCrabMeat": {
      "slot": "魚料理",
      "bonus": {
        "def": 0.18,
        "cal": 0.1
      }
    },
    "fruitIce": {
      "slot": "デザート",
      "bonus": {
        "cal": 0.15,
        "refuel": 0.08
      }
    },
    "softcreamSnakeMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.14,
        "skillPower": 0.05
      }
    },
    "sirloinWolfMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.15,
        "spd": 0.1,
        "multiPower": 0.07
      }
    },
    "toroMammothMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.18,
        "atk": 0.18,
        "normalPower": 0.12
      }
    },
    "snowLettuce": {
      "slot": "サラダ",
      "bonus": {
        "def": 0.15,
        "hp": 0.08
      }
    },
    "iceHoneyApple": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.12,
        "heal": 0.1
      }
    },
    "hotGinger": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.12,
        "singlePower": 0.06
      }
    },
    "creamSnowMushroom": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.18,
        "discount": 0.08
      }
    },
    "auroraBerry": {
      "slot": "デザート",
      "bonus": {
        "cal": 0.18,
        "spd": 0.18,
        "allPower": 0.08
      }
    },
    "iceCrystalMelon": {
      "slot": "デザート",
      "bonus": {
        "atk": 0.18,
        "cal": 0.18,
        "skillPower": 0.07
      }
    },
    "tundraDragonMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.12,
        "atk": 0.1,
        "def": 0.1,
        "damageReduction": 0.05
      }
    },
    "helborosMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.2,
        "skillPower": 0.15,
        "allPower": 0.2,
        "damageReduction": 0.1
      }
    }
  },
  "foodYields": {
    "greatLegMeat": [
      2,
      3
    ],
    "freezerBisonMeat": [
      3,
      5
    ],
    "iceGauchiMeat": [
      2,
      4
    ],
    "iceJaguarMeat": [
      2,
      4
    ],
    "silverGrizzlyMeat": [
      3,
      5
    ],
    "sherbetCrabMeat": [
      3,
      5
    ],
    "fruitIce": [
      2,
      3
    ],
    "softcreamSnakeMeat": [
      3,
      5
    ],
    "sirloinWolfMeat": [
      3,
      5
    ],
    "toroMammothMeat": [
      6,
      10
    ],
    "snowLettuce": [
      3,
      5
    ],
    "iceHoneyApple": [
      2,
      4
    ],
    "hotGinger": [
      2,
      4
    ],
    "creamSnowMushroom": [
      2,
      4
    ],
    "auroraBerry": [
      1,
      3
    ],
    "iceCrystalMelon": [
      1,
      3
    ],
    "tundraDragonMeat": [
      8,
      12
    ],
    "helborosMeat": [
      8,
      12
    ]
  },
  "yields": {
    "greatLeg": [
      2,
      3
    ],
    "freezerBison": [
      3,
      5
    ],
    "iceGauchi": [
      2,
      4
    ],
    "iceJaguar": [
      2,
      4
    ],
    "silverGrizzly": [
      3,
      5
    ],
    "sherbetCrab": [
      3,
      5
    ],
    "softcreamSnake": [
      3,
      5
    ],
    "sirloinWolf": [
      3,
      5
    ],
    "toroMammoth": [
      6,
      10
    ],
    "tundraDragon": [
      8,
      12
    ],
    "helboros": [
      8,
      12
    ]
  },
  "extraDrops": {
    "sherbetCrab": [
      [
        "fruitIce",
        2,
        3
      ]
    ]
  },
  "gather": {
    "iceField": [
      [
        "snowLettuce",
        30
      ],
      [
        "iceHoneyApple",
        30
      ],
      [
        "hotGinger",
        20
      ],
      [
        "creamSnowMushroom",
        20
      ]
    ],
    "iceMountain": [
      [
        "hotGinger",
        50
      ],
      [
        "creamSnowMushroom",
        50
      ]
    ],
    "iceParasite": [],
    "iceHelboros": [],
    "iceShip": []
  },
  "rare": {
    "iceField": [
      [
        "auroraBerry",
        70
      ],
      [
        "iceCrystalMelon",
        30
      ]
    ],
    "iceMountain": [
      [
        "auroraBerry",
        30
      ],
      [
        "iceCrystalMelon",
        70
      ]
    ],
    "iceParasite": [],
    "iceHelboros": [],
    "iceShip": []
  },
  "recipes": {
    "iceBisonGinger": {
      "n": "バイソンの生姜焼き",
      "factor": 1.4,
      "ingredients": {
        "freezerBisonMeat": 1,
        "hotGinger": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceGauchiSalad": {
      "n": "ガウチの雪原サラダ",
      "factor": 1.4,
      "ingredients": {
        "iceGauchiMeat": 1,
        "snowLettuce": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceJaguarRoast": {
      "n": "アイスジャガーのロースト",
      "factor": 1.5,
      "ingredients": {
        "iceJaguarMeat": 1,
        "iceHoneyApple": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceGrizzlyCream": {
      "n": "白銀グリズリーのクリーム煮",
      "factor": 1.5,
      "ingredients": {
        "silverGrizzlyMeat": 1,
        "creamSnowMushroom": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceCrabSoup": {
      "n": "シャーベットクラブの濃厚スープ",
      "factor": 1.5,
      "ingredients": {
        "sherbetCrabMeat": 1,
        "creamSnowMushroom": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceSnakeSteak": {
      "n": "ソフトクリームヘビーのクリームステーキ",
      "factor": 1.5,
      "ingredients": {
        "softcreamSnakeMeat": 1,
        "creamSnowMushroom": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceWolfSteak": {
      "n": "サーロインウルフの極上ステーキ",
      "factor": 1.5,
      "ingredients": {
        "sirloinWolfMeat": 1,
        "hotGinger": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceMammothRoast": {
      "n": "トロマンモスの大トロ炙り",
      "factor": 1.5,
      "ingredients": {
        "toroMammothMeat": 1,
        "snowLettuce": 1
      },
      "unlockClear": 6,
      "rareIngredient": false,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceAuroraParfait": {
      "n": "七色オーロラパフェ",
      "factor": 1.6,
      "ingredients": {
        "auroraBerry": 1,
        "fruitIce": 1
      },
      "unlockClear": 6,
      "rareIngredient": true,
      "desc": "アイスヘルの食材を使った小松の料理。"
    },
    "iceMelonSherbet": {
      "n": "氷晶メロンのシャーベット",
      "factor": 1.6,
      "ingredients": {
        "iceCrystalMelon": 1,
        "iceHoneyApple": 1
      },
      "unlockClear": 6,
      "rareIngredient": true,
      "desc": "アイスヘルの食材を使った小松の料理。"
    }
  },
  "quests": [
    [
      "greatLegMeat",
      5,
      1200,
      "food",
      "iceShip"
    ],
    [
      "freezerBisonMeat",
      5,
      1800,
      "food",
      "iceField"
    ],
    [
      "iceGauchiMeat",
      5,
      2200,
      "food",
      "iceField"
    ],
    [
      "iceJaguarMeat",
      5,
      2500,
      "food",
      "iceField"
    ],
    [
      "silverGrizzlyMeat",
      5,
      3000,
      "food",
      "iceField"
    ],
    [
      "sherbetCrabMeat",
      5,
      3500,
      "food",
      "iceMountain"
    ],
    [
      "fruitIce",
      5,
      2500,
      "food",
      "iceMountain"
    ],
    [
      "softcreamSnakeMeat",
      5,
      4000,
      "food",
      "iceMountain"
    ],
    [
      "sirloinWolfMeat",
      5,
      4500,
      "food",
      "iceField"
    ],
    [
      "toroMammothMeat",
      5,
      5000,
      "food",
      "iceMountain"
    ],
    [
      "snowLettuce",
      5,
      1800,
      "gather",
      "iceField"
    ],
    [
      "iceHoneyApple",
      5,
      2000,
      "gather",
      "iceField"
    ],
    [
      "hotGinger",
      5,
      2500,
      "gather",
      "iceField"
    ],
    [
      "creamSnowMushroom",
      5,
      3000,
      "gather",
      "iceMountain"
    ],
    [
      "auroraBerry",
      1,
      8000,
      "rare",
      "iceField"
    ],
    [
      "iceCrystalMelon",
      1,
      10000,
      "rare",
      "iceMountain"
    ],
    [
      "tundraDragonMeat",
      3,
      15000,
      "food",
      "iceField"
    ],
    [
      "helborosMeat",
      3,
      50000,
      "food",
      "iceHelboros"
    ]
  ],
  "specialQuests": [
    [
      "tundraDragon",
      30000,
      "specialCapture",
      "iceField"
    ],
    [
      "parasiteEmperor",
      150000,
      "specialKill",
      "iceParasite"
    ],
    [
      "helboros",
      120000,
      "specialCapture",
      "iceHelboros"
    ]
  ],
  "stages": {
    "iceShip": {
      "n": "砕氷船",
      "steps": 1,
      "pool": [
        [
          "greatLeg",
          100
        ]
      ],
      "recommended": 75
    },
    "iceField": {
      "n": "アイスヘル・氷原",
      "steps": 12,
      "pool": [
        [
          "freezerBison",
          25
        ],
        [
          "iceGauchi",
          25
        ],
        [
          "iceJaguar",
          20
        ],
        [
          "silverGrizzly",
          20
        ],
        [
          "sirloinWolf",
          10
        ]
      ],
      "boss": "tundraDragon",
      "bossStep": 12,
      "recommended": 80
    },
    "iceMountain": {
      "n": "アイスヘル・氷山内部",
      "steps": 10,
      "pool": [
        [
          "sherbetCrab",
          40
        ],
        [
          "softcreamSnake",
          40
        ],
        [
          "toroMammoth",
          20
        ]
      ],
      "recommended": 85
    },
    "iceParasite": {
      "n": "パラサイトエンペラー",
      "steps": 1,
      "pool": [],
      "boss": "parasiteEmperor",
      "bossStep": 1,
      "recommended": 100
    },
    "iceHelboros": {
      "n": "ヘルボロス",
      "steps": 1,
      "pool": [],
      "boss": "helboros",
      "bossStep": 1,
      "recommended": 100
    }
  }
};
