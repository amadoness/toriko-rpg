/* 火喰島: confirmed port expedition data */
const HIGUI={
  "enemies": {
    "onsenShrimp": {
      "n": "温泉エビ",
      "cl": 8,
      "hp": 650,
      "atk": 75,
      "def": 25,
      "spd": 40,
      "xp": 120,
      "food": "onsenShrimpMeat",
      "ai": [
        [
          "ハサミ攻撃",
          1.2,
          60
        ],
        [
          "熱湯噴射",
          0.8,
          40,
          "all"
        ]
      ],
      "original": true
    },
    "flameMarlin": {
      "n": "火炎カジキ",
      "cl": 11,
      "hp": 950,
      "atk": 130,
      "def": 15,
      "spd": 100,
      "xp": 220,
      "food": "flameMarlinMeat",
      "ai": [
        [
          "高速突進",
          1.5,
          60
        ],
        [
          "連続刺突",
          0.65,
          40,
          "multi",
          3
        ]
      ],
      "original": true
    },
    "obsidianTurtle": {
      "n": "黒曜ウミガメ",
      "cl": 13,
      "hp": 1600,
      "atk": 110,
      "def": 80,
      "spd": 15,
      "xp": 300,
      "food": "obsidianTurtleMeat",
      "ai": [
        [
          "噛みつき",
          1.3,
          40
        ],
        [
          "甲羅突進",
          1.6,
          40
        ],
        [
          "殻にこもる",
          0,
          20,
          "armor"
        ]
      ],
      "original": true
    },
    "chestnutMouse": {
      "n": "焼栗ネズミ",
      "cl": 5,
      "hp": 300,
      "atk": 40,
      "def": 8,
      "spd": 65,
      "xp": 80,
      "food": "chestnutMouseMeat",
      "ai": [
        [
          "噛みつき",
          1,
          70
        ],
        [
          "連続引っかき",
          0.6,
          30,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "magmaSalamander": {
      "n": "マグマサラマンダー",
      "cl": 10,
      "hp": 1100,
      "atk": 115,
      "def": 30,
      "spd": 45,
      "xp": 180,
      "food": "magmaSalamanderMeat",
      "ai": [
        [
          "尾撃",
          1.2,
          50
        ],
        [
          "火炎放射",
          0.9,
          50,
          "all"
        ]
      ],
      "original": true
    },
    "lavaScorpion": {
      "n": "溶岩サソリ",
      "cl": 12,
      "hp": 1350,
      "atk": 135,
      "def": 65,
      "spd": 35,
      "xp": 250,
      "food": "lavaScorpionLeg",
      "ai": [
        [
          "双鋏撃",
          0.8,
          50,
          "multi",
          2
        ],
        [
          "尾針突き",
          1.7,
          30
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
    "volcanoBuffalo": {
      "n": "火山バッファロー",
      "cl": 14,
      "hp": 2000,
      "atk": 160,
      "def": 40,
      "spd": 40,
      "xp": 350,
      "food": "volcanoBuffaloMeat",
      "ai": [
        [
          "猛突進",
          1.5,
          50
        ],
        [
          "角のなぎ払い",
          1,
          30,
          "all"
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
    "gurenBull": {
      "n": "紅蓮牛",
      "cl": 15,
      "hp": 7500,
      "atk": 180,
      "def": 60,
      "spd": 45,
      "xp": 1500,
      "food": "gurenBullMeat",
      "ai": [
        [
          "頭突き",
          1,
          25
        ],
        [
          "猛牛突進",
          1.8,
          35
        ],
        [
          "紅蓮角撃",
          2.5,
          25
        ],
        [
          "灼熱の息吹",
          1.4,
          15,
          "all"
        ]
      ],
      "original": true
    }
  },
  "foods": {
    "onsenShrimpMeat": {
      "n": "温泉エビの身",
      "cl": 8,
      "xp": 160,
      "exactXp": true,
      "price": 0,
      "desc": "海底温泉で育った、甘みの強い肉厚のエビ。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "hp": 0.05
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "flameMarlinMeat": {
      "n": "火炎カジキの肉",
      "cl": 11,
      "xp": 260,
      "exactXp": true,
      "price": 0,
      "desc": "大トロのような脂と濃い旨味を持つ。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "atk": 0.06
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "obsidianTurtleMeat": {
      "n": "黒曜ウミガメの肉",
      "cl": 13,
      "xp": 380,
      "exactXp": true,
      "price": 0,
      "desc": "煮込むと濃厚な出汁が出る。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "def": 0.06
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "chestnutMouseMeat": {
      "n": "焼栗ネズミの肉",
      "cl": 5,
      "xp": 100,
      "exactXp": true,
      "price": 0,
      "desc": "焼栗のような香ばしさと甘み。",
      "original": true,
      "portOnly": true
    },
    "magmaSalamanderMeat": {
      "n": "マグマサラマンダーの肉",
      "cl": 10,
      "xp": 230,
      "exactXp": true,
      "price": 0,
      "desc": "鶏肉に似た肉質で、濃厚な旨味を持つ。",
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
    "lavaScorpionLeg": {
      "n": "溶岩サソリの脚",
      "cl": 12,
      "xp": 300,
      "exactXp": true,
      "price": 0,
      "desc": "硬い殻の内側にカニに似た甘い身。",
      "original": true,
      "portOnly": true
    },
    "volcanoBuffaloMeat": {
      "n": "火山バッファローの肉",
      "cl": 14,
      "xp": 450,
      "exactXp": true,
      "price": 0,
      "desc": "噛むほどに旨味の広がる赤身肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "atk": 0.06
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "gurenBullMeat": {
      "n": "紅蓮牛の肉",
      "cl": 15,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "口の中で脂が溶け、濃厚な旨味が広がる極上の牛肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.1,
          "atk": 0.15,
          "def": 0.05,
          "cal": 0.1
        },
        "toriko": {
          "hp": 0.1,
          "atk": 0.1,
          "def": 0.05,
          "cal": 0.05
        }
      },
      "adaptType": {
        "basil": "重要適合",
        "toriko": "重要適合"
      }
    },
    "onsenWakame": {
      "n": "温泉ワカメ",
      "cl": 5,
      "xp": 110,
      "exactXp": true,
      "price": 0,
      "desc": "肉厚で豊かな出汁を持つ。",
      "original": true,
      "portOnly": true
    },
    "tomatoCoral": {
      "n": "トマト珊瑚",
      "cl": 7,
      "xp": 160,
      "exactXp": true,
      "price": 0,
      "desc": "甘みと酸味が広がる。",
      "original": true,
      "portOnly": true
    },
    "chiliSeaweed": {
      "n": "唐辛子海藻",
      "cl": 9,
      "xp": 210,
      "exactXp": true,
      "price": 0,
      "desc": "噛むほどに辛みが増す。",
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
    "rubyNori": {
      "n": "紅宝石海苔",
      "cl": 13,
      "xp": 450,
      "exactXp": true,
      "price": 0,
      "desc": "深紅の海苔。焼くと香ばしい。",
      "original": true,
      "portOnly": true,
      "rare": true,
      "compatible": {
        "sunny": {
          "def": 0.08
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "lavaPotato": {
      "n": "溶岩ジャガイモ",
      "cl": 5,
      "xp": 120,
      "exactXp": true,
      "price": 0,
      "desc": "地熱で蒸されたようなほくほくの芋。",
      "original": true,
      "portOnly": true
    },
    "volcanoButterMush": {
      "n": "火山バター茸",
      "cl": 7,
      "xp": 180,
      "exactXp": true,
      "price": 0,
      "desc": "加熱するとバター状の油が溶け出す。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "cal": 0.05
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "scorchMango": {
      "n": "灼熱マンゴー",
      "cl": 8,
      "xp": 200,
      "exactXp": true,
      "price": 0,
      "desc": "温かな果肉と濃厚な甘み。",
      "original": true,
      "portOnly": true
    },
    "brownSugarCactus": {
      "n": "黒糖サボテン",
      "cl": 9,
      "xp": 240,
      "exactXp": true,
      "price": 0,
      "desc": "黒糖のような甘い樹液。",
      "original": true,
      "portOnly": true
    },
    "gurenGarlic": {
      "n": "紅蓮ニンニク",
      "cl": 12,
      "xp": 350,
      "exactXp": true,
      "price": 0,
      "desc": "強い香りと深い旨味を持つ。",
      "original": true,
      "portOnly": true
    },
    "sunFruit": {
      "n": "太陽の実",
      "cl": 15,
      "xp": 650,
      "exactXp": true,
      "price": 0,
      "desc": "黄金色の高栄養果実。",
      "original": true,
      "portOnly": true,
      "rare": true,
      "compatible": {
        "basil": {
          "hp": 0.05,
          "atk": 0.05,
          "def": 0.05,
          "spd": 0.05,
          "cal": 0.05
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    }
  },
  "courses": {
    "onsenShrimpMeat": {
      "slot": "前菜",
      "bonus": {
        "hp": 0.06
      }
    },
    "flameMarlinMeat": {
      "slot": "魚料理",
      "bonus": {
        "atk": 0.06,
        "spd": 0.06
      }
    },
    "obsidianTurtleMeat": {
      "slot": "肉料理",
      "bonus": {
        "def": 0.12
      }
    },
    "chestnutMouseMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.05
      }
    },
    "magmaSalamanderMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.07,
        "cal": 0.07
      }
    },
    "lavaScorpionLeg": {
      "slot": "前菜",
      "bonus": {
        "def": 0.1
      }
    },
    "volcanoBuffaloMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.12
      }
    },
    "gurenBullMeat": {
      "slot": "主菜",
      "bonus": {
        "hp": 0.08,
        "atk": 0.08,
        "cal": 0.06
      }
    },
    "onsenWakame": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.08
      }
    },
    "tomatoCoral": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.08
      }
    },
    "chiliSeaweed": {
      "slot": "サラダ",
      "bonus": {
        "atk": 0.08
      }
    },
    "rubyNori": {
      "slot": "前菜",
      "bonus": {
        "def": 0.1,
        "spd": 0.1
      }
    },
    "lavaPotato": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.06
      }
    },
    "volcanoButterMush": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.1
      }
    },
    "scorchMango": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.1
      }
    },
    "brownSugarCactus": {
      "slot": "ドリンク",
      "bonus": {
        "refuel": 0.07
      }
    },
    "gurenGarlic": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.1
      }
    },
    "sunFruit": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.08,
        "atk": 0.08,
        "def": 0.08,
        "spd": 0.08,
        "cal": 0.08
      }
    }
  },
  "yields": {
    "onsenShrimp": [
      2,
      4
    ],
    "flameMarlin": [
      3,
      5
    ],
    "obsidianTurtle": [
      4,
      6
    ],
    "chestnutMouse": [
      1,
      2
    ],
    "magmaSalamander": [
      3,
      5
    ],
    "lavaScorpion": [
      2,
      4
    ],
    "volcanoBuffalo": [
      5,
      8
    ],
    "gurenBull": [
      10,
      15
    ]
  },
  "recipes": {
    "higuiShrimp": {
      "n": "温泉エビの塩茹で",
      "factor": 1.3,
      "ingredients": {
        "onsenShrimpMeat": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiMarlin": {
      "n": "火炎カジキの炙り刺身",
      "factor": 1.5,
      "ingredients": {
        "flameMarlinMeat": 1,
        "gurenGarlic": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiTurtle": {
      "n": "黒曜ウミガメの濃厚スープ",
      "factor": 1.6,
      "ingredients": {
        "obsidianTurtleMeat": 1,
        "onsenWakame": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiMouse": {
      "n": "焼栗ネズミの丸焼き",
      "factor": 1.3,
      "ingredients": {
        "chestnutMouseMeat": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiSalamander": {
      "n": "サラマンダーの香草焼き",
      "factor": 1.5,
      "ingredients": {
        "magmaSalamanderMeat": 1,
        "chiliSeaweed": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiScorpion": {
      "n": "溶岩サソリのバター焼き",
      "factor": 1.6,
      "ingredients": {
        "lavaScorpionLeg": 1,
        "volcanoButterMush": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiBuffalo": {
      "n": "火山バッファローステーキ",
      "factor": 1.6,
      "ingredients": {
        "volcanoBuffaloMeat": 1,
        "gurenGarlic": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiGratin": {
      "n": "火山ポテトグラタン",
      "factor": 1.4,
      "ingredients": {
        "lavaPotato": 1,
        "volcanoButterMush": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiSalad": {
      "n": "火山野菜サラダ",
      "factor": 1.4,
      "ingredients": {
        "tomatoCoral": 1,
        "chiliSeaweed": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiJuice": {
      "n": "濃厚マンゴージュース",
      "factor": 1.5,
      "ingredients": {
        "scorchMango": 1,
        "brownSugarCactus": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiSteak": {
      "n": "紅蓮牛の極上ステーキ",
      "factor": 1.8,
      "ingredients": {
        "gurenBullMeat": 1,
        "gurenGarlic": 1,
        "volcanoButterMush": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    },
    "higuiParfait": {
      "n": "太陽のフルーツパフェ",
      "factor": 2,
      "ingredients": {
        "sunFruit": 1,
        "scorchMango": 1,
        "brownSugarCactus": 1
      },
      "desc": "火喰島の食材を使った小松の料理。"
    }
  },
  "dialogues": {
    "pHiguiIntro": {
      "title": "火喰島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "tom",
          "おう、トリコ！ 面白い食材の情報が入ったぞ"
        ],
        [
          "toriko",
          "おっ、今度はどんな食材だ？"
        ],
        [
          "tom",
          "火喰島っていう火山島に生息する紅蓮牛だ。捕獲レベルは15"
        ],
        [
          "komatsu",
          "紅蓮牛！？ 一流の肉料理専門店でも滅多に扱えない高級食材ですよ！"
        ],
        [
          "basil",
          "そんなに珍しい肉なんですか？"
        ],
        [
          "komatsu",
          "はい！ 肉の脂が口の中で溶け出して、濃厚な旨味が広がるそうです！"
        ],
        [
          "toriko",
          "くぅ～！ 聞いてるだけで腹が減ってきたぜ！"
        ],
        [
          "tom",
          "ただし、島の奥は相当暑いらしいぞ。普通の美食屋じゃ近づくことすら難しい"
        ],
        [
          "basil",
          "暑さなら俺の能力が役に立ちそうですね"
        ],
        [
          "toriko",
          "ハハハ！ 今回は頼りにしてるぜ、バジル！"
        ],
        [
          "basil",
          "任せてください！ 俺も紅蓮牛を食べてみたいです！"
        ],
        [
          "komatsu",
          "僕もぜひ調理してみたいです！"
        ],
        [
          "toriko",
          "よし、決まりだ！ 十夢、船を出してくれ！"
        ],
        [
          "tom",
          "おう、任せとけ！"
        ]
      ]
    },
    "pHiguiLanding": {
      "title": "火喰島上陸",
      "bg": "higuiShore",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "komatsu",
          "あ、暑い……！ 上陸したばかりなのに、すごい熱気ですね！"
        ],
        [
          "toriko",
          "おおっ！ あちこちからうまそうな匂いがするぜ！"
        ],
        [
          "basil",
          "小松さん、ちょっと失礼しますね"
        ],
        [
          "",
          "バジルが小松の周囲の温度を下げる。"
        ],
        [
          "komatsu",
          "あれ！？ 急に涼しくなりました！"
        ],
        [
          "basil",
          "これなら少しは楽でしょう？"
        ],
        [
          "komatsu",
          "ありがとうございます、バジルさん！ 助かります！"
        ],
        [
          "toriko",
          "便利な能力だよなぁ！"
        ],
        [
          "basil",
          "トリコさんも涼しくしましょうか？"
        ],
        [
          "toriko",
          "いや、オレは平気だ！ それより紅蓮牛を探そうぜ！"
        ],
        [
          "komatsu",
          "紅蓮牛は火山の奥深くに生息しているそうです。それに、この島には地熱で育った珍しい野菜や果物もたくさんあるんですよ！"
        ],
        [
          "basil",
          "肉だけじゃなく、他の食材も期待できそうですね！"
        ],
        [
          "toriko",
          "よーし！ 片っ端から捕獲していくぞ！"
        ]
      ]
    },
    "pHiguiBoss": {
      "title": "紅蓮牛との遭遇",
      "bg": "higuiDepths",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "",
          "火山の奥深くで、巨大な紅蓮牛を発見する。"
        ],
        [
          "komatsu",
          "トリコさん！ あれです！ 紅蓮牛ですよ！"
        ],
        [
          "toriko",
          "おおっ！ いい体格してやがる！ うまそうだぜ！"
        ],
        [
          "basil",
          "すごい熱気だ……あいつの身体から熱が放出されてますね"
        ],
        [
          "",
          "紅蓮牛が地面を蹴り、雄叫びを上げる。"
        ],
        [
          "komatsu",
          "気を付けてください！ 紅蓮牛は興奮すると体温が上昇して、凶暴になる習性があるんです！"
        ],
        [
          "basil",
          "ということは、戦いが長引くほど厄介になるわけですね"
        ],
        [
          "toriko",
          "だったら、強くなる前に仕留めりゃいいだけだ！"
        ],
        [
          "basil",
          "はい！ 一気に攻めましょう！"
        ],
        [
          "komatsu",
          "お二人とも、気を付けて！"
        ]
      ]
    },
    "pHiguiFeast": {
      "title": "紅蓮牛の調理・実食",
      "bg": "higuiDepths",
      "left": [
        "basil",
        "toriko"
      ],
      "lines": [
        [
          "toriko",
          "ふぅー！ なかなか手強い奴だったぜ！"
        ],
        [
          "basil",
          "あれ以上体温が上がっていたら、もっと苦戦してましたね"
        ],
        [
          "komatsu",
          "お二人とも、お疲れ様です！ 早速調理しますね！"
        ],
        [
          "",
          "小松が紅蓮牛の肉を切り分ける。"
        ],
        [
          "komatsu",
          "すごい……！ 包丁を入れただけで脂が溶け出してきます！"
        ],
        [
          "toriko",
          "おいおい、小松！ まだ食えねぇのか？"
        ],
        [
          "komatsu",
          "もう少し待ってくださいよ、トリコさん！"
        ],
        [
          "",
          "小松が紅蓮牛のステーキを焼き上げる。"
        ],
        [
          "komatsu",
          "お待たせしました！ 紅蓮牛の極上ステーキです！"
        ],
        [
          "basil",
          "うわぁ……すごくいい匂いだ！"
        ],
        [
          "toriko",
          "いっただきまーす！！"
        ],
        [
          "",
          "実食。"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ なんだこの肉！ 噛む前に溶けちまうぞ！"
        ],
        [
          "basil",
          "脂は濃厚なのに全然しつこくない……いくらでも食べられそうです！"
        ],
        [
          "komatsu",
          "肉そのものの旨味がすごいんです！ 余計な味付けなんて必要ありませんね！"
        ],
        [
          "basil",
          "身体の奥から力が湧いてくる……！"
        ],
        [
          "toriko",
          "おおっ！ バジルもか！ どうやらオレたちの細胞に合ってるみてぇだな！"
        ],
        [
          "komatsu",
          "お二人ともですか！？ すごいですね！"
        ],
        [
          "toriko",
          "ハハハ！ こりゃ来た甲斐があったぜ！"
        ],
        [
          "basil",
          "また捕獲しに来ましょう！"
        ]
      ]
    }
  },
  "fee": 1000,
  "stages": {
    "higuiSea": {
      "n": "火喰島への航路",
      "steps": 3,
      "recommended": 30,
      "pool": [
        [
          "flyingShark",
          15
        ],
        [
          "onsenShrimp",
          40
        ],
        [
          "flameMarlin",
          30
        ],
        [
          "obsidianTurtle",
          15
        ]
      ]
    },
    "higuiIsland": {
      "n": "火喰島",
      "steps": 10,
      "bossStep": 10,
      "boss": "gurenBull",
      "recommended": 30,
      "pool": [
        [
          "baconBoar",
          10
        ],
        [
          "pepperRaptor",
          10
        ],
        [
          "chestnutMouse",
          15
        ],
        [
          "magmaSalamander",
          30
        ],
        [
          "lavaScorpion",
          20
        ],
        [
          "volcanoBuffalo",
          15
        ]
      ]
    }
  },
  "gather": {
    "higuiSea": [
      [
        "onsenWakame",
        40
      ],
      [
        "tomatoCoral",
        35
      ],
      [
        "chiliSeaweed",
        25
      ]
    ],
    "higuiIsland": [
      [
        "lavaPotato",
        25
      ],
      [
        "volcanoButterMush",
        20
      ],
      [
        "scorchMango",
        20
      ],
      [
        "brownSugarCactus",
        20
      ],
      [
        "gurenGarlic",
        15
      ]
    ]
  },
  "rare": {
    "higuiSea": [
      "rubyNori"
    ],
    "higuiIsland": [
      "sunFruit"
    ]
  }
};
