const SHOSEKI={
  "enemies": {
    "silverCrystalFish": {
      "n": "銀晶トビウオ",
      "cl": 15,
      "hp": 2200,
      "atk": 160,
      "def": 35,
      "spd": 160,
      "xp": 500,
      "food": "silverCrystalFishMeat",
      "ai": [
        [
          "高速突進",
          1.5,
          60
        ],
        [
          "銀晶ヒレ斬り",
          0.9,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "sapphireLobster": {
      "n": "サファイアロブスター",
      "cl": 22,
      "hp": 4000,
      "atk": 230,
      "def": 140,
      "spd": 50,
      "xp": 850,
      "food": "sapphireLobsterClaw",
      "ai": [
        [
          "蒼晶大鋏",
          1.8,
          55
        ],
        [
          "双鋏連撃",
          1.1,
          45,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "crystalRabbit": {
      "n": "水晶ウサギ",
      "cl": 12,
      "hp": 1500,
      "atk": 130,
      "def": 30,
      "spd": 180,
      "xp": 350,
      "food": "crystalRabbitMeat",
      "ai": [
        [
          "水晶飛び蹴り",
          1.5,
          60
        ],
        [
          "連続蹴り",
          0.8,
          40,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "amethystArmadillo": {
      "n": "アメジストアルマジロ",
      "cl": 20,
      "hp": 3800,
      "atk": 200,
      "def": 180,
      "spd": 40,
      "xp": 750,
      "food": "amethystArmadilloMeat",
      "ai": [
        [
          "結晶回転突進",
          1.8,
          80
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
    "jadeMantis": {
      "n": "翡翠カマキリ",
      "cl": 25,
      "hp": 4500,
      "atk": 280,
      "def": 65,
      "spd": 200,
      "xp": 1000,
      "food": "jadeMantisLeg",
      "ai": [
        [
          "翡翠斬り",
          1.6,
          60
        ],
        [
          "双鎌乱舞",
          0.9,
          40,
          "multi",
          3
        ]
      ],
      "original": true
    },
    "rubyCrocodile": {
      "n": "ルビーワニ",
      "cl": 28,
      "hp": 6500,
      "atk": 320,
      "def": 120,
      "spd": 90,
      "xp": 1400,
      "food": "rubyCrocodileMeat",
      "ai": [
        [
          "紅晶牙",
          2,
          45
        ],
        [
          "尾のなぎ払い",
          1.2,
          25,
          "all"
        ],
        [
          "連続噛みつき",
          1.1,
          30,
          "multi",
          2
        ]
      ],
      "original": true
    },
    "opalButterfly": {
      "n": "オパールバタフライ",
      "cl": 30,
      "hp": 5500,
      "atk": 300,
      "def": 80,
      "spd": 250,
      "xp": 2500,
      "food": "opalHoney",
      "ai": [
        [
          "七彩羽撃",
          1.3,
          40,
          "all"
        ],
        [
          "結晶鱗粉",
          1.5,
          25,
          "all"
        ],
        [
          "翼刃連射",
          0.8,
          35,
          "multi",
          4
        ]
      ],
      "original": true
    },
    "jewelPeacock": {
      "n": "宝晶孔雀",
      "cl": 32,
      "hp": 35000,
      "atk": 450,
      "def": 150,
      "spd": 220,
      "xp": 8000,
      "food": "jewelPeacockMeat",
      "ai": [
        [
          "宝晶嘴撃",
          1.6,
          35
        ],
        [
          "七彩羽刃",
          0.9,
          30,
          "multi",
          4
        ],
        [
          "宝晶乱舞",
          1.5,
          20,
          "all"
        ],
        [
          "王晶羽砲",
          3,
          15
        ]
      ],
      "original": true
    }
  },
  "foods": {
    "silverCrystalFishMeat": {
      "n": "銀晶トビウオの身",
      "cl": 15,
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "脂の乗った銀色の身。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "sapphireLobsterClaw": {
      "n": "サファイアロブスターの爪肉",
      "cl": 22,
      "xp": 1000,
      "exactXp": true,
      "price": 0,
      "desc": "甘味の強い爪肉。",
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
    "crystalRabbitMeat": {
      "n": "水晶ウサギの肉",
      "cl": 12,
      "xp": 400,
      "exactXp": true,
      "price": 0,
      "desc": "柔らかく癖の少ない肉。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "amethystArmadilloMeat": {
      "n": "アメジストアルマジロの肉",
      "cl": 20,
      "xp": 900,
      "exactXp": true,
      "price": 0,
      "desc": "硬い紫水晶の甲殻の下に隠れた肉。",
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
    "jadeMantisLeg": {
      "n": "翡翠カマキリの脚肉",
      "cl": 25,
      "xp": 1200,
      "exactXp": true,
      "price": 0,
      "desc": "濃厚な旨味の脚肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "atk": 0.07,
          "spd": 0.05
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "rubyCrocodileMeat": {
      "n": "ルビーワニの肉",
      "cl": 28,
      "xp": 1600,
      "exactXp": true,
      "price": 0,
      "desc": "赤い鱗の下に詰まった霜降り肉。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "toriko": {
          "hp": 0.2,
          "atk": 0.2,
          "def": 0.15,
          "spd": 0.05,
          "cal": 0.1
        }
      },
      "adaptType": {
        "toriko": "重要適合"
      }
    },
    "opalHoney": {
      "n": "七彩蝶の蜜",
      "cl": 30,
      "xp": 3000,
      "exactXp": true,
      "price": 0,
      "desc": "七色に輝く濃厚な蜜。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "jewelPeacockMeat": {
      "n": "宝晶孔雀の肉",
      "cl": 32,
      "xp": 5000,
      "exactXp": true,
      "price": 0,
      "desc": "見た目に負けない上品で濃厚な旨味。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.15,
          "atk": 0.15,
          "def": 0.2,
          "spd": 0.15,
          "cal": 0.2
        }
      },
      "adaptType": {
        "sunny": "重要適合"
      }
    },
    "crystalLettuce": {
      "n": "水晶レタス",
      "cl": 10,
      "xp": 350,
      "exactXp": true,
      "price": 0,
      "desc": "透明でシャキシャキした葉。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "amberSap": {
      "n": "琥珀樹液",
      "cl": 15,
      "xp": 600,
      "exactXp": true,
      "price": 0,
      "desc": "コクのある甘い樹液。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "cal": 0.08
        }
      },
      "adaptType": {
        "basil": "一般適合"
      }
    },
    "jadeBean": {
      "n": "翡翠豆",
      "cl": 18,
      "xp": 750,
      "exactXp": true,
      "price": 0,
      "desc": "濃厚な旨味の緑色の豆。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "mineralMushroom": {
      "n": "鉱塩キノコ",
      "cl": 20,
      "xp": 900,
      "exactXp": true,
      "price": 0,
      "desc": "天然の塩味を持つキノコ。",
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
    "gemTomato": {
      "n": "宝石トマト",
      "cl": 22,
      "xp": 1000,
      "exactXp": true,
      "price": 0,
      "desc": "色ごとに味が違うトマト。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "lapisBlueberry": {
      "n": "瑠璃ブルーベリー",
      "cl": 24,
      "xp": 1200,
      "exactXp": true,
      "price": 0,
      "desc": "甘味と爽やかな酸味。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "sunny": {
          "hp": 0.06,
          "cal": 0.06
        }
      },
      "adaptType": {
        "sunny": "一般適合"
      }
    },
    "goldCrystalButter": {
      "n": "金晶バター",
      "cl": 26,
      "xp": 1500,
      "exactXp": true,
      "price": 0,
      "desc": "黄金色の濃厚な植物性脂肪。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {}
    },
    "rainbowCrystalGrape": {
      "n": "虹晶ブドウ",
      "cl": 30,
      "xp": 3000,
      "exactXp": true,
      "price": 0,
      "desc": "一粒ごとに異なる果実の味。",
      "original": true,
      "portOnly": true,
      "compatible": {
        "basil": {
          "hp": 0.12,
          "atk": 0.18,
          "def": 0.1,
          "spd": 0.15,
          "cal": 0.2
        }
      },
      "adaptType": {
        "basil": "重要適合"
      },
      "rare": true
    },
    "diamondSugar": {
      "n": "ダイヤモンドシュガー",
      "cl": 32,
      "xp": 3500,
      "exactXp": true,
      "price": 0,
      "desc": "極めて純度の高い甘味。",
      "original": true,
      "portOnly": true,
      "compatible": {},
      "adaptType": {},
      "rare": true
    }
  },
  "courses": {
    "silverCrystalFishMeat": {
      "slot": "魚料理",
      "bonus": {
        "spd": 0.15,
        "normalPower": 0.12
      }
    },
    "sapphireLobsterClaw": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.16,
        "def": 0.1,
        "singlePower": 0.06
      }
    },
    "crystalRabbitMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.14,
        "spd": 0.08,
        "normalPower": 0.1
      }
    },
    "amethystArmadilloMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.1,
        "def": 0.2
      }
    },
    "jadeMantisLeg": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.15,
        "spd": 0.12,
        "multiPower": 0.06
      }
    },
    "rubyCrocodileMeat": {
      "slot": "肉料理",
      "bonus": {
        "hp": 0.15,
        "atk": 0.18,
        "singlePower": 0.08
      }
    },
    "opalHoney": {
      "slot": "ドリンク",
      "bonus": {
        "cal": 0.18,
        "refuel": 0.15
      }
    },
    "jewelPeacockMeat": {
      "slot": "主菜",
      "bonus": {
        "hp": 0.15,
        "atk": 0.15,
        "def": 0.15,
        "skillPower": 0.06,
        "allPower": 0.08
      }
    },
    "crystalLettuce": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.15,
        "heal": 0.08
      }
    },
    "amberSap": {
      "slot": "ドリンク",
      "bonus": {
        "cal": 0.16,
        "discount": 0.08
      }
    },
    "jadeBean": {
      "slot": "前菜",
      "bonus": {
        "atk": 0.12,
        "normalPower": 0.12
      }
    },
    "mineralMushroom": {
      "slot": "スープ",
      "bonus": {
        "def": 0.18
      }
    },
    "gemTomato": {
      "slot": "サラダ",
      "bonus": {
        "hp": 0.12,
        "cal": 0.12,
        "skillPower": 0.04
      }
    },
    "lapisBlueberry": {
      "slot": "デザート",
      "bonus": {
        "spd": 0.16,
        "singlePower": 0.05
      }
    },
    "goldCrystalButter": {
      "slot": "スープ",
      "bonus": {
        "cal": 0.16,
        "multiPower": 0.07
      }
    },
    "rainbowCrystalGrape": {
      "slot": "デザート",
      "bonus": {
        "atk": 0.15,
        "spd": 0.15,
        "skillPower": 0.06
      }
    },
    "diamondSugar": {
      "slot": "デザート",
      "bonus": {
        "cal": 0.2,
        "normalPower": 0.18,
        "discount": 0.1
      }
    }
  },
  "recipes": {
    "shosekiCarpaccio": {
      "n": "銀晶トビウオのカルパッチョ",
      "factor": 1.3,
      "ingredients": {
        "silverCrystalFishMeat": 1,
        "crystalLettuce": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    },
    "shosekiLobster": {
      "n": "蒼晶ロブスターのバター焼き",
      "factor": 1.5,
      "ingredients": {
        "sapphireLobsterClaw": 1,
        "goldCrystalButter": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    },
    "shosekiRabbitStew": {
      "n": "水晶ウサギの煮込み",
      "factor": 1.4,
      "ingredients": {
        "crystalRabbitMeat": 1,
        "mineralMushroom": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    },
    "shosekiCrocodileSteak": {
      "n": "ルビーワニのステーキ",
      "factor": 1.6,
      "ingredients": {
        "rubyCrocodileMeat": 1,
        "gemTomato": 1,
        "goldCrystalButter": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    },
    "shosekiParfait": {
      "n": "七彩フルーツパフェ",
      "factor": 1.8,
      "ingredients": {
        "opalHoney": 1,
        "lapisBlueberry": 1,
        "rainbowCrystalGrape": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    },
    "shosekiPeacockRoast": {
      "n": "宝晶孔雀の黄金ロースト",
      "factor": 2,
      "ingredients": {
        "jewelPeacockMeat": 1,
        "goldCrystalButter": 1,
        "mineralMushroom": 1
      },
      "desc": "晶石島の食材を使った小松の料理。",
      "unlockClear": 4
    }
  },
  "dialogues": {
    "pShosekiIntro": {
      "title": "晶石島への誘い",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "komatsu",
          "トリコさん！ バジルさん！ 晶石島という島をご存じですか？",
          "小松"
        ],
        [
          "toriko",
          "晶石島？ ああ、島中が宝石みてぇな結晶で覆われてるっていう島か！",
          "トリコ"
        ],
        [
          "komatsu",
          "はい！ そこには宝晶孔雀という、とても美しい猛獣が生息しているそうなんです！",
          "小松"
        ],
        [
          "basil",
          "宝晶孔雀……どんな猛獣なんですか？",
          "バジル"
        ],
        [
          "komatsu",
          "捕獲レベル32。宝石のように輝く羽を持つ巨大な孔雀です！ その肉は見た目に負けないほど絶品だそうですよ！",
          "小松"
        ],
        [
          "toriko",
          "へぇー！ そりゃ食ってみてぇな！",
          "トリコ"
        ],
        [
          "basil",
          "美しい島に美しい猛獣……サニーさんが喜びそうですね",
          "バジル"
        ],
        [
          "toriko",
          "ハハッ！ 確かにな！ あいつも誘ってみるか！",
          "トリコ"
        ],
        [
          "",
          "トリコがサニーに連絡する。"
        ],
        [
          "sunny",
          "晶石島？ なんでオレが行かなきゃなんねーの？ パス",
          "サニー"
        ],
        [
          "toriko",
          "そうかぁ？ 宝石のように輝く羽を持つ猛獣がいるらしいぞ",
          "トリコ"
        ],
        [
          "sunny",
          "……え？",
          "サニー"
        ],
        [
          "toriko",
          "宝晶孔雀っていうらしいんだけどな。ま、来ねぇならオレたちだけで行くか！",
          "トリコ"
        ],
        [
          "sunny",
          "ちょ、待てし！ オレも行く！",
          "サニー"
        ],
        [
          "toriko",
          "ハハハ！ そう言うと思ったぜ！",
          "トリコ"
        ],
        [
          "sunny",
          "つーかトリコ、オレが行くまでその猛獣に手ぇ出すなよ！",
          "サニー"
        ],
        [
          "sunny",
          "あ、そうだ。リンも連れてくわ",
          "サニー"
        ],
        [
          "toriko",
          "リンも？",
          "トリコ"
        ],
        [
          "sunny",
          "たまにはあいつにも美しい景色を見せてやんねーとな",
          "サニー"
        ],
        [
          "",
          "出航前、サニーとリンが港にやってくる。"
        ],
        [
          "rin",
          "トリコー！！ 一緒に旅行できるなんて最高じゃん！",
          "リン"
        ],
        [
          "toriko",
          "いや、食材の捕獲に行くんだけどな……",
          "トリコ"
        ],
        [
          "rin",
          "あ、バジルも久しぶり！",
          "リン"
        ],
        [
          "basil",
          "リンさん！ お久しぶりです！",
          "バジル"
        ],
        [
          "sunny",
          "つーかリン、はしゃぎすぎ。美しくねーぞ",
          "サニー"
        ],
        [
          "rin",
          "うっさいな、お兄ちゃん！",
          "リン"
        ],
        [
          "komatsu",
          "ふふっ、楽しみですね！",
          "小松"
        ],
        [
          "basil",
          "サニーさんと一緒に食材を捕獲するのも久しぶりですね！",
          "バジル"
        ],
        [
          "sunny",
          "バジルもジュエルミート食って、随分強くなったみてーじゃん。期待してんよ！",
          "サニー"
        ],
        [
          "basil",
          "はい！",
          "バジル"
        ],
        [
          "toriko",
          "よーし！ テリーも行くぞ！",
          "トリコ"
        ],
        [
          "",
          "テリーが元気よく吠える。サニーが一時加入し、晶石島への海上探索が始まる。"
        ]
      ]
    },
    "pShosekiLanding": {
      "title": "晶石島上陸",
      "bg": "shosekiShore",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "",
          "船が晶石島に到着する。色鮮やかな結晶が太陽の光を浴び、島全体が美しく輝いている。"
        ],
        [
          "komatsu",
          "うわぁ……！ なんて綺麗な島なんでしょう！",
          "小松"
        ],
        [
          "basil",
          "まるで島全体が宝石でできているみたいですね……",
          "バジル"
        ],
        [
          "sunny",
          "美しすぎるっしょ！！ 何ここ、サイコーじゃん！",
          "サニー"
        ],
        [
          "toriko",
          "ハハハ！ 来てよかったな、サニー！",
          "トリコ"
        ],
        [
          "sunny",
          "つーかトリコ、歩くとき気を付けろよ！ 結晶踏み壊すんじゃねーぞ！",
          "サニー"
        ],
        [
          "toriko",
          "分かってるって！",
          "トリコ"
        ],
        [
          "rin",
          "すっごーい！ トリコ、見て見て！ あの結晶、めっちゃ綺麗！",
          "リン"
        ],
        [
          "toriko",
          "おお！ こっちの結晶もうまそうだな！",
          "トリコ"
        ],
        [
          "sunny",
          "つーかお前、何でも食い物に見えんのかよ！",
          "サニー"
        ],
        [
          "rin",
          "いいじゃん！ そういうところもトリコの魅力なんだから！",
          "リン"
        ],
        [
          "sunny",
          "……理解できねーし",
          "サニー"
        ],
        [
          "komatsu",
          "この島の猛獣は、結晶に含まれる豊富なミネラルを摂取して育つそうです。そのおかげで独特の旨味を持つ食材が多いんですよ！",
          "小松"
        ],
        [
          "toriko",
          "なるほどな！ さっきからうまそうな匂いがあちこちからしてるぜ！",
          "トリコ"
        ],
        [
          "basil",
          "宝晶孔雀はどこにいるんでしょうか？",
          "バジル"
        ],
        [
          "komatsu",
          "島の最深部に、ひときわ大きな結晶が集まっている場所があるそうです。そこが宝晶孔雀の縄張りみたいですね！",
          "小松"
        ],
        [
          "sunny",
          "こんな美しい島の頂点にいる猛獣か……早く見てみてーな！",
          "サニー"
        ],
        [
          "toriko",
          "よし！ 他の食材も捕獲しながら向かうぞ！",
          "トリコ"
        ],
        [
          "basil",
          "はい！",
          "バジル"
        ],
        [
          "",
          "晶石島の探索が始まる。"
        ]
      ]
    },
    "pShosekiForest": {
      "title": "結晶の森",
      "bg": "shosekiForest",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "",
          "巨大な結晶が林立する森に入る。結晶が光を反射し、周囲が七色に輝いている。"
        ],
        [
          "basil",
          "すごい光の反射ですね……猛獣が近くにいても見落としてしまいそうです",
          "バジル"
        ],
        [
          "sunny",
          "オレの触覚なら、こんな場所でも周りの様子が分かるぜ",
          "サニー"
        ],
        [
          "toriko",
          "ああ、オレも匂いで分かるぜ！",
          "トリコ"
        ],
        [
          "",
          "テリーが耳を立て、結晶の奥へ視線を向ける。"
        ],
        [
          "toriko",
          "テリーも何か気付いたみてぇだな。頼りになるぜ！",
          "トリコ"
        ],
        [
          "basil",
          "なるほど……視覚だけに頼らないことも大切なんですね",
          "バジル"
        ],
        [
          "rin",
          "さっすがトリコ！ 頼りになるぅ！",
          "リン"
        ],
        [
          "sunny",
          "いや、オレも同じこと言ったんだけど？",
          "サニー"
        ],
        [
          "rin",
          "お兄ちゃんはどーでもいいし！",
          "リン"
        ],
        [
          "komatsu",
          "あはは……皆さん、足元には気を付けてくださいね！",
          "小松"
        ],
        [
          "",
          "猛獣を警戒しながら、島の奥へと進んでいく。"
        ]
      ]
    },
    "pShosekiBoss": {
      "title": "宝晶孔雀との遭遇",
      "bg": "shosekiBoss",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "",
          "島の最深部に到着する。巨大な結晶に囲まれた広場で、一羽の巨大な孔雀が羽を休めている。"
        ],
        [
          "komatsu",
          "あっ！ トリコさん、あれです！ 宝晶孔雀です！",
          "小松"
        ],
        [
          "basil",
          "なんて大きな孔雀だ……！",
          "バジル"
        ],
        [
          "",
          "宝晶孔雀がゆっくりと尾羽を広げる。色鮮やかな羽が光を反射し、周囲の結晶まで七色に染まる。"
        ],
        [
          "sunny",
          "……！",
          "サニー"
        ],
        [
          "rin",
          "うわぁ……すっごい綺麗！",
          "リン"
        ],
        [
          "sunny",
          "なんて美しい生き物なんだ……！ 完璧じゃん！！",
          "サニー"
        ],
        [
          "toriko",
          "おおっ！ しかもうまそうな肉付きしてんな！",
          "トリコ"
        ],
        [
          "sunny",
          "つーかお前、この美しさを見て最初に出る感想がそれ！？",
          "サニー"
        ],
        [
          "toriko",
          "当たり前だろ！ 腹減ってんだからよ！",
          "トリコ"
        ],
        [
          "sunny",
          "つーかお前、道中死ぬほど食ってなかったか！？",
          "サニー"
        ],
        [
          "komatsu",
          "宝晶孔雀の肉は、鶏肉とは比べものにならないほど濃厚な旨味があるそうですよ！",
          "小松"
        ],
        [
          "basil",
          "……皆さん、こちらに気付いたみたいです！",
          "バジル"
        ],
        [
          "",
          "宝晶孔雀が鋭い鳴き声を上げ、尾羽を大きく広げて威嚇する。"
        ],
        [
          "sunny",
          "へぇ……戦う姿まで美しいじゃん",
          "サニー"
        ],
        [
          "rin",
          "トリコ！ 頑張ってね！",
          "リン"
        ],
        [
          "toriko",
          "ああ！ 小松とリンは離れてろ！",
          "トリコ"
        ],
        [
          "",
          "テリーがトリコの隣に並び、宝晶孔雀を見据える。"
        ],
        [
          "toriko",
          "テリー、行けるか？ よし、一緒に行くぞ！",
          "トリコ"
        ],
        [
          "sunny",
          "せっかくの美しい猛獣だ。美しく捕獲してやんよ！",
          "サニー"
        ],
        [
          "basil",
          "行きましょう！",
          "バジル"
        ],
        [
          "toriko",
          "よっしゃあ！ いただきます！！",
          "トリコ"
        ],
        [
          "",
          "宝晶孔雀・捕獲レベル32との戦闘開始。"
        ]
      ]
    },
    "pShosekiFeast": {
      "title": "宝晶孔雀の黄金ロースト",
      "bg": "shosekiBoss",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "toriko",
          "ふぅー！ なかなか手強かったな！",
          "トリコ"
        ],
        [
          "sunny",
          "あの美しい姿に恥じねー、見事な猛獣だったぜ！",
          "サニー"
        ],
        [
          "rin",
          "トリコー！ 怪我してない！？",
          "リン"
        ],
        [
          "toriko",
          "ああ、大丈夫だ！",
          "トリコ"
        ],
        [
          "sunny",
          "……オレの心配は？",
          "サニー"
        ],
        [
          "rin",
          "お兄ちゃんは大丈夫そうじゃん！",
          "リン"
        ],
        [
          "komatsu",
          "皆さん、お疲れ様です！ 早速調理しますね！",
          "小松"
        ],
        [
          "",
          "小松が宝晶孔雀の肉を丁寧に切り分ける。"
        ],
        [
          "komatsu",
          "すごい……！ 肉の繊維がとても細かいのに、脂がしっかりと詰まっています！",
          "小松"
        ],
        [
          "",
          "金晶バターを溶かし、鉱塩キノコとともに宝晶孔雀の肉を焼き上げる。"
        ],
        [
          "basil",
          "ものすごくいい香りがしますね！",
          "バジル"
        ],
        [
          "toriko",
          "小松ぅ！ まだかぁ！？",
          "トリコ"
        ],
        [
          "komatsu",
          "お待たせしました！ 宝晶孔雀の黄金ローストです！",
          "小松"
        ],
        [
          "",
          "黄金色に焼き上がった料理が並べられる。"
        ],
        [
          "sunny",
          "うっわ！！ なんて美しい料理なんだ！ やるじゃん、小松！",
          "サニー"
        ],
        [
          "komatsu",
          "ありがとうございます！",
          "小松"
        ],
        [
          "",
          "一同「いただきます！」"
        ],
        [
          "toriko",
          "うめぇぇぇ！！ なんだこの肉汁は！！",
          "トリコ"
        ],
        [
          "basil",
          "皮はパリパリなのに、中の肉は驚くほど柔らかい……！",
          "バジル"
        ],
        [
          "rin",
          "おいしーい！！",
          "リン"
        ],
        [
          "",
          "テリーも夢中になって肉を頬張る。"
        ],
        [
          "sunny",
          "見た目も香りも味も……全部が美しい！ こんな完璧な料理、なかなか出会えねーぞ！",
          "サニー"
        ],
        [
          "",
          "その瞬間、サニーの髪が大きく波打つ。"
        ],
        [
          "sunny",
          "……ん！？ なんだ、この感覚……！",
          "サニー"
        ],
        [
          "toriko",
          "おおっ！ サニーの体に合った食材だったみてぇだな！",
          "トリコ"
        ],
        [
          "sunny",
          "体の奥から力が湧いてくる……触覚の一本一本まで力がみなぎってる感じだ！",
          "サニー"
        ],
        [
          "basil",
          "すごい……！ また強くなったんですね！",
          "バジル"
        ],
        [
          "rin",
          "へぇー、お兄ちゃんよかったじゃん！",
          "リン"
        ],
        [
          "sunny",
          "ああ！ 最高に美しい島だったぜ！",
          "サニー"
        ],
        [
          "toriko",
          "ハハハ！ 誘ってよかったぜ！",
          "トリコ"
        ],
        [
          "",
          "実食結果・サニーの永久成長を表示する。"
        ]
      ]
    },
    "pShosekiFarewell": {
      "title": "帰還・サニーとリンとの別れ",
      "bg": "port",
      "left": [
        "basil",
        "toriko",
        "sunny",
        "terry"
      ],
      "lines": [
        [
          "",
          "一行は晶石島を後にし、帰りの船に乗り込む。"
        ],
        [
          "sunny",
          "いやー、景色も食材も最高だったな！ 久々に満足できる捕獲だったぜ！",
          "サニー"
        ],
        [
          "toriko",
          "おまけに随分強くなったみてぇだしな！",
          "トリコ"
        ],
        [
          "sunny",
          "ああ！ 誘ってくれたことには感謝してるぜ！",
          "サニー"
        ],
        [
          "basil",
          "サニーさんの触覚の使い方も、すごく勉強になりました！",
          "バジル"
        ],
        [
          "sunny",
          "バジル、お前も随分強くなったじゃん。初めて会った時とは大違いだぜ！",
          "サニー"
        ],
        [
          "basil",
          "ありがとうございます！",
          "バジル"
        ],
        [
          "",
          "テリーがサニーのそばに歩み寄る。"
        ],
        [
          "sunny",
          "テリー、お前もよくやったじゃん！",
          "サニー"
        ],
        [
          "rin",
          "トリコ！ 今度は二人っきりで旅行しようね！",
          "リン"
        ],
        [
          "toriko",
          "ん？ うまい食材がある場所ならいいぞ！",
          "トリコ"
        ],
        [
          "rin",
          "やったぁ！！ 約束だからね！",
          "リン"
        ],
        [
          "sunny",
          "……こいつら、話が噛み合ってねーし",
          "サニー"
        ],
        [
          "komatsu",
          "あはは……",
          "小松"
        ],
        [
          "",
          "船が港に到着する。"
        ],
        [
          "sunny",
          "じゃあ、オレたちはそろそろ帰るわ",
          "サニー"
        ],
        [
          "rin",
          "えーっ！ もうちょっとトリコと一緒にいたい！",
          "リン"
        ],
        [
          "sunny",
          "わがまま言ってんじゃねーよ！ 帰るぞ！",
          "サニー"
        ],
        [
          "rin",
          "もう！ お兄ちゃんのケチ！",
          "リン"
        ],
        [
          "basil",
          "サニーさん、リンさん、また一緒に行きましょう！",
          "バジル"
        ],
        [
          "sunny",
          "ああ！ 美しい食材の情報があったら、いつでも連絡してくれよ！",
          "サニー"
        ],
        [
          "toriko",
          "おう！ またな！",
          "トリコ"
        ],
        [
          "",
          "サニーとリンが港を後にする。サニーが戦闘パーティーから離脱する。"
        ],
        [
          "",
          "晶石島 CLEAR！"
        ]
      ]
    }
  },
  "stages": {
    "shosekiSea": {
      "n": "晶石島への航路",
      "steps": 3,
      "recommended": 60,
      "pool": [
        [
          "silverCrystalFish",
          50
        ],
        [
          "sapphireLobster",
          40
        ],
        [
          "flyingShark",
          10
        ]
      ]
    },
    "shosekiIsland": {
      "n": "晶石島",
      "steps": 15,
      "bossStep": 15,
      "boss": "jewelPeacock",
      "recommended": 60,
      "pool": [
        [
          "crystalRabbit",
          20
        ],
        [
          "amethystArmadillo",
          30
        ],
        [
          "jadeMantis",
          30
        ],
        [
          "rubyCrocodile",
          20
        ]
      ]
    }
  },
  "gather": {
    "shosekiSea": [
      [
        "amberSap",
        40
      ],
      [
        "jadeBean",
        35
      ],
      [
        "crystalLettuce",
        25
      ]
    ],
    "shosekiIsland": [
      [
        "crystalLettuce",
        25
      ],
      [
        "jadeBean",
        15
      ],
      [
        "mineralMushroom",
        20
      ],
      [
        "gemTomato",
        15
      ],
      [
        "lapisBlueberry",
        15
      ],
      [
        "goldCrystalButter",
        10
      ]
    ]
  },
  "rare": {
    "shosekiSea": [
      "rainbowCrystalGrape"
    ],
    "shosekiIsland": [
      "rainbowCrystalGrape",
      "diamondSugar"
    ]
  },
  "yields": {
    "silverCrystalFish": [
      3,
      5
    ],
    "sapphireLobster": [
      4,
      7
    ],
    "crystalRabbit": [
      2,
      4
    ],
    "amethystArmadillo": [
      4,
      6
    ],
    "jadeMantis": [
      3,
      5
    ],
    "rubyCrocodile": [
      5,
      8
    ],
    "opalButterfly": [
      2,
      4
    ],
    "jewelPeacock": [
      5,
      8
    ]
  },
  "gatherYields": {
    "goldCrystalButter": [
      2,
      3
    ]
  },
  "quests": [
    [
      "silverCrystalFishMeat",
      5,
      900,
      "food",
      "shosekiSea"
    ],
    [
      "sapphireLobsterClaw",
      5,
      1400,
      "food",
      "shosekiSea"
    ],
    [
      "jadeMantisLeg",
      5,
      1500,
      "food",
      "shosekiIsland"
    ],
    [
      "rubyCrocodileMeat",
      5,
      2000,
      "food",
      "shosekiIsland"
    ],
    [
      "goldCrystalButter",
      3,
      1500,
      "gather",
      "shosekiIsland"
    ],
    [
      "opalHoney",
      2,
      3000,
      "food",
      "shosekiIsland"
    ],
    [
      "jewelPeacockMeat",
      3,
      4000,
      "food",
      "shosekiIsland"
    ],
    [
      "diamondSugar",
      1,
      3500,
      "rare",
      "shosekiIsland"
    ]
  ]
};
