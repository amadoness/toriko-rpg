/* Chapter 6 approved encounter data. Staging schema; runtime integration pending. */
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
      ]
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
    }
  }
};
