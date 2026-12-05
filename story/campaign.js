"use strict";

const campaign = (() => {
  const {fighters, enemies, moves, nodes, sideFights, pupilUnlocks, nailUnlocks, adaptations} = campaignData;
  const saveSlot = "kari-no-mae-story-1";
  const limit = 4;
  const rationRecovery = 3;
  const storyFights = {
    track: ["training", "track"], rush: ["training", "rush"],
    bank: ["garara", "bank"], shore: ["garara", "shore"],
    fruitGroup: ["fruitGroup"], devil: ["devil"]
  };

  let data;
  let targeting = null;
  let playback = null;
  let lockUntil = 0;

  function fresh() {
    return {version: 3, view: "story", node: "opening",
      levels: Object.fromEntries(Object.entries(fighters).map(([id, fighter]) => [id, fighter.baseLevel])),
      xp: Object.fromEntries(Object.keys(fighters).map(id => [id, 0])),
      flags: {}, roster: ["pupil"], party: ["pupil"], hunt: null, bonus: null, battle: null, reward: null};
  }

  function maxCalories(id, progress) {
    const fighter = fighters[id];
    const levelGrowth = Math.floor(progress.levels[id] / fighter.calorieStep) -
      Math.floor(fighter.baseLevel / fighter.calorieStep);
    const foodGrowth = Object.entries(adaptations).reduce((total, [event, meal]) =>
      total + (meal.id === id && progress.flags[event] ? meal.bonus : 0), 0);
    return fighter.calories + levelGrowth + foodGrowth;
  }

  function getSave() {
    const saved = storage.get(saveSlot);
    if (!saved || !Object.hasOwn(nodes, saved.node)) return null;
    if (saved.version === 3) return saved;
    if (![1, 2].includes(saved.version)) return null;
    const defaults = fresh();
    const migrated = {...defaults, ...saved, version: 3, levels: {...defaults.levels, ...saved.levels},
      xp: {...defaults.xp, ...saved.xp}, flags: {}, battle: null};
    if (saved.version === 1 && saved.view === "growth") migrated.reward = {xp: null, entries: saved.growth ?? []};
    if (saved.battle) {
      const {hp, marked, orders, units, ...old} = saved.battle;
      migrated.battle = {
        ...old, ration: old.ration ?? true,
        foes: [{id: "foe-0", kind: saved.hunt, hp, marked}],
        units: Object.fromEntries(Object.entries(units).map(([id, unit]) => [id, {
          hp: unit.hp, calories: Math.min(unit.calories ?? unit.energy, maxCalories(id, migrated))
        }])),
        orders: Object.fromEntries(Object.entries(orders).map(([id, move]) => [id, {
          move: move === "nail" ? "fork" : move, targets: ["foe-0"]
        }]))
      };
    }
    return migrated;
  }

  function save() {
    storage.set(saveSlot, data);
  }

  function show({top = true, message} = {}) {
    save();
    if (message) announce.textContent = message;
    render({top});
  }

  function open() {
    data = getSave() ?? fresh();
    playback = null;
    targeting = null;
    screen = "story";
    show();
  }

  function story(key) {
    if (data.view !== "story") return;
    const node = nodes[data.node];
    if (node.side?.includes(key)) {
      prepare(key);
      return;
    }
    if (!node.options.some(([value]) => key === value)) return;
    const fight = storyFights[key];
    if (fight) {
      prepare(...fight);
      return;
    }
    if (key === "intimidate") data.node = "fruitPick";
    else if (key === "fruitTaste") {
      data.flags.rainbow = true;
      data.node = "fruitEnd";
      show({message: "虹の実がトリコに適合。最大カロリー＋１。"});
      return;
    } else enterNode(key);
    show();
  }

  function enterNode(key) {
    const node = nodes[key];
    data.node = key;
    for (const flag of node.unlock ?? []) data.flags[flag] = true;
    for (const id of node.join ?? []) {
      if (!data.roster.includes(id)) data.roster.push(id);
    }
  }

  function eligibleMembers() {
    return data.roster.filter(id => id !== enemies[data.hunt].opponent);
  }

  function prepare(hunt, bonus = null) {
    data.hunt = hunt;
    for (const flag of enemies[hunt].unlock ?? []) data.flags[flag] = true;
    data.party = eligibleMembers().slice(0, limit);
    data.bonus = bonus;
    data.view = "party";
    show();
  }

  function toggleMember(id) {
    if (data.view !== "party" || !eligibleMembers().includes(id)) return;
    const selected = data.party.includes(id);
    if ((selected && data.party.length === 1) || (!selected && data.party.length === limit)) return;
    data.party = selected ? data.party.filter(member => member !== id) : [...data.party, id];
    show({top: false});
  }

  function stats(id) {
    const fighter = fighters[id];
    const level = data.levels[id];
    const gained = level - fighter.baseLevel;
    return {...fighter, hp: fighter.hp + gained * 5, power: fighter.power + gained * 2,
      level, capacity: maxCalories(id, data), nextLevelXp: 10 + gained * 4};
  }

  function unlocked(id) {
    const rules = id === "pupil" ? pupilUnlocks : id === "toriko" ? nailUnlocks : {};
    const learned = [];
    for (const [move, rule] of Object.entries(rules)) {
      const hasEvent = !rule.flag || (rule.temporary ? data.battle?.[rule.flag] : data.flags[rule.flag]);
      if (hasEvent && data.levels[id] >= (rule.level ?? 0) && (!rule.prior || learned.includes(rule.prior))) learned.push(move);
    }
    return learned;
  }

  function needsCharge(move) {
    return moves[move].charge && !(move === "nail-5" && (data.flags.fiveFluent || data.flags.jewel));
  }

  function availableMoves(id) {
    const list = [...fighters[id].moves, ...unlocked(id)];
    if (list.some(needsCharge)) list.push("charge");
    list.push("ration");
    return list;
  }

  function startFight() {
    if (!["party", "defeat"].includes(data.view)) return;
    const team = data.party.filter(id => eligibleMembers().includes(id)).slice(0, limit);
    if (!team.length) return;
    const encounter = enemies[data.hunt];
    data.battle = {
      team, ration: true,
      units: Object.fromEntries(team.map(id => [id, {hp: stats(id).hp, calories: stats(id).capacity}])),
      foes: (encounter.foes ?? [data.hunt]).slice(0, 5).map((kind, index) => ({
        id: `foe-${index}`, kind, hp: enemies[kind].hp,
        marked: index === 0 && ["track", "bank"].includes(data.bonus) ? 2 : 0
      })),
      round: 1, lead: ["rush", "shore"].includes(data.bonus) ? 1 : 0, actor: team[0], orders: {},
      log: [`${encounter.name}が姿を現した。`]
    };
    data.view = "battle";
    targeting = null;
    lockUntil = performance.now() + 275;
    show();
  }

  function living(battle) {
    return battle.team.filter(id => battle.units[id].hp > 0);
  }

  function livingFoes(battle) {
    return battle.foes.filter(foe => foe.hp > 0);
  }

  function intent(foe, battle, position) {
    const enemy = enemies[foe.kind];
    const alive = living(battle);
    const [name, hint, damage, hits = 1] = enemy.cues[(battle.round - 1 + battle.lead + position) % enemy.cues.length];
    return {name, hint, damage, hits, target: alive[(battle.round - 1 + position) % alive.length]};
  }

  function foeName(foe, battle = data.battle) {
    const peers = battle.foes.filter(({kind}) => kind === foe.kind);
    const label = enemies[foe.kind].name;
    return peers.length === 1 ? label : `${label} ${"ABCDE"[peers.indexOf(foe)]}`;
  }

  function selectActor(id) {
    const battle = data.battle;
    if (playback || data.view !== "battle" || !living(battle).includes(id) || battle.orders[id]) return;
    targeting = null;
    battle.actor = id;
    show({top: false});
  }

  function canCommand(id, move) {
    const battle = data.battle, unit = battle.units[id];
    if (!unit?.hp || battle.orders[id] || !availableMoves(id).includes(move)) return false;
    const action = moves[move];
    if (move === "ration") return battle.ration && unit.calories < stats(id).capacity &&
      !Object.values(battle.orders).some(order => order.move === "ration");
    if (move === "charge") return !unit.charged;
    return unit.calories >= action.cost && (!needsCharge(move) || unit.charged) &&
      (!action.readRequired || livingFoes(battle).some(foe => foe.marked > 0));
  }

  function command(move) {
    if (playback || data.view !== "battle" || performance.now() < lockUntil) return;
    const battle = data.battle, id = battle.actor;
    if (!canCommand(id, move)) return;
    const action = moves[move];
    const foes = livingFoes(battle).filter(foe => !action.readRequired || foe.marked > 0);
    if (["guard", "ration", "charge"].includes(move)) { queue(move, []); return; }
    const count = action.all ? foes.length : Math.min(action.targets ?? 1, foes.length);
    if (action.all || foes.length === 1) { queue(move, foes.map(foe => foe.id)); return; }
    targeting = {move, count, allowed: foes.map(foe => foe.id), selected: []};
    render();
  }

  function pickTarget(id) {
    if (!targeting || !targeting.allowed.includes(id)) return;
    if (targeting.selected.includes(id)) {
      targeting.selected = targeting.selected.filter(selected => selected !== id);
      render();
      return;
    }
    targeting.selected.push(id);
    if (targeting.selected.length === targeting.count) queue(targeting.move, targeting.selected);
    else render();
  }

  function queue(move, targets) {
    targeting = null;
    const battle = data.battle;
    battle.orders[battle.actor] = {move, targets};
    const next = living(battle).find(id => !battle.orders[id]);
    if (next) {
      battle.actor = next;
      show({top: false, message: `${fighters[next].name}の行動を選ぶ。`});
    } else resolve();
  }

  function deal(target, amount, hits, side, events, infinite = false, escalating = false) {
    const base = Math.floor(amount / hits);
    const rest = amount % hits;
    const weight = hits * (hits + 1) / 2;
    let previous = 0;
    for (let index = 0; index < hits; index++) {
      const distributed = Math.floor(amount * (index + 1) * (index + 2) / (2 * weight));
      const damage = escalating ? distributed - previous : base + (index >= hits - rest ? 1 : 0);
      previous = distributed;
      target.hp = Math.max(0, target.hp - damage);
      events.push({id: target.id, side, damage, hp: target.hp, hits, index, infinite});
    }
  }

  function executeFoe(foe, currentIntent, battle, guarded, stances, log, events) {
    if (!currentIntent.damage) {
      log.push(`${foeName(foe)}は${currentIntent.name}。`);
      return;
    }
    const id = battle.units[currentIntent.target]?.hp ? currentIntent.target : living(battle)[0];
    if (!id) return;
    const unit = battle.units[id], char = stats(id);
    const stance = stances[id];
    const answers = stance?.foe === foe.id;
    const defends = guarded.has(id) || answers;
    const attack = foe.weakened ? Math.floor(currentIntent.damage * .6) : currentIntent.damage;
    const damage = Math.max(currentIntent.hits, defends ? Math.ceil(attack / 3) : attack);
    foe.weakened = false;
    dealUnit(id, unit, damage, currentIntent.hits, events);
    log.push(`${foeName(foe)}の${currentIntent.name}。 ${char.name}に${damage}ダメージ。`);
    if (guarded.has(id) && data.hunt === "spar" && id === "pupil" && !data.flags.counterLesson) {
      data.flags.counterLesson = true;
      log.push("弟子はトリコの打撃を受け流し、返し掌を習得した。");
    }
    if (answers && unit.hp > 0) {
      const response = moves[stance.move];
      const counter = char.power + response.power + (stance.move === "parry" ? attack : 0);
      deal(foe, counter, 1, "enemy", events);
      log.push(`${char.name}の${response.name}。 ${foeName(foe)}に${counter}ダメージ。`);
      delete stances[id];
    }
  }

  function dealUnit(id, unit, damage, hits, events) {
    const member = {id, hp: unit.hp};
    deal(member, damage, hits, "ally", events);
    unit.hp = member.hp;
  }

  function strike(id, action, target, powerRate, events, actedFoes) {
    const char = stats(id);
    const marked = target.marked > 0;
    const pierces = action.pierce && (action !== moves.crush || marked);
    const armor = pierces || target.exposed ? 0 : enemies[target.kind].armor ?? 0;
    const base = Math.floor((char.power + (action.power ?? 0) + (marked ? 8 : 0)) * powerRate);
    let amount = Math.max(action.hits ?? 1, base - armor);
    if (action === moves.knock) {
      const canFinish = marked && target.hp <= Math.ceil(enemies[target.kind].hp * .45);
      amount = canFinish ? target.hp : marked ? char.power + 10 : 6;
    }
    target.exposed = false;
    deal(target, amount, action.hits ?? 1, "enemy", events, action.infinite, action.crack && action.hits > 1);
    if (action.crack && (action !== moves.pulse || marked)) target.exposed = true;
    if (action.weaken && (action !== moves.beat || !actedFoes.has(target.id))) target.weakened = true;
    return amount;
  }

  function executeAlly(id, battle, guarded, stances, log, events, actedFoes) {
    const char = stats(id), unit = battle.units[id], order = battle.orders[id], action = moves[order.move];
    unit.calories -= action.cost;
    if (order.move === "guard") {
      guarded.add(id);
      log.push(`${char.name}は身構えた。`);
      return;
    }
    if (order.move === "charge") {
      unit.charged = true;
      log.push(`${char.name}は力を溜めた。`);
      return;
    }
    if (order.move === "ration") {
      battle.ration = false;
      const restored = Math.min(rationRecovery, char.capacity - unit.calories);
      unit.calories += restored;
      log.push(`${char.name}が携帯食を食べてカロリーを${restored}回復した。`);
      return;
    }
    if (needsCharge(order.move)) unit.charged = false;
    const remaining = livingFoes(battle);
    const targets = order.targets.map(key => remaining.find(foe => foe.id === key)).filter(Boolean);
    if (!targets.length && remaining.length && !action.stance && !action.readRequired) targets.push(remaining[0]);
    if (!targets.length) return;
    if (order.move === "read") {
      targets[0].marked = 3;
      log.push(`${char.name}は${foeName(targets[0])}の筋の動きを読んだ。`);
      return;
    }
    if (action.stance) {
      stances[id] = {move: order.move, foe: targets[0].id};
      log.push(`${char.name}は${foeName(targets[0])}に${action.name}を構えた。`);
      return;
    }
    const sum = targets.map((target, index) => {
      const amount = strike(id, action, target, index && action.targets ? .66 : 1, events, actedFoes);
      return `${foeName(target)}に${amount}ダメージ`;
    }).join("、");
    log.push(`${char.name}の${action.name}。 ${sum}。`);
  }

  function resolve() {
    const battle = data.battle;
    const encounter = enemies[data.hunt];
    const actors = living(battle).map(id => ({id, speed: stats(id).speed}));
    const opposing = livingFoes(battle).map(foe => {
      const position = battle.foes.indexOf(foe);
      return {foe, speed: enemies[foe.kind].speed, intent: intent(foe, battle, position)};
    });
    const order = [...actors, ...opposing].sort((a, b) => b.speed - a.speed);
    const before = {
      round: battle.round, hp: Object.fromEntries([...battle.foes.map(foe => [foe.id, foe.hp]),
        ...battle.team.map(id => [id, battle.units[id].hp])]),
      intents: Object.fromEntries(opposing.map(item => [item.foe.id, item.intent]))
    };
    const guarded = new Set(), actedFoes = new Set(), stances = {}, log = [], events = [];
    for (const unit of order) {
      if (!livingFoes(battle).length || !living(battle).length) break;
      if (unit.foe?.hp > 0) {
        executeFoe(unit.foe, unit.intent, battle, guarded, stances, log, events);
        actedFoes.add(unit.foe.id);
      } else if (unit.id && battle.units[unit.id].hp > 0) {
        executeAlly(unit.id, battle, guarded, stances, log, events, actedFoes);
      }
    }
    for (const foe of battle.foes) foe.marked = Math.max(0, foe.marked - 1);

    battle.log = log;
    battle.orders = {};
    if (!livingFoes(battle).length) {
      if (encounter.food) {
        data.view = "victory";
        if (!encounter.nonlethal) storage.set(`${saveKey}-captures`, {
          ...captureRecord(), [data.hunt === "training" ? "boar" : data.hunt]: true
        });
      } else awardExperience();
    } else if (!living(battle).length) {
      data.view = "defeat";
    } else {
      battle.round++;
      battle.actor = living(battle)[0];
    }
    save();
    void displayRound(before, events, log);
  }

  function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  async function displayRound(before, events, log) {
    if (!events.length || typeof document.createElement !== "function") {
      show({top: data.view !== "battle", message: log.join(" ")});
      return;
    }
    playback = before;
    render();
    try {
      for (const event of events) {
        if (playback !== before || screen !== "story") return;
        if (event.infinite) {
          app.querySelector(".story-game .scene")?.classList.add("infinite-impact");
          await delay(390);
          if (playback !== before || screen !== "story") return;
        }
        const card = app.querySelector(`[data-combat-unit="${event.id}"]`);
        const popup = document.createElement("span");
        if (card) {
          popup.className = `damage-popup ${event.side === "ally" ? "received" : ""}`;
          popup.textContent = event.damage;
          popup.style.setProperty("--drift", `${(event.index % 5 - 2) * 11}px`);
          popup.setAttribute("aria-hidden", "true");
          card.append(popup);
          setTimeout(() => popup.remove(), 700);
          const value = card.querySelector("[data-unit-hp]");
          const bar = card.querySelector("[data-hp-fill]");
          if (value) value.textContent = event.hp;
          if (bar) bar.style.width = `${event.hp / Number(bar.dataset.hpFill) * 100}%`;
        }
        if (event.hits < 12 || event.index % 4 === 0) playEffect(event.side === "ally" ? "enemy-hit" : "hit");
        const spacing = event.hits >= 30 ? 45 : event.hits >= 10 ? 75 : 135;
        await delay(event.index + 1 === event.hits ? 195 : spacing);
      }
      await delay(515);
    } finally {
      if (playback === before) {
        playback = null;
        if (screen === "story") show({top: data.view !== "battle", message: log.join(" ")});
      }
    }
  }

  function awardExperience() {
    const encounter = enemies[data.hunt];
    const entries = data.battle.team.map(id => {
      const before = data.levels[id];
      const capacityBefore = maxCalories(id, data);
      data.xp[id] += encounter.xp;
      while (data.xp[id] >= stats(id).nextLevelXp) {
        data.xp[id] -= stats(id).nextLevelXp;
        data.levels[id]++;
      }
      return {id, before, capacityBefore};
    });
    const special = adaptations[encounter.adaptation];
    let adapted = null;
    if (special && !data.flags[encounter.adaptation]) {
      data.flags[encounter.adaptation] = true;
      adapted = special;
    }
    data.reward = {xp: encounter.xp, entries, adapted};
    data.view = "growth";
  }

  function eat() {
    if (playback || data.view !== "victory" || !enemies[data.hunt].food) return;
    awardExperience();
    playEffect("light");
    show({message: `料理を食べて、参加メンバーが経験値を${data.reward.xp}獲得した。`});
  }

  function progress() {
    if (data.view !== "growth") return;
    enterNode(enemies[data.hunt].returnTo ?? data.node);
    data.view = "story";
    show();
  }

  const castCards = {
    toriko: {name: "トリコ", image: "assets/toriko-portrait.webp"},
    komatsu: {name: "小松", image: "assets/komatsu-portrait.webp"}
  };

  function portrait(id) {
    const image = castCards[id]?.image;
    return image ? `<img class="story-portrait" src="${image}" alt="" loading="lazy">` : "";
  }

  function box({chapter, title, location, image, tag, panel, alternate, extra = "", opponent, monster}) {
    const motion = "";
    return `<section class="game story-game">
      <header class="phase-head"><div><p class="kicker">${chapter}</p><h1 tabindex="-1">${title}</h1></div></header>
      <div class="layout">
        <div class="visual">
          <div class="scene" data-effects="${motion}">
            <div class="scene-art" style="background-image:url('assets/${image}.webp')" aria-hidden="true"></div>
            ${opponent ? `<div class="story-foe">${portrait(opponent)}</div>` : ""}
            ${monster ? `<div class="story-foe"><img class="story-monster" src="assets/${monster}.webp" alt=""></div>` : ""}
            <div class="scene-top"><span class="tag gold">${tag}</span>${extra ? `<span class="tag">${extra}</span>` : ""}</div>
            <div class="scene-bottom"><p class="scene-caption">${location}</p></div>
          </div>
          ${alternate ?? ""}
        </div>
        <section class="console" aria-label="行動と情報">${panel}</section>
      </div>
    </section>`;
  }

  function narrative() {
    const node = nodes[data.node];
    return box({chapter: node.chapter, title: node.title, location: node.place, image: node.image, tag: "物語",
      panel: `<div class="console-main">
        <p class="story-prose">${node.text}</p>
        ${node.cast?.length ? `<div class="story-cast">${node.cast.map(id => `<div>${portrait(id)}<span>${castCards[id].name}</span></div>`).join("")}</div>` : ""}
        <div class="story-quote"><strong>${node.speech[0]}</strong><p>${node.speech[1]}</p></div>
        ${node.options.length ? `<div class="actions">
          ${node.options.map(([id, name, hint]) => actionButton(id, name, hint, {kind: "story-choice", prominent: true})).join("")}
        </div>` : '<div class="result-actions"><button class="btn primary" data-do="home">タイトルへ</button></div>'}
        ${node.side?.length ? `<div class="cook-options">
          <h3>寄り道</h3>
          <div class="actions">${node.side.map(id => actionButton(id, ...sideFights[id], {kind: "story-choice"})).join("")}</div>
        </div>` : ""}
      </div>`});
  }

  function party() {
    const enemy = enemies[data.hunt];
    const explanation = {
      track: "足跡を調べたので、筋読みが効いた状態で戦闘が始まる。",
      bank: "泥の跡から、獣の体重がかかる場所を先に読めた。",
      rush: "先に間合いを詰めたので、獣の初手が変わる。",
      shore: "浅瀬に移った。最初の噛みつきを封じた状態で戦闘が始まる。"
    }[data.bonus] ?? (enemy.food ? "勝って食べると、戦った仲間が経験値を得る。" : "トリコは手加減して相手をしてくれる。勝利で経験値を得る。");
    return box({chapter: nodes[data.node].chapter, title: "パーティー編成", location: enemy.place, image: enemy.image, tag: enemy.level, opponent: enemy.opponent, monster: enemy.art,
      panel: `<div class="console-main">
        <h2 class="console-heading">${enemy.name}に挑む</h2>
        <p class="console-description">${explanation}</p>
        <div class="story-party-count">参加メンバー <b>${data.party.length} / ${limit}</b></div>
        <div class="story-members">
          ${eligibleMembers().map(id => {
            const char = stats(id);
            const selected = data.party.includes(id);
            return `<button data-do="story-member" data-key="${id}" aria-pressed="${selected}" class="story-member">
              ${portrait(id)}<span><strong>${char.name}</strong><small>Lv.${char.level} ・ HP ${char.hp} ・ カロリー ${char.capacity}</small><small>経験値 ${data.xp[id]}/${char.nextLevelXp}</small></span>
              <span class="member-state">${selected ? "参加" : "控え"}</span></button>`;
          }).join("")}
        </div>
        <div class="result-actions"><button class="btn primary" data-do="story-fight">戦闘開始</button></div>
      </div>`});
  }

  function calorieMeter(unit, capacity) {
    const segments = Array.from({length: capacity}, (_, i) =>
      `<i${i < unit.calories ? ' class="filled"' : ""}></i>`).join("");
    return `<small>カロリー ${unit.calories}/${capacity}</small><span class="calorie-meter" aria-hidden="true">${segments}</span>`;
  }

  function health(hp, max) {
    return `<span class="unit-health"><small>HP <b data-unit-hp>${hp}</b>/${max}</small>
      <span class="meter-track" aria-hidden="true"><span class="meter-fill" data-hp-fill="${max}" style="width:${hp / max * 100}%"></span></span></span>`;
  }

  function shownHp(id, finalHp) {
    return playback?.hp[id] ?? finalHp;
  }

  function enemyCards(battle) {
    return `<div class="story-enemy-grid" aria-label="敵">${battle.foes.map((foe, index) => {
      const enemy = enemies[foe.kind];
      const hp = shownHp(foe.id, foe.hp);
      const signal = playback ? playback.intents[foe.id] : hp ? intent(foe, battle, index) : null;
      const selected = targeting?.selected.indexOf(foe.id) ?? -1;
      const pickable = targeting?.allowed.includes(foe.id);
      const badges = `<span class="enemy-level">${enemy.level}${selected >= 0 ? ` · ${selected + 1}番目` : ""}</span>`;
      return `<button class="story-enemy-card${pickable ? ' pickable' : ''}${selected >= 0 ? ' picked' : ''}" data-combat-unit="${foe.id}"
        data-do="story-target" data-key="${foe.id}" aria-pressed="${selected >= 0}" ${pickable ? "" : "disabled"}>
        ${battle.foes.length > 1 && enemy.art ? `<img class="foe-thumbnail" src="assets/${enemy.art}.webp" alt="">` : ""}
        <strong>${foeName(foe, battle)}</strong>${badges}${health(hp, enemy.hp)}
        <small class="enemy-card-status">${hp ? (foe.marked ? "筋読み中" : signal?.name ?? "") : "戦闘不能"}</small>
      </button>`;
    }).join("")}</div>`;
  }

  function allyCards(battle) {
    return `<div class="story-turn-party">${battle.team.map(id => {
      const char = stats(id), unit = battle.units[id], hp = shownHp(id, unit.hp), ordered = battle.orders[id];
      const active = battle.actor === id && !playback;
      return `<button class="story-turn-card${active ? " active" : ""}" data-do="story-actor" data-key="${id}"
        data-combat-unit="${id}" ${!hp || ordered || playback ? "disabled" : ""} aria-pressed="${active}">
        <span class="turn-identity">${portrait(id)}${char.name} <small>Lv.${char.level}</small></span>
        ${health(hp, char.hp)}${calorieMeter(unit, char.capacity)}
        <small>${!hp ? "戦闘不能" : ordered ? `選択済み · ${moves[ordered.move].name}` : active ? "行動を選択中" : "行動待ち"}</small>
      </button>`;
    }).join("")}</div>`;
  }

  function actionGrid(battle) {
    const actor = battle.actor;
    const list = availableMoves(actor);
    const button = key => {
      const move = moves[key];
      let detail = key === "nail-5" && !needsCharge(key) ? "５発の衝撃を重ねる。" : move.detail;
      if (key === "ration" && !battle.ration) detail = "携帯食を使い切った。";
      if (needsCharge(key) && !battle.units[actor].charged) detail = "先に力を溜める。";
      return actionButton(key, move.name, `${detail}${move.cost ? ` 消費${move.cost}` : ""}`,
        {kind: "story-command", disabled: !!playback || !canCommand(actor, key), prominent: targeting?.move === key});
    };
    return `<div class="actions two" id="story-actions">${list.map(button).join("")}</div>`;
  }

  function battlePanel() {
    const battle = data.battle;
    const encounter = enemies[data.hunt];
    const primary = battle.foes.find(foe => shownHp(foe.id, foe.hp) > 0) ?? battle.foes[0];
    const current = playback ? playback.intents[primary.id] : intent(primary, battle, battle.foes.indexOf(primary));
    const hints = current?.damage && current.target ? `${foeName(primary)}の狙いは${fighters[current.target].name}` : foeName(primary);
    const headline = playback ? "行動中" : targeting ?
      `${moves[targeting.move].name} · 対象を${targeting.count - targeting.selected.length}体選ぶ` : hints;
    const chapter = nodes[data.node].chapter;
    return box({chapter, title: encounter.name, location: encounter.place, image: encounter.image,
      tag: encounter.level, extra: `第${playback?.round ?? battle.round}ラウンド`, opponent: encounter.opponent,
      monster: encounter.art ?? enemies[primary.kind].art,
      alternate: `<details id="journal" class="note-panel"><summary>戦闘の記録</summary><ol class="event-list">${battle.log.map(line => `<li>${html(line)}</li>`).join("")}</ol></details>`,
      panel: `<div class="console-main battle-console">
          <div class="battle-signal${primary.marked ? " is-reading" : ""}">
            <strong>${headline}</strong>
            <p>${targeting ? "狙う相手をタップ。複数なら選んだ順に攻撃する。" : current?.hint ?? ""}</p>
          </div>
          ${enemyCards(battle)}
          ${allyCards(battle)}
          <p class="battle-feedback">${playback ? "素早さ順に行動している。" : html(battle.log.at(-1))}</p>
          ${actionGrid(battle)}
        </div>`});
  }

  function aftermath() {
    const encounter = enemies[data.hunt];
    const victory = data.view === "victory", growth = data.view === "growth";
    const reward = data.reward;
    const leveled = growth && reward.entries.some(({id, before}) => data.levels[id] > before);
    const headline = victory ? "勝利" : growth ? (leveled ? "レベルアップ" : "経験値獲得") : "撤退";
    let text = "安全な場所に退いた。同じ編成で再戦するか、編成を変えられる。";
    if (victory) {
      const description = encounter.nonlethal ? "群れが樹から退いた。" :
        data.hunt === "devil" ? "デビル大蛇を退け、砂浜でココと小松がフグ鯨を用意した。" : `${encounter.name}に勝利した。`;
      text = `${description}${encounter.food}を食べると戦った仲間に経験値＋${encounter.xp}。`;
    } else if (growth) {
      text = encounter.food ? `${encounter.food}を分け合った。` : "トリコとの組手に勝利した。";
    }
    return box({chapter: nodes[data.node].chapter, title: headline, location: encounter.place,
      image: (growth && encounter.foodImage) || (victory ? "scene-2" : encounter.image), opponent: encounter.opponent,
      tag: growth && reward.xp !== null ? `経験値＋${reward.xp}` : headline,
      panel: `<div class="console-main">
        <p class="story-prose">${text}</p>
        ${growth && reward.adapted ? `<p class="record">${reward.adapted.food}が${fighters[reward.adapted.id].name}に適合。最大カロリー＋${reward.adapted.bonus}${data.hunt === "devil" ? "、つなぎ打ちを習得" : ""}。</p>` : ""}
        ${growth ? `<dl class="story-growth">${reward.entries.map(({id, before, capacityBefore}) => {
          const current = stats(id);
          const capacity = capacityBefore !== undefined && capacityBefore !== current.capacity ? `${capacityBefore} → ${current.capacity}` : current.capacity;
          const learned = id === "pupil" ? unlocked(id).filter(move => pupilUnlocks[move].level > before && pupilUnlocks[move].level <= current.level) : [];
          return `<div><dt>${fighters[id].name}</dt><dd>${before < current.level ? `Lv.${before} → Lv.${current.level}` : `Lv.${current.level}`}</dd>
            <small>経験値 ${data.xp[id]}/${current.nextLevelXp}</small><small>最大カロリー ${capacity}</small>
            ${learned.length ? `<small class="learned">${learned.map(move => moves[move].name).join("・")}を習得</small>` : ""}</div>`;
        }).join("")}</dl>` : ""}
        <div class="result-actions">${victory ? '<button class="btn primary" data-do="story-eat">料理を食べる</button>' :
          growth ? `<button class="btn primary" data-do="story-progress">${encounter.returnTo ? "物語を進める" : "寄り道を終える"}</button>` :
          '<button class="btn primary" data-do="story-fight">再戦する</button><button class="btn" data-do="story-reform">編成を変える</button>'}</div>
      </div>`});
  }

  function view() {
    if (playback || data.view === "battle") return battlePanel();
    if (data.view === "story") return narrative();
    if (data.view === "party") return party();
    return aftermath();
  }

  function events(kind, key) {
    if (kind === "story-open") { open(); return; }
    if (screen !== "story" || playback) return;
    if (kind === "story-choice") story(key);
    if (kind === "story-member") toggleMember(key);
    if (kind === "story-fight") startFight();
    if (kind === "story-actor") selectActor(key);
    if (kind === "story-command") command(key);
    if (kind === "story-target") pickTarget(key);
    if (kind === "story-eat") eat();
    if (kind === "story-progress") progress();
    if (kind === "story-reform" && data.view === "defeat") { data.view = "party"; show(); }
  }

  return {
    hasSave: () => !!getSave(), render: view, events,
    rainy: () => ["party", "battle"].includes(data.view) || data.node === "opening",
    inputLock: () => lockUntil - performance.now()
  };
})();
