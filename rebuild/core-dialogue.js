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
 Object.assign(foods,{"butterMush":{"n":"バターマッシュ","cl":3,"xp":30,"price":30,"desc":"バターの香りとコクを持つ肉厚のキノコ。","exactXp":true},"potatoRoot":{"n":"ポテトルート","cl":4,"xp":40,"price":40,"desc":"ほくほくとしたジャガイモのような根。","exactXp":true},"consommeGrass":{"n":"コンソメ草","cl":5,"xp":50,"price":50,"desc":"琥珀色の葉脈と肉厚な茎。煮込むと濃厚な出汁が出る。","exactXp":true},"honeyAlmond":{"n":"ハニーアーモンド","cl":7,"xp":80,"price":85,"desc":"殻の中に蜂蜜のような蜜を蓄えた香ばしい木の実。","exactXp":true},"baconMeat":{"n":"ベーコンボアの肉","cl":6,"xp":65,"price":70,"desc":"焼くだけで燻製の香りが広がる脂の多い肉。","exactXp":true},"nutMeat":{"n":"ナッツアーマジロの肉","cl":7,"xp":80,"price":80,"desc":"香ばしい木の実のような風味を持つ肉。","exactXp":true},"nutFat":{"n":"濃厚ナッツ脂","cl":7,"xp":100,"price":150,"desc":"甲羅の内側から採れる濃厚なナッツ風味の脂。","exactXp":true},"pepperMeat":{"n":"ペッパーラプターの肉","cl":8,"xp":100,"price":100,"desc":"黒胡椒の刺激と鶏肉のような食感を持つ肉。","compatible":{"basil":{"atk":0.06,"spd":0.03}},"adaptType":{"basil":"一般適合"},"exactXp":true},"goldenMango":{"n":"バロン黄金マンゴー","cl":6,"xp":300,"price":500000,"rare":true,"desc":"約30cmの黄金色の果実。完熟マンゴーとパイナップルのような濃厚な甘み。","exactXp":true},"goldenTruffle":{"n":"黄金トリュフ","cl":9,"xp":500,"price":1000000,"rare":true,"desc":"約20cmの黄金色のトリュフ。削って加えるだけで料理を引き立てる濃厚な芳香。","exactXp":true},"rainbowFruit":{"n":"虹の実","cl":12,"xp":800,"price":0,"storyOnly":true,"desc":"次々と異なる果実の味が広がる幻の果実。トリコのフルコースのデザート。","compatible":{"toriko":{"hp":0.2,"cal":0.25,"atk":0.2,"def":0.1,"spd":0.1}},"adaptType":{"toriko":"原作重要適合"},"exactXp":true}});
 const courseData={herb:{slot:"サラダ",bonus:{hp:.05}},broth:{slot:"スープ",bonus:{cal:.06}},fish:{slot:"魚料理",bonus:{def:.06}},boar:{slot:"肉料理",bonus:{atk:.05}},tiger:{slot:"肉料理",bonus:{atk:.07}},snake:{slot:"前菜",bonus:{spd:.05}},frog:{slot:"前菜",bonus:{spd:.03}},garara:{slot:"主菜",bonus:{hp:.06,atk:.06,def:.06,spd:.06,cal:.06}},fruit:{slot:"デザート",bonus:{heal:.03}},water:{slot:"ドリンク",bonus:{refuel:.03}},rare:{slot:"前菜",bonus:{spd:.09,discount:.05}},spice:{slot:"サラダ",bonus:{hp:.09}},amber:{slot:"デザート",bonus:{heal:.06}}};
 courseData.rainbowFruit={slot:"デザート",bonus:{}};
 const enemies={
 boar:{n:"岩殻イノシシ",cl:4,hp:230,atk:16,def:7,spd:12,xp:75,food:"boar",ai:[["突進",1.2,60],["牙の払い",.95,40]]},
 frog:{n:"ヘビガエル",cl:1,hp:26,atk:6,def:2,spd:8,xp:18,food:"frog",ai:[["跳びつき",1,65],["噛みつき",.85,35]]},
 tiger:{n:"バロンタイガー",cl:3,hp:105,atk:21,def:5,spd:20,xp:40,food:"tiger",ai:[["爪",1,50],["噛みつき",1.1,35],["飛びかかり",1.35,15]]},
 snake:{n:"沼蛇",cl:5,hp:180,atk:32,def:8,spd:16,xp:75,food:"snake",ai:[["噛みつき",1,50],["締めつけ",1.25,30],["尾の払い",.7,20,"all"]]},
 garara:{n:"ガララワニ",cl:8,hp:3300,atk:108,def:24,spd:38,xp:430,food:"garara",ai:[["噛みつき",1,55],["尾のなぎ払い",.75,25,"all"],["強い噛みつき",1.45,20]]}
 };
 Object.assign(enemies,{"zombieTaipan":{"n":"ゾンビタイパン","cl":1,"hp":110,"atk":9,"def":1,"spd":35,"xp":12,"ai":[["噛みつき",1,100]]},"baconBoar":{"n":"ベーコンボア","cl":6,"hp":715,"atk":86,"def":11,"spd":22,"xp":70,"food":"baconMeat","ai":[["猪突猛進",1.3,65],["牙の払い",1,35]]},"nutArmadillo":{"n":"ナッツアーマジロ","cl":7,"hp":770,"atk":58,"def":28,"spd":13,"xp":80,"food":"nutMeat","ai":[["丸まり",0,30,"armor"],["回転突進",1.25,70]]},"pepperRaptor":{"n":"ペッパーラプター","cl":8,"hp":605,"atk":92,"def":10,"spd":57,"xp":90,"food":"pepperMeat","ai":[["連続爪撃",0.7,70,"multi",2],["飛びかかり",1.2,30]]},"trollKong":{"n":"トロルコング","cl":9,"hp":1100,"atk":115,"def":25,"spd":44,"xp":100,"ai":[["四腕殴打",0.45,55,"multi",4],["岩石投げ",1,45]]},"silverback":{"n":"シルバーバック","cl":10,"hp":1375,"atk":138,"def":29,"spd":48,"xp":250,"ai":[["豪腕連撃",0.5,45,"multi",4],["地面叩き",0.75,35,"all"],["怒り",0,20,"rage"]]}});
 Object.assign(yields,{baconBoar:[2,2],nutArmadillo:[2,2],pepperRaptor:[2,2]});
 const actors={basil:{n:"バジル",base:[105,19,4,12,75],growth:[15,4,1,2,2]},toriko:{n:"トリコ",base:[185,48,11,19,150],growth:[22,6,1.5,1.5,3]}};
 const skills={attack:{n:"通常攻撃",cost:1,m:1,h:1},guard:{n:"防御",cost:0},eat:{n:"携帯食",cost:0},heat:{n:"灼拳",cost:8,m:1.6,h:1},kick:{n:"炎脚",cost:15,m:2.15,h:1},fork:{n:"フォーク",cost:12,m:1.5,h:1},knife:{n:"ナイフ",cost:14,m:1.7,h:1}};
 const ranks={
 heat:[{id:"heat",lv:1,ch:1,m:1.6,cost:8},{id:"heat2",lv:18,ch:2,m:1.85,cost:11},{id:"heat3",lv:35,ch:3,m:2.1,cost:14}],
 kick:[{id:"kick",lv:12,ch:2,m:2.15,cost:15},{id:"kick2",lv:30,ch:3,m:2.45,cost:20}],
 fork:[{id:"fork",lv:1,ch:1,m:1.5,cost:12},{id:"fork2",lv:28,ch:2,m:1.7,cost:16}],
 knife:[{id:"knife",lv:1,ch:1,m:1.7,cost:14},{id:"knife2",lv:30,ch:2,m:1.95,cost:18}],
 nail:[{id:"nail3",lv:1,ch:3,m:.8,cost:25,h:3,n:"3連釘パンチ"},{id:"nail5",lv:1,ch:5,m:.85,cost:40,h:5,n:"5連釘パンチ"}]
 };
 const family={basil:["heat","kick"],toriko:["fork","knife","nail"]};
 const descriptions={heat:"拳を赤熱させて打ち込む。",kick:"脚に熱を集中した強烈な蹴り。",fork:"指をフォークの形にして突く。",knife:"手刀で切り裂く。",nail:"同じ箇所に高速打撃を重ねる。"};
 for(const [f,rs] of Object.entries(ranks))rs.forEach((x,i)=>{skills[x.id]={...skills[f],...x,n:x.n||skills[f].n+(i?"・"+(i+1)+"段階":""),h:x.h||1,family:f,rank:i+1,desc:descriptions[f]}});
 // Stages are arrays of data, independent of the generic encounter generator.
 const stages={intro:{n:"始まりの町近郊・杉の谷",steps:4,pool:[["frog",100]],gather:"herb",rare:"rare",boss:"boar",recommended:10},baron1:{n:"バロン諸島・鬼の口から湿地",steps:4,pool:[["frog",55],["tiger",20],["snake",25]],gather:"herb",rare:"rare",next:"baron2",event:"巨大な足跡を発見。普段は奥にいる猛獣が湿地まで追いやられている。",recommended:18},baron2:{n:"バロン諸島・ババリア島奥地",steps:6,pool:[["frog",35],["tiger",40],["snake",25]],gather:"herb",rare:"rare",boss:"garara",recommended:25}};
 stages.biotope8={n:"第8ビオトープ",steps:8,pool:[["zombieTaipan",10],["baconBoar",25],["nutArmadillo",25],["pepperRaptor",25],["trollKong",15]],gather:"butterMush",rare:"goldenTruffle",recommended:16};
 stages.baron1.rare=stages.baron2.rare="goldenMango";
 const copy=o=>JSON.parse(JSON.stringify(o));
 const oldNeed=l=>Math.floor(2.5*Math.floor(40+7*(l-1)+.25*(l-1)**2)); const need=l=>l<20?oldNeed(l):Math.ceil(oldNeed(l)*Math.min(20,10+2*(l-20))/5);
 const rnd=(n,r=Math.random)=>Math.floor(r()*n);
 const weighted=(a,r=Math.random)=>{let q=r()*a.reduce((v,x)=>v+x[1],0);for(const x of a){q-=x[1];if(q<0)return x[0]}return a[a.length-1][0]};
 function courseBonus(a){const out={};for(const id of Object.values(a.course||{})){const entry=courseData[id];if(!entry)continue;const resonance=a.adapted.includes(id)?1.5:1;for(const [k,v] of Object.entries(entry.bonus))out[k]=(out[k]||0)+v*resonance}return out}
 function stats(a){const d=actors[a.id],b=courseBonus(a),stage=a.growthStage||0;return Object.fromEntries(["hp","atk","def","spd","cal"].map((k,i)=>[k,Math.floor((d.base[i]+(a.lv-1)*d.growth[i]*(1+stage*.25))*(1+(a.bonus[k]||0)+(b[k]||0)))]))}
 function cost(a,k){if(k==="knock")return 5;return Math.max(0,Math.ceil(skills[k].cost*(1-Math.min(.3,courseBonus(a).discount||0))))}
 function learned(s,a,f){return (ranks[f]||[]).filter(k=>s.chapter>=k.ch&&a.lv>=k.lv&&(k.id!=="nail3"||s.flags?.nail3||s.chapter>=4)).map(k=>k.id)}
 function sync(s,a){a.selected??={};a.known??={};for(const f of family[a.id]||[]){const list=learned(s,a,f);if(!list.length)continue;const latest=list[list.length-1];if(a.known[f]!==latest||!list.includes(a.selected[f])){if(a.known[f]&&a.known[f]!==latest)log(s,actors[a.id].n+"："+skills[latest].n+"を習得");a.known[f]=latest;a.selected[f]=latest}}}
 function selectRank(s,a,f,id){if(s.phase!=="town"||!learned(s,a,f).includes(id))return false;sync(s,a);a.selected[f]=id;return true}
 function setCourse(s,a,slot,id){if(s.phase!=="town"||!slots.includes(slot)||a.id!=="basil"||id&&(!a.eaten[id]||courseData[id]?.slot!==slot))return false;const old=stats(a);a.course??={};if(id)a.course[slot]=id;else delete a.course[slot];const st=stats(a);if(a.hp>0)a.hp=Math.max(1,Math.min(st.hp,a.hp+st.hp-old.hp));if(a.cal>0)a.cal=Math.max(1,Math.min(st.cal,a.cal+st.cal-old.cal));return true}
 function migrate(s){s.flags??={};if(!s.dialogue||!DIALOGUE[s.dialogue.id]||!Number.isInteger(s.dialogue.line)||s.dialogue.line<0||s.dialogue.line>=DIALOGUE[s.dialogue.id].lines.length)s.dialogue=null;s.course??={};for(const a of s.party){a.course??={};a.selected??={};a.known??={};a.growthStage??=0;a.adaptGrowth??={};for(const id of a.adapted||[]){if(!a.adaptGrowth[id]&&foods[id]?.compatible?.[a.id])a.adaptGrowth[id]={...foods[id].compatible[a.id]}}sync(s,a)}if(s.battle){s.battle.auto??={};for(const e of s.battle.foes){e.history??=[];if(e.id==="boar"&&!e.foodBalance){e.hp=e.hp>0?Math.max(1,Math.min(230,Math.ceil(e.hp*230/350))):0;e.foodBalance=true}if(e.id==="snake"&&e.hpVersion!==2){e.hp=e.hp>0?Math.min(enemies.snake.hp,Math.ceil(e.hp*enemies.snake.hp/50)):0;e.hpVersion=2}}for(const a of s.party){const o=s.battle.orders[a.id];if(o&&!available(s,a).includes(o.skill))delete s.battle.orders[a.id]}}if(s.checkpoint)migrate(s.checkpoint);if(s.battle){s.battle.foes=s.battle.foes.slice(0,3);for(const a of s.party){delete a.poisonUntil;delete a.smokeUntil}}initEconomy(s);return s}
 function unlockAuto(s,id){s.flags??={};s.flags["auto_"+id]=true}
 function unlockGrowth(s,a,stage){growth(a,()=>{a.growthStage=Math.max(a.growthStage||0,stage)});sync(s,a)}
 function join(s,id,level,previous=null,absenceXp=0){if(s.party.length>=4||s.party.some(a=>a.id===id)||!actors[id])return false;const a=previous||actor(id,level);if(previous){xp(s,a,Math.floor(absenceXp*.5));growth(a,()=>{a.lv=Math.max(a.lv,level)})}s.party.push(a);sync(s,a);return true}

  function actor(id,lv=1){const a={id,lv,xp:0,hp:0,cal:0,eaten:{},bonus:{},adapted:[],course:{},selected:{},known:{},growthStage:0};const st=stats(a);a.hp=st.hp;a.cal=st.cal;return a}
 function fresh(){return initEconomy({v:1,chapter:0,phase:"town",dialogue:null,party:[actor("basil")],bag:{ration:8},gold:100,stage:null,step:0,battle:null,checkpoint:null,log:["小松とトリコが出会う約1年前。バジルの美食屋としての冒険が始まる。"],quests:{active:false,done:0},seen:{},kills:{},course:{},flags:{},speed:1})}
 const log=(s,m)=>{s.log.push(m);if(s.log.length>80)s.log.shift()};
 function add(s,id,n=1){s.bag[id]=(s.bag[id]||0)+n}
 function growth(a,fn){const old=stats(a);fn();const now=stats(a);if(a.hp>0)a.hp+=now.hp-old.hp;if(a.cal>0)a.cal+=now.cal-old.cal}
 function xp(s,a,n){growth(a,()=>{a.xp+=n;while(a.xp>=need(a.lv)){a.xp-=need(a.lv);a.lv++;log(s,actors[a.id].n+" Lv."+a.lv)}});sync(s,a)}
 function harvest(id,previous=0,r=Math.random){const q=(previous>0&&repeatYields[id])||yields[id]||[1,1];return q[0]+Math.min(q[1]-q[0],Math.max(0,Math.floor(r()*(q[1]-q[0]+1))))}
 function components(id,cook=false){return cook?recipes[id]?.ingredients:foods[id]?{[id]:1}:null}
 function diners(s,ids){return s.party.filter(a=>ids.includes(a.id))}
 function maxMeals(s,id,ids,cook=false){const parts=components(id,cook),n=diners(s,ids).length;if(!parts||!n||cook&&(s.chapter<2||s.phase!=="town"||recipes[id]?.restaurantOnly))return 0;return Math.max(0,Math.min(...Object.entries(parts).map(([k,v])=>Math.floor((s.bag[k]||0)/(v*n)))))}
 function mealXp(a,id,n=1,cook=false){const parts=components(id,cook);if(!parts||n<=0)return 0;return Math.floor(Object.entries(parts).reduce((sum,[k,v])=>sum+foods[k].xp*(n*v+(foods[k].exactXp||a.eaten[k]?0:Math.min(1,n*v))),0)*(cook?recipes[id].factor:1)+1e-9)}
 function adaptationType(id,actorId){const f=foods[id];return f?.adaptType?.[actorId]||(f?.compatible?.[actorId]?(id==="rare"?"重要適合":"一般適合"):"非適合")}
 function adaptationGain(id,actorId,count,actor=null){if(actor?.adaptGrowth?.[id])return actor.adaptGrowth[id];const b=foods[id]?.compatible?.[actorId];if(!b)return {};const type=adaptationType(id,actorId),factor=count<=0?0:1+(type==="原作重要適合"?0:Math.max(0,Math.min(4,count-1))*.05);return Object.fromEntries(Object.entries(b).map(([k,v])=>[k,v*factor]))}
 function taste(s,a,id,n){if(n<=0)return;const f=foods[id],prev=a.eaten[id]||0,first=!prev; s.seen[id]=true;a.eaten[id]=prev+n;if(first)log(s,actors[a.id].n+"：初めての"+f.n+"。"+f.desc);const b=f.compatible?.[a.id];if(!b)return;const type=adaptationType(id,a.id),factor=(first?1:0)+(type==="原作重要適合"?0:Math.max(0,Math.min(5,Math.floor(prev+n))-Math.max(1,Math.floor(prev)))*.05);if(factor){growth(a,()=>{a.adaptGrowth??={};const actual=a.adaptGrowth[id]??={};for(const k in b){const gain=b[k]*factor;a.bonus[k]=(a.bonus[k]||0)+gain;actual[k]=(actual[k]||0)+gain}if(!a.adapted.includes(id))a.adapted.push(id)});log(s,actors[a.id].n+"："+type+" "+f.n+(first?"（初回）":"（追加成長）"))}}
 function feed(s,a,id,n=1,cook=false,rec=false){const before={lv:a.lv,hp:a.hp,cal:a.cal,xp:a.xp},first=Object.keys(components(id,cook)).filter(k=>!a.eaten[k]),adapted=a.adapted.slice(),exp=mealXp(a,id,n,cook);xp(s,a,exp);for(const [k,v] of Object.entries(components(id,cook)))taste(s,a,k,n*v);let hp=0,cal=0;if(rec&&a.hp>0&&a.cal>0){const st=stats(a),oldHp=a.hp,oldCal=a.cal;const rr=!cook&&rationInfo[id]?.rate;a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*(rr||.18)*n));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*(rr||.2)*n));hp=a.hp-oldHp;cal=a.cal-oldCal}return {id:a.id,before,lv:a.lv,xp:a.xp,need:need(a.lv),exp,hp,cal,first,adapted:a.adapted.filter(k=>!adapted.includes(k))}}
 function eatMeals(s,id,ids,n=1,cook=false){if(!["town","explore"].includes(s.phase)||!Array.isArray(ids)||!Number.isSafeInteger(n)||n<1||n>maxMeals(s,id,ids,cook))return null;const a=diners(s,ids),parts=components(id,cook);for(const [k,v] of Object.entries(parts))s.bag[k]-=v*n*a.length;if(cook){s.cooked??={};s.cooked[id]=(s.cooked[id]||0)+n*a.length}const results=a.map(p=>feed(s,p,id,n,cook,true));log(s,(cook?recipes[id].n:foods[id].n)+"を"+a.length+"人で"+n+"食ずつ食べた。");return {id,n,cook,results}}
 function meal(s,id,rec=false){return s.party.map(a=>feed(s,a,id,1,false,rec))}
 function recover(s){for(const a of s.party){const st=stats(a),ko=a.hp<=0||a.cal<=0,b=courseBonus(a),h=Math.ceil(st.hp*(.1+(b.heal||0))),cal=Math.ceil(st.cal*(.1+(b.refuel||0)));a.hp=ko?Math.ceil(st.hp*.1):Math.min(st.hp,a.hp+h);a.cal=ko?Math.ceil(st.cal*.1):Math.min(st.cal,a.cal+cal)}}
 function fullRecover(s){for(const a of s.party){const st=stats(a);a.hp=st.hp;a.cal=st.cal}log(s,"町で休息。全員のHP・カロリーが全回復した。")}
 function snapshot(s){const p=copy(s);p.checkpoint=null;p.battle=null;p.dialogue=null;return p}
 function enter(s,id,story){if(s.dialogue||s.phase!=="town"||!stages[id]||!story&&!freeStages(s).includes(id))return;initEconomy(s);s.rareFound=null;s.checkpoint=snapshot(s);s.stage=id;s.step=0;s.story=story;s.phase="explore";log(s,stages[id].n+"へ出発")}
 function encounter(stage,r=Math.random){const count=stage==="biotope8"?weighted([[1,40],[2,40],[3,20]],r):1+rnd(3,r);return Array.from({length:count},()=>weighted(stages[stage].pool,r))}
 function battle(s,ids,boss=false,extra={}){s.phase="battle";s.battle={boss,round:1,foes:ids.slice(0,3).map((id,i)=>{const e={id,key:i,variant:extra.variant||null,hp:0,history:[],hpVersion:2,foodBalance:true};e.hp=foeData(e).hp;return e}),orders:{},auto:{},questFinal:!!extra.questFinal};log(s,s.battle.foes.map(e=>foeData(e).n).join("、")+" が現れた！")}
 function randomEvent(s,r=Math.random){const p=r();if(p<.60)battle(s,encounter(s.stage,r));else if(p<.85){const f=weighted(gatherPool(s.stage),r);collectFood(s,f,2);s.seen[f]=true;log(s,foods[f].n+"を2個入手")}else if(p<.86){const f=s.stage==="biotope8"?"goldenTruffle":s.stage.startsWith("baron")?"goldenMango":weighted([["rare",40],["spice",35],["amber",25]],r);collectFood(s,f,1);s.seen[f]=true;s.rareFound=f;log(s,"レア食材発見！！ "+foods[f].n+" を1個入手！")}else log(s,"周囲を警戒しながら先へ進んだ。")}
 function forward(s,r=Math.random){if(s.phase!=="explore"||s.dialogue)return;s.rareFound=null;const st=stages[s.stage];if(s.special){if(s.step>=s.special.distance){startSpecialFinal(s);return}s.step++;randomEvent(s,r);return}if(s.stage==="biotope8"){if(s.story&&s.chapter===3){if(s.step>=5&&!seenDialogue(s,"rainbowKnock")){s.step=6;openDialogue(s,"rainbowKnock");return}if(s.step>=6){s.step=7;openDialogue(s,"rainbowBoss");return}}else if(s.step>=8){returnTown(s,true);return}}if(s.story&&s.chapter===2){if(s.stage==="baron1"&&s.step>=1&&!seenDialogue(s,"trouble")){openDialogue(s,"trouble");return}if(s.stage==="baron1"&&s.step>=2&&!seenDialogue(s,"leech")){openDialogue(s,"leech");return}if(s.stage==="baron2"&&!seenDialogue(s,"camp")){openDialogue(s,"camp");return}}if(s.step>=st.steps){if(st.boss){const scene=s.story&&s.chapter===0&&s.stage==="intro"?"boar":s.story&&s.chapter===2&&s.stage==="baron2"?"garara":null;if(scene&&!seenDialogue(s,scene)){openDialogue(s,scene);return}battle(s,[st.boss],true);return}if(st.next&&s.story){log(s,st.event);s.stage=st.next;s.step=0;return}returnTown(s,true);return}s.step++;randomEvent(s,r)}

 const alive=a=>a.hp>0&&a.cal>0;
 const damage=(atk,m,def,guard=false,r=Math.random)=>Math.max(1,Math.round((atk*m-def)*(.95+.1*r())*(guard?.5:1)));
 function available(s,a){sync(s,a);return ["attack","guard",...(s.battle&&s.battle.foes.some(e=>knockAllowed(s,e))?["knock"]:s.phase!=="battle"?["knock"]:[]),"eat",...Object.keys(rationSkills).filter(k=>k!=="eat"&&s.bag[rationSkills[k]]>0),...(family[a.id]||[]).filter(f=>learned(s,a,f).length).map(f=>a.selected[f])]}
 function auto(s,a){if(a.cal>0||a.hp<=0)return;const b=s.battle;b.auto??={};if(s.flags?.["auto_"+a.id]&&!b.auto[a.id]){a.cal=stats(a).cal;b.auto[a.id]={end:b.round+4,used:true};log(s,actors[a.id].n+"：オートファジー発動！ 残り5ラウンド（HP回復なし）")}else log(s,actors[a.id].n+"はカロリー切れで戦闘不能")}
 function combo(s,plan){const a=plan.find(p=>p.a.id==="basil"&&skills[p.o.skill]?.family==="heat"),b=plan.find(p=>p.a.id==="toriko"&&skills[p.o.skill]?.family==="nail");return a&&b?{name:"灼熱釘パンチ",ids:[a.a.id,b.a.id],factor:1.25}:null}
 function enemyChoice(s,e,r){const d=foeData(e),living=s.party.filter(alive);let moves=d.ai.map(z=>[z,z[2]]);if(e.id==="garara"&&e.hp<d.hp*.35)moves=moves.map(([z,w])=>[z,z[0]==="強い噛みつき"?w*2:w]);if(e.id==="snake"&&living.length===1)moves=moves.filter(([z])=>z[3]!=="all");if(e.id==="boar"&&e.charge){e.charge=false;return {move:["岩殻突進",1.65,1],targets:[living[rnd(living.length,r)]]}}if(e.id==="boar"&&e.hp<d.hp*.55&&!e.history.includes("溜め")&&r()<.25){e.charge=true;e.history.push("溜め");return {charge:true}}
 const move=weighted(moves,r);e.history.push(move[0]);let target=living[rnd(living.length,r)];if(e.id==="tiger"&&living.length>1&&r()<.55)target=living.slice().sort((a,b)=>a.hp/stats(a).hp-b.hp/stats(b).hp)[0];return {move,targets:move[3]==="all"?living:[target]}}

  function win(s,r=Math.random){const b=s.battle;if(s.stage==="biotope8"&&s.story&&s.chapter===3&&b.boss){const silver=b.foes[0].id==="silverback",reward=silver?250:300;for(const a of s.party){const hp=a.hp,cal=a.cal;xp(s,a,reward);a.hp=hp;a.cal=cal}for(const e of b.foes)s.kills[e.id]=(s.kills[e.id]||0)+1;log(s,"勝利！ 戦闘EXP "+reward+"／殺さず決着・連戦回復なし");if(!silver){s.step=8;battle(s,["silverback"],true)}else{s.battle=null;s.phase="explore";openDialogue(s,"rainbowVictory")}return}
 const chain=!!(s.special&&b.questFinal&&s.special.type==="group"),before=chain?s.party.map(a=>[a.hp,a.cal]):null,total=b.foes.reduce((v,e)=>v+foeData(e).xp,0);for(const a of s.party)xp(s,a,total);const quantities={};for(const e of b.foes){if(e.captured)continue;const previous=s.kills[e.id]||0;s.kills[e.id]=previous+1;allocate(s,"kill",e.id,1);if(e.id==="nutArmadillo"&&r()<.2){collectFood(s,"nutFat",1);s.seen.nutFat=true;log(s,"濃厚ナッツ脂を1個入手")}const f=enemies[e.id].food;if(f){const n=harvest(e.id,previous,r);quantities[f]=(quantities[f]||0)+n}}
 for(const [f,n] of Object.entries(quantities)){const remaining=n-allocateFood(s,f,n),consumed=Math.min(remaining,s.party.length),portion=consumed/s.party.length;if(portion>0)for(const a of s.party)feed(s,a,f,portion);const left=remaining-consumed;if(left)add(s,f,left);log(s,foods[f].n+" "+n+"個獲得／依頼用 "+(n-remaining)+"／食事 "+consumed+"／持ち帰り "+left)}
 if(chain){s.party.forEach((a,i)=>{a.hp=before[i][0];a.cal=before[i][1]})}else recover(s);log(s,"勝利！ 戦闘EXP "+total+(chain?"／連戦回復なし":"／食事・小休憩で回復"));s.battle=null;
 if(s.special&&b.questFinal){if(s.special.type==="group"&&s.special.remaining>0){nextGroup(s);return}if(s.special.type==="specialCapture"&&!b.foes[0].captured){log(s,"生け捕りに失敗。対象を倒してしまった。");returnTown(s,false);return}completeSpecial(s);return}
 if(b.boss){const intro=s.story&&s.stage==="intro"&&s.chapter===0,garara=s.story&&s.stage==="baron2"&&s.chapter===2;if(intro||garara){s.phase="town";s.stage=null;s.checkpoint=null;openDialogue(s,intro?"meetToriko":"feast")}else returnTown(s,true)}else s.phase="explore"}

 function resolve(s,r=Math.random){const b=s.battle;if(!b||s.phase!=="battle"||s.dialogue)return [];const active=s.party.filter(alive);if(!active.length||active.some(a=>!b.orders[a.id]))return [];const plan=active.map(a=>({a,o:b.orders[a.id]}));if(plan.some(({a,o})=>!available(s,a).includes(o.skill)||cost(a,o.skill)>a.cal))return [];
 const guards=new Set(plan.filter(p=>p.o.skill==="guard").map(p=>p.a.id));const stock={...s.bag};for(const p of plan){const f=rationSkills[p.o.skill];if(f&&((stock[f]=(stock[f]||0)-1)<0))return [];if(p.o.skill==="knock"&&!b.foes.some(e=>e.key===p.o.target&&knockAllowed(s,e)&&e.hp>0))return []}
 const actions=[...plan.map(p=>({type:"p",spd:stats(p.a).spd,...p})),...b.foes.filter(e=>e.hp>0).map(e=>({type:"e",spd:foeData(e).spd,e}))].sort((a,b)=>b.spd-a.spd);const pops=[],link=combo(s,plan),acted=new Set();
 function announce(label){pops.push({type:"action",label})}
 function status(a){pops.push({type:"status",side:"ally",key:a.id,hp:a.hp,cal:a.cal,maxHp:stats(a).hp,maxCal:stats(a).cal})}
 function hit(target,n,label,side,fx="hit"){const floor=side==="enemy"&&s.story&&s.stage==="biotope8"&&b.boss&&target.id==="silverback"?Math.ceil(enemies.silverback.hp*.5):0;const old=target.hp;target.hp=Math.max(floor,target.hp-n);n=old-target.hp;pops.push({type:"damage",side,key:side==="enemy"?target.key:target.id,n,fx,hp:target.hp,maxHp:side==="enemy"?foeData(target).hp:stats(target).hp});log(s,label+" "+n+"ダメージ")}
 const won=()=>b.foes.every(e=>e.hp<=0)||s.stage==="biotope8"&&s.story&&b.boss&&b.foes[0].id==="silverback"&&b.foes[0].hp<=Math.ceil(enemies.silverback.hp*.5);
 const targetFor=o=>b.foes.find(t=>t.key===o.target&&t.hp>0)||b.foes.find(t=>t.hp>0);
 for(const x of actions){if(!s.party.some(alive)||won())break;if(x.type==="p"){const {a,o}=x;if(!alive(a))continue;const k=skills[o.skill];announce(actors[a.id].n+"の"+k.n);if(o.skill==="guard"){log(s,actors[a.id].n+"は防御");continue}if(rationSkills[o.skill]){const f=rationSkills[o.skill];s.bag[f]--;feed(s,a,f,1,false,true);log(s,actors[a.id].n+"は"+foods[f].n+"で回復");status(a);continue}if(o.skill==="knock"){const e=b.foes.find(t=>t.key===o.target&&t.hp>0);if(!e){log(s,"対象はすでに戦闘から離脱している");continue}const chance=knockChance(s,a,e);a.cal-=5;if(r()*100<chance){e.captured=true;e.hp=0;recordCapture(s,e);log(s,foeData(e).n+"をノッキング！ 生け捕り成功");pops.push({type:"status",side:"enemy",key:e.key,hp:0,maxHp:foeData(e).hp})}else log(s,foeData(e).n+"のノッキング失敗（"+chance+"%）");auto(s,a);status(a);continue}
 a.cal-=cost(a,o.skill);status(a);const other=link?.ids.find(id=>id!==a.id),linked=link?.ids.includes(a.id)&&acted.has(other)&&s.party.some(p=>p.id===other&&alive(p));for(let i=0;i<k.h;i++){const e=targetFor(o);if(!e||won())break;hit(e,damage(stats(a).atk,k.m,foeData(e).def*(e.armorUntil>=b.round?1.5:1),false,r),actors[a.id].n+"の"+k.n+" → "+foeData(e).n,"enemy",k.family==="heat"||k.family==="kick"?"heat":k.family==="knife"?"slash":"hit")}
 acted.add(a.id);if(linked){const e=targetFor(o);if(e&&!won()){const partner=s.party.find(p=>p.id===other);announce(link.name);hit(e,damage((stats(a).atk+stats(partner).atk)/2,link.factor,foeData(e).def,false,r),link.name,"enemy","heat")}}
 auto(s,a);status(a);
 }else{const e=x.e;if(e.hp<=0)continue;e.history??=[];const d=foeData(e),q=enemyChoice(s,e,r),en=d.n+(b.foes.length>1?" "+String.fromCharCode(65+e.key):"");if(q.charge){announce(en+"は力を溜めている！");log(s,d.n+"が力を溜めている！ 次のラウンドに大技の予兆。");continue}announce(en+"の"+q.move[0]);const kind=q.move[3];if(kind==="armor"){e.armorUntil=b.round+1;log(s,en+"の防御力が50%上昇！");continue}if(kind==="rage"){e.rageUntil=b.round+2;log(s,en+"の攻撃力が30%上昇！");continue}for(const a of q.targets){for(let i=0;i<(kind==="multi"?q.move[4]:1)&&alive(a);i++)hit(a,damage(d.atk*(e.rageUntil>=b.round?1.3:1),q.move[1],stats(a).def,guards.has(a.id),r),d.n+"の"+q.move[0]+" → "+actors[a.id].n,"ally");}}}
 // Victory on the last active round takes precedence over autophagy expiry.
 if(!won()){for(const a of s.party){const z=b.auto?.[a.id];if(z&&b.round>=z.end&&alive(a)){a.cal=0;log(s,actors[a.id].n+"：オートファジー終了、戦闘不能")}}}
 if(!s.party.some(alive)){const failedSpecial=!!s.special;const cp=s.checkpoint;if(cp){Object.assign(s,copy(cp));s.checkpoint=null;migrate(s);log(s,failedSpecial?"特別依頼失敗：全滅。出発時点へ戻った。":"全滅……出発時点へ戻った。");if(s.phase==="town")fullRecover(s)}else{Object.assign(s,fresh());log(s,"全滅……最初の町へ戻った。")}}else if(won())win(s,r);else{b.round++;b.orders={};if(s.story&&s.chapter===2&&s.stage==="baron2"&&b.boss&&b.round>=2&&!seenDialogue(s,"gararaLeech"))openDialogue(s,"gararaLeech")}return pops}

  function retreat(s){if(s.dialogue)return;if(s.phase==="battle"){if(s.battle.boss)return;s.battle=null;s.phase="explore";log(s,"逃走成功。戦闘報酬なし。消費したHP・カロリーは戻らない。")}else if(s.phase==="explore")returnTown(s,false)}
 function seenDialogue(s,id){return !!s.flags?.["dialogue_"+id]}
 function openDialogue(s,id){if(!DIALOGUE[id])return false;s.dialogue={id,line:0};return true}
 function dialogueNext(s,skip=false){const d=s.dialogue,scene=d&&DIALOGUE[d.id];if(!scene)return false;
 if(d.id==="rainbowWall"&&(skip||d.line>=6)&&!s.flags.nail3){s.flags.nail3=true;for(const a of s.party)sync(s,a);log(s,"トリコが3連釘パンチを習得！")}if(!skip&&d.line+1<scene.lines.length){d.line++;return true}
 s.flags??={};s.flags["dialogue_"+d.id]=true;s.dialogue=null;
 switch(d.id){
 case "intro":enter(s,"intro",true);break;
 case "boar":battle(s,["boar"],true);break;
 case "meetToriko":openDialogue(s,"apprentice");break;
 case "apprentice":s.chapter=1;join(s,"toriko",20);log(s,"トリコが仲間に加わった！");openDialogue(s,"heat");break;
 case "heat":for(const a of s.party)sync(s,a);log(s,"バジルが灼拳を習得した！");storyReturn(s);break;
 case "year":openDialogue(s,"meetKomatsu");break;
 case "meetKomatsu":openDialogue(s,"ship");break;
 case "ship":s.chapter=2;ensureOpenMarket(s);for(const a of s.party)sync(s,a);log(s,"小松が同行。バロン諸島へ向かう。");enter(s,"baron1",true);break;
 case "garara":battle(s,["garara"],true);break;
 case "rainbowRequest":openDialogue(s,"rainbowWall");break;
 case "rainbowWall":enter(s,"biotope8",true);s.step=1;break;
 case "rainbowKnock":break;
 case "rainbowBoss":s.step=7;battle(s,["trollKong","trollKong","trollKong"],true);break;
 case "rainbowVictory":s.seen.rainbowFruit=true;s.flags.rainbowCaptured=true;s.phase="town";s.stage=null;s.checkpoint=null;openDialogue(s,"rainbowFeast");break;
 case "rainbowFeast":if(!s.flags.rainbowReward){for(const a of s.party)feed(s,a,"rainbowFruit",1);const t=s.party.find(a=>a.id==="toriko");if(t){t.course??={};t.course["デザート"]="rainbowFruit"}s.gold+=1000000;s.flags.rainbowReward=true;s.chapter=4;log(s,"第2章クリア！ 依頼報酬100万円／虹の実をフルコースに登録。");storyReturn(s)}break;
 case "feast":s.chapter=3;for(const a of s.party)sync(s,a);log(s,"第1章クリア。ガララワニを捕獲！");storyReturn(s);break;
 }
 return true}
 function story(s){if(s.dialogue||s.phase!=="town")return;if(s.chapter===0){if(seenDialogue(s,"intro"))enter(s,"intro",true);else openDialogue(s,"intro")}else if(s.chapter===1){openDialogue(s,"year")}else if(s.chapter===2)enter(s,"baron1",true);else if(s.chapter===3)openDialogue(s,"rainbowRequest")}

 // Economy revision: quest progress is allocated only from new field acquisitions.
 const salePrices={frog:500,zombieTaipan:500,tiger:3000,boar:5000,snake:8000,baconBoar:12000,nutArmadillo:18000,pepperRaptor:25000,trollKong:35000};
 const variants={giant:["巨大",2,1.5,1.2,.9],wild:["狂暴",1.5,2,1,1.2],steel:["鋼殻",1.8,1.2,2,.8],fast:["高速",1.2,1.4,1,2],veteran:["歴戦の",1.7,1.7,1.7,1.7],mutant:["突然変異",3,2,2,1.5]};
 const variantPool={frog:["giant","fast","mutant"],zombieTaipan:["giant","fast","mutant"],tiger:["wild","fast","veteran","mutant"],boar:["giant","steel","wild","mutant"],snake:["giant","fast","veteran","mutant"],baconBoar:["giant","wild","veteran","mutant"],nutArmadillo:["steel","giant","veteran","mutant"],pepperRaptor:["fast","wild","veteran","mutant"],trollKong:["giant","wild","veteran","mutant"]};
 function foeData(e){const d=enemies[e.id],v=variants[e.variant];if(!v)return d;return {...d,n:v[0]+d.n,hp:Math.round(d.hp*v[1]),atk:Math.round(d.atk*v[2]),def:Math.max(1,Math.round(d.def*v[3])),spd:Math.max(1,Math.round(d.spd*v[4])),xp:d.xp*(e.variant==="mutant"?5:3)}}
 function power(d){return Math.sqrt(d.hp*d.atk)*(1+d.def/20)**.25*(1+d.spd/30)**.15}
 function knockAllowed(s,e){return !!e&&!e.captured&&e.hp>0&&!!salePrices[e.id]&&!(s.story&&s.battle?.boss)&&!(s.battle?.questFinal&&s.special?.type!=="specialCapture")}
 function knockChance(s,a,e){if(!knockAllowed(s,e))return 0;const d=foeData(e),ratio=power(stats(a))/power(d);if(ratio<=.2)return 0;if(ratio>=5)return 100;const p=e.hp/d.hp,b=p>.8?5:p>.6?15:p>.4?35:p>.2?60:p>.1?85:100,bonus=ratio>=3?40:ratio>=1.5?20:ratio>=.75?0:ratio>=.5?-20:-40;return Math.min(100,Math.max(0,b+bonus))}
 skills.knock={n:"ノッキング",cost:5,h:1};
 const rationInfo={ration:{rate:.1,price:500},rationHigh:{rate:.3,price:2500},rationPremium:{rate:.5,price:6500},rationMax:{rate:1,price:20000}};
 const rationSkills={eat:"ration",eatHigh:"rationHigh",eatPremium:"rationPremium",eatMax:"rationMax"};
 for(const [k,id] of Object.entries(rationSkills)){if(k==="eat")continue;foods[id]={n:{eatHigh:"高級携帯食",eatPremium:"特上携帯食",eatMax:"最高級携帯食"}[k],xp:8,exactXp:true,desc:"HP・カロリーを"+Math.round(rationInfo[id].rate*100)+"%回復する携帯食。"};skills[k]={n:foods[id].n,cost:0}}
 foods.ration.desc="HP・カロリーを10%回復する携帯食。";
 const gatherPool=id=>id==="biotope8"?[["butterMush",25],["potatoRoot",25],["consommeGrass",25],["honeyAlmond",25]]:[["herb",35],["fish",20],["fruit",20],["water",15],["broth",10]];
 const rarePool=id=>id==="biotope8"?["goldenTruffle"]:id.startsWith("baron")?["goldenMango"]:["rare","spice","amber"];
 const rareIds=new Set(["rare","spice","amber","goldenMango","goldenTruffle"]);
 function freeStages(s){return ["intro",...(s.chapter>=2?["baron1"]:[]),...(s.chapter>=3?["baron2"]:[]),...(s.chapter>=4?["biotope8"]:[])]}
 function clearedStages(s){return [...(s.chapter>=1?["intro"]:[]),...(s.chapter>=3?["baron1","baron2"]:[]),...(s.chapter>=4?["biotope8"]:[])]}
 function stageEnemies(id){const st=stages[id];return [...new Set([...st.pool.map(x=>x[0]),...(st.boss?[st.boss]:[])])]}
 function stageFood(id){return [...new Set([...gatherPool(id).map(x=>x[0]),...stageEnemies(id).flatMap(k=>[enemies[k].food,...(k==="nutArmadillo"?["nutFat"]:[])].filter(Boolean))])]}
 function shopFoods(s){return [...new Set(clearedStages(s).flatMap(stageFood))].filter(id=>!rareIds.has(id)&&!foods[id]?.storyOnly)}
 const storeOpen=s=>s.chapter>=2;
 function stockPrice(id){const n=foods[id].xp;return n*(n<=30?100:n<=60?90:n<=100?80:70)}
 function stockRange(s,id){const e=foods[id].xp,t=e<=30?0:e<=60?1:e<=100?2:3,k=Math.max(0,s.chapter-4),upper=(s.chapter<4?[3,2,1,1]:[7,4,2,1])[t]+Math.floor(k/[2,3,4,5][t]);return [1,upper]}
 function randomInt(lo,hi,r=Math.random){return lo+Math.min(hi-lo,Math.floor(r()*(hi-lo+1)))}
 const round100=n=>Math.ceil(n/100)*100;
 const questFoodPrice={frog:600,baconMeat:6000,butterMush:3000,consommeGrass:4000,honeyAlmond:6000,goldenMango:500000,goldenTruffle:1000000,rare:180000,spice:170000,amber:200000};
 function foodReward(id){return questFoodPrice[id]??round100(foods[id].xp*60)}
 const specialFoods={intro:{n:"大樹の蜜雫",reward:15000},baron1:{n:"バロン極上蜜果",reward:75000},baron2:{n:"深沼の宝珠果",reward:120000},biotope8:{n:"七彩香茸",reward:300000}};
 const questTypes={kill:"討伐",capture:"生け捕り",food:"食材納品",gather:"採取",rare:"希少食材",specialKill:"特殊個体討伐",specialCapture:"特殊個体生け捕り",group:"群れの討伐",specialFood:"特殊食材捕獲"};
 function questName(q){const base=q.type==="specialFood"?specialFoods[q.target].n:enemies[q.target]?enemies[q.target].n:foods[q.target].n;return (q.variant?variants[q.variant][0]:"")+base+"の"+questTypes[q.type]}
 function questCandidates(s,type){const out=new Map();for(const st of freeStages(s)){let ids=[];if(["kill","capture","specialKill","specialCapture","group"].includes(type))ids=stageEnemies(st).filter(k=>salePrices[k]);else if(type==="food")ids=stageEnemies(st).flatMap(k=>[enemies[k].food,...(k==="nutArmadillo"?["nutFat"]:[])].filter(Boolean));else if(type==="gather")ids=gatherPool(st).map(x=>x[0]);else if(type==="rare")ids=rarePool(st);else if(type==="specialFood")ids=[st];for(const id of ids){if(!out.has(id))out.set(id,[]);out.get(id).push(st)}}return [...out].map(([target,places])=>({type,target,places}))}
 function refreshBoard(s,r=Math.random){const ec=s.economy,seen=new Set(ec.active.map(q=>q.type+":"+q.target));ec.board=[];const types=[["kill",30],["capture",25],["food",20],["gather",20],["rare",5]],special=[["specialKill",35],["specialCapture",25],["group",30],["specialFood",10]];
 for(const [list,count] of [[types,8],[special,2]])for(let i=0;i<count;i++){const options=list.map(([type,w])=>[{type,choices:questCandidates(s,type).filter(q=>!seen.has(type+":"+q.target))},w]).filter(([o])=>o.choices.length);if(!options.length)break;const o=weighted(options,r),q=copy(o.choices[rnd(o.choices.length,r)]);q.id="q"+(++ec.serial);q.progress=0;q.special=list===special;q.need=q.type==="capture"?randomInt(1,3,r):["kill","food","gather"].includes(q.type)?randomInt(2,5,r):q.type==="group"?randomInt(4,9,r):1;q.stage=q.places[rnd(q.places.length,r)];if(["specialKill","specialCapture"].includes(q.type)){const pool=variantPool[q.target]||["giant"];q.variant=pool[rnd(pool.length,r)]}q.distance=stages[q.stage].steps;
 q.reward=q.type==="kill"?salePrices[q.target]*q.need:q.type==="capture"?salePrices[q.target]*2*q.need:q.type==="specialKill"?salePrices[q.target]*10:q.type==="specialCapture"?salePrices[q.target]*20:q.type==="group"?salePrices[q.target]*3*q.need:q.type==="specialFood"?specialFoods[q.target].reward:foodReward(q.target)*q.need;seen.add(q.type+":"+q.target);ec.board.push(q)}}
 Object.assign(recipes,{
  cafeFish:{n:"銀鱗小魚の塩焼き",ingredients:{fish:1},factor:1.5,restaurantOnly:true},
  cafeFruit:{n:"蜜露ベリーの盛り合わせ",ingredients:{fruit:1},factor:1.4,restaurantOnly:true},
  cafeBoar:{n:"岩殻肉の炙り焼き",ingredients:{boar:1},factor:1.5,restaurantOnly:true},
  cafeTiger:{n:"バロンタイガーステーキ",ingredients:{tiger:1,herb:1},factor:1.4,restaurantOnly:true},
  cafeBacon:{n:"ベーコンボアの炙り焼き",ingredients:{baconMeat:1},factor:1.5,priceG:5200,restaurantOnly:true},
  cafePepper:{n:"ペッパーラプターの香辛焼き",ingredients:{pepperMeat:1},factor:1.5,priceG:8000,restaurantOnly:true},
  cafeGarara:{n:"ガララワニのステーキ",ingredients:{garara:1},factor:1.5,restaurantOnly:true},
  cafeIntro:{n:"杉の谷特製コース",ingredients:{frog:1,boar:1,herb:1,fish:1,fruit:1},factor:2,limited:true,restaurantOnly:true},
  cafeBio:{n:"第8ビオトープ特製コース",ingredients:{pepperMeat:1,nutFat:1,nutMeat:1,honeyAlmond:1,potatoRoot:1},factor:2,priceG:38000,limited:true,restaurantOnly:true}
 });
 for(const f of Object.values(recipes)){if(!f.desc)f.desc="食材の持ち味を引き出した料理。"}
 recipes.herbFrog.priceG=7000;recipes.snakeSoup.priceG=12600;
 function recipeExp(id){const f=recipes[id];return Math.floor(Object.entries(f.ingredients).reduce((v,[k,n])=>v+foods[k].xp*n,0)*f.factor+1e-9)}
 function recipePrice(id){const f=recipes[id];return f.priceG??Object.entries(f.ingredients).reduce((v,[k,n])=>v+stockPrice(k)*n,0)}
 function chooseSome(ids,n,r){const x=ids.slice(),o=[];while(x.length&&o.length<n)o.push(x.splice(rnd(x.length,r),1)[0]);return o}
 function refreshMarket(s,r=Math.random){const ec=s.economy;ec.stock={};ec.menu=[];ec.auction=[];ec.restaurantUsed=false;ec.marketChapter=s.chapter;if(!storeOpen(s))return;const ids=shopFoods(s);for(const id of ids){const [lo,hi]=stockRange(s,id);ec.stock[id]={n:randomInt(lo,hi,r),price:stockPrice(id)}}const k=Math.max(0,s.chapter-4);for(const [i,id] of Object.keys(rationInfo).entries()){if(i>0&&s.chapter<(i===1?3:4))continue;const max=(s.chapter<4?[3,1,1,1]:[7,3,2,1])[i]+Math.floor(k/[2,3,4,5][i]);ec.stock[id]={n:randomInt(1,max,r),price:rationInfo[id].price}}
 const possible=Object.keys(recipes).filter(id=>Object.keys(recipes[id].ingredients).every(k=>ids.includes(k))),normal=possible.filter(id=>!recipes[id].limited&&recipeExp(id)<180),high=possible.filter(id=>!recipes[id].limited&&recipeExp(id)>=180),limited=possible.filter(id=>recipes[id].limited);
 ec.menu=[...chooseSome(normal,3,r),...chooseSome(high,1,r),...(r()<.1?chooseSome(limited,1,r):[])];
 ec.auction=chooseSome(ids.filter(id=>foods[id].xp>=80),2,r).map(id=>({id,price:round100(stockPrice(id)*1.5),n:1}));const rares=[...new Set(clearedStages(s).flatMap(rarePool))];if(rares.length&&r()<.1){const id=rares[rnd(rares.length,r)];ec.auction.push({id,price:round100(foodReward(id)*1.5),n:1})}}
 function refreshTown(s,r=Math.random){refreshBoard(s,r);refreshMarket(s,r);s.economy.cycles++;log(s,"探索完了：酒場・施設の品揃えが更新された。")}
 function initEconomy(s){if(!s.economy||s.economy.version!==1){s.economy={version:1,serial:0,cycles:0,active:[],board:[],stock:{},menu:[],auction:[],restaurantUsed:false,captures:{},lastSale:[],done:0};s.quests={active:false,done:s.quests?.done||0};refreshBoard(s);refreshMarket(s)}return s}
 function ensureOpenMarket(s){if(storeOpen(s)&&s.economy.marketChapter<2)refreshMarket(s)}
 function allocate(s,type,id,n){if(s.special||!s.economy)return 0;let used=0;for(const q of s.economy.active){if(q.type!==type||q.target!==id||q.progress>=q.need)continue;const take=Math.min(n-used,q.need-q.progress);q.progress+=take;used+=take;if(take)log(s,"依頼進捗："+questName(q)+" "+q.progress+"/"+q.need);if(used>=n)break}return used}
 function allocateFood(s,id,n){if(s.special||!s.economy)return 0;let used=0;for(const q of s.economy.active){if(!["food","gather","rare"].includes(q.type)||q.target!==id||q.progress>=q.need)continue;const take=Math.min(n-used,q.need-q.progress);q.progress+=take;used+=take;if(take)log(s,"依頼用に確保："+foods[id].n+" "+q.progress+"/"+q.need);if(used>=n)break}return used}
 function collectFood(s,id,n){const used=allocateFood(s,id,n);if(n>used)add(s,id,n-used)}
 function recordCapture(s,e){if(s.special)return;const used=allocate(s,"capture",e.id,1);if(!used&&!s.story)s.economy.captures[e.id]=(s.economy.captures[e.id]||0)+1}
 function settleCaptures(s){const ec=s.economy;ec.lastSale=Object.entries(ec.captures).filter(([id,n])=>salePrices[id]&&n>0).map(([id,n])=>({id,n,total:n*salePrices[id]}));const total=ec.lastSale.reduce((v,x)=>v+x.total,0);ec.captures={};s.gold+=total;if(total)log(s,"生け捕り自動売却："+ec.lastSale.map(x=>enemies[x.id].n+"×"+x.n+" "+x.total.toLocaleString()+"G").join("／")+"　合計 "+total.toLocaleString()+"G")}
 function returnTown(s,complete){const special=s.special;if(special&&!complete)log(s,"特別依頼失敗。罰金なし・再挑戦可能。");s.special=null;s.rareFound=null;s.phase="town";s.stage=null;s.battle=null;s.checkpoint=null;s.story=false;settleCaptures(s);fullRecover(s);if(complete)refreshTown(s);else log(s,"途中帰還：施設の更新なし。")}
 function storyReturn(s){s.story=false;settleCaptures(s);fullRecover(s);refreshTown(s)}
 function acceptQuest(s,id){if(s.phase!=="town"||s.dialogue)return false;const ec=s.economy,q=ec.board.find(x=>x.id===id);if(!q)return false;if(q.special){if(s.special||!freeStages(s).includes(q.stage))return false;enter(s,q.stage,false);if(s.phase!=="explore")return false;s.special={...copy(q),remaining:q.need};log(s,"特別依頼："+questName(q));return true}if(ec.active.length>=3)return false;ec.board=ec.board.filter(x=>x.id!==id);ec.active.push(q);log(s,"依頼受注："+questName(q));return true}
 function reportQuest(s,id){if(s.phase!=="town")return false;const ec=s.economy,q=ec.active.find(x=>x.id===id);if(!q||q.progress<q.need)return false;s.gold+=q.reward;ec.done++;ec.active=ec.active.filter(x=>x.id!==id);log(s,"依頼達成："+questName(q)+" ＋"+q.reward.toLocaleString()+"G");return true}
 function discardQuest(s,id){if(s.phase!=="town")return false;const ec=s.economy,q=ec.active.find(x=>x.id===id);if(!q)return false;if(["food","gather","rare"].includes(q.type)&&q.progress)add(s,q.target,q.progress);if(q.type==="capture"&&q.progress)ec.captures[q.target]=(ec.captures[q.target]||0)+q.progress;ec.active=ec.active.filter(x=>x.id!==id);log(s,"依頼を破棄。確保分は通常の所持品・次回帰還売却へ戻した。");return true}
 function nextGroup(s){const q=s.special,n=Math.min(3,q.remaining);q.remaining-=n;battle(s,Array(n).fill(q.target),true,{questFinal:true});log(s,"群れの連戦：残り "+q.remaining+"体（回復なし）")}
 function startSpecialFinal(s){const q=s.special;if(!q)return;if(q.type==="specialFood"){log(s,specialFoods[q.target].n+"を捕獲・依頼用に確保！");completeSpecial(s);return}if(q.type==="group")nextGroup(s);else battle(s,[q.target],true,{variant:q.variant,questFinal:true})}
 function completeSpecial(s){const q=s.special;if(!q)return;s.gold+=q.reward;s.economy.done++;log(s,"特別依頼達成："+questName(q)+" ＋"+q.reward.toLocaleString()+"G");returnTown(s,true)}
 function buyFood(s,id,n=1,auction=false){if(s.phase!=="town"||!storeOpen(s)||!Number.isSafeInteger(n)||n<1)return false;ensureOpenMarket(s);const item=auction?s.economy.auction.find(x=>x.id===id):s.economy.stock[id];if(!item||item.n<n||s.gold<item.price*n)return false;s.gold-=item.price*n;item.n-=n;add(s,id,n);log(s,foods[id].n+" ×"+n+" 購入");return true}
 function orderMeal(s,id,actorId){if(s.phase!=="town"||!storeOpen(s))return null;ensureOpenMarket(s);const ec=s.economy,a=s.party.find(x=>x.id===actorId),price=ec.menu.includes(id)?recipePrice(id):Infinity;if(ec.restaurantUsed||!a||s.gold<price)return null;s.gold-=price;ec.restaurantUsed=true;const result=feed(s,a,id,1,true,true);log(s,"レストラン："+recipes[id].n+"／"+actors[a.id].n+" EXP+"+result.exp);return result}

 return {salePrices,variants,foeData,knockAllowed,knockChance,rationInfo,rationSkills,freeStages,clearedStages,storeOpen,ensureOpenMarket,questTypes,questName,acceptQuest,reportQuest,discardQuest,recipeExp,recipePrice,buyFood,orderMeal,adaptationType,adaptationGain,dialogueNext,seenDialogue,foods,recipes,yields,repeatYields,harvest,maxMeals,mealXp,eatMeals,enemies,actors,skills,stages,need,stats,fresh,actor,alive,available,log,add,meal,enter,encounter,battle,forward,resolve,retreat,story,damage,slots,courseData,courseBonus,cost,learned,selectRank,setCourse,migrate,unlockAuto,unlockGrowth,join,ranks,family,combo};
})();
