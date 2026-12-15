/* Chapter 5 approved story, combat and food data. */
const CH5={
  "enemies": {
    "seedrop": {
      "n": "シードロップ",
      "cl": 2,
      "hp": 180,
      "atk": 20,
      "def": 5,
      "spd": 35,
      "xp": 25,
      "food": "seedropSeed",
      "ai": [
        [
          "体当たり",
          1,
          70
        ],
        [
          "種飛ばし",
          1.2,
          30
        ]
      ]
    },
    "topHookbird": {
      "n": "二鉤鳥",
      "cl": 6,
      "hp": 650,
      "atk": 85,
      "def": 12,
      "spd": 90,
      "xp": 80,
      "food": "hookbirdMeat",
      "ai": [
        [
          "鉤爪攻撃",
          0.7,
          60,
          "multi",
          2
        ],
        [
          "急降下",
          1.4,
          40
        ]
      ]
    },
    "strawHebi": {
      "n": "ストロヘビィー",
      "cl": 6,
      "hp": 750,
      "atk": 90,
      "def": 18,
      "spd": 55,
      "xp": 80,
      "food": "strawMeat",
      "ai": [
        [
          "噛みつき",
          1,
          70
        ],
        [
          "締めつけ",
          1.4,
          30
        ]
      ]
    },
    "aloeLizard": {
      "n": "アロエリマキトカゲ",
      "cl": 10,
      "hp": 1250,
      "atk": 130,
      "def": 25,
      "spd": 80,
      "xp": 150,
      "food": "aloeFrill",
      "ai": [
        [
          "噛みつき",
          1,
          60
        ],
        [
          "尾のなぎ払い",
          0.8,
          40,
          "all"
        ]
      ]
    },
    "ironBamboo": {
      "n": "アイアンバンブー",
      "cl": 24,
      "hp": 3200,
      "atk": 170,
      "def": 110,
      "spd": 25,
      "xp": 750,
      "food": "bambooShoot",
      "ai": [
        [
          "鋼竹打撃",
          1.3,
          50
        ],
        [
          "鋼竹乱打",
          0.6,
          30,
          "multi",
          3
        ],
        [
          "硬化",
          0,
          20,
          "armor"
        ]
      ]
    },
    "habaneroMantis": {
      "n": "ハバネロマンティス",
      "cl": 27,
      "hp": 3600,
      "atk": 210,
      "def": 45,
      "spd": 160,
      "xp": 900,
      "food": "mantisMeat",
      "ai": [
        [
          "鎌斬り",
          1.2,
          50
        ],
        [
          "双鎌連撃",
          0.9,
          35,
          "multi",
          2
        ],
        [
          "高速斬撃",
          1.8,
          15
        ]
      ]
    },
    "vinePanther": {
      "n": "ヴァインパンサー",
      "cl": 30,
      "hp": 4200,
      "atk": 230,
      "def": 65,
      "spd": 150,
      "xp": 1100,
      "food": "pantherMeat",
      "ai": [
        [
          "飛びかかり",
          1.3,
          50
        ],
        [
          "連続爪撃",
          0.7,
          30,
          "multi",
          3
        ],
        [
          "ツタのなぎ払い",
          1,
          20,
          "all"
        ]
      ]
    },
    "killerFlower": {
      "n": "キラーフラワー",
      "cl": 32,
      "hp": 5000,
      "atk": 250,
      "def": 80,
      "spd": 50,
      "xp": 1300,
      "food": "flowerNectar",
      "ai": [
        [
          "捕食",
          1.5,
          40
        ],
        [
          "ツタ連撃",
          0.8,
          30,
          "multi",
          3
        ],
        [
          "毒花粉",
          0.7,
          20,
          "all"
        ],
        [
          "養分吸収",
          0,
          10,
          "heal"
        ]
      ]
    },
    "goblinplant": {
      "n": "ゴブリンプラント",
      "cl": 33,
      "hp": 3000,
      "atk": 220,
      "def": 70,
      "spd": 65,
      "xp": 5000,
      "ai": [
        [
          "枝による打撃",
          1,
          50
        ],
        [
          "締め付け",
          1.3,
          30
        ],
        [
          "連続攻撃",
          0.8,
          20,
          "multi",
          2
        ]
      ]
    },
    "grinpatch": {
      "n": "グリンパーチ",
      "hp": 1000000,
      "atk": 1000,
      "def": 350,
      "spd": 350,
      "xp": 0,
      "human": true,
      "ai": [
        [
          "ブレスバズーカ",
          0.75,
          35
        ],
        [
          "ブレスミサイル",
          1.1,
          25
        ],
        [
          "息銃（ブレスガン）",
          0.4,
          20,
          "multi",
          3
        ],
        [
          "様子を見る",
          0,
          20,
          "wait"
        ]
      ]
    }
  },
  "foods": {
    "seedropSeed": {
      "n": "シードロップの種",
      "cl": 2,
      "xp": 25,
      "price": 2500,
      "exactXp": true,
      "desc": "シードロップの種。ウージャングルの食材。"
    },
    "hookbirdMeat": {
      "n": "二鉤鳥の肉",
      "cl": 6,
      "xp": 65,
      "price": 5200,
      "exactXp": true,
      "desc": "二鉤鳥の肉。ウージャングルの食材。",
      "compatible": {
        "zebra": {
          "atk": 0.05,
          "spd": 0.04
        }
      },
      "adaptType": {
        "zebra": "一般適合"
      }
    },
    "strawBerry": {
      "n": "ストロヘビィーのイチゴ",
      "cl": 6,
      "xp": 100,
      "price": 8000,
      "exactXp": true,
      "desc": "ストロヘビィーの頭に実る絶品のイチゴ。",
      "compatible": {"sunny": {"hp": 0.04, "cal": 0.05}},
      "adaptType": {"sunny": "一般適合"}
    },
    "strawMeat": {
      "n": "ストロヘビィーの肉",
      "cl": 6,
      "xp": 65,
      "price": 5200,
      "exactXp": true,
      "desc": "ストロヘビィーの肉。ウージャングルの食材。",
      "compatible": {
        "coco": {
          "atk": 0.04,
          "spd": 0.05
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "aloeFrill": {
      "n": "アロエの襟巻き",
      "cl": 10,
      "xp": 140,
      "price": 9800,
      "exactXp": true,
      "desc": "アロエの襟巻き。ウージャングルの食材。",
      "compatible": {
        "coco": {
          "hp": 0.05,
          "def": 0.04
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "bambooShoot": {
      "n": "鋼竹の若芽",
      "cl": 24,
      "xp": 350,
      "price": 24500,
      "exactXp": true,
      "desc": "鋼竹の若芽。ウージャングルの食材。",
      "compatible": {
        "basil": {
          "def": 0.06,
          "hp": 0.04
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "mantisMeat": {
      "n": "激辛カマ肉",
      "cl": 27,
      "xp": 400,
      "price": 28000,
      "exactXp": true,
      "desc": "激辛カマ肉。ウージャングルの食材。",
      "compatible": {
        "zebra": {
          "hp": 0.2,
          "atk": 0.3,
          "def": 0.15,
          "spd": 0.1,
          "cal": 0.2
        }
      },
      "adaptType": {
        "zebra": "重要適合"
      }
    },
    "pantherMeat": {
      "n": "ヴァインパンサーの肉",
      "cl": 30,
      "xp": 450,
      "price": 31500,
      "exactXp": true,
      "desc": "ヴァインパンサーの肉。ウージャングルの食材。",
      "compatible": {
        "toriko": {
          "atk": 0.07,
          "spd": 0.04
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "flowerNectar": {
      "n": "捕食花の蜜",
      "cl": 32,
      "xp": 500,
      "price": 35000,
      "exactXp": true,
      "desc": "捕食花の蜜。ウージャングルの食材。",
      "compatible": {
        "coco": {
          "hp": 0.15,
          "atk": 0.2,
          "def": 0.1,
          "spd": 0.15,
          "cal": 0.25
        }
      },
      "adaptType": {
        "coco": "重要適合"
      }
    },
    "butterSap": {
      "n": "バター樹液",
      "cl": 8,
      "xp": 110,
      "price": 7700,
      "exactXp": true,
      "desc": "バター樹液。ウージャングルの食材。"
    },
    "honeyBanana": {
      "n": "蜂蜜バナナ",
      "cl": 12,
      "xp": 160,
      "price": 11200,
      "exactXp": true,
      "desc": "蜂蜜バナナ。ウージャングルの食材。",
      "compatible": {
        "sunny": {
          "cal": 0.06,
          "spd": 0.05
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "fireChili": {
      "n": "火炎唐辛子",
      "cl": 18,
      "xp": 250,
      "price": 17500,
      "exactXp": true,
      "desc": "火炎唐辛子。ウージャングルの食材。",
      "compatible": {
        "basil": {
          "hp": 0.15,
          "atk": 0.25,
          "def": 0.1,
          "spd": 0.15,
          "cal": 0.2
        }
      },
      "adaptType": {
        "basil": "重要適合"
      }
    },
    "giantAvocado": {
      "n": "巨大アボカド",
      "cl": 22,
      "xp": 320,
      "price": 22400,
      "exactXp": true,
      "desc": "巨大アボカド。ウージャングルの食材。",
      "compatible": {
        "toriko": {
          "hp": 0.06,
          "cal": 0.06
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "crystalPine": {
      "n": "クリスタルパイン",
      "cl": 28,
      "xp": 450,
      "price": 31500,
      "exactXp": true,
      "desc": "クリスタルパイン。ウージャングルの食材。",
      "compatible": {
        "sunny": {
          "def": 0.07,
          "hp": 0.05
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "goldenCacao": {
      "n": "黄金カカオ",
      "cl": 30,
      "xp": 1500,
      "price": 180000,
      "exactXp": true,
      "desc": "黄金カカオ。ウージャングルの食材。",
      "compatible": {
        "basil": {
          "cal": 0.08,
          "atk": 0.05
        },
        "zebra": {
          "atk": 0.07,
          "cal": 0.06
        }
      },
      "adaptType": {
        "basil": "一般適合",
        "zebra": "一般適合"
      }
    },
    "rainbowMangosteen": {
      "n": "七色マンゴスチン",
      "cl": 35,
      "xp": 2500,
      "price": 300000,
      "exactXp": true,
      "desc": "七色マンゴスチン。ウージャングルの食材。",
      "compatible": {
        "sunny": {
          "hp": 0.2,
          "atk": 0.15,
          "def": 0.25,
          "spd": 0.15,
          "cal": 0.2
        }
      },
      "adaptType": {
        "sunny": "重要適合"
      }
    },
    "bbCorn": {
      "n": "BBコーン",
      "xp": 15000,
      "price": 0,
      "exactXp": true,
      "desc": "グルメ界由来の巨大なトウモロコシ。",
      "storyOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.05,
          "atk": 0.08,
          "def": 0.05,
          "spd": 0.08,
          "cal": 0.12
        },
        "toriko": {
          "hp": 0.08,
          "atk": 0.05,
          "def": 0.05,
          "spd": 0.05,
          "cal": 0.15
        },
        "terry": {
          "hp": 0.5,
          "atk": 0.6,
          "def": 0.4,
          "spd": 0.5,
          "cal": 0.6
        }
      },
      "adaptType": {
        "basil": "一般適合",
        "toriko": "原作重要適合",
        "terry": "原作重要適合"
      }
    }
  },
  "courses": {
    "seedropSeed": {
      "slot": "前菜",
      "bonus": {
        "spd": 0.08,
        "normalPower": 0.08
      }
    },
    "hookbirdMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.08,
        "multiPower": 0.04
      }
    },
    "strawBerry": {
      "slot": "デザート",
      "bonus": {"hp": 0.08, "cal": 0.10}
    },
    "strawMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.08,
        "spd": 0.08,
        "singlePower": 0.04
      }
    },
    "aloeFrill": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.14,
        "def": 0.05
      }
    },
    "bambooShoot": {
      "slot": "サラダ",
      "bonus": {
        "def": 0.16,
        "normalPower": 0.1
      }
    },
    "mantisMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.18,
        "singlePower": 0.06
      }
    },
    "pantherMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.14,
        "spd": 0.14,
        "multiPower": 0.05
      }
    },
    "flowerNectar": {
      "slot": "ドリンク",
      "bonus": {
        "refuel": 0.12,
        "cal": 0.07
      }
    },
    "butterSap": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.14,
        "skillPower": 0.04
      }
    },
    "honeyBanana": {
      "slot": "デザート",
      "bonus": {
        "heal": 0.12,
        "hp": 0.06
      }
    },
    "fireChili": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.1,
        "spd": 0.12,
        "allPower": 0.05
      }
    },
    "giantAvocado": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.15,
        "cal": 0.13
      }
    },
    "crystalPine": {
      "slot": "デザート",
      "bonus": {
        "def": 0.14,
        "hp": 0.1
      }
    },
    "goldenCacao": {
      "slot": "デザート",
      "bonus": {
        "atk": 0.15,
        "cal": 0.16,
        "skillPower": 0.06
      }
    },
    "rainbowMangosteen": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.14,
        "def": 0.18,
        "allPower": 0.07
      }
    },
    "bbCorn": {
      "slot": "前菜",
      "bonus": {
        "cal": 0.16,
        "refuel": 0.13,
        "discount": 0.11,
        "normalPower": 0.12
      }
    }
  },
  "yields": {
    "seedrop": [
      1,
      2
    ],
    "topHookbird": [
      2,
      2
    ],
    "strawHebi": [
      2,
      2
    ],
    "aloeLizard": [
      2,
      3
    ],
    "ironBamboo": [
      3,
      4
    ],
    "habaneroMantis": [
      3,
      4
    ],
    "vinePanther": [
      4,
      5
    ],
    "killerFlower": [
      3,
      5
    ]
  },
  "extraDrops": {"strawHebi": [["strawBerry", 1, 1]]},
  "gather": [
    [
      "butterSap",
      25
    ],
    [
      "honeyBanana",
      25
    ],
    [
      "fireChili",
      20
    ],
    [
      "giantAvocado",
      20
    ],
    [
      "crystalPine",
      10
    ]
  ],
  "gatherYields": {
    "butterSap": [
      2,
      4
    ],
    "honeyBanana": [
      2,
      4
    ],
    "fireChili": [
      2,
      3
    ],
    "giantAvocado": [
      2,
      3
    ],
    "crystalPine": [
      1,
      3
    ]
  },
  "rare": [
    "goldenCacao",
    "rainbowMangosteen"
  ],
  "sales": {
    "seedrop": 1200,
    "topHookbird": 6000,
    "strawHebi": 6000,
    "aloeLizard": 12000,
    "ironBamboo": 40000,
    "habaneroMantis": 45000,
    "vinePanther": 55000,
    "killerFlower": 70000
  },
  "recipes": {
    "ch5Bird": {
      "n": "二鉤鳥の香草焼き",
      "ingredients": {
        "hookbirdMeat": 1
      },
      "priceG": 12000,
      "menuXp": {
        "first": 260,
        "repeat": 130
      },
      "factor": 1,
      "tier": "normal",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Frog": {
      "n": "ストロヘビィーの唐揚げ",
      "ingredients": {
        "strawMeat": 1
      },
      "priceG": 12000,
      "menuXp": {
        "first": 260,
        "repeat": 130
      },
      "factor": 1,
      "tier": "normal",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Aloe": {
      "n": "アロエの冷製サラダ",
      "ingredients": {
        "aloeFrill": 1
      },
      "priceG": 20000,
      "menuXp": {
        "first": 560,
        "repeat": 280
      },
      "factor": 1,
      "tier": "normal",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Banana": {
      "n": "蜂蜜バナナのバター焼き",
      "ingredients": {
        "honeyBanana": 1,
        "butterSap": 1
      },
      "priceG": 25000,
      "menuXp": {
        "first": 810,
        "repeat": 405
      },
      "factor": 1,
      "tier": "normal",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Bamboo": {
      "n": "鋼竹の若芽のバター炒め",
      "ingredients": {
        "bambooShoot": 1,
        "butterSap": 1
      },
      "priceG": 35000,
      "menuXp": {
        "first": 1380,
        "repeat": 690
      },
      "factor": 1,
      "tier": "high",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Mantis": {
      "n": "激辛カマ肉の火炎焼き",
      "ingredients": {
        "mantisMeat": 1,
        "fireChili": 1
      },
      "priceG": 50000,
      "menuXp": {
        "first": 1950,
        "repeat": 975
      },
      "factor": 1,
      "tier": "high",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Avocado": {
      "n": "巨大アボカドの特製サラダ",
      "ingredients": {
        "giantAvocado": 1,
        "aloeFrill": 1
      },
      "priceG": 60000,
      "menuXp": {
        "first": 2280,
        "repeat": 1140
      },
      "factor": 1,
      "tier": "high",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Panther": {
      "n": "ヴァインパンサーのステーキ",
      "ingredients": {
        "pantherMeat": 1
      },
      "priceG": 80000,
      "menuXp": {
        "first": 2700,
        "repeat": 1350
      },
      "factor": 1,
      "tier": "high",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Parfait": {
      "n": "捕食花の蜜とクリスタルパインのパフェ",
      "ingredients": {
        "flowerNectar": 1,
        "crystalPine": 1
      },
      "priceG": 90000,
      "menuXp": {
        "first": 2850,
        "repeat": 1425
      },
      "factor": 1,
      "tier": "high",
      "limited": false,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    },
    "ch5Course": {
      "n": "ウージャングル特製フルコース",
      "ingredients": {
        "mantisMeat": 1,
        "pantherMeat": 1,
        "bambooShoot": 1,
        "flowerNectar": 1,
        "fireChili": 1,
        "giantAvocado": 1,
        "crystalPine": 1
      },
      "priceG": 400000,
      "menuXp": {
        "first": 12000,
        "repeat": 6000
      },
      "factor": 1,
      "tier": "limited",
      "limited": true,
      "unlockClear": 5,
      "restaurantOnly": true,
      "desc": "ウージャングルの食材を使った料理。"
    }
  },
  "stage": {
    "n": "ウージャングル",
    "steps": 15,
    "pool": [
      [
        "seedrop",
        5
      ],
      [
        "topHookbird",
        5
      ],
      [
        "strawHebi",
        5
      ],
      [
        "aloeLizard",
        10
      ],
      [
        "ironBamboo",
        20
      ],
      [
        "habaneroMantis",
        20
      ],
      [
        "vinePanther",
        20
      ],
      [
        "killerFlower",
        15
      ]
    ],
    "gather": "butterSap",
    "rare": "goldenCacao",
    "recommended": 85
  },
  "dialogue": {
    "c5Start": {
      "title": "テリーの食事",
      "bg": "town",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "basil",
          "トリコさん、テリーはまだ何も食べないんですか？",
          "バジル"
        ],
        [
          "toriko",
          "ああ。どうやら人間界の食材は口に合わねぇらしい",
          "トリコ"
        ],
        [
          "basil",
          "何か食べられるものはないんですか？",
          "バジル"
        ],
        [
          "toriko",
          "BBコーンっていう食材がある。もともとはグルメ界の植物らしいぜ",
          "トリコ"
        ],
        [
          "basil",
          "それならテリーも食べるかもしれませんね！",
          "バジル"
        ],
        [
          "toriko",
          "よし！ ウージャングルへ行くぞ、バジル、テリー！",
          "トリコ"
        ],
        [
          "terry",
          "ガウ！",
          "テリー"
        ]
      ]
    },
    "c5Entry": {
      "title": "ウージャングル",
      "bg": "ch5Outer",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "basil",
          "すごい……見たこともない植物ばかりですね",
          "バジル"
        ],
        [
          "toriko",
          "ここは通称、植物地獄（ヘルプラント）。猛獣を食っちまう植物までいるからな",
          "トリコ"
        ],
        [
          "basil",
          "植物にも注意が必要ってことですね",
          "バジル"
        ],
        [
          "toriko",
          "ああ。……テリー、中に入る前に一つ言っておく",
          "トリコ"
        ],
        [
          "toriko",
          "ここではお互い助け合いはナシだ。自分の命は自分で守るんだぞ",
          "トリコ"
        ],
        [
          "basil",
          "テリーなら自分の力で切り抜けられるってことですね",
          "バジル"
        ],
        [
          "toriko",
          "ああ。オレに気を遣う必要はねぇ。自分の意志で行動するんだ。いいな、テリー？",
          "トリコ"
        ],
        [
          "terry",
          "ガウ！",
          "テリー"
        ],
        [
          "basil",
          "俺も負けてられないな、テリー！",
          "バジル"
        ],
        [
          "toriko",
          "（心の声）テリーはまだどこか気を遣っている。この旅ではもっと自分を出してほしいが……",
          "トリコ"
        ],
        [
          "toriko",
          "よし、行くぞ！",
          "トリコ"
        ]
      ]
    },
    "c5Goblin": {
      "title": "テリー対ゴブリンプラント",
      "bg": "ch5Deep",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "トリコの背後からゴブリンプラントの枝が伸びる。"
        ],
        [
          "basil",
          "トリコさん！ 後ろ！",
          "バジル"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "",
          "テリーがトリコをかばうように飛び出す。しかし、別の枝に体を絡め取られる。"
        ],
        [
          "basil",
          "テリー！ 今助ける！",
          "バジル"
        ],
        [
          "toriko",
          "待て、バジル",
          "トリコ"
        ],
        [
          "",
          "トリコがゴブリンプラントを睨みつけ、威嚇する。ひるんだゴブリンプラントの枝が緩み、テリーが自力で抜け出す。"
        ],
        [
          "basil",
          "よかった……！ テリー、トリコさんを守ろうとしたんだな",
          "バジル"
        ],
        [
          "toriko",
          "テリー、約束しただろ？ オレに気を遣うなって",
          "トリコ"
        ],
        [
          "terry",
          "クゥン……",
          "テリー"
        ],
        [
          "toriko",
          "約束を破った罰だ。そいつはお前一人で倒せ！",
          "トリコ"
        ],
        [
          "basil",
          "えっ、一人でですか？",
          "バジル"
        ],
        [
          "toriko",
          "ああ。テリーならやれる。オレたちは手を出さねぇぞ",
          "トリコ"
        ],
        [
          "basil",
          "……分かりました。頑張れ、テリー！",
          "バジル"
        ],
        [
          "terry",
          "グルルル……ガウッ！",
          "テリー"
        ]
      ]
    },
    "c5GoblinFinish": {
      "title": "テリーの知恵",
      "bg": "ch5Deep",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "テリーが周囲を見渡し、木の実に目をつける。"
        ],
        [
          "basil",
          "テリー……何をする気だ？",
          "バジル"
        ],
        [
          "",
          "テリーが木の実を切り裂き、ゴブリンプラントに果汁を浴びせる。"
        ],
        [
          "basil",
          "あの匂い……アルコールか！",
          "バジル"
        ],
        [
          "",
          "テリーが牙を使って火花を散らす。ゴブリンプラントが炎に包まれる。"
        ],
        [
          "basil",
          "すげぇ！ そこまで考えていたのか！",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ さすがバトルウルフだ！",
          "トリコ"
        ],
        [
          "",
          "ゴブリンプラント撃破。"
        ],
        [
          "toriko",
          "やるじゃねぇか、テリー！",
          "トリコ"
        ],
        [
          "basil",
          "お前、思ってた以上に強いんだな！",
          "バジル"
        ],
        [
          "terry",
          "ガウ！",
          "テリー"
        ]
      ]
    },
    "c5Corn": {
      "title": "BBコーン発見",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "テリーが立ち止まり、頭上を見上げる。"
        ],
        [
          "terry",
          "ガウ！",
          "テリー"
        ],
        [
          "basil",
          "どうした、テリー？ ……うおっ！ 何だあれは!? ",
          "バジル"
        ],
        [
          "toriko",
          "あったぞ！ BBコーンだ！",
          "トリコ"
        ],
        [
          "basil",
          "あれがトウモロコシですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "成長したBBコーンは20階建てのビルにも匹敵する大きさになる。一粒でさえバスケットボールよりデカいんだぜ！",
          "トリコ"
        ],
        [
          "basil",
          "さすがはグルメ界の食材……！",
          "バジル"
        ],
        [
          "",
          "トリコがBBコーンを引き抜こうとするが、びくともしない。"
        ],
        [
          "toriko",
          "ぐぬぬ……！ 何て根の張り方だ！",
          "トリコ"
        ],
        [
          "basil",
          "トリコさんの力でも抜けないんですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "どうやら根がジャングル全体に張り巡らされてるらしいな。仕方ねぇ、粒だけいただくとするか！",
          "トリコ"
        ],
        [
          "",
          "トリコがナイフで粒を切り離し、バジルとテリーが回収する。"
        ],
        [
          "toriko",
          "よっしゃ！ テリー、待望のメシだぞ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウ！ ガウ！",
          "テリー"
        ]
      ]
    },
    "c5Feast": {
      "title": "BBコーン実食",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "basil",
          "すげぇ量だ……たった一粒からこんなにできるんですか！？"
        ],
        [
          "toriko",
          "これがグルメ界の食材だ！ さあ、テリー！ 待望のメシだぞ！！"
        ],
        [
          "",
          "テリーはポップコーンの香りを嗅ぐと、勢いよく食べ始めた。"
        ],
        [
          "basil",
          "食べた！！ トリコさん、テリーが食べましたよ！！"
        ],
        [
          "toriko",
          "ハッハッハ！！ やっぱりお前の口には合うんだな！"
        ],
        [
          "terry",
          "ガウ！ ガウ！"
        ],
        [
          "toriko",
          "腹減ってたんだろ？ 遠慮せずに食えよ、テリー！"
        ],
        [
          "",
          "テリーは夢中になってポップコーンを頬張っている。"
        ],
        [
          "basil",
          "よかったな、テリー！ トリコさん、俺たちもいただきましょう！"
        ],
        [
          "toriko",
          "おう！ いただきます！！"
        ],
        [
          "basil",
          "うっま！！ 外はサクサクなのに、中はふわふわだ！！"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ なんつー香ばしさだ！！ トウモロコシの甘みも半端じゃねぇ！！"
        ],
        [
          "basil",
          "普通のポップコーンとは旨味の濃さが全然違いますね！ ……あれ？ 食べ始める前よりも腹が減ってきたような……。"
        ],
        [
          "toriko",
          "ああ！！ 食えば食うほど食欲が湧いてきやがる！！"
        ],
        [
          "terry",
          "ガウッ！！"
        ],
        [
          "",
          "BBコーンを食べたテリーの全身に力がみなぎっていく。"
        ],
        [
          "basil",
          "テリーの体から、今までとは明らかに違う力を感じます……！"
        ],
        [
          "toriko",
          "さすがはグルメ界の食材だな！ これからどんどん強くなるぞ、テリー！！"
        ],
        [
          "terry",
          "ガウ！！"
        ],
        [
          "toriko",
          "それにしても、食えば食うほど腹が減る……。こいつは前菜にピッタリだぜ！！"
        ],
        [
          "basil",
          "もしかして、フルコースに入れるんですか？"
        ],
        [
          "toriko",
          "ああ！！ 決めたぜ！！ オレのフルコースの前菜はBBコーンだ！！"
        ],
        [
          "basil",
          "おめでとうございます！！"
        ]
      ]
    },
    "c5Grin": {
      "title": "グリンパーチ登場",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "巨大なストローで残りのポップコーンが一気に吸い込まれる。"
        ],
        [
          "basil",
          "なっ!? 俺たちのBBコーンが！",
          "バジル"
        ],
        [
          "grinpatch",
          "うめぇ～！",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何者だ、てめぇ！",
          "トリコ"
        ],
        [
          "basil",
          "腕が4本もある……！",
          "バジル"
        ],
        [
          "grinpatch",
          "お前がトリコかぁ。スタージュンから話は聞いてるぜ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "スタージュンだと……？ 美食會か！",
          "トリコ"
        ],
        [
          "grinpatch",
          "お前、なかなか強いらしいなぁ",
          "グリンパーチ"
        ],
        [
          "",
          "トリコが戦闘態勢に入る。"
        ],
        [
          "toriko",
          "バジル、テリー、下がってろ。こいつはオレがやる",
          "トリコ"
        ],
        [
          "basil",
          "……分かりました。気をつけてください！",
          "バジル"
        ]
      ]
    },
    "c5Flying": {
      "title": "飛ぶフォークとナイフ",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "グリンパーチが距離を取る。"
        ],
        [
          "grinpatch",
          "どうしたぁ？ そこからじゃ攻撃が届かねぇぞぉ？",
          "グリンパーチ"
        ],
        [
          "toriko",
          "遠距離攻撃か……だったら！",
          "トリコ"
        ],
        [
          "",
          "トリコが右手に力を集中させる。"
        ],
        [
          "toriko",
          "フライングフォーク!!",
          "トリコ"
        ],
        [
          "",
          "放たれたフォークがグリンパーチに向かって飛ぶ。"
        ],
        [
          "grinpatch",
          "おおっ!? ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "なるほどな……これならナイフも！",
          "トリコ"
        ],
        [
          "toriko",
          "フライングナイフ!!",
          "トリコ"
        ],
        [
          "basil",
          "すげぇ……！ フォークとナイフを飛ばした!? ",
          "バジル"
        ],
        [
          "grinpatch",
          "ハハハ！ 戦いながら新しい技を覚えやがったぁ！",
          "グリンパーチ"
        ],
        [
          "toriko",
          "さあ、続きといこうぜ！",
          "トリコ"
        ]
      ]
    },
    "c5EndD": {
      "title": "グリンパーチ撤退",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "通信が入る。"
        ],
        [
          "kuromado",
          "グリンパーチ、何をしている。早く戻ってこい",
          "クロマド"
        ],
        [
          "grinpatch",
          "あぁ？ 料理長かぁ。今ちょっと面白い奴と遊んでるんだけどよぉ",
          "グリンパーチ"
        ],
        [
          "kuromado",
          "遊んでいる暇などない。すぐに戻れ",
          "クロマド"
        ],
        [
          "grinpatch",
          "へいへい、分かったよぉ",
          "グリンパーチ"
        ],
        [
          "",
          "通信終了。"
        ],
        [
          "grinpatch",
          "ちぇっ、もう戻らなきゃならねぇらしい",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何だと!? まだ勝負は終わってねぇぞ！",
          "トリコ"
        ],
        [
          "grinpatch",
          "なんだぁ？ もう終わりかぁ？ スタージュンの話を聞いて、もう少し楽しめるかと思ったんだがなぁ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "……くそっ。まだオレの力が足りねぇのか",
          "トリコ"
        ],
        [
          "grinpatch",
          "もっと強くなれよぉ。せっかく会えたんだからよぉ",
          "グリンパーチ"
        ],
        [
          "grinpatch",
          "じゃあなぁ、トリコ！",
          "グリンパーチ"
        ],
        [
          "",
          "グリンパーチが立ち去り、バジルとテリーがトリコに駆け寄る。"
        ],
        [
          "basil",
          "トリコさん！ 大丈夫ですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "ああ……とんでもねぇ奴だったぜ",
          "トリコ"
        ],
        [
          "basil",
          "あれだけの強さで、まだ本気じゃなかったなんて……",
          "バジル"
        ],
        [
          "toriko",
          "スタージュンもグリンパーチも副料理長だ。美食會にはあいつらより上の奴がいるってことだな",
          "トリコ"
        ],
        [
          "basil",
          "……俺ももっと強くならないと",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ そうだな！ もっと旨いもんを食って、もっと強くなろうぜ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "toriko",
          "よし！ 帰るか、バジル、テリー！",
          "トリコ"
        ]
      ]
    },
    "c5EndC": {
      "title": "グリンパーチ撤退",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "通信が入る。"
        ],
        [
          "kuromado",
          "グリンパーチ、何をしている。早く戻ってこい",
          "クロマド"
        ],
        [
          "grinpatch",
          "あぁ？ 料理長かぁ。今ちょっと面白い奴と遊んでるんだけどよぉ",
          "グリンパーチ"
        ],
        [
          "kuromado",
          "遊んでいる暇などない。すぐに戻れ",
          "クロマド"
        ],
        [
          "grinpatch",
          "へいへい、分かったよぉ",
          "グリンパーチ"
        ],
        [
          "",
          "通信終了。"
        ],
        [
          "grinpatch",
          "ちぇっ、もう戻らなきゃならねぇらしい",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何だと!? まだ勝負は終わってねぇぞ！",
          "トリコ"
        ],
        [
          "grinpatch",
          "へぇ、少しはやるじゃねぇかぁ。だが、まだオレを本気にさせるには足りねぇなぁ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "ちっ……手加減してやがるな",
          "トリコ"
        ],
        [
          "grinpatch",
          "ハハハ、分かってんじゃねぇかぁ",
          "グリンパーチ"
        ],
        [
          "grinpatch",
          "じゃあなぁ、トリコ！",
          "グリンパーチ"
        ],
        [
          "",
          "グリンパーチが立ち去り、バジルとテリーがトリコに駆け寄る。"
        ],
        [
          "basil",
          "トリコさん！ 大丈夫ですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "ああ……とんでもねぇ奴だったぜ",
          "トリコ"
        ],
        [
          "basil",
          "あれだけの強さで、まだ本気じゃなかったなんて……",
          "バジル"
        ],
        [
          "toriko",
          "スタージュンもグリンパーチも副料理長だ。美食會にはあいつらより上の奴がいるってことだな",
          "トリコ"
        ],
        [
          "basil",
          "……俺ももっと強くならないと",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ そうだな！ もっと旨いもんを食って、もっと強くなろうぜ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "toriko",
          "よし！ 帰るか、バジル、テリー！",
          "トリコ"
        ]
      ]
    },
    "c5EndB": {
      "title": "グリンパーチ撤退",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "通信が入る。"
        ],
        [
          "kuromado",
          "グリンパーチ、何をしている。早く戻ってこい",
          "クロマド"
        ],
        [
          "grinpatch",
          "あぁ？ 料理長かぁ。今ちょっと面白い奴と遊んでるんだけどよぉ",
          "グリンパーチ"
        ],
        [
          "kuromado",
          "遊んでいる暇などない。すぐに戻れ",
          "クロマド"
        ],
        [
          "grinpatch",
          "へいへい、分かったよぉ",
          "グリンパーチ"
        ],
        [
          "",
          "通信終了。"
        ],
        [
          "grinpatch",
          "ちぇっ、もう戻らなきゃならねぇらしい",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何だと!? まだ勝負は終わってねぇぞ！",
          "トリコ"
        ],
        [
          "grinpatch",
          "なかなかいい攻撃だったぜぇ。さっきの飛ぶフォークとナイフも面白ぇなぁ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "お前もスタージュンも、どんだけ強ぇんだよ",
          "トリコ"
        ],
        [
          "grinpatch",
          "美食會には面白い奴がまだまだいるぜぇ",
          "グリンパーチ"
        ],
        [
          "grinpatch",
          "じゃあなぁ、トリコ！",
          "グリンパーチ"
        ],
        [
          "",
          "グリンパーチが立ち去り、バジルとテリーがトリコに駆け寄る。"
        ],
        [
          "basil",
          "トリコさん！ 大丈夫ですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "ああ……とんでもねぇ奴だったぜ",
          "トリコ"
        ],
        [
          "basil",
          "あれだけの強さで、まだ本気じゃなかったなんて……",
          "バジル"
        ],
        [
          "toriko",
          "スタージュンもグリンパーチも副料理長だ。美食會にはあいつらより上の奴がいるってことだな",
          "トリコ"
        ],
        [
          "basil",
          "……俺ももっと強くならないと",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ そうだな！ もっと旨いもんを食って、もっと強くなろうぜ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "toriko",
          "よし！ 帰るか、バジル、テリー！",
          "トリコ"
        ]
      ]
    },
    "c5EndA": {
      "title": "グリンパーチ撤退",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "通信が入る。"
        ],
        [
          "kuromado",
          "グリンパーチ、何をしている。早く戻ってこい",
          "クロマド"
        ],
        [
          "grinpatch",
          "あぁ？ 料理長かぁ。今ちょっと面白い奴と遊んでるんだけどよぉ",
          "グリンパーチ"
        ],
        [
          "kuromado",
          "遊んでいる暇などない。すぐに戻れ",
          "クロマド"
        ],
        [
          "grinpatch",
          "へいへい、分かったよぉ",
          "グリンパーチ"
        ],
        [
          "",
          "通信終了。"
        ],
        [
          "grinpatch",
          "ちぇっ、もう戻らなきゃならねぇらしい",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何だと!? まだ勝負は終わってねぇぞ！",
          "トリコ"
        ],
        [
          "grinpatch",
          "ハハハ！ スタージュンが気にするわけだぁ。戦いながら新しい技まで身につけやがった",
          "グリンパーチ"
        ],
        [
          "toriko",
          "まだまだこれからだぜ。次はもっと強ぇ技を食らわせてやる",
          "トリコ"
        ],
        [
          "grinpatch",
          "そいつは楽しみだなぁ。覚えとくぜぇ、トリコ",
          "グリンパーチ"
        ],
        [
          "grinpatch",
          "じゃあなぁ、トリコ！",
          "グリンパーチ"
        ],
        [
          "",
          "グリンパーチが立ち去り、バジルとテリーがトリコに駆け寄る。"
        ],
        [
          "basil",
          "トリコさん！ 大丈夫ですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "ああ……とんでもねぇ奴だったぜ",
          "トリコ"
        ],
        [
          "basil",
          "あれだけの強さで、まだ本気じゃなかったなんて……",
          "バジル"
        ],
        [
          "toriko",
          "スタージュンもグリンパーチも副料理長だ。美食會にはあいつらより上の奴がいるってことだな",
          "トリコ"
        ],
        [
          "basil",
          "……俺ももっと強くならないと",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ そうだな！ もっと旨いもんを食って、もっと強くなろうぜ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "toriko",
          "よし！ 帰るか、バジル、テリー！",
          "トリコ"
        ]
      ]
    },
    "c5EndS": {
      "title": "グリンパーチ撤退",
      "bg": "ch5Corn",
      "left": [
        "basil",
        "toriko",
        "terry"
      ],
      "lines": [
        [
          "",
          "通信が入る。"
        ],
        [
          "kuromado",
          "グリンパーチ、何をしている。早く戻ってこい",
          "クロマド"
        ],
        [
          "grinpatch",
          "あぁ？ 料理長かぁ。今ちょっと面白い奴と遊んでるんだけどよぉ",
          "グリンパーチ"
        ],
        [
          "kuromado",
          "遊んでいる暇などない。すぐに戻れ",
          "クロマド"
        ],
        [
          "grinpatch",
          "へいへい、分かったよぉ",
          "グリンパーチ"
        ],
        [
          "",
          "通信終了。"
        ],
        [
          "grinpatch",
          "ちぇっ、もう戻らなきゃならねぇらしい",
          "グリンパーチ"
        ],
        [
          "toriko",
          "何だと!? まだ勝負は終わってねぇぞ！",
          "トリコ"
        ],
        [
          "grinpatch",
          "面白ぇ！ ここまで攻めてくるとは思わなかったぜぇ。スタージュンの奴、いい相手を見つけたじゃねぇかぁ",
          "グリンパーチ"
        ],
        [
          "toriko",
          "へっ……その余裕、いつまで続くかな",
          "トリコ"
        ],
        [
          "grinpatch",
          "次はもっと本気で遊んでやるよぉ。それまで死ぬんじゃねぇぞ、トリコ！",
          "グリンパーチ"
        ],
        [
          "grinpatch",
          "じゃあなぁ、トリコ！",
          "グリンパーチ"
        ],
        [
          "",
          "グリンパーチが立ち去り、バジルとテリーがトリコに駆け寄る。"
        ],
        [
          "basil",
          "トリコさん！ 大丈夫ですか!? ",
          "バジル"
        ],
        [
          "toriko",
          "ああ……とんでもねぇ奴だったぜ",
          "トリコ"
        ],
        [
          "basil",
          "あれだけの強さで、まだ本気じゃなかったなんて……",
          "バジル"
        ],
        [
          "toriko",
          "スタージュンもグリンパーチも副料理長だ。美食會にはあいつらより上の奴がいるってことだな",
          "トリコ"
        ],
        [
          "basil",
          "……俺ももっと強くならないと",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ そうだな！ もっと旨いもんを食って、もっと強くなろうぜ！",
          "トリコ"
        ],
        [
          "terry",
          "ガウッ！",
          "テリー"
        ],
        [
          "toriko",
          "よし！ 帰るか、バジル、テリー！",
          "トリコ"
        ]
      ]
    }
  }
};
Object.assign(DIALOGUE,CH5.dialogue);
