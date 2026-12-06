const G=(function core(){
 const foods={boar:{n:"岩殻肉",xp:65,price:65,desc:"脂の香りが強く、噛むほどに赤身の甘みが広がる。"},frog:{n:"ヘビガエルの肉",xp:25,price:18,desc:"淡白で弾力があり、焼くと香ばしい。"},tiger:{n:"バロンタイガーの肉",xp:50,price:55,desc:"繊維が太く、濃厚な肉汁があふれる。"},snake:{n:"沼蛇の肉",xp:90,price:75,desc:"白く締まった身は、火を通すとほろりと崩れる。"},herb:{n:"蜜香草",xp:45,price:30,desc:"青い葉から蜜のような香りが立ち、後味は爽やか。"},rare:{n:"灼蜜根",xp:180,price:180,desc:"赤褐色の根。外は硬いが加熱すると柔らかくなり、辛味のあとに濃い甘みが残る。",compatible:{basil:{atk:.12,cal:.15}}},garara:{n:"ガララワニの肉",xp:250,price:550,desc:"厚い肉から芳醇な脂が溶け、力強い旨味が長く残る。"},ration:{n:"携帯食",xp:8,price:12,desc:"干し肉と穀物を固めた保存食。"}};
 const yields={frog:[1,2],tiger:[3,5],boar:[3,5],snake:[4,6],garara:[10,15]};
 const repeatYields={boar:[1,2],garara:[3,5]};
 const recipes={herbFrog:{n:"ヘビガエルの香草焼き",ingredients:{frog:1,herb:1},factor:1.3,desc:"香草の香りをまとった香ばしい焼き肉。"},mushroomTiger:{n:"バロンタイガーの香茸ステーキ",ingredients:{tiger:1,spice:1},factor:1.4,desc:"濃厚な肉汁と霜香茸の香りを生かした一皿。"},snakeSoup:{n:"沼蛇の濃厚骨スープ",ingredients:{snake:1,broth:1},factor:1.3,desc:"白身肉と岩殻骨の旨味を煮出したスープ。"},gararaRoast:{n:"ガララワニの豪快ロースト",ingredients:{garara:1,herb:1,spice:1},factor:1.5,desc:"芳醇なワニ肉を香草と茸で仕上げた特別な料理。"}};
 const slots=["前菜","スープ","魚料理","肉料理","主菜","サラダ","デザート","ドリンク"];
 Object.assign(foods,{
 broth:{n:"岩殻骨のスープ",xp:60,price:44,desc:"澄んだ琥珀色。骨の旨味と香ばしさが溶け込む。"},
 fish:{n:"銀鱗小魚",xp:48,price:32,desc:"銀色の皮はぱりっと焼け、身は柔らかく上品な甘み。"},
 fruit:{n:"蜜露ベリー",xp:55,price:38,desc:"薄い皮が弾けると、甘酸っぱい果汁があふれる。"},
 water:{n:"清涼樹液",xp:30,price:25,desc:"透明な樹液。ほのかな甘みと清涼感が残る。"},
 spice:{n:"霜香茸",xp:170,price:150,desc:"白い傘に霜のような結晶。焼くと香りが濃くなり、歯切れがよい。",compatible:{basil:{hp:.1,spd:.08},toriko:{atk:.08}}},
 amber:{n:"琥珀実",xp:200,price:175,desc:"琥珀色の果肉は粘りが強く、熟した香りが鼻へ抜ける。",compatible:{toriko:{cal:.12,hp:.08}}}
 });
 const courseData={herb:{slot:"サラダ",bonus:{hp:.05}},broth:{slot:"スープ",bonus:{cal:.06}},fish:{slot:"魚料理",bonus:{def:.06}},boar:{slot:"肉料理",bonus:{atk:.05}},tiger:{slot:"肉料理",bonus:{atk:.07}},snake:{slot:"前菜",bonus:{spd:.05}},frog:{slot:"前菜",bonus:{spd:.03}},garara:{slot:"主菜",bonus:{hp:.06,atk:.06,def:.06,spd:.06,cal:.06}},fruit:{slot:"デザート",bonus:{heal:.03}},water:{slot:"ドリンク",bonus:{refuel:.03}},rare:{slot:"前菜",bonus:{spd:.09,discount:.05}},spice:{slot:"サラダ",bonus:{hp:.09}},amber:{slot:"デザート",bonus:{heal:.06}}};
 const enemies={
 boar:{n:"岩殻イノシシ",cl:4,hp:230,atk:16,def:7,spd:12,xp:75,food:"boar",ai:[["突進",1.2,60],["牙の払い",.95,40]]},
 frog:{n:"ヘビガエル",cl:1,hp:26,atk:6,def:2,spd:8,xp:18,food:"frog",ai:[["跳びつき",1,65],["噛みつき",.85,35]]},
 tiger:{n:"バロンタイガー",cl:3,hp:105,atk:21,def:5,spd:20,xp:40,food:"tiger",ai:[["爪",1,50],["噛みつき",1.1,35],["飛びかかり",1.35,15]]},
 snake:{n:"沼蛇",cl:5,hp:180,atk:32,def:8,spd:16,xp:75,food:"snake",ai:[["噛みつき",1,50],["締めつけ",1.25,30],["尾の払い",.7,20,"all"]]},
 garara:{n:"ガララワニ",cl:8,hp:3300,atk:108,def:24,spd:38,xp:430,food:"garara",ai:[["噛みつき",1,55],["尾のなぎ払い",.75,25,"all"],["強い噛みつき",1.45,20]]}
 };
 const actors={basil:{n:"バジル",base:[105,19,4,12,75],growth:[15,4,1,2,2]},toriko:{n:"トリコ",base:[185,48,11,19,150],growth:[22,6,1.5,1.5,3]}};
 const skills={attack:{n:"通常攻撃",cost:1,m:1,h:1},guard:{n:"防御",cost:0},eat:{n:"携帯食",cost:0},heat:{n:"灼拳",cost:8,m:1.6,h:1},kick:{n:"炎脚",cost:15,m:2.15,h:1},fork:{n:"フォーク",cost:12,m:1.5,h:1},knife:{n:"ナイフ",cost:14,m:1.7,h:1}};
 const ranks={
 heat:[{id:"heat",lv:1,ch:1,m:1.6,cost:8},{id:"heat2",lv:18,ch:2,m:1.85,cost:11},{id:"heat3",lv:35,ch:3,m:2.1,cost:14}],
 kick:[{id:"kick",lv:12,ch:2,m:2.15,cost:15},{id:"kick2",lv:30,ch:3,m:2.45,cost:20}],
 fork:[{id:"fork",lv:1,ch:1,m:1.5,cost:12},{id:"fork2",lv:28,ch:2,m:1.7,cost:16}],
 knife:[{id:"knife",lv:1,ch:1,m:1.7,cost:14},{id:"knife2",lv:30,ch:2,m:1.95,cost:18}],
 nail:[{id:"nail3",lv:1,ch:4,m:.8,cost:25,h:3,n:"3連釘パンチ"},{id:"nail5",lv:1,ch:5,m:.85,cost:40,h:5,n:"5連釘パンチ"}]
 };
 const family={basil:["heat","kick"],toriko:["fork","knife","nail"]};
 const descriptions={heat:"拳を赤熱させて打ち込む。",kick:"脚に熱を集中した強烈な蹴り。",fork:"指をフォークの形にして突く。",knife:"手刀で切り裂く。",nail:"同じ箇所に高速打撃を重ねる。"};
 for(const [f,rs] of Object.entries(ranks))rs.forEach((x,i)=>{skills[x.id]={...skills[f],...x,n:x.n||skills[f].n+(i?"・"+(i+1)+"段階":""),h:x.h||1,family:f,rank:i+1,desc:descriptions[f]}});
 // Stages are arrays of data, independent of the generic encounter generator.
 const stages={intro:{n:"始まりの町近郊・杉の谷",steps:4,pool:[["frog",100]],gather:"herb",rare:"rare",boss:"boar",recommended:10},baron1:{n:"バロン諸島・鬼の口から湿地",steps:4,pool:[["frog",55],["tiger",20],["snake",25]],gather:"herb",rare:"rare",next:"baron2",event:"巨大な足跡を発見。普段は奥にいる猛獣が湿地まで追いやられている。",recommended:18},baron2:{n:"バロン諸島・ババリア島奥地",steps:6,pool:[["frog",35],["tiger",40],["snake",25]],gather:"herb",rare:"rare",boss:"garara",recommended:25}};
 const copy=o=>JSON.parse(JSON.stringify(o));
 const need=l=>Math.floor(2.5*Math.floor(40+7*(l-1)+.25*(l-1)**2));
 const rnd=(n,r=Math.random)=>Math.floor(r()*n);
 const weighted=(a,r=Math.random)=>{let q=r()*a.reduce((v,x)=>v+x[1],0);for(const x of a){q-=x[1];if(q<0)return x[0]}return a[a.length-1][0]};
 function courseBonus(a){const out={};for(const id of Object.values(a.course||{})){const entry=courseData[id];if(!entry)continue;const resonance=a.adapted.includes(id)?1.5:1;for(const [k,v] of Object.entries(entry.bonus))out[k]=(out[k]||0)+v*resonance}return out}
 function stats(a){const d=actors[a.id],b=courseBonus(a),stage=a.growthStage||0;return Object.fromEntries(["hp","atk","def","spd","cal"].map((k,i)=>[k,Math.floor((d.base[i]+(a.lv-1)*d.growth[i]*(1+stage*.25))*(1+(a.bonus[k]||0)+(b[k]||0)))]))}
 function cost(a,k){return Math.max(0,Math.ceil(skills[k].cost*(1-Math.min(.3,courseBonus(a).discount||0))))}
 function learned(s,a,f){return (ranks[f]||[]).filter(k=>s.chapter>=k.ch&&a.lv>=k.lv).map(k=>k.id)}
 function sync(s,a){a.selected??={};a.known??={};for(const f of family[a.id]||[]){const list=learned(s,a,f);if(!list.length)continue;const latest=list[list.length-1];if(a.known[f]!==latest||!list.includes(a.selected[f])){if(a.known[f]&&a.known[f]!==latest)log(s,actors[a.id].n+"："+skills[latest].n+"を習得");a.known[f]=latest;a.selected[f]=latest}}}
 function selectRank(s,a,f,id){if(s.phase!=="town"||!learned(s,a,f).includes(id))return false;sync(s,a);a.selected[f]=id;return true}
 function setCourse(s,a,slot,id){if(s.phase!=="town"||!slots.includes(slot)||a.id!=="basil"||id&&(!a.eaten[id]||courseData[id]?.slot!==slot))return false;const old=stats(a);a.course??={};if(id)a.course[slot]=id;else delete a.course[slot];const st=stats(a);if(a.hp>0)a.hp=Math.max(1,Math.min(st.hp,a.hp+st.hp-old.hp));if(a.cal>0)a.cal=Math.max(1,Math.min(st.cal,a.cal+st.cal-old.cal));return true}
 function migrate(s){s.flags??={};if(!s.dialogue||!DIALOGUE[s.dialogue.id]||!Number.isInteger(s.dialogue.line)||s.dialogue.line<0||s.dialogue.line>=DIALOGUE[s.dialogue.id].lines.length)s.dialogue=null;s.course??={};for(const a of s.party){a.course??={};a.selected??={};a.known??={};a.growthStage??=0;sync(s,a)}if(s.battle){s.battle.auto??={};for(const e of s.battle.foes){e.history??=[];if(e.id==="boar"&&!e.foodBalance){e.hp=e.hp>0?Math.max(1,Math.min(230,Math.ceil(e.hp*230/350))):0;e.foodBalance=true}if(e.id==="snake"&&e.hpVersion!==2){e.hp=e.hp>0?Math.min(enemies.snake.hp,Math.ceil(e.hp*enemies.snake.hp/50)):0;e.hpVersion=2}}for(const a of s.party){const o=s.battle.orders[a.id];if(o&&!available(s,a).includes(o.skill))delete s.battle.orders[a.id]}}if(s.checkpoint)migrate(s.checkpoint);return s}
 function unlockAuto(s,id){s.flags??={};s.flags["auto_"+id]=true}
 function unlockGrowth(s,a,stage){growth(a,()=>{a.growthStage=Math.max(a.growthStage||0,stage)});sync(s,a)}
 function join(s,id,level,previous=null,absenceXp=0){if(s.party.length>=4||s.party.some(a=>a.id===id)||!actors[id])return false;const a=previous||actor(id,level);if(previous){xp(s,a,Math.floor(absenceXp*.5));growth(a,()=>{a.lv=Math.max(a.lv,level)})}s.party.push(a);sync(s,a);return true}

  function actor(id,lv=1){const a={id,lv,xp:0,hp:0,cal:0,eaten:{},bonus:{},adapted:[],course:{},selected:{},known:{},growthStage:0};const st=stats(a);a.hp=st.hp;a.cal=st.cal;return a}
 function fresh(){return {v:1,chapter:0,phase:"town",dialogue:null,party:[actor("basil")],bag:{ration:8},gold:100,stage:null,step:0,battle:null,checkpoint:null,log:["小松とトリコが出会う約1年前。バジルの美食屋としての冒険が始まる。"],quests:{active:false,done:0},seen:{},kills:{},course:{},flags:{},speed:1}}
 const log=(s,m)=>{s.log.push(m);if(s.log.length>80)s.log.shift()};
 function add(s,id,n=1){s.bag[id]=(s.bag[id]||0)+n}
 function growth(a,fn){const old=stats(a);fn();const now=stats(a);if(a.hp>0)a.hp+=now.hp-old.hp;if(a.cal>0)a.cal+=now.cal-old.cal}
 function xp(s,a,n){growth(a,()=>{a.xp+=n;while(a.xp>=need(a.lv)){a.xp-=need(a.lv);a.lv++;log(s,actors[a.id].n+" Lv."+a.lv)}});sync(s,a)}
 function harvest(id,previous=0,r=Math.random){const q=(previous>0&&repeatYields[id])||yields[id]||[1,1];return q[0]+Math.min(q[1]-q[0],Math.max(0,Math.floor(r()*(q[1]-q[0]+1))))}
 function components(id,cook=false){return cook?recipes[id]?.ingredients:foods[id]?{[id]:1}:null}
 function diners(s,ids){return s.party.filter(a=>ids.includes(a.id))}
 function maxMeals(s,id,ids,cook=false){const parts=components(id,cook),n=diners(s,ids).length;if(!parts||!n||cook&&(s.chapter<2||s.phase!=="town"))return 0;return Math.max(0,Math.min(...Object.entries(parts).map(([k,v])=>Math.floor((s.bag[k]||0)/(v*n)))))}
 function mealXp(a,id,n=1,cook=false){const parts=components(id,cook);if(!parts||n<=0)return 0;return Math.floor(Object.entries(parts).reduce((sum,[k,v])=>sum+foods[k].xp*(n*v+(a.eaten[k]?0:Math.min(1,n*v))),0)*(cook?recipes[id].factor:1)+1e-9)}
 function taste(s,a,id,n){if(n<=0)return;const f=foods[id],first=!a.eaten[id];s.seen[id]=true;a.eaten[id]=(a.eaten[id]||0)+n;if(first){log(s,actors[a.id].n+"：初めての"+f.n+"。"+f.desc);const b=f.compatible?.[a.id];if(b){growth(a,()=>{for(const k in b)a.bonus[k]=(a.bonus[k]||0)+b[k];a.adapted.push(id)});log(s,"グルメ細胞が進化！ "+actors[a.id].n)}}}
 function feed(s,a,id,n=1,cook=false,rec=false){const before={lv:a.lv,hp:a.hp,cal:a.cal,xp:a.xp},first=Object.keys(components(id,cook)).filter(k=>!a.eaten[k]),adapted=a.adapted.slice(),exp=mealXp(a,id,n,cook);xp(s,a,exp);for(const [k,v] of Object.entries(components(id,cook)))taste(s,a,k,n*v);let hp=0,cal=0;if(rec&&a.hp>0&&a.cal>0){const st=stats(a),oldHp=a.hp,oldCal=a.cal;a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*.18*n));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*.2*n));hp=a.hp-oldHp;cal=a.cal-oldCal}return {id:a.id,before,lv:a.lv,xp:a.xp,need:need(a.lv),exp,hp,cal,first,adapted:a.adapted.filter(k=>!adapted.includes(k))}}
 function eatMeals(s,id,ids,n=1,cook=false){if(!["town","explore"].includes(s.phase)||!Array.isArray(ids)||!Number.isSafeInteger(n)||n<1||n>maxMeals(s,id,ids,cook))return null;const a=diners(s,ids),parts=components(id,cook);for(const [k,v] of Object.entries(parts))s.bag[k]-=v*n*a.length;if(cook){s.cooked??={};s.cooked[id]=(s.cooked[id]||0)+n*a.length}const results=a.map(p=>feed(s,p,id,n,cook,true));log(s,(cook?recipes[id].n:foods[id].n)+"を"+a.length+"人で"+n+"食ずつ食べた。");return {id,n,cook,results}}
 function meal(s,id,rec=false){return s.party.map(a=>feed(s,a,id,1,false,rec))}
 function recover(s){for(const a of s.party){const st=stats(a),ko=a.hp<=0||a.cal<=0,b=courseBonus(a),h=Math.ceil(st.hp*(.1+(b.heal||0))),cal=Math.ceil(st.cal*(.1+(b.refuel||0)));a.hp=ko?Math.ceil(st.hp*.1):Math.min(st.hp,a.hp+h);a.cal=ko?Math.ceil(st.cal*.1):Math.min(st.cal,a.cal+cal)}}
 function fullRecover(s){for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal}log(s,"町で休息。全員のHP・カロリーが全回復した。")}
 function snapshot(s){const p=copy(s);p.checkpoint=null;p.battle=null;p.dialogue=null;return p}
 function enter(s,id,story){if(s.dialogue)return;s.checkpoint=snapshot(s);s.stage=id;s.step=0;s.story=story;s.phase="explore";log(s,stages[id].n+"へ出発")}
 function encounter(stage,r=Math.random){const count=1+rnd(3,r);return Array.from({length:count},()=>weighted(stages[stage].pool,r))}
 function battle(s,ids,boss=false){s.phase="battle";s.battle={boss,round:1,foes:ids.map((id,i)=>({id,key:i,hp:enemies[id].hp,history:[],hpVersion:2,foodBalance:true})),orders:{},auto:{}};log(s,ids.map(id=>enemies[id].n).join("、")+" が現れた！")}
 function forward(s,r=Math.random){if(s.phase!=="explore"||s.dialogue)return;const st=stages[s.stage];if(s.story&&s.chapter===2){if(s.stage==="baron1"&&s.step>=1&&!seenDialogue(s,"trouble")){openDialogue(s,"trouble");return}if(s.stage==="baron1"&&s.step>=2&&!seenDialogue(s,"leech")){openDialogue(s,"leech");return}if(s.stage==="baron2"&&!seenDialogue(s,"camp")){openDialogue(s,"camp");return}}if(s.step>=st.steps){if(st.boss){const scene=s.story&&s.chapter===0&&s.stage==="intro"?"boar":s.story&&s.chapter===2&&s.stage==="baron2"?"garara":null;if(scene&&!seenDialogue(s,scene)){openDialogue(s,scene);return}battle(s,[st.boss],true);return}if(st.next){log(s,st.event);s.stage=st.next;s.step=0;return}}s.step++;const p=r();if(p<.65)battle(s,encounter(s.stage,r));else if(p<.84){const f=weighted([["herb",35],["fish",20],["fruit",20],["water",15],["broth",10]],r);add(s,f,2);s.seen[f]=true;log(s,foods[f].n+"を2個入手")}else if(p<.91){const f=weighted([["rare",40],["spice",35],["amber",25]],r);add(s,f);s.seen[f]=true;log(s,"希少食材 "+foods[f].n+" を発見！")}else log(s,"周囲を警戒しながら先へ進んだ。")}
 const alive=a=>a.hp>0&&a.cal>0;
 const damage=(atk,m,def,guard=false,r=Math.random)=>Math.max(1,Math.round((atk*m-def)*(.95+.1*r())*(guard?.5:1)));
 function available(s,a){sync(s,a);return ["attack","guard","eat",...(family[a.id]||[]).filter(f=>learned(s,a,f).length).map(f=>a.selected[f])]}
 function auto(s,a){if(a.cal>0||a.hp<=0)return;const b=s.battle;b.auto??={};if(s.flags?.["auto_"+a.id]&&!b.auto[a.id]){a.cal=stats(a).cal;b.auto[a.id]={end:b.round+4,used:true};log(s,actors[a.id].n+"：オートファジー発動！ 残り5ラウンド（HP回復なし）")}else log(s,actors[a.id].n+"はカロリー切れで戦闘不能")}
 function combo(s,plan){const a=plan.find(p=>p.a.id==="basil"&&skills[p.o.skill]?.family==="heat"),b=plan.find(p=>p.a.id==="toriko"&&skills[p.o.skill]?.family==="nail");return a&&b?{name:"灼熱釘パンチ",ids:[a.a.id,b.a.id],factor:1.25}:null}
 function enemyChoice(s,e,r){const d=enemies[e.id],living=s.party.filter(alive);let moves=d.ai.map(z=>[z,z[2]]);if(e.id==="garara"&&e.hp<d.hp*.35)moves=moves.map(([z,w])=>[z,z[0]==="強い噛みつき"?w*2:w]);if(e.id==="snake"&&living.length===1)moves=moves.filter(([z])=>z[3]!=="all");if(e.id==="boar"&&e.charge){e.charge=false;return {move:["岩殻突進",1.65,1],targets:[living[rnd(living.length,r)]]}}if(e.id==="boar"&&e.hp<d.hp*.55&&!e.history.includes("溜め")&&r()<.25){e.charge=true;e.history.push("溜め");return {charge:true}}
 const move=weighted(moves,r);e.history.push(move[0]);let target=living[rnd(living.length,r)];if(e.id==="tiger"&&living.length>1&&r()<.55)target=living.slice().sort((a,b)=>a.hp/stats(a).hp-b.hp/stats(b).hp)[0];return {move,targets:move[3]==="all"?living:[target]}}

  function win(s,r=Math.random){const b=s.battle;const total=b.foes.reduce((v,e)=>v+enemies[e.id].xp,0);for(const a of s.party)xp(s,a,total);const quantities={};for(const e of b.foes){const previous=s.kills[e.id]||0;s.kills[e.id]=previous+1;const f=enemies[e.id].food;if(f){const n=harvest(e.id,previous,r);quantities[f]=(quantities[f]||0)+n}}for(const [f,n] of Object.entries(quantities)){const consumed=Math.min(n,s.party.length),portion=consumed/s.party.length;for(const a of s.party)feed(s,a,f,portion);const left=n-consumed;if(left)add(s,f,left);log(s,foods[f].n+" "+n+"個獲得／食事 "+consumed+"個／持ち帰り "+left+"個")}recover(s);log(s,"勝利！ 戦闘EXP "+total+"／食事・小休憩でHPとカロリー回復（基本10%）");s.battle=null;
 if(b.boss){const intro=s.story&&s.stage==="intro"&&s.chapter===0,garara=s.story&&s.stage==="baron2"&&s.chapter===2;s.phase="town";s.stage=null;s.checkpoint=null;if(intro){openDialogue(s,"meetToriko")}else if(garara){openDialogue(s,"feast")}else fullRecover(s)}else s.phase="explore"}

 function resolve(s,r=Math.random){const b=s.battle;if(!b||s.phase!=="battle"||s.dialogue)return [];const active=s.party.filter(alive);if(!active.length||active.some(a=>!b.orders[a.id]))return [];const plan=active.map(a=>({a,o:b.orders[a.id]}));if(plan.some(({a,o})=>!available(s,a).includes(o.skill)||cost(a,o.skill)>a.cal))return [];
 const guards=new Set(plan.filter(p=>p.o.skill==="guard").map(p=>p.a.id));let stock=s.bag.ration||0;for(const p of plan)if(p.o.skill==="eat"&&--stock<0)return [];
 const actions=[...plan.map(p=>({type:"p",spd:stats(p.a).spd,...p})),...b.foes.filter(e=>e.hp>0).map(e=>({type:"e",spd:enemies[e.id].spd,e}))].sort((a,b)=>b.spd-a.spd);const pops=[],link=combo(s,plan),acted=new Set();
 function announce(label){pops.push({type:"action",label})}
 function status(a){pops.push({type:"status",side:"ally",key:a.id,hp:a.hp,cal:a.cal,maxHp:stats(a).hp,maxCal:stats(a).cal})}
 function hit(target,n,label,side,fx="hit"){target.hp=Math.max(0,target.hp-n);pops.push({type:"damage",side,key:side==="enemy"?target.key:target.id,n,fx,hp:target.hp,maxHp:side==="enemy"?enemies[target.id].hp:stats(target).hp});log(s,label+" "+n+"ダメージ")}
 const targetFor=o=>b.foes.find(t=>t.key===o.target&&t.hp>0)||b.foes.find(t=>t.hp>0);
 for(const x of actions){if(!s.party.some(alive)||!b.foes.some(e=>e.hp>0))break;if(x.type==="p"){const {a,o}=x;if(!alive(a))continue;const k=skills[o.skill];announce(actors[a.id].n+"の"+k.n);if(o.skill==="guard"){log(s,actors[a.id].n+"は防御");continue}if(o.skill==="eat"){s.bag.ration--;const st=stats(a);a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*.25));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*.35));log(s,actors[a.id].n+"は携帯食で回復");status(a);continue}
 a.cal-=cost(a,o.skill);status(a);const other=link?.ids.find(id=>id!==a.id),linked=link?.ids.includes(a.id)&&acted.has(other)&&s.party.some(p=>p.id===other&&alive(p));for(let i=0;i<k.h;i++){const e=targetFor(o);if(!e)break;hit(e,damage(stats(a).atk,k.m,enemies[e.id].def,false,r),actors[a.id].n+"の"+k.n+" → "+enemies[e.id].n,"enemy",k.family==="heat"||k.family==="kick"?"heat":k.family==="knife"?"slash":"hit")}
 acted.add(a.id);if(linked){const e=targetFor(o);if(e){const partner=s.party.find(p=>p.id===other);announce(link.name);hit(e,damage((stats(a).atk+stats(partner).atk)/2,link.factor,enemies[e.id].def,false,r),link.name,"enemy","heat")}}
 auto(s,a);status(a);
 }else{const e=x.e;if(e.hp<=0)continue;e.history??=[];const d=enemies[e.id],q=enemyChoice(s,e,r),en=d.n+(b.foes.length>1?" "+String.fromCharCode(65+e.key):"");if(q.charge){announce(en+"は力を溜めている！");log(s,d.n+"が力を溜めている！ 次のラウンドに大技の予兆。");continue}announce(en+"の"+q.move[0]);for(const a of q.targets)hit(a,damage(d.atk,q.move[1],stats(a).def,guards.has(a.id),r),d.n+"の"+q.move[0]+" → "+actors[a.id].n,"ally")}}
 // Victory on the last active round takes precedence over autophagy expiry.
 if(b.foes.some(e=>e.hp>0)){for(const a of s.party){const z=b.auto?.[a.id];if(z&&b.round>=z.end&&alive(a)){a.cal=0;log(s,actors[a.id].n+"：オートファジー終了、戦闘不能")}}}
 if(!s.party.some(alive)){const cp=s.checkpoint;if(cp){Object.assign(s,copy(cp));s.checkpoint=null;migrate(s);log(s,"全滅……出発時点へ戻った。");if(s.phase==="town")fullRecover(s)}else{Object.assign(s,fresh());log(s,"全滅……最初の町へ戻った。")}}else if(!b.foes.some(e=>e.hp>0))win(s,r);else{b.round++;b.orders={};if(s.story&&s.chapter===2&&s.stage==="baron2"&&b.boss&&b.round>=2&&!seenDialogue(s,"gararaLeech"))openDialogue(s,"gararaLeech")}return pops}

  function retreat(s){if(s.dialogue)return;if(s.phase==="battle"){if(s.battle.boss)return;s.battle=null;s.phase="explore";log(s,"逃走成功。報酬なし。消費したHP・カロリーは戻らない。")}else if(s.phase==="explore"){s.phase="town";s.stage=null;s.checkpoint=null;log(s,"町に帰還した。");fullRecover(s)}}
 function seenDialogue(s,id){return !!s.flags?.["dialogue_"+id]}
 function openDialogue(s,id){if(!DIALOGUE[id])return false;s.dialogue={id,line:0};return true}
 function dialogueNext(s,skip=false){const d=s.dialogue,scene=d&&DIALOGUE[d.id];if(!scene)return false;
 if(!skip&&d.line+1<scene.lines.length){d.line++;return true}
 s.flags??={};s.flags["dialogue_"+d.id]=true;s.dialogue=null;
 switch(d.id){
 case "intro":enter(s,"intro",true);break;
 case "boar":battle(s,["boar"],true);break;
 case "meetToriko":openDialogue(s,"apprentice");break;
 case "apprentice":s.chapter=1;join(s,"toriko",20);log(s,"トリコが仲間に加わった！");openDialogue(s,"heat");break;
 case "heat":for(const a of s.party)sync(s,a);log(s,"バジルが灼拳を習得した！");fullRecover(s);break;
 case "year":openDialogue(s,"meetKomatsu");break;
 case "meetKomatsu":openDialogue(s,"ship");break;
 case "ship":s.chapter=2;for(const a of s.party)sync(s,a);log(s,"小松が同行。バロン諸島へ向かう。");enter(s,"baron1",true);break;
 case "garara":battle(s,["garara"],true);break;
 case "feast":s.chapter=3;for(const a of s.party)sync(s,a);log(s,"第1章クリア。ガララワニを捕獲！");fullRecover(s);break;
 }
 return true}
 function story(s){if(s.dialogue||s.phase!=="town")return;if(s.chapter===0){if(seenDialogue(s,"intro"))enter(s,"intro",true);else openDialogue(s,"intro")}else if(s.chapter===1){openDialogue(s,"year")}else if(s.chapter===2)enter(s,"baron1",true)}
 return {dialogueNext,seenDialogue,foods,recipes,yields,repeatYields,harvest,maxMeals,mealXp,eatMeals,enemies,actors,skills,stages,need,stats,fresh,actor,alive,available,log,add,meal,enter,encounter,battle,forward,resolve,retreat,story,damage,slots,courseData,courseBonus,cost,learned,selectRank,setCourse,migrate,unlockAuto,unlockGrowth,join,ranks,family,combo};
})();
