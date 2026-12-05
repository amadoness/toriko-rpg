"use strict";

const app = document.querySelector("#app");
const announce = document.querySelector("#announce");
const soundButton = document.querySelector('[data-do="sound"]');
const helpDialog = document.querySelector("#help-dialog");
const saveKey = "kari-no-mae-v1";
const phases = ["explore", "battle", "cook", "result"];
const names = ["探索", "戦闘", "捕獲", "食事"];
const maxStamina = 6;
const encounters = {
  boar: {
    name: "岩殻イノシシ", level: "推定 捕獲Lv.4", image: "scene-1", location: "杉の谷",
    briefing: "突進をかわして脇を取る。杉の根も使える。",
    entry: "暗がりから岩殻イノシシが現れた。こちらに気づき、泥に前脚を立てる。",
    plan: ["rush", "tusk", "brace"], balance: 100, prep: true,
    cut: "岩殻肉", retreat: "突っ込んでくるなら、まず牙の外へ"
  },
  tiger: {
    name: "バロンタイガー", level: "捕獲Lv.3", image: "tiger", location: "雨の葦原",
    briefing: "身を沈めたら跳びかかる。着地に合わせて反撃しよう。",
    entry: "葦が大きく揺れた。バロンタイガーが雨の中で姿勢を低くする。",
    plan: ["leap", "claw", "stalk"], balance: 80,
    cut: "バロンタイガーの肉", retreat: "跳ぶ直前に後脚が沈む。そこを見て動け"
  },
  deer: {
    name: "鉄角オオジカ", level: "推定 捕獲Lv.6", image: "deer", location: "岩の峡谷",
    briefing: "角の二連突きは身構えてしのぐ。なぎ払いは離れてかわす。",
    entry: "鉄のような角が朝靄を割った。オオジカが前脚を止め、頭を低く下げる。",
    plan: ["double", "sweep", "stamp"], balance: 132,
    cut: "鉄角ジカの肉", retreat: "二連突きは二撃目まで受け流す。初撃で動くな"
  }
};
const huntOrder = Object.keys(encounters);

const attacks = {
  rush: {
    name: "突進", cue: "前脚が泥を掻く。", hint: "頭が低い。まっすぐ来そうだ。",
    reach: "anywhere", damage: 26, evadeBreak: 18, push: "far", art: "boar-rush"
  },
  tusk: {
    name: "振り向きざまの牙", cue: "イノシシの肩が外へ開く。", hint: "首ごと牙を振り回す予備動作だ。",
    damage: 17, art: "boar-tail"
  },
  brace: {
    name: "踏ん張り直す", cue: "四つの脚で地面を踏みしめる。",
    hint: "呼吸を整えている。間合いを詰めるなら今だ。"
  },
  leap: {
    name: "飛びかかり", cue: "虎の後脚がぐっと沈む。",
    hint: "正面に跳ぶ。身をかわして着地の隙を取れる。",
    reach: "anywhere", damage: 23, evadeBreak: 18, push: "far"
  },
  claw: {
    name: "前脚の払い", cue: "虎が片方の前脚を浮かせた。",
    hint: "近ければ爪が届く。かわすか、側面から筋読みを狙おう。", damage: 18
  },
  stalk: {
    name: "間合いを測る", cue: "虎が葦の縁を音もなく回る。",
    hint: "まだ飛びかかってこない。正面の間合いを詰められる。"
  },
  double: {
    name: "角の二連突き", cue: "シカが角を低くして二度、土を蹴った。",
    hint: "かわしても二撃目が来る。身構えて攻めを受け流せ。",
    reach: "anywhere", damage: 32, secondHit: true, guardBreak: 29, push: "far"
  },
  sweep: {
    name: "角のなぎ払い", cue: "シカが首筋をひねり、片脚を踏ん張る。",
    hint: "横も危ない。距離を取ってかわす。体勢を崩していれば、その隙に触れられる。",
    damage: 25, moveBackOnEvade: true, wide: true, push: "far"
  },
  stamp: {
    name: "踏み直し", cue: "シカが前脚で石を踏み、姿勢を戻す。",
    hint: "今なら近づける。すでに間合いの内側なら打ち込める。"
  }
};

const places = {
  bank: {name: "沢のぬかるみ", caption: "深い三つ又の足跡", note: "足跡の片側だけが深い。右肩の岩殻が重く、まっすぐ走るときに横ががら空きになる。", position: "50% 76%", zoom: 1.17, field: "右肩の癖を発見"},
  cedar: {name: "傾いた杉", caption: "むき出しの太い根", note: "樹皮に牙の跡。幹の手前で、太い根が地面からせり出している。突進をここへ通せば脚を取れそうだ。", position: "25% 58%", zoom: 1.13, field: "根を利用できる"},
  spring: {name: "岩陰の湧き水", caption: "雨音の届かない岩陰", note: "冷たい水で喉の渇きを潤す。獣の荒い息づかいが、風下の茂みから聞こえた。", position: "70% 43%", zoom: 1.06, field: "湧き水を確保"}
};
const recipes = {
  grill: {suffix: "の炭火焼き", hint: "強火でさっと焼いて香りを立てる。", description: "切り口から脂があふれ、香ばしい煙が森の空に溶けた。"},
  stew: {suffix: "と野草の煮込み", hint: "野草と一緒に火にかけ、じっくり煮る。", description: "野草の香りが澄んだスープに移り、肉は箸ですっとほぐれた。"}
};

function dishName(recipe, hunt) {
  return `${encounters[hunt].cut}${recipes[recipe].suffix}`;
}

const actions = {
  step: ["踏み込む", "近づく。持久力１"],
  evade: ["かわす", "突進を外して側面へ。持久力１"],
  touch: ["筋読み", "触れて次の動きを読む。持久力１"],
  knock: ["ノッキング", "急所を突いて捕獲。持久力２"],
  strike: ["打ち込む"],
  guard: ["息を整える", "身構えて持久力３回復"],
  trap: ["杉の根へ誘う", "突進を地形で崩す。持久力１"]
};
const costs = {step: 1, evade: 1, touch: 1, knock: 2, strike: 1, guard: 0, trap: 1};
const visuals = {
  explore: {scene: 0, rainy: true},
  battle: {rainy: true},
  cook: {scene: 2, rainy: false},
  result: {scene: 3, rainy: false},
  failed: {rainy: true}
};

const storage = {
  get(key) {
    try { return JSON.parse(localStorage.getItem(key)); }
    catch { return null; }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch { return false; }
  }
};

function initialState(hunt = "boar") {
  const encounter = encounters[hunt];
  return {
    version: 2, hunt, phase: "explore", visited: [], lastPlace: null, time: 18, hp: 100,
    stamina: maxStamina, balance: encounter.balance, position: "far", turn: 0,
    intent: encounter.plan[0], read: 0, opening: 0, usedTrap: false, method: null,
    recipe: "grill", journal: [], message: "沢へ向かうと、雨の向こうから低い鼻息が聞こえた。"
  };
}

function getSaved() {
  const saved = storage.get(saveKey);
  if (!saved || ![1, 2].includes(saved.version) || ![...phases, "failed"].includes(saved.phase)) return null;
  if (!Array.isArray(saved.visited) || !Array.isArray(saved.journal)) return null;
  if (saved.version === 1) {
    const {meat, fire, score, ...continued} = saved;
    return {...continued, version: 2, hunt: "boar", intent: saved.intent === "tail" ? "tusk" : saved.intent};
  }
  return Object.hasOwn(encounters, saved.hunt) ? saved : null;
}

function mealRecord() {
  const entry = storage.get(`${saveKey}-meal`);
  if (!entry || !Object.hasOwn(recipes, entry.recipe)) return null;
  const hunt = Object.hasOwn(encounters, entry.hunt) ? entry.hunt : "boar";
  return {recipe: entry.recipe, hunt};
}

function captureRecord() {
  const captures = storage.get(`${saveKey}-captures`) ?? {};
  const prior = storage.get(saveKey);
  const legacyMeal = storage.get(`${saveKey}-meal`);
  const capturedBoar = (prior?.version === 1 && ["cook", "result"].includes(prior.phase)) ||
    (legacyMeal && !legacyMeal.hunt && Object.hasOwn(recipes, legacyMeal.recipe));
  return capturedBoar ? {boar: true, ...captures} : captures;
}

let state = getSaved() ?? initialState();
let screen = "title";

let effects = "";
let battleUnlockedAt = 0;
let audio;
let rain;
let ambience;
let soundOn = false;

function html(value) {
  return String(value ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[c]);
}

function recordMessage(message) {
  state.message = message;
  state.journal.unshift(message);
  state.journal = state.journal.slice(0, 8);
  announce.textContent = message;
}

function save() {
  storage.set(saveKey, state);
}

function begin(hunt) {
  if (!Object.hasOwn(encounters, hunt)) return;
  state = initialState(hunt);
  screen = "game";
  effects = "";
  if (!encounters[hunt].prep) {
    enterBattle();
    return;
  }
  save();
  render({top: true});
}

function setPhase(phase, message, effect = "") {
  state.phase = phase;
  recordMessage(message);
  effects = effect;
  save();
  render({top: true});
  playEffect(effect);
}

function gameTime() {
  const hour = state.time % 24;
  return `${String(hour).padStart(2, "0")}:00`;
}

function visit(id) {
  const place = places[id];
  if (state.phase !== "explore" || !place || state.visited.includes(id)) return;
  state.visited.push(id);
  state.lastPlace = id;
  state.time += 1;
  recordMessage(place.note);
  save();
  playEffect("step");
  render();
}

function enterBattle() {
  if (screen !== "game" || state.phase !== "explore") return;
  const enemy = encounters[state.hunt];
  state.stamina = !enemy.prep || state.visited.includes("spring") ? maxStamina : maxStamina - 1;
  battleUnlockedAt = performance.now() + 285;
  setPhase("battle", enemy.entry);
}

function captureThreshold() {
  return Math.floor(encounters[state.hunt].balance * .7);
}

function canKnock() {
  const precise = state.balance <= captureThreshold() && state.read > 0 &&
    (state.position === "side" || state.opening > 0);
  return state.position !== "far" && (precise || state.balance <= 15);
}

function available(action) {
  if (state.stamina < costs[action]) return false;
  if ((action === "touch" || action === "strike") && state.position === "far") return false;
  if (action === "step" && state.position !== "far") return false;
  if (action === "knock") return canKnock();
  if (action === "trap") {
    return state.hunt === "boar" && state.visited.includes("cedar") && !state.usedTrap && state.intent === "rush";
  }
  return true;
}

function combat(action) {
  if (state.phase !== "battle" || performance.now() < battleUnlockedAt || !(action in costs) || !available(action)) return;
  const enemy = encounters[state.hunt];
  const attack = attacks[state.intent];
  const hadOpening = state.opening > 0;
  const hasRead = state.read > 0;
  const hadSide = state.position === "side";
  state.stamina -= costs[action];
  state.turn += 1;
  if (state.turn % 2 === 0) state.time += 1;
  state.opening = Math.max(0, state.opening - 1);
  state.read = Math.max(0, state.read - 1);

  if (action === "knock") {
    capture(hasRead ? "筋読みからノッキング" : "体勢を崩してノッキング",
      "急所を打つと、獣は地面に膝をついた。呼吸を確かめ、捕獲した。");
    return;
  }

  let text = "";
  let evaded = false;
  effects = "";
  switch (action) {
    case "step":
      state.position = "near";
      text = "一息で間合いを詰めた。";
      effects = "step";
      break;
    case "evade":
      evaded = !attack.secondHit || hasRead;
      if (!evaded) {
        text = "一撃目を外した。だが二撃目が追ってくる。";
      } else if (attack.evadeBreak) {
        state.position = "side";
        state.balance = Math.max(3, state.balance - attack.evadeBreak);
        state.opening = 1;
        text = state.hunt === "tiger" ? "虎の着地に合わせて脇へ回った。" : "泥が跳ねた。突進をすり抜けて脇を取った。";
      } else {
        state.position = attack.moveBackOnEvade || state.position === "far" ? "far" : "side";
        text = state.position === "side" ? "横へかわし、側面に回った。" : "身を引いて攻撃の外へ出た。";
      }
      effects = "evade";
      break;
    case "touch":
      state.read = state.visited.includes("bank") ? 2 : 1;
      evaded = (hadSide && !attack.wide) || hadOpening;
      if (evaded) state.opening = Math.max(state.opening, 1);
      text = "掌から筋肉の力みが伝わる。次に動く向きが見えた。";
      effects = "touch";
      break;
    case "strike": {
      const damage = (hadSide ? 33 : 25) + (hasRead ? 9 : 0);
      state.balance = Math.max(0, state.balance - damage);
      text = hasRead ? "筋読みで力の抜ける瞬間を突いた。獣が大きくよろめく。" : "打撃を叩き込み、獣の体勢を崩した。";
      effects = "hit";
      if (state.balance === 0) {
        capture("打撃で仕留めた", "踏ん張りを失った獣が倒れた。狩りを終え、獲物を確保した。");
        return;
      }
      break;
    }
    case "guard":
      state.stamina = Math.min(maxStamina, state.stamina + 3);
      text = "身構えて息を整えた。";
      if (attack.guardBreak) {
        state.position = "near";
        state.balance = Math.max(3, state.balance - attack.guardBreak);
        state.opening = 2;
        text = "二撃目まで受け流した。石に踏み込んだ獣が体勢を崩した。";
      }
      break;
    case "trap":
      state.usedTrap = true;
      state.position = "side";
      state.opening = 2;
      state.balance = Math.max(4, state.balance - 42);
      evaded = true;
      text = "突進を杉の根に誘った。前脚がもつれ、獣がよろめく。";
      effects = "evade";
      break;
  }

  const inReach = attack.reach === "anywhere" || state.position !== "far";
  if (attack.damage && !evaded && inReach) {
    const guarded = action === "guard";
    const loss = guarded ? 7 : attack.damage;
    state.hp = Math.max(0, state.hp - loss);
    if (attack.push && !guarded) state.position = attack.push;
    if (guarded && state.position === "far" && attack.reach === "anywhere") state.position = "near";
    if (!guarded && state.position === "side") state.position = "near";
    text += guarded ? ` 受け流しで体力 −${loss}。` : ` 攻撃を受けた。体力 −${loss}。`;
    effects = "enemy-hit";
  }

  if (state.hp === 0) {
    setPhase("failed", "獲物の追撃が届く前に岩陰へ退いた。狩りを切り上げる。", "enemy-hit");
    return;
  }
  if (state.time >= 30) {
    setPhase("failed", "獣が岩場の向こうへ逃れた。足跡は水で消え、追跡は打ち切りだ。");
    return;
  }

  const firstAttack = state.intent === enemy.plan[0];
  if (state.hunt === "boar" && firstAttack && state.position !== "side") {
    state.intent = enemy.plan[2];
  } else {
    state.intent = enemy.plan[(enemy.plan.indexOf(state.intent) + 1) % enemy.plan.length];
  }
  recordMessage(text);
  save();
  playEffect(effects);
  render({focusAction: action});
}

function capture(method, message) {
  state.method = method;
  storage.set(`${saveKey}-captures`, {...captureRecord(), [state.hunt]: true});
  setPhase("cook", message, "capture");
}

function cook(recipe) {
  if (state.phase !== "cook" || !Object.hasOwn(recipes, recipe)) return;
  state.recipe = recipe;
  setPhase("result", recipes[recipe].description, "light");
}

function registerRecipe() {
  if (state.phase !== "result") return;
  const saved = storage.set(`${saveKey}-meal`, {recipe: state.recipe, hunt: state.hunt});
  if (!saved) {
    recordMessage("このブラウザでは記録を保存できなかった。");
    render();
    return;
  }
  render({focusDo: "board"});
  announce.textContent = "フルコース候補を記録した。";
  playEffect("light");
}

function renderIntro() {
  const previous = getSaved();
  const parked = previous && !["result", "failed"].includes(previous.phase);
  const record = mealRecord();
  const firstButton = parked
    ? '<button class="btn" data-do="resume">練習を続ける</button><button class="btn" data-do="board">練習の狩り</button>'
    : '<button class="btn" data-do="board">練習の狩り</button>';
  return `<section class="intro" aria-labelledby="intro-title">
    <div class="intro-art" aria-hidden="true"></div>
    <div class="intro-copy">
      <p class="kicker">美食屋の修業</p>
      <h1 id="intro-title" tabindex="-1">狩りの前に<span>雨の森の実戦修業</span></h1>
      <p class="intro-description">トリコが小松と出会う１年前。弟子入りしたばかりの美食屋が、獣の動きを読み、森と峡谷で腕を磨く。</p>
      <div class="intro-cta"><button class="btn primary" data-do="story-open">${campaign.hasSave() ? "ストーリーを続ける" : "ストーリーを始める"}</button>${firstButton}</div>
      ${record ? `<p class="intro-note">フルコース候補　${dishName(record.recipe, record.hunt)}</p>` : ""}
    </div>
  </section>`;
}

function renderBoard() {
  const captures = captureRecord();
  return `<section class="game hunt-board">
    <header class="phase-head"><div><p class="kicker">美食屋の実戦修業</p><h1 tabindex="-1">狩りを選ぶ</h1></div></header>
    <div class="hunt-grid">
      ${huntOrder.map(id => {
        const enemy = encounters[id];
        return `<button class="hunt-card" data-do="hunt" data-key="${id}">
          <span class="hunt-art" style="background-image:url('assets/${enemy.image}.webp')"></span>
          <span class="hunt-info">
            <span class="hunt-meta">${enemy.location}<span>${captures[id] ? " · 捕獲済み" : ""}</span></span>
            <strong>${enemy.name}</strong>
            <span class="hunt-level">${enemy.level}</span>
            <span class="hunt-detail">${enemy.briefing}</span>
          </span>
        </button>`;
      }).join("")}
    </div>
  </section>`;
}

function actionButton(key, name, detail, {prominent = false, disabled = false, kind = "combat"} = {}) {
  return `<button class="action${prominent ? " featured" : ""}" data-do="${kind}" data-key="${key}" ${disabled ? "disabled" : ""}>
    <strong>${html(name)}</strong><small>${html(detail)}</small>
  </button>`;
}

function badge(content, variant = "") {
  return `<span class="badge ${variant}">${html(content)}</span>`;
}

function renderExplore() {
  const found = state.visited.map(key => places[key]?.field).filter(Boolean);
  return `<div class="console-main">
    <h2 class="console-heading">獲物の痕跡を探す</h2>
    <p class="console-description">${html(state.message)}</p>
    ${state.visited.length === 0 ? '<blockquote class="quotation">トリコ「まず足元を見ろ。相手がどう動くかは、歩いた跡にも出る」</blockquote>' : ""}
    <div class="explore-state">
      <span class="badge">時刻 ${gameTime()}</span>
      ${found.map(item => badge(item, "positive")).join("")}
    </div>
    <div class="actions two">
      ${Object.entries(places).map(([id, place]) => actionButton(id, place.name,
        state.visited.includes(id) ? "調査済み" : "痕跡を探る ・ １時間",
        {kind: "visit", disabled: state.visited.includes(id)})).join("")}
      ${actionButton("clearing", "茂みを越える", "岩殻イノシシに近づく", {kind: "enter", prominent: true})}
    </div>
  </div>`;
}

function meter(label, value, max, style = "") {
  const safeValue = Number.isFinite(value) ? Math.min(max, Math.max(0, value)) : 0;
  return `<div><div class="meter-label"><span>${label}</span><b>${safeValue}<small>/${max}</small></b></div>
    <div class="meter-track" aria-hidden="true"><div class="meter-fill ${style}" style="width:${safeValue / max * 100}%"></div></div></div>`;
}

function renderBattle() {
  const enemy = encounters[state.hunt];
  const attack = attacks[state.intent];
  const position = {far: "離れている", near: "正面の間合い", side: "側面を取った"}[state.position];
  const choices = ["step", "evade", "touch", "knock", "strike", "guard"];
  if (state.hunt === "boar" && state.visited.includes("cedar") && !state.usedTrap) choices.push("trap");
  const knockHint = state.balance > captureThreshold() ? "体勢をもっと崩す" :
    state.read === 0 && state.balance > 15 ? "筋読みで隙を探る" : actions.knock[1];
  const strikeHint = state.read > 0 ? "筋読みで隙を突く。持久力１" : "獣の体勢を削る。持久力１";
  return `<div class="meters">
    ${meter("体力", state.hp, 100)}
    ${meter("持久力", state.stamina, maxStamina, "stamina")}
    ${meter("獣の体勢", state.balance, enemy.balance, "balance")}
  </div>
  <div class="console-main">
    <div class="battle-signal${state.read ? " is-reading" : ""}">
      <strong>${attack.cue}</strong>
      <p>${state.read ? `筋読みで見えた次の動き　${attack.name}` : attack.hint}</p>
    </div>
    <div class="explore-state">${badge(position)}
      ${state.read ? badge(`筋読み 残り${state.read}手`, "positive") : ""}
      ${state.opening ? badge("獣が体勢を崩した", "positive") : ""}
    </div>
    <p class="battle-feedback">${html(state.message)}</p>
    <div class="actions two" id="battle-actions">
      ${choices.map(id => {
        const detail = id === "knock" ? knockHint : id === "strike" ? strikeHint : actions[id][1];
        return actionButton(id, actions[id][0], detail, {disabled: !available(id), prominent: id === "knock" && canKnock()});
      }).join("")}
    </div>
  </div>`;
}

function nextHuntControls() {
  const next = huntOrder[huntOrder.indexOf(state.hunt) + 1];
  const button = next
    ? `<button class="btn primary" data-do="hunt" data-key="${next}">次の狩りへ · ${encounters[next].name}</button>`
    : '<button class="btn primary" data-do="board">狩りを選ぶ</button>';
  return `${button}<button class="quiet" data-do="${next ? "board" : "retry"}">${next ? "狩り一覧" : "もう一度狩る"}</button>`;
}

function renderCooking() {
  return `<div class="console-main">
    <h2 class="console-heading">${encounters[state.hunt].name}を捕獲</h2>
    <p class="console-description">${html(state.message)}</p>
    <div class="explore-state">${badge(state.method, "positive")}${badge(`${state.turn}手で捕獲`)}</div>
    <div class="result-actions">${nextHuntControls()}</div>
    <div class="cook-options">
      <h3>焚き火で一皿</h3>
      <div class="actions two">
        ${Object.entries(recipes).map(([id, item]) => actionButton(id, dishName(id, state.hunt), item.hint, {kind: "cook"})).join("")}
      </div>
    </div>
  </div>`;
}

function renderResult() {
  const record = mealRecord();
  const chosen = record?.hunt === state.hunt && record?.recipe === state.recipe;
  return `<div class="console-main">
    <h2 class="console-heading">${dishName(state.recipe, state.hunt)}</h2>
    <p class="console-description">${html(state.message)}</p>
    <p class="quotation">トリコ「食ったら次に行こう。獣ごとに間合いの取り方が変わるぞ」</p>
    ${chosen ? '<p class="record">フルコース候補に登録済み</p>' :
      '<div class="result-actions"><button class="btn" data-do="record">フルコース候補にする</button></div>'}
    <div class="result-actions">${nextHuntControls()}</div>
  </div>`;
}

function renderFailed() {
  return `<div class="console-main"><h2 class="console-heading">狩りを切り上げる</h2>
    <p class="console-description">${html(state.message)}</p>
    <p class="quotation">トリコ「${encounters[state.hunt].retreat}」</p>
    <div class="result-actions">
      <button class="btn primary" data-do="retry">もう一度戦う</button>
      <button class="quiet" data-do="board">狩り一覧</button>
    </div></div>`;
}

function sceneData() {
  const enemy = encounters[state.hunt];
  return {
    explore: [places[state.lastPlace]?.caption ?? enemy.location, "日没後", gameTime()],
    battle: [enemy.name, enemy.level, `第${state.turn + 1}手`],
    cook: ["焚き火に戻る", "捕獲", ""],
    result: [dishName(state.recipe, state.hunt), "野営地", ""],
    failed: ["岩陰へ退く", "撤退", ""]
  }[state.phase];
}

function renderGame() {
  const phaseIndex = state.phase === "failed" ? 1 : phases.indexOf(state.phase);
  const enemy = encounters[state.hunt];
  const heading = ["雨の森を行く", enemy.name, "狩りの結果", "いただきます"][phaseIndex];
  const [caption, tag, rightTag] = sceneData();
  const visual = visuals[state.phase];
  const place = places[state.lastPlace];
  const exploring = state.phase === "explore" && place;
  const backgroundPosition = exploring ? place.position : "center";
  const zoom = exploring ? place.zoom : 1;
  const scene = visual.scene === undefined ? enemy.image : `scene-${visual.scene}`;
  const pose = state.phase === "battle" ? attacks[state.intent].art : null;
  const dish = state.phase === "result" && state.recipe === "stew" ? "stew" : null;
  const texture = pose ?? dish ?? scene;
  const consoleContent = {
    explore: renderExplore, battle: renderBattle, cook: renderCooking,
    result: renderResult, failed: renderFailed
  }[state.phase]();
  const log = state.journal.length ? state.journal.map(item => `<li>${html(item)}</li>`).join("") :
    "<li>記録はまだない。</li>";

  return `<section class="game">
    <header class="phase-head">
      <div><p class="kicker">弟子入りの年</p><h1 tabindex="-1">${heading}</h1></div>
      <ol class="steps" aria-label="狩りの進行">
        ${names.map((name, i) => i === 0 && !enemy.prep ? "" : `<li${i === phaseIndex ? ' aria-current="step"' : ""}>${name}</li>`).join("")}
      </ol>
    </header>
    <div class="layout">
      <div class="visual">
        <div class="scene" data-effects="${effects}" data-pose="${pose ?? ""}">
          <div class="scene-art" style="background-image:url('assets/${texture}.webp'),url('assets/${scene}.webp');background-position:${backgroundPosition};--zoom:${zoom}" aria-hidden="true"></div>
          ${visual.rainy ? '<div class="scene-rain" aria-hidden="true"></div>' : ""}
          ${effects === "evade" ? '<div class="mud-spray" aria-hidden="true"></div>' : ""}
          <div class="scene-top"><span class="tag gold">${tag}</span>${rightTag ? `<span class="tag">${rightTag}</span>` : ""}</div>
          <div class="scene-bottom"><p class="scene-caption">${caption}</p></div>
        </div>
        <details class="note-panel" id="journal"><summary>狩りの記録</summary><ol class="event-list">${log}</ol></details>
      </div>
      <section class="console" aria-label="行動と情報">${consoleContent}</section>
    </div>
  </section>`;
}

function render({top = false, focusAction = null, focusDo = null} = {}) {
  const journalOpen = document.querySelector("#journal")?.open;
  app.innerHTML = {title: renderIntro, board: renderBoard, game: renderGame, story: campaign.render}[screen]();
  const journal = document.querySelector("#journal");
  if (journalOpen && !top && journal) journal.open = true;
  const battleActions = document.querySelector("#battle-actions, #story-actions");
  const lockTime = screen === "story" ? campaign.inputLock() : battleUnlockedAt - performance.now();
  if (battleActions && lockTime > 0) {
    battleActions.inert = true;
    setTimeout(() => { battleActions.inert = false; }, lockTime);
  }
  if (top) {
    window.scrollTo(0, 0);
    app.querySelector("h1")?.focus({preventScroll: true});
  } else if (focusAction && keyboardMode) {
    const action = app.querySelector(`[data-key="${focusAction}"]:not(:disabled)`);
    (action ?? app.querySelector('[data-do="combat"]:not(:disabled)'))?.focus({preventScroll: true});
  } else if (focusDo) {
    app.querySelector(`[data-do="${focusDo}"]`)?.focus({preventScroll: true});
  }
  effects = "";
  updateRain();
}

function updateRain() {
  if (!audio || !ambience) return;
  const rainy = screen === "story" ? campaign.rainy() : screen !== "game" || visuals[state.phase].rainy;
  ambience.gain.setTargetAtTime(soundOn && rainy ? .045 : 0, audio.currentTime, .2);
}

async function toggleSound() {
  try {
    if (!audio) {
      const AudioEngine = window.AudioContext || window.webkitAudioContext;
      audio = new AudioEngine();
      if (audio.state === "suspended") await audio.resume();
      const soundData = audio.createBuffer(1, audio.sampleRate * 2, audio.sampleRate);
      const samples = soundData.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
      rain = audio.createBufferSource();
      rain.buffer = soundData;
      rain.loop = true;
      const filter = audio.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.value = 1300;
      filter.Q.value = .6;
      ambience = audio.createGain();
      ambience.gain.value = 0;
      rain.connect(filter).connect(ambience).connect(audio.destination);
      rain.start();
    }
    if (audio.state === "suspended") await audio.resume();
    soundOn = !soundOn;
    soundButton.setAttribute("aria-pressed", String(soundOn));
    soundButton.lastElementChild.textContent = soundOn ? "音 ON" : "音 OFF";
    updateRain();
    playEffect("step");
  } catch {
    announce.textContent = "このブラウザで音を再生できなかった。";
  }
}

function playEffect(effect) {
  if (!soundOn || !audio || !effect) return;
  const sounds = {
    step: [150, 72, .12, .065], evade: [395, 135, .21, .07],
    "enemy-hit": [105, 42, .27, .16], hit: [150, 51, .24, .14],
    touch: [378, 630, .31, .07], capture: [215, 84, .46, .13],
    light: [440, 740, .30, .065]
  };
  if (!sounds[effect]) return;
  const [start, finish, length, volume] = sounds[effect];
  const oscillator = audio.createOscillator();
  const gain = audio.createGain();
  const now = audio.currentTime;
  oscillator.type = ["touch", "light"].includes(effect) ? "sine" : "triangle";
  oscillator.frequency.setValueAtTime(start, now);
  oscillator.frequency.exponentialRampToValueAtTime(finish, now + length);
  gain.gain.setValueAtTime(volume, now);
  gain.gain.exponentialRampToValueAtTime(.001, now + length);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start(now);
  oscillator.stop(now + length);
}

let keyboardMode = false;
document.addEventListener("keydown", event => {
  if (event.key === "Tab") keyboardMode = true;
});
document.addEventListener("pointerdown", () => { keyboardMode = false; });
document.addEventListener("click", event => {
  const button = event.target.closest("button[data-do]");
  if (!button || button.disabled || button.closest("[inert]")) return;
  const key = button.dataset.key;
  if (button.dataset.do.startsWith("story-")) {
    campaign.events(button.dataset.do, key);
    return;
  }
  switch (button.dataset.do) {
    case "hunt":
      begin(key);
      break;
    case "retry":
      begin(state.hunt);
      break;
    case "resume":
      state = getSaved() ?? initialState();
      screen = "game";
      render({top: true});
      break;
    case "home":
    case "board":
      screen = button.dataset.do === "home" ? "title" : "board";
      render({top: true});
      break;
    case "help":
      helpDialog.showModal();
      break;
    case "sound":
      void toggleSound();
      break;
    case "visit":
      visit(key);
      break;
    case "enter":
      enterBattle();
      break;
    case "combat":
      combat(key);
      break;
case "cook":
      cook(key);
      break;

    case "record":
      registerRecipe();
      break;
  }
});

render();

window.addEventListener("load", () => {
  for (const name of ["scene-0", "scene-1", "scene-2", "scene-3", "boar-rush", "boar-tail", "stew", "tiger", "deer", "port", "garara", "garara-manga"]) {
    const image = new Image();
    image.src = `assets/${name}.webp`;
  }
}, {once: true});
