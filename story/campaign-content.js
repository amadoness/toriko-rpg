"use strict";

const campaignData = (() => {
  const fighters = {
    pupil: {name: "弟子", baseLevel: 1, calories: 6, calorieStep: 20, hp: 91, power: 19, speed: 14, moves: ["attack", "read", "knock", "guard"]},
    toriko: {name: "トリコ", baseLevel: 12, calories: 8, calorieStep: 10, hp: 130, power: 41, speed: 23, moves: ["attack", "fork", "knife", "guard"]},
    coco: {name: "ココ", baseLevel: 12, calories: 7, calorieStep: 20, hp: 118, power: 35, speed: 21, moves: ["attack", "poison", "guard"]}
  };
  const enemies = {
    training: {
      name: "岩殻イノシシ", hp: 76, speed: 10, xp: 10, level: "推定 捕獲Lv.4", image: "scene-1",
      place: "バロン諸島・杉の谷", food: "岩殻肉の炭火焼き", foodImage: "scene-3", returnTo: "year",
      cues: [
        ["突進", "前脚で泥を掻く。まっすぐ突っ込む構え。", 20],
        ["牙の払い", "首を横に引いた。間合いの内側へ牙を振る。", 16],
        ["立て直し", "獣は息をついて体勢を立て直す。", 0]
      ]
    },
    frog: {
      name: "ヘビガエル", hp: 38, speed: 8, xp: 4, level: "捕獲Lv.1", image: "scene-0", art: "frog-manga",
      place: "バロン諸島・湿地", food: "ヘビガエルの串焼き", foodImage: "scene-3",
      cues: [
        ["跳びつき", "尾で水を弾き、全身をばねのように折り曲げた。", 10],
        ["潜り直す", "泥の中へするりと消える。次の浮上を待てる。", 0]
      ]
    },
    tiger: {
      name: "バロンタイガー", hp: 54, speed: 15, xp: 7, level: "捕獲Lv.3", image: "scene-0", art: "tiger-manga",
      place: "バロン諸島・葦原", food: "バロンタイガーの串焼き", foodImage: "scene-3",
      cues: [
        ["飛びかかり", "虎の後脚がぐっと沈んだ。", 17],
        ["前脚の払い", "虎が片方の前脚を浮かせる。", 13],
        ["間合いを測る", "草を揺らしながら、虎は距離を取った。", 0]
      ]
    },
    spar: {
      name: "トリコ（組手）", hp: 62, speed: 12, xp: 6, level: "稽古", image: "scene-0",
      opponent: "toriko", place: "バロン諸島・野営地",
      cues: [
        ["踏み込み", "トリコが拳を上げる。寸前で止められるよう構えている。", 14],
        ["払い", "トリコの重心が沈む。横からの一撃が来そうだ。", 13],
        ["待つ", "トリコは構えたまま、弟子が動くのを待っている。", 0]
      ]
    },
    garara: {
      name: "ガララワニ", hp: 132, speed: 12, xp: 16, level: "推定 捕獲Lv.8", image: "garara-manga",
      place: "バロン諸島・ババリア島", food: "ガララワニの炭火焼き", foodImage: "scene-3", returnTo: "end",
      cues: [
        ["噛みつき", "口を開いたまま水を割る。正面に噛みつく構え。", 31],
        ["尾のなぎ払い", "背が沈み、尾だけが水面へ浮かび上がる。", 25],
        ["潜り直す", "獣は水に潜り、浮上する場所を探っている。", 0]
      ]
    }
  };
  const moves = {
    attack: {name: "攻撃", detail: "カロリーを温存しながら一撃を入れる。", cost: 0},
    read: {name: "筋読み", detail: "接触して力の抜ける瞬間を探る。", cost: 1},
    knock: {name: "ノッキング", detail: "読んだ隙を突く。弱った相手なら仕留める。", cost: 2},
    fork: {name: "フォーク", detail: "硬い守りを貫く突き。", cost: 1, power: 25, pierce: true},
    poison: {name: "毒攻撃", detail: "打撃と毒で相手の次の攻撃を弱める。", cost: 2, power: 28, weaken: true},
    pulse: {name: "脈打ち", detail: "筋読み中の敵に威力が上がり、次に受ける打撃が強くなる。", cost: 2, power: 13, crack: true},
    counter: {name: "返し掌", detail: "選んだ敵より先に構え、狙われたときに反撃。", cost: 2, stance: true, power: 9},
    link: {name: "つなぎ打ち", detail: "選んだ敵２体を順に打つ。", cost: 3, power: 14, targets: 2},
    triple: {name: "三節打", detail: "掌打、肘打ち、蹴りの３連撃。", cost: 3, power: 43, hits: 3, crack: true},
    crush: {name: "脈砕き", detail: "筋読み中に甲殻や守りを割る一撃。", cost: 3, power: 42, pierce: true},
    parry: {name: "受け崩し", detail: "先に構え、相手の力を使って打ち返す。", cost: 3, stance: true, power: 28},
    rock: {name: "岩穿ち", detail: "一手溜め、全身で一点を穿つ。", cost: 4, power: 98, charge: true, pierce: true},
    quake: {name: "地返し", detail: "踏み込みの衝撃で敵全体を攻撃。", cost: 4, power: 35, all: true},
    rush3: {name: "駆け抜け打ち", detail: "選んだ敵３体を順に打つ。", cost: 4, power: 31, targets: 3},
    quint: {name: "五節崩し", detail: "５連撃で構えを崩し、最後の打撃を叩き込む。", cost: 5, power: 104, hits: 5, crack: true},
    beat: {name: "一拍崩し", detail: "筋読み中の敵が攻める前に当てると、その攻撃の威力を落とす。", cost: 6, power: 143, weaken: true, readRequired: true},
    charge: {name: "力を溜める", detail: "次の手番から、溜めが必要な大技を使える。", cost: 0},
    knife: {name: "ナイフ", detail: "鋭い一閃。筋読みが効いていると威力が上がる。", cost: 2, power: 27},
    guard: {name: "身構える", detail: "消費を抑えて、受けるダメージを軽くする。", cost: 0},
    ration: {name: "携帯食を食べる", detail: "１戦に１個。カロリーを３目盛り回復。", cost: 0}
  };

  const sideFights = {
    frog: ["沢でヘビガエルを狩る", "捕獲Lv.1。捕まえて食べると経験値を得る。"],
    tiger: ["葦原のバロンタイガーを追う", "捕獲Lv.3。捕まえて食べると経験値を得る。"],
    spar: ["トリコに組手を頼む", "弟子ひとりで挑む。先に身構えて打撃を受けると返し掌を覚える。"],
    frogDuo: ["浅瀬でヘビガエルを追う", "ヘビガエル２体との狩り。"],
    marshGroup: ["湿地の４体に挑む", "バロンタイガーとヘビガエルが２体ずつ現れる。"],
    frogPack: ["沢でヘビガエルの群れを追う", "５体との狩り。勝って食べると経験値を得る。"]
  };

  const nodes = {
    opening: {
      chapter: "前日譚", title: "最初の稽古", place: "バロン諸島・海岸", image: "port",
      text: "小松と出会う１年前。トリコに弟子入りしたあなたは、バロン諸島で最初の実地稽古に臨む。",
      speech: ["トリコ", "森の奥に、背に岩をしょったイノシシがいる。お前ならどうやって近づく？"],
      options: [
        ["track", "足跡を追う", "歩き方の癖を調べてから近づく。"],
        ["rush", "低い茂みを抜ける", "獲物が向きを変える前に距離を詰める。"]
      ],
      side: ["frog", "frogDuo"]
    },
    year: {
      chapter: "前日譚", title: "一年の修業", place: "バロン諸島・野営地", image: "scene-2",
      text: "あの雨の夜から、狩りと食事を何度も繰り返した。ある日、師匠のところへホテルグルメの料理長が訪ねてくると聞く。",
      speech: ["トリコ", "今日は料理人が来る。どんな食材を探してるのか、聞いてみようぜ。"],
      options: [["meeting", "師匠と料理人に会う", "原作第１話の時期へ進む。"]],
      side: ["frog", "tiger", "spar", "frogPack", "marshGroup"]
    },
    meeting: {
      join: ["toriko"],
      chapter: "第１章", title: "料理人・小松", place: "トリコのもと", image: "scene-0",
      text: "IGO直属のホテルグルメから来た料理長の小松が、ガララワニの調達を頼みに来た。獲物の名を聞いたトリコの表情が変わる。",
      speech: ["小松", "ガララワニを料理するなら、自分でどんな所にいるのか見ておきたいんです。僕も連れていってください。"],
      cast: ["toriko", "komatsu"],
      options: [["gate", "小松とバロン諸島へ向かう", "船に乗り、獲物のいる湿地を目指す。"]]
    },
    gate: {
      chapter: "第１章", title: "鬼の口", place: "バロン諸島・鬼の口", image: "port",
      text: "波が岩礁に砕ける。船が抜けられるのは、マングローブの枝が両側から張り出す狭い水路だけだ。",
      speech: ["小松", "水路から先は、本当に船で入れるんですか？"],
      cast: ["toriko", "komatsu"],
      options: [["islands", "水路を抜けてババリア島へ", "上陸してガララワニの痕跡を追う。"]]
    },
    islands: {
      chapter: "第１章", title: "ガララワニの痕跡", place: "バロン諸島・ババリア島", image: "garara",
      text: "岸は妙に静かだった。倒れた木には、聞いていたよりずっと高い位置に歯の跡がある。茂みの向こうで水が大きく動いた。",
      speech: ["トリコ", "こいつ、話に聞いた個体よりでかいな。小松、浅い岸まで下がってろ。"],
      cast: ["toriko", "komatsu"],
      options: [
        ["bank", "泥に残る跡を調べる", "相手の動きを見て、読める隙を探す。"],
        ["shore", "小松を先に浅瀬へ通す", "広い場所で待ち構えられるようにする。"]
      ]
    },
    end: {
      chapter: "第１章 完", title: "ガララワニ、捕獲", place: "バロン諸島・野営地", image: "scene-2",
      text: "小松が持ってきた鍋の底から、ガララワニの脂が香る。トリコが次の食材の話を始めるころには、あなたの皿も空になっていた。",
      speech: ["小松", "今度は、どんな食材に会えるんでしょうね。"],
      cast: ["toriko", "komatsu"],
      options: [["rainbow", "虹の実の依頼を聞く", "第８ビオトープへ向かう。"]],
      side: ["frog", "tiger", "spar", "frogPack", "marshGroup"]
    }
  };

  const pupilUnlocks = {
    pulse: {level: 2},
    counter: {flag: "counterLesson"},
    link: {flag: "fugu"},
    triple: {flag: "bbCornDrill"},
    crush: {level: 12},
    parry: {flag: "mellowDrill"},
    rock: {level: 25, flag: "gouramiDrill"},
    quake: {flag: "templeDrill"},
    rush3: {flag: "air"},
    quint: {flag: "pair", prior: "triple"},
    beat: {flag: "godSkirmish"}
  };

  const nailStages = [
    [3, "rainbowWall", 2, 37],
    [5, "devilOpening", 3, 63],
    [6, "autophagy", 3, 76],
    [10, "jewel", 4, 103],
    [12, "tommy", 4, 118],
    [13, "tommyFinal", 4, 135],
    [15, "ozone", 4, 157],
    [17, "nitro", 5, 176],
    [18, "deathFall", 5, 188],
    [36, "deathFall", 6, 235, true],
    [30, "gaoh", 5, 255],
    [50, "starjun", 6, 330],
    [100, "starjun", 8, 450, true],
    [Infinity, "neoAmbush", 8, 525]
  ];
  const nailUnlocks = {};
  for (const [number, flag, cost, power, twin] of nailStages) {
    const id = `nail-${number}`;
    const infinite = !Number.isFinite(number);
    moves[id] = {
      name: infinite ? "∞釘パンチ" : `${number}連${twin ? "ツイン" : ""}釘パンチ`,
      detail: infinite ? "連打のあと、合計ダメージを１回表示。" :
        number === 5 ? "まだ力を溜める必要のある切り札。" : `${number}発の衝撃を重ねる。`,
      hits: infinite ? 1 : number, infinite, cost, power, charge: number === 5
    };
    nailUnlocks[id] = {flag, temporary: number === 6};
  }

  Object.assign(enemies, {
    frogDuo: {...enemies.frog, name: "ヘビガエル２体", foes: ["frog", "frog"], level: "２体との戦闘", xp: 7},
    marshGroup: {...enemies.frog, name: "湿地の群れ", foes: ["tiger", "frog", "tiger", "frog"],
      level: "４体との戦闘", xp: 17, food: "湿地の盛り合わせ"},
    frogPack: {...enemies.frog, name: "ヘビガエルの群れ", foes: ["frog", "frog", "frog", "frog", "frog"], level: "５体との戦闘", xp: 12},
    kong: {
      name: "トロルコング", hp: 59, speed: 16, level: "捕獲Lv.9", image: "biotope", art: "kong-manga",
      cues: [["四腕の連打", "四本の腕が一斉に持ち上がる。", 17, 4],
        ["突き飛ばし", "横から間合いを詰めてくる。", 11],
        ["威嚇", "胸を叩いている。次の攻めに備えろ。", 0]]
    },
    leader: {
      name: "シルバーバック", hp: 114, speed: 13, armor: 10, level: "捕獲Lv.10", image: "biotope", art: "leader-manga",
      cues: [["叩きつけ", "太い腕で地面を叩き割ろうとする。", 24],
        ["四腕の猛攻", "四本の腕を振り上げた。", 32, 4],
        ["群れを呼ぶ", "周囲の仲間へ合図を送る。", 0]]
    },
    fruitGroup: {
      name: "シルバーバックと群れ", foes: ["leader", "kong", "kong"],
      level: "３体との戦闘", image: "biotope", place: "第８ビオトープ",
      food: "虹の実", foodImage: "biotope", xp: 19, returnTo: "fruitEnd", adaptation: "rainbow", nonlethal: true
    },
    devil: {
      unlock: ["devilOpening"],
      name: "デビル大蛇", hp: 211, speed: 18, armor: 6, xp: 22, level: "捕獲Lv.21", image: "cavern", art: "devil-manga",
      place: "洞窟の砂浜", food: "フグ鯨の刺身", foodImage: "cavern", returnTo: "fuguEnd", adaptation: "fugu",
      cues: [["毒牙", "髪が揺れ、口が開いた。正面に飛びかかる。", 33],
        ["髪の連撃", "髪が何本もの束に分かれ、獲物を狙う。", 28, 4],
        ["間合いを測る", "頭を持ち上げ、トリコたちの動きを探っている。", 0]]
    }
  });

  Object.assign(nodes, {
    rainbow: {
      chapter: "第２章", title: "虹の実の依頼", place: "IGO・第８ビオトープ", image: "biotope",
      text: "次に依頼されたのは虹の実。巨大な壁の向こうには、果実の樹を囲むトロルコングの群れがいる。",
      speech: ["トリコ", "入口は俺が開ける。拳のあとに来る衝撃まで、よく見とけ。"],
      options: [["rainbowWall", "第８ビオトープに入る", "トリコが壁に３連釘パンチを打ち込む。"]]
    },
    rainbowWall: {
      unlock: ["rainbowWall"],
      chapter: "第２章", title: "虹の樹を囲む群れ", place: "第８ビオトープ", image: "biotope",
      text: "壁に三つの衝撃が重なり、通り道が開いた。樹の根元にはシルバーバックと若いトロルコングが立っている。",
      speech: ["トリコ", "欲しいのは実だけだ。俺が退かせる。先に踏み込むなら、群れを追い払うだけだぞ。"],
      options: [
        ["intimidate", "トリコの威嚇に任せる", "群れを退かせ、虹の実を採る。"],
        ["fruitGroup", "自分たちで群れを退かせる", "シルバーバックとトロルコング２体が相手。"]
      ]
    },
    fruitPick: {
      chapter: "第２章", title: "虹色のひと口", place: "第８ビオトープ", image: "biotope",
      text: "トリコの気迫を受けたシルバーバックは、仲間を引き連れて樹から離れた。空いた枝先に、虹の実が輝いている。",
      speech: ["小松", "この香り、近づくだけで変わります。食べたらどんな味がするんでしょう。"],
      options: [["fruitTaste", "虹の実を分けて食べる", "トリコの身体に適合し、最大カロリーが増える。"]]
    },
    fruitEnd: {
      chapter: "第２章 完", title: "虹の実、実食", place: "ホテルグルメ", image: "scene-2",
      text: "味が次々変わる一皿に、トリコがデザートを決めた。次に狙うのは、めったに姿を見せないフグ鯨だ。",
      speech: ["トリコ", "フグ鯨のことなら、頼りになるやつがいる。会いに行こう。"],
      options: [["coco", "ココに会いに行く", "フグ鯨の捕獲に向け、仲間を誘う。"]],
      side: ["frog", "tiger", "spar", "frogPack", "marshGroup"]
    },
    coco: {
      join: ["coco"],
      chapter: "第３章", title: "フグ鯨を求めて", place: "洞窟の砂浜・入口", image: "cavern",
      text: "毒に詳しいココが合流し、トリコたちは洞窟へ入った。途中から足元に、巨大な獣が這った跡が続いている。",
      speech: ["ココ", "ここから先は慎重に。毒を持つ相手だ。僕も一緒に戦う。"],
      options: [["devil", "洞窟を進む", "デビル大蛇と遭遇する。トリコの５連釘パンチが使える。"]]
    },
    fuguEnd: {
      chapter: "第３章 完", title: "フグ鯨、実食", place: "洞窟の砂浜", image: "cavern",
      text: "大蛇の先に広がる砂浜で、ココと小松はフグ鯨を食べられる状態に仕上げた。ひと口食べた弟子は、足が自然と次の一歩を踏み出す感覚に気づく。",
      speech: ["トリコ", "その踏み込みなら、一体を打ったあとでもう一体に届く。次の狩りで試してみろ。"],
      options: [],
      side: ["frog", "tiger", "spar", "frogPack", "marshGroup"]
    }
  });

  const adaptations = {
    rainbow: {id: "toriko", food: "虹の実", bonus: 1},
    fugu: {id: "pupil", food: "フグ鯨", bonus: 1},
    jewel: {id: "toriko", food: "ジュエルミート", bonus: 1},
    ozone: {id: "toriko", food: "オゾン草", bonus: 1},
    air: {id: "pupil", food: "AIR", bonus: 1},
    pair: {id: "pupil", food: "PAIR", bonus: 1}
  };

  return {fighters, enemies, moves, nodes, sideFights, pupilUnlocks, nailUnlocks, adaptations};
})();
