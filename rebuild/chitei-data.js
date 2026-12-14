const CHITEI={
  "enemies": {
    "swordSquid": {
      "n": "ソードイカ",
      "cl": 25,
      "hp": 6000,
      "atk": 300,
      "def": 80,
      "spd": 250,
      "xp": 1400,
      "food": "swordSquidMeat",
      "ai": [
        [
          "触腕斬り",
          1.8,
          60
        ],
        [
          "連続斬り",
          0.8,
          40,
          "multi",
          3
        ]
      ],
      "original": true
    },
    "hammerMarlin": {
      "n": "ハンマーカジキ",
      "cl": 30,
      "hp": 9000,
      "atk": 450,
      "def": 100,
      "spd": 350,
      "xp": 2000,
      "food": "hammerMarlinToro",
      "ai": [
        [
          "ハンマー突進",
          2.5,
          65
        ],
        [
          "尾撃",
          1.5,
          35,
          "all"
        ]
      ],
      "original": true
    },
    "rootAntlerDeer": {
      "n": "根角シカ",
      "cl": 26,
      "hp": 7000,
      "atk": 350,
      "def": 110,
      "spd": 200,
      "xp": 1500,
      "food": "rootAntlerDeerMeat",
      "ai": [
        [
          "根角突き",
          1.8,
          60
        ],
        [
          "突進",
          2.2,
          40
        ]
      ],
      "original": true
    },
    "lanternBird": {
      "n": "ランタンバード",
      "cl": 32,
      "hp": 9000,
      "atk": 400,
      "def": 100,
      "spd": 380,
      "xp": 2200,
      "food": "lanternBirdEgg",
      "ai": [
        [
          "クチバシ突き",
          1.6,
          45
        ],
        [
          "連続つつき",
          0.8,
          35,
          "multi",
          3
        ],
        [
          "翼撃",
          1.3,
          20,
          "all"
        ]
      ],
      "original": true
    },
    "shieldPillbug": {
      "n": "シールドダンゴムシ",
      "cl": 30,
      "hp": 12000,
      "atk": 300,
      "def": 450,
      "spd": 40,
      "xp": 2000,
      "food": "shieldPillbugMeat",
      "ai": [
        [
          "外殻突進",
          2,
          70
        ],
        [
          "回転体当たり",
          1.5,
          30,
          "all"
        ]
      ],
      "original": true
    },
    "caterpillarCentipede": {
      "n": "キャタピラムカデ",
      "cl": 35,
      "hp": 15000,
      "atk": 500,
      "def": 200,
      "spd": 220,
      "xp": 4500,
      "ai": [
        [
          "大顎噛撃",
          2.2,
          40
        ],
        [
          "連続脚撃",
          0.7,
          35,
          "multi",
          5
        ],
        [
          "胴体なぎ払い",
          1.4,
          25,
          "all"
        ]
      ],
      "original": true
    },
    "chandelierSpider": {
      "n": "シャンデリアグモ",
      "cl": 33,
      "hp": 11000,
      "atk": 450,
      "def": 150,
      "spd": 280,
      "xp": 2500,
      "food": "glowingHoney",
      "ai": [
        [
          "脚突き",
          1.8,
          55
        ],
        [
          "連続脚撃",
          0.8,
          45,
          "multi",
          4
        ]
      ],
      "original": true
    },
    "grandBison": {
      "n": "グランドバイソン",
      "cl": 37,
      "hp": 20000,
      "atk": 600,
      "def": 300,
      "spd": 80,
      "xp": 3000,
      "food": "grandBisonMeat",
      "ai": [
        [
          "岩角突き",
          2.5,
          45
        ],
        [
          "重量突進",
          3,
          30
        ],
        [
          "踏みつけ",
          1.6,
          25,
          "all"
        ]
      ],
      "original": true
    },
    "earthBoringDragon": {
      "n": "地穿龍",
      "cl": 39,
      "hp": 25000,
      "atk": 700,
      "def": 280,
      "spd": 180,
      "xp": 4000,
      "food": "earthBoringDragonMeat",
      "ai": [
        [
          "大牙噛撃",
          2.5,
          40
        ],
        [
          "爪連撃",
          1,
          35,
          "multi",
          3
        ],
        [
          "巨尾なぎ払い",
          1.8,
          25,
          "all"
        ]
      ],
      "original": true
    },
    "drillMole": {
      "n": "ドリルモール",
      "cl": 45,
      "hp": 60000,
      "atk": 900,
      "def": 400,
      "spd": 250,
      "xp": 20000,
      "food": "drillMoleMeat",
      "ai": [
        [
          "ドリルクロー",
          2.5,
          35
        ],
        [
          "連続掘削爪",
          1.1,
          25,
          "multi",
          4
        ],
        [
          "岩盤粉砕",
          1.8,
          25,
          "all"
        ],
        [
          "大地穿孔撃",
          4,
          15
        ]
      ],
      "original": true
    }
  },
  "foods": {
    "swordSquidMeat": {
      "n": "ソードイカの身",
      "cl": 25,
      "xp": 500,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "hp": 0.1
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "hammerMarlinToro": {
      "n": "ハンマーカジキの大トロ",
      "cl": 30,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "spd": 0.1
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "rootAntlerDeerMeat": {
      "n": "根角シカの肉",
      "cl": 26,
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "lanternBirdEgg": {
      "n": "ランタンバードの卵",
      "cl": 32,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.1
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "shieldPillbugMeat": {
      "n": "シールドダンゴムシの身",
      "cl": 30,
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "glowingHoney": {
      "n": "発光蜜",
      "cl": 33,
      "xp": 1000,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "def": 0.1
        }
      },
      "adaptType": {
        "coco": "一般適合"
      }
    },
    "grandBisonMeat": {
      "n": "グランドバイソンの肉",
      "cl": 37,
      "xp": 1200,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "def": 0.08
        }
      },
      "adaptType": {
        "toriko": "一般適合"
      }
    },
    "earthBoringDragonMeat": {
      "n": "地穿龍の肉",
      "cl": 39,
      "xp": 1500,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "def": 0.08
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "drillMoleMeat": {
      "n": "ドリルモールの肉",
      "cl": 45,
      "xp": 3000,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "spd": 0.25,
          "def": 0.1
        }
      },
      "adaptType": {
        "toriko": "重要適合"
      }
    },
    "glowingAsparagus": {
      "n": "発光アスパラ",
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "atk": 0.1
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "strataYuba": {
      "n": "地層湯葉",
      "xp": 800,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "atk": 0.2,
          "spd": 0.15
        }
      },
      "adaptType": {
        "sunny": "重要適合"
      }
    },
    "earthAmber": {
      "n": "大地の琥珀",
      "xp": 1200,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "coco": {
          "hp": 0.2,
          "atk": 0.15
        }
      },
      "adaptType": {
        "coco": "重要適合"
      }
    },
    "custardLotus": {
      "n": "カスタード蓮根",
      "xp": 1000,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.08
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "platinumBamboo": {
      "n": "白金タケノコ",
      "xp": 3000,
      "exactXp": true,
      "price": 0,
      "desc": "地底島で獲れる食材。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "atk": 0.1,
          "def": 0.15
        }
      },
      "adaptType": {
        "basil": "重要適合"
      }
    }
  },
  "courses": {
    "swordSquidMeat": {
      "slot": "魚料理",
      "bonus": {
        "hp": 0.2,
        "def": 0.15
      }
    },
    "hammerMarlinToro": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.25,
        "singlePower": 0.08
      }
    },
    "rootAntlerDeerMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.2,
        "spd": 0.15
      }
    },
    "lanternBirdEgg": {
      "slot": "前菜",
      "bonus": {
        "hp": 0.2,
        "turnHeal": 0.03
      }
    },
    "shieldPillbugMeat": {
      "slot": "肉料理",
      "bonus": {
        "def": 0.25,
        "damageReduction": 0.1
      }
    },
    "glowingHoney": {
      "slot": "ドリンク",
      "bonus": {
        "cal": 0.2,
        "def": 0.15
      }
    },
    "grandBisonMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.2,
        "def": 0.2
      }
    },
    "earthBoringDragonMeat": {
      "slot": "肉料理",
      "bonus": {
        "atk": 0.2,
        "def": 0.2
      }
    },
    "drillMoleMeat": {
      "slot": "肉料理",
      "bonus": {
        "spd": 0.25,
        "def": 0.2,
        "singlePower": 0.1
      }
    },
    "glowingAsparagus": {
      "slot": "サラダ",
      "bonus": {
        "atk": 0.2,
        "spd": 0.15
      }
    },
    "strataYuba": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.2,
        "spd": 0.2,
        "allPower": 0.1
      }
    },
    "earthAmber": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.25,
        "atk": 0.2,
        "skillPower": 0.1
      }
    },
    "custardLotus": {
      "slot": "デザート",
      "bonus": {
        "hp": 0.2,
        "cal": 0.2
      }
    },
    "platinumBamboo": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.2,
        "def": 0.25,
        "skillPower": 0.1
      }
    }
  },
  "recipes": {
    "chiteiSquid": {
      "n": "ソードイカの炙り刺身",
      "factor": 1.3,
      "ingredients": {
        "swordSquidMeat": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiToro": {
      "n": "大トロの炙り焼き",
      "factor": 1.4,
      "ingredients": {
        "hammerMarlinToro": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiDeer": {
      "n": "根角シカのロースト",
      "factor": 1.5,
      "ingredients": {
        "rootAntlerDeerMeat": 1,
        "glowingAsparagus": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiEgg": {
      "n": "ランタンバードの茶碗蒸し",
      "factor": 1.5,
      "ingredients": {
        "lanternBirdEgg": 1,
        "strataYuba": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiPillbug": {
      "n": "シールドダンゴムシの唐揚げ",
      "factor": 1.4,
      "ingredients": {
        "shieldPillbugMeat": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiPudding": {
      "n": "発光蜜のクリームプリン",
      "factor": 1.5,
      "ingredients": {
        "glowingHoney": 1,
        "custardLotus": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiBison": {
      "n": "グランドバイソンのステーキ",
      "factor": 1.6,
      "ingredients": {
        "grandBisonMeat": 1,
        "glowingAsparagus": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiDragon": {
      "n": "地穿龍の湯葉包み焼き",
      "factor": 1.7,
      "ingredients": {
        "earthBoringDragonMeat": 1,
        "strataYuba": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiJelly": {
      "n": "大地の琥珀の蜜ゼリー",
      "factor": 1.7,
      "ingredients": {
        "earthAmber": 1,
        "glowingHoney": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiRice": {
      "n": "白金タケノコの炊き込みご飯",
      "factor": 1.8,
      "ingredients": {
        "platinumBamboo": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    },
    "chiteiFeast": {
      "n": "ドリルモールと白金タケノコの旨煮",
      "factor": 2,
      "ingredients": {
        "drillMoleMeat": 1,
        "platinumBamboo": 1
      },
      "desc": "地底島の食材を使った小松の料理。",
      "unlockClear": 6,
      "komatsuOnly": true
    }
  },
  "yields": {
    "swordSquid": [
      3,
      5
    ],
    "hammerMarlin": [
      3,
      5
    ],
    "rootAntlerDeer": [
      3,
      5
    ],
    "lanternBird": [
      2,
      4
    ],
    "shieldPillbug": [
      3,
      5
    ],
    "chandelierSpider": [
      2,
      4
    ],
    "grandBison": [
      4,
      6
    ],
    "earthBoringDragon": [
      4,
      6
    ],
    "drillMole": [
      4,
      6
    ]
  },
  "repeatYields": {
    "swordSquid": [
      3,
      5
    ],
    "hammerMarlin": [
      3,
      5
    ],
    "rootAntlerDeer": [
      3,
      5
    ],
    "lanternBird": [
      2,
      4
    ],
    "shieldPillbug": [
      3,
      5
    ],
    "chandelierSpider": [
      2,
      4
    ],
    "grandBison": [
      4,
      6
    ],
    "earthBoringDragon": [
      4,
      6
    ],
    "drillMole": [
      4,
      6
    ]
  },
  "dialogues": {
    "pChiteiIntro": {
      "title": "地底島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "toriko",
          "よぉ、ココ！ サニー！ 久しぶりにみんなで食材の捕獲に行かねぇか？",
          "トリコ"
        ],
        [
          "coco",
          "いいね。トリコが誘うってことは、何か珍しい食材でも見つけたのかい？",
          "ココ"
        ],
        [
          "toriko",
          "ああ！ 白金タケノコって食材を知ってるか？",
          "トリコ"
        ],
        [
          "komatsu",
          "白金タケノコ！？ 幻のタケノコじゃないですか！！",
          "小松"
        ],
        [
          "basil",
          "そんなに珍しい食材なんですか？",
          "バジル"
        ],
        [
          "komatsu",
          "はい！ 噛むたびに濃厚な出汁が溢れ出す、極上のタケノコです！ 煮ても焼いても美味しいそうですよ！",
          "小松"
        ],
        [
          "sunny",
          "白金ねぇ……美しい食材なんだろうな？",
          "サニー"
        ],
        [
          "toriko",
          "そいつが地底島って島の地下に生えてるらしいぜ！",
          "トリコ"
        ],
        [
          "coco",
          "地底島か。地下に独自の生態系が広がっている島だね",
          "ココ"
        ],
        [
          "basil",
          "地下にどんな食材があるのか楽しみですね！",
          "バジル"
        ],
        [
          "komatsu",
          "僕もぜひ行ってみたいです！",
          "小松"
        ],
        [
          "toriko",
          "よっしゃあ！ 決まりだな！ 地底島へ出発だ！！",
          "トリコ"
        ]
      ]
    },
    "pChiteiLanding": {
      "title": "地底島上陸",
      "bg": "chiteiSurface",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "航海を終え、一行は地底島に上陸する"
        ],
        [
          "komatsu",
          "あれ？ 思っていたよりも小さな島ですね",
          "小松"
        ],
        [
          "coco",
          "地上に出ている部分は小さいけど、地下にはこの島の何倍もの広さの空洞があるらしいよ",
          "ココ"
        ],
        [
          "basil",
          "地下にそんな広い空間があるんですか？",
          "バジル"
        ],
        [
          "sunny",
          "地下ねぇ……ジメジメした洞窟だったら勘弁してくれよ",
          "サニー"
        ],
        [
          "toriko",
          "ハッハッハ！ どんなうめぇ食材があるか楽しみじゃねぇか！",
          "トリコ"
        ],
        [
          "komatsu",
          "地下で育った野菜……地上のものとはどんな味の違いがあるんでしょうね！",
          "小松"
        ],
        [
          "toriko",
          "おっ！ 早速うまそうな匂いがするぜ！",
          "トリコ"
        ],
        [
          "basil",
          "地下へ向かいながら、地上の食材も捕獲していきましょう！",
          "バジル"
        ],
        [
          "toriko",
          "おう！ 行くぞ！！",
          "トリコ"
        ]
      ]
    },
    "pChiteiCave": {
      "title": "地底世界への入口",
      "bg": "chiteiCave",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "森林を抜けた一行は、地下へと続く巨大な洞窟を発見する"
        ],
        [
          "basil",
          "トリコさん！ ここから地下へ行けそうですよ！",
          "バジル"
        ],
        [
          "toriko",
          "ああ！ 奥からいろんな食材の匂いがするぜ！",
          "トリコ"
        ],
        [
          "",
          "一行は洞窟の奥へと進んでいく"
        ],
        [
          "komatsu",
          "暗いですね……足元に気を付けないと……",
          "小松"
        ],
        [
          "coco",
          "みんな、気を付けて。この先には猛獣もいるみたいだ",
          "ココ"
        ],
        [
          "sunny",
          "ったく、もっと美しい場所に食材がありゃいいのによ",
          "サニー"
        ],
        [
          "komatsu",
          "あっ！ この岩壁に生えているのは地層湯葉ですよ！",
          "小松"
        ],
        [
          "basil",
          "岩から湯葉が生えてるんですか！？",
          "バジル"
        ],
        [
          "komatsu",
          "地下のミネラルを吸収して、何層にも重なって育つ食材なんです！ 煮込むと絶品なんですよ！",
          "小松"
        ],
        [
          "toriko",
          "ほぉぉ！ そいつもたっぷり採っていこうぜ！",
          "トリコ"
        ],
        [
          "basil",
          "白金タケノコ以外にも、面白い食材がたくさんありそうですね！",
          "バジル"
        ]
      ]
    },
    "pChiteiForest": {
      "title": "地底の発光森林",
      "bg": "chiteiForest",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "暗い洞窟を抜けると、目の前に巨大な地下空間が広がっていた。色鮮やかに発光する植物やキノコが、辺り一面を照らしている"
        ],
        [
          "komatsu",
          "うわぁぁ……！！ なんて綺麗なんでしょう！！",
          "小松"
        ],
        [
          "basil",
          "地下にこんな世界が広がっていたなんて……",
          "バジル"
        ],
        [
          "sunny",
          "美しい……！！ なんて美しい光景なんだ！！",
          "サニー"
        ],
        [
          "toriko",
          "ハッハッハ！ サニー、来てよかっただろ？",
          "トリコ"
        ],
        [
          "sunny",
          "ああ！ こんな美しい場所なら何度でも来てぇな！",
          "サニー"
        ],
        [
          "coco",
          "太陽の光が届かない地下で、独自の生態系が発達したんだね",
          "ココ"
        ],
        [
          "komatsu",
          "あっ！ 発光アスパラにカスタード蓮根！ 珍しい食材がいっぱいですよ！！",
          "小松"
        ],
        [
          "toriko",
          "おおおっ！！ この奥からもすげぇうまそうな匂いがするぜ！",
          "トリコ"
        ],
        [
          "basil",
          "白金タケノコも近いかもしれませんね！",
          "バジル"
        ],
        [
          "toriko",
          "よっしゃ！ 片っ端から捕獲していこうぜ！！",
          "トリコ"
        ]
      ]
    },
    "pChiteiBoss": {
      "title": "白金タケノコとドリルモール",
      "bg": "chiteiBoss",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "発光森林を抜けた一行の目の前に、白金色に輝く無数のタケノコが姿を現す"
        ],
        [
          "komatsu",
          "あああっ！！ 白金タケノコです！！",
          "小松"
        ],
        [
          "basil",
          "すごい……こんなにたくさん生えているんですね！",
          "バジル"
        ],
        [
          "sunny",
          "なんて美しい輝きだ……！ これが食材だなんて信じられねぇな！",
          "サニー"
        ],
        [
          "toriko",
          "おおおっ！！ こりゃ腹いっぱい食えそうだぜ！！",
          "トリコ"
        ],
        [
          "",
          "トリコが白金タケノコを採取しようとした瞬間、地面が大きく揺れ始める"
        ],
        [
          "komatsu",
          "うわぁぁ！？ 地震ですか！？",
          "小松"
        ],
        [
          "coco",
          "いや……何かが地中を移動している！",
          "ココ"
        ],
        [
          "",
          "地面を突き破り、ドリル状の巨大な爪を持つモグラが姿を現す"
        ],
        [
          "basil",
          "でかいモグラだ！！",
          "バジル"
        ],
        [
          "toriko",
          "ドリルモールか！！",
          "トリコ"
        ],
        [
          "komatsu",
          "捕獲レベル45の猛獣です！ 白金タケノコを好んで食べるそうですよ！",
          "小松"
        ],
        [
          "coco",
          "なるほど。ここはこいつの縄張りだったんだね",
          "ココ"
        ],
        [
          "toriko",
          "ドリルモールの肉もうまいらしいぜ！",
          "トリコ"
        ],
        [
          "sunny",
          "せっかくの美しい食材を独り占めさせるわけにはいかねぇな！",
          "サニー"
        ],
        [
          "basil",
          "白金タケノコと一緒に捕獲しましょう！",
          "バジル"
        ],
        [
          "toriko",
          "よっしゃあ！！ いただきます！！",
          "トリコ"
        ]
      ]
    },
    "pChiteiFeast": {
      "title": "ドリルモールと白金タケノコの旨煮",
      "bg": "chiteiBoss",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "ドリルモールの捕獲に成功する"
        ],
        [
          "toriko",
          "ハッハッハ！！ ずいぶんあっさり捕獲できたな！",
          "トリコ"
        ],
        [
          "basil",
          "センチュリースープを飲んでから、明らかに体の動きが違いますね！",
          "バジル"
        ],
        [
          "coco",
          "それにしても、バジル君。随分強くなったね",
          "ココ"
        ],
        [
          "basil",
          "そうですか？",
          "バジル"
        ],
        [
          "coco",
          "ああ。初めて会った頃とは見違えるほどだよ。もう僕たちとほとんど変わらない強さを持っているんじゃないかな",
          "ココ"
        ],
        [
          "basil",
          "そんな……ココさんたちにはまだまだ及びませんよ！",
          "バジル"
        ],
        [
          "toriko",
          "ハッハッハ！ そう謙遜すんなよ、バジル！ お前は確実に強くなってるぜ！",
          "トリコ"
        ],
        [
          "sunny",
          "俺たちもうかうかしてらんねぇな",
          "サニー"
        ],
        [
          "basil",
          "ありがとうございます！ でも、まだまだ強くなりたいです！",
          "バジル"
        ],
        [
          "toriko",
          "いい心掛けだ！ さぁ、小松！ 早速料理してくれ！",
          "トリコ"
        ],
        [
          "komatsu",
          "はい！ 任せてください！",
          "小松"
        ],
        [
          "",
          "小松がドリルモールの肉と白金タケノコを丁寧に下処理し、じっくりと煮込んでいく"
        ],
        [
          "toriko",
          "おおおっ！！ すげぇいい匂いだ！！",
          "トリコ"
        ],
        [
          "komatsu",
          "お待たせしました！ ドリルモールと白金タケノコの旨煮です！",
          "小松"
        ],
        [
          "",
          "白金色のタケノコと柔らかく煮込まれた肉が、透き通った黄金色の出汁に包まれている"
        ],
        [
          "toriko",
          "いただきます！！",
          "一同"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ この肉、噛めば噛むほど旨味が出てきやがる！！",
          "トリコ"
        ],
        [
          "sunny",
          "この透き通った出汁……見た目も味も美しいじゃねぇか！",
          "サニー"
        ],
        [
          "coco",
          "タケノコの上品な甘味が、肉の濃厚な旨味を引き立てているね",
          "ココ"
        ],
        [
          "basil",
          "すごい！！ タケノコを噛んだ瞬間、口いっぱいに出汁が溢れてきますよ！！",
          "バジル"
        ],
        [
          "komatsu",
          "白金タケノコ自体が極上の出汁を蓄えているんです！ その出汁で肉を煮込んでみました！",
          "小松"
        ],
        [
          "",
          "突如、バジルとトリコの全身に力がみなぎる"
        ],
        [
          "basil",
          "……！？ 体の奥から力が湧き上がってくる！！",
          "バジル"
        ],
        [
          "toriko",
          "おおっ！！ オレのグルメ細胞も喜んでやがるぜ！！",
          "トリコ"
        ],
        [
          "coco",
          "どうやら二人のグルメ細胞に適合する食材だったみたいだね",
          "ココ"
        ],
        [
          "sunny",
          "ったく、また強くなりやがって！",
          "サニー"
        ],
        [
          "toriko",
          "ハッハッハ！！ やっぱりうめぇもんを食うのは最高だな！！",
          "トリコ"
        ]
      ]
    },
    "pChiteiFarewell": {
      "title": "帰港",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "coco",
        "sunny"
      ],
      "lines": [
        [
          "",
          "白金タケノコを堪能した一行は港へ帰還する"
        ],
        [
          "komatsu",
          "白金タケノコ、本当に素晴らしい食材でしたね！",
          "小松"
        ],
        [
          "basil",
          "地下にあれほど豊かな生態系があるとは思いませんでした！",
          "バジル"
        ],
        [
          "sunny",
          "あの美しい森は気に入ったぜ。また行きてぇもんだな",
          "サニー"
        ],
        [
          "coco",
          "久しぶりにみんなで食材を捕獲するのも楽しかったよ",
          "ココ"
        ],
        [
          "toriko",
          "ハッハッハ！ またうめぇ食材を見つけたら誘うぜ！",
          "トリコ"
        ],
        [
          "coco",
          "ああ。それじゃあ、またね",
          "ココ"
        ],
        [
          "sunny",
          "次も美しい食材にしてくれよな！",
          "サニー"
        ],
        [
          "",
          "ココとサニーはそれぞれの目的地へと向かっていく"
        ],
        [
          "toriko",
          "そういや、オヤジから呼び出されてたんだった！",
          "トリコ"
        ],
        [
          "komatsu",
          "オヤジ？ トリコさんのお父さんですか？",
          "小松"
        ],
        [
          "toriko",
          "IGOの会長だよ。一龍って名前くらい知ってんだろ？",
          "トリコ"
        ],
        [
          "komatsu",
          "ええええっ！？ 一龍会長ですかぁ！？",
          "小松"
        ],
        [
          "basil",
          "あのIGOのトップをオヤジって呼んでるんですか！？",
          "バジル"
        ],
        [
          "toriko",
          "ああ！ オレたち四天王はガキの頃からオヤジに育てられたんだ！",
          "トリコ"
        ],
        [
          "komatsu",
          "そ、そんなすごい方に育てられたんですか！？",
          "小松"
        ],
        [
          "basil",
          "美食四天王の育ての親……一体どれほどの実力を持っているんでしょうか……",
          "バジル"
        ],
        [
          "toriko",
          "ハッハッハ！ オレなんかまだまだ足元にも及ばねぇよ！",
          "トリコ"
        ],
        [
          "basil",
          "トリコさんですら！？",
          "バジル"
        ],
        [
          "toriko",
          "ま、何の用か知らねぇけど、ちょっくら顔を出してくるぜ！",
          "トリコ"
        ],
        [
          "komatsu",
          "一龍会長から直々の呼び出しなんて……一体どんなお話なんでしょうね……",
          "小松"
        ]
      ]
    }
  },
  "stages": {
    "chiteiSea": {
      "n": "地底島への航路",
      "steps": 5,
      "recommended": 90,
      "pool": [
        [
          "swordSquid",
          60
        ],
        [
          "hammerMarlin",
          40
        ]
      ]
    },
    "chiteiSurface": {
      "n": "地上の森林",
      "steps": 4,
      "recommended": 90,
      "pool": [
        [
          "rootAntlerDeer",
          60
        ],
        [
          "lanternBird",
          40
        ]
      ]
    },
    "chiteiDepths": {
      "n": "地底世界",
      "steps": 12,
      "bossStep": 12,
      "boss": "drillMole",
      "recommended": 90,
      "pool": [
        [
          "shieldPillbug",
          55
        ],
        [
          "caterpillarCentipede",
          45
        ],
        [
          "chandelierSpider",
          45
        ],
        [
          "grandBison",
          35
        ],
        [
          "earthBoringDragon",
          20
        ]
      ]
    }
  },
  "gather": {
    "chiteiSea": [],
    "chiteiSurface": [
      [
        "glowingAsparagus",
        100
      ]
    ],
    "chiteiDepths": [
      [
        "strataYuba",
        70
      ],
      [
        "earthAmber",
        30
      ],
      [
        "glowingAsparagus",
        40
      ],
      [
        "custardLotus",
        30
      ],
      [
        "platinumBamboo",
        0
      ]
    ]
  },
  "rare": {
    "chiteiSea": [],
    "chiteiSurface": [],
    "chiteiDepths": []
  },
  "zones": {
    "sea": {
      "rate": 1,
      "pool": [
        [
          "swordSquid",
          60
        ],
        [
          "hammerMarlin",
          40
        ]
      ],
      "gather": []
    },
    "surface": {
      "rate": 0.7,
      "pool": [
        [
          "rootAntlerDeer",
          60
        ],
        [
          "lanternBird",
          40
        ]
      ],
      "gather": [
        [
          "glowingAsparagus",
          100
        ]
      ]
    },
    "cave": {
      "rate": 0.7,
      "pool": [
        [
          "shieldPillbug",
          55
        ],
        [
          "caterpillarCentipede",
          45
        ]
      ],
      "gather": [
        [
          "strataYuba",
          70
        ],
        [
          "earthAmber",
          30
        ]
      ]
    },
    "forest": {
      "rate": 0.6,
      "pool": [
        [
          "chandelierSpider",
          45
        ],
        [
          "grandBison",
          35
        ],
        [
          "earthBoringDragon",
          20
        ]
      ],
      "gather": [
        [
          "glowingAsparagus",
          40
        ],
        [
          "earthAmber",
          30
        ],
        [
          "custardLotus",
          30
        ]
      ]
    }
  },
  "quests": [
    [
      "swordSquidMeat",
      5,
      1500,
      "food",
      "chiteiSea"
    ],
    [
      "hammerMarlinToro",
      5,
      2200,
      "food",
      "chiteiSea"
    ],
    [
      "rootAntlerDeerMeat",
      5,
      1500,
      "food",
      "chiteiSurface"
    ],
    [
      "lanternBirdEgg",
      4,
      2000,
      "food",
      "chiteiSurface"
    ],
    [
      "shieldPillbugMeat",
      5,
      2200,
      "food",
      "chiteiDepths"
    ],
    [
      "glowingHoney",
      4,
      2500,
      "food",
      "chiteiDepths"
    ],
    [
      "grandBisonMeat",
      5,
      3000,
      "food",
      "chiteiDepths"
    ],
    [
      "earthBoringDragonMeat",
      5,
      4000,
      "food",
      "chiteiDepths"
    ],
    [
      "drillMoleMeat",
      3,
      6000,
      "food",
      "chiteiDepths"
    ],
    [
      "glowingAsparagus",
      5,
      1800,
      "food",
      "chiteiSurface"
    ],
    [
      "strataYuba",
      5,
      2200,
      "food",
      "chiteiDepths"
    ],
    [
      "earthAmber",
      4,
      3000,
      "food",
      "chiteiDepths"
    ],
    [
      "custardLotus",
      4,
      2500,
      "food",
      "chiteiDepths"
    ],
    [
      "platinumBamboo",
      3,
      6000,
      "food",
      "chiteiDepths"
    ],
    [
      "caterpillarCentipede",
      3,
      3500,
      "kill",
      "chiteiDepths"
    ]
  ],
  "art": {
    "swordSquid": "assets/chitei/sword_squid.webp",
    "hammerMarlin": "assets/chitei/hammer_marlin.webp",
    "rootAntlerDeer": "assets/chitei/root_antler_deer.webp",
    "lanternBird": "assets/chitei/lantern_bird.webp",
    "shieldPillbug": "assets/chitei/shield_pillbug.webp",
    "caterpillarCentipede": "assets/chitei/caterpillar_centipede.webp",
    "chandelierSpider": "assets/chitei/chandelier_spider.webp",
    "grandBison": "assets/chitei/grand_bison.webp",
    "earthBoringDragon": "assets/chitei/earth_boring_dragon.webp",
    "drillMole": "assets/chitei/drill_mole.webp"
  },
  "route": {
    "name": "地底島",
    "fee": 5000,
    "sea": "chiteiSea",
    "surface": "chiteiSurface",
    "island": "chiteiDepths",
    "boss": "drillMole",
    "food": "drillMoleMeat",
    "flag": "chiteiClear",
    "prefix": "pChitei",
    "firstYield": [
      4,
      6
    ],
    "repeatYield": [
      4,
      6
    ],
    "unlock": 7
  },
  "bambooYield": {
    "first": [
      6,
      10
    ],
    "repeat": [
      4,
      6
    ]
  },
  "countWeights": [
    [
      1,
      20
    ],
    [
      2,
      40
    ],
    [
      3,
      40
    ]
  ],
  "bossRandomRate": 0.02,
  "bossRandomScale": 0.8,
  "bossRepeatXp": 10000
};
