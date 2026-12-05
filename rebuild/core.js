const G=(function core(){
 const foods={boar:{n:"岩殻肉",xp:90,price:65,desc:"脂の香りが強く、噛むほどに赤身の甘みが広がる。"},frog:{n:"ヘビガエルの肉",xp:25,price:18,desc:"淡白で弾力があり、焼くと香ばしい。"},tiger:{n:"バロンタイガーの肉",xp:65,price:55,desc:"繊維が太く、濃厚な肉汁があふれる。"},snake:{n:"沼蛇の肉",xp:45,price:38,desc:"白く締まった身は、火を通すとほろりと崩れる。"},herb:{n:"蜜香草",xp:45,price:30,desc:"青い葉から蜜のような香りが立ち、後味は爽やか。"},rare:{n:"灼蜜根",xp:180,price:180,desc:"赤褐色の根。外は硬いが加熱すると柔らかくなり、辛味のあとに濃い甘みが残る。",compatible:{basil:{atk:.12,cal:.15}}},garara:{n:"ガララワニの肉",xp:650,price:550,desc:"厚い肉から芳醇な脂が溶け、力強い旨味が長く残る。"},ration:{n:"携帯食",xp:8,price:12,desc:"干し肉と穀物を固めた保存食。"}};
 const enemies={
 boar:{n:"岩殻イノシシ",cl:4,hp:230,atk:25,def:7,spd:12,xp:75,food:"boar",ai:[["突進",1.2,60],["牙の払い",.95,40]]},
 frog:{n:"ヘビガエル",cl:1,hp:40,atk:9,def:2,spd:8,xp:18,food:"frog",ai:[["跳びつき",1,65],["噛みつき",.85,35]]},
 tiger:{n:"バロンタイガー",cl:3,hp:105,atk:21,def:5,spd:20,xp:40,food:"tiger",ai:[["爪",1,50],["噛みつき",1.1,35],["飛びかかり",1.35,15]]},
 snake:{n:"沼蛇",cl:2,hp:70,atk:15,def:4,spd:14,xp:30,food:"snake",ai:[["噛みつき",1,50],["締めつけ",1.25,30],["尾の払い",.7,20,"all"]]},
 garara:{n:"ガララワニ",cl:8,hp:1900,atk:100,def:24,spd:38,xp:430,food:"garara",ai:[["噛みつき",1,55],["尾のなぎ払い",.75,25,"all"],["強い噛みつき",1.45,20]]}
 };
 const actors={basil:{n:"バジル",base:[105,19,4,12,75],growth:[15,4,1,2,2]},toriko:{n:"トリコ",base:[185,48,11,19,150],growth:[22,6,1.5,1.5,3]}};
 const skills={attack:{n:"通常攻撃",cost:0,m:1,h:1},guard:{n:"防御",cost:0},eat:{n:"携帯食",cost:0},heat:{n:"灼拳",cost:8,m:1.6,h:1},kick:{n:"炎脚",cost:15,m:2.15,h:1},fork:{n:"フォーク",cost:12,m:1.5,h:1},knife:{n:"ナイフ",cost:14,m:1.7,h:1}};
 // Stages are arrays of data, independent of the generic encounter generator.
 const stages={intro:{n:"始まりの町近郊・杉の谷",steps:4,pool:[["frog",80],["snake",20]],gather:"herb",rare:"rare",boss:"boar",recommended:10},baron1:{n:"バロン諸島・鬼の口から湿地",steps:4,pool:[["frog",55],["tiger",20],["snake",25]],gather:"herb",rare:"rare",next:"baron2",event:"巨大な足跡を発見。普段は奥にいる猛獣が湿地まで追いやられている。",recommended:18},baron2:{n:"バロン諸島・ババリア島奥地",steps:6,pool:[["frog",35],["tiger",40],["snake",25]],gather:"herb",rare:"rare",boss:"garara",recommended:25}};
 const copy=o=>JSON.parse(JSON.stringify(o));
 const need=l=>Math.floor(40+7*(l-1)+.25*(l-1)**2);
 const rnd=(n,r=Math.random)=>Math.floor(r()*n);
 const weighted=(a,r=Math.random)=>{let q=r()*a.reduce((v,x)=>v+x[1],0);for(const x of a){q-=x[1];if(q<0)return x[0]}return a[a.length-1][0]};
 function stats(a){const d=actors[a.id];return Object.fromEntries(["hp","atk","def","spd","cal"].map((k,i)=>[k,Math.floor((d.base[i]+(a.lv-1)*d.growth[i])*(1+(a.bonus[k]||0)))]))}
 function actor(id,lv=1){const a={id,lv,xp:0,hp:0,cal:0,eaten:{},bonus:{},adapted:[]};const st=stats(a);a.hp=st.hp;a.cal=st.cal;return a}
 function fresh(){return {v:1,chapter:0,phase:"town",party:[actor("basil")],bag:{ration:8},gold:100,stage:null,step:0,battle:null,checkpoint:null,log:["小松とトリコが出会う約1年前。バジルの美食屋としての冒険が始まる。"],quests:{active:false,done:0},seen:{},kills:{},course:{},speed:1}}
 const log=(s,m)=>{s.log.push(m);if(s.log.length>80)s.log.shift()};
 function add(s,id,n=1){s.bag[id]=(s.bag[id]||0)+n}
 function growth(a,fn){const old=stats(a);fn();const now=stats(a);if(a.hp>0)a.hp+=now.hp-old.hp;if(a.cal>0)a.cal+=now.cal-old.cal}
 function xp(s,a,n){growth(a,()=>{a.xp+=n;while(a.xp>=need(a.lv)){a.xp-=need(a.lv);a.lv++;log(s,actors[a.id].n+" Lv."+a.lv)}})}
 function meal(s,id,rec=false){const f=foods[id];s.seen[id]=true;for(const a of s.party){const first=!a.eaten[id];xp(s,a,f.xp*(first?2:1));a.eaten[id]=(a.eaten[id]||0)+1;if(first){log(s,actors[a.id].n+"：初めての"+f.n+"。"+f.desc);const b=f.compatible?.[a.id];if(b){growth(a,()=>{for(const k in b)a.bonus[k]=(a.bonus[k]||0)+b[k];a.adapted.push(id)});log(s,"グルメ細胞が進化！ "+actors[a.id].n)}}if(rec&&a.hp>0&&a.cal>0){const st=stats(a);a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*.18));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*.2))}}}
 function recover(s){for(const a of s.party){const st=stats(a),ko=a.hp<=0||a.cal<=0;a.hp=ko?Math.ceil(st.hp*.1):Math.min(st.hp,a.hp+Math.ceil(st.hp*.1));a.cal=ko?Math.ceil(st.cal*.1):Math.min(st.cal,a.cal+Math.ceil(st.cal*.1))}}
 function snapshot(s){const p=copy(s);p.checkpoint=null;p.battle=null;return p}
 function enter(s,id,story){s.checkpoint=snapshot(s);s.stage=id;s.step=0;s.story=story;s.phase="explore";log(s,stages[id].n+"へ出発")}
 function encounter(stage,r=Math.random){const count=1+rnd(5,r);return Array.from({length:count},()=>weighted(stages[stage].pool,r))}
 function battle(s,ids,boss=false){s.phase="battle";s.battle={boss,round:1,foes:ids.map((id,i)=>({id,key:i,hp:enemies[id].hp})),orders:{}};log(s,ids.map(id=>enemies[id].n).join("、")+" が現れた！")}
 function forward(s,r=Math.random){if(s.phase!=="explore")return;const st=stages[s.stage];if(s.step>=st.steps){if(st.boss){battle(s,[st.boss],true);return}if(st.next){log(s,st.event);s.stage=st.next;s.step=0;return}}s.step++;const p=r();if(p<.65)battle(s,encounter(s.stage,r));else if(p<.84){add(s,st.gather,2);s.seen[st.gather]=true;log(s,foods[st.gather].n+"を2個採取")}else if(p<.91){add(s,st.rare);s.seen[st.rare]=true;log(s,"希少食材 "+foods[st.rare].n+" を発見！")}else log(s,"周囲を警戒しながら先へ進んだ。")}
 const alive=a=>a.hp>0&&a.cal>0;
 const damage=(atk,m,def,guard=false,r=Math.random)=>Math.max(1,Math.round((atk*m-def)*(.95+.1*r())*(guard?.5:1)));
 function available(s,a){return ["attack","guard","eat",...(a.id==="basil"?(s.chapter>=2?["heat","kick"]:s.chapter>=1?["heat"]:[]):["fork","knife"])]}
 function win(s){const b=s.battle;const total=b.foes.reduce((v,e)=>v+enemies[e.id].xp,0);for(const a of s.party)xp(s,a,total);const quantities={};for(const e of b.foes){s.kills[e.id]=(s.kills[e.id]||0)+1;const f=enemies[e.id].food;if(f)quantities[f]=(quantities[f]||0)+1}for(const [f,n] of Object.entries(quantities)){for(let i=0;i<n;i++)meal(s,f);add(s,f,n);log(s,foods[f].n+"の余りを"+n+"個入手")}recover(s);log(s,"勝利！ 戦闘EXP "+total+"／食事・小休憩でHPとカロリー10%回復");s.battle=null;
 if(b.boss){if(s.story&&s.stage==="intro"&&s.chapter===0){s.chapter=1;s.party.push(actor("toriko",20));log(s,"トリコ『いい根性だ。今日からお前は俺の弟子だ！』 灼拳を習得。トリコ加入。")}else if(s.story&&s.stage==="baron2"&&s.chapter===2){s.chapter=3;log(s,"トリコと共にガララワニを捕獲！ 小松『この肉、すごいです！』 第1章クリア。")}s.phase="town";s.stage=null;s.checkpoint=null}else s.phase="explore"}
 function resolve(s,r=Math.random){const b=s.battle;if(!b||s.phase!=="battle")return [];const active=s.party.filter(alive);if(!active.length||active.some(a=>!b.orders[a.id]))return [];const plan=active.map(a=>({a,o:b.orders[a.id]}));if(plan.some(({a,o})=>!available(s,a).includes(o.skill)||skills[o.skill].cost>a.cal))return [];
 const guards=new Set(plan.filter(p=>p.o.skill==="guard").map(p=>p.a.id));let stock=s.bag.ration||0;for(const p of plan)if(p.o.skill==="eat"&&--stock<0)return [];
 const actions=[...plan.map(p=>({type:"p",spd:stats(p.a).spd,...p})),...b.foes.filter(e=>e.hp>0).map(e=>({type:"e",spd:enemies[e.id].spd,e}))].sort((a,b)=>b.spd-a.spd);const pops=[];
 function hit(target,n,label,side){target.hp=Math.max(0,target.hp-n);pops.push({side,key:side==="enemy"?target.key:target.id,n});log(s,label+" "+n+"ダメージ")}
 for(const x of actions){if(!s.party.some(alive)||!b.foes.some(e=>e.hp>0))break;if(x.type==="p"){const {a,o}=x;if(!alive(a))continue;const k=skills[o.skill];if(o.skill==="guard"){log(s,actors[a.id].n+"は防御");continue}if(o.skill==="eat"){s.bag.ration--;const st=stats(a);a.hp=Math.min(st.hp,a.hp+Math.ceil(st.hp*.25));a.cal=Math.min(st.cal,a.cal+Math.ceil(st.cal*.35));log(s,actors[a.id].n+"は携帯食で回復");continue}a.cal-=k.cost;for(let i=0;i<k.h;i++){const e=b.foes.find(t=>t.key===o.target&&t.hp>0)||b.foes.find(t=>t.hp>0);if(!e)break;hit(e,damage(stats(a).atk,k.m,enemies[e.id].def,false,r),actors[a.id].n+"の"+k.n+" → "+enemies[e.id].n,"enemy")}if(a.cal===0)log(s,actors[a.id].n+"はカロリー切れで戦闘不能");
 }else{const e=x.e;if(e.hp<=0)continue;const d=enemies[e.id],move=weighted(d.ai.map(z=>[z,z[2]]),r);const living=s.party.filter(alive);const targets=move[3]==="all"?living:[living[rnd(living.length,r)]];for(const a of targets)hit(a,damage(d.atk,move[1],stats(a).def,guards.has(a.id),r),d.n+"の"+move[0]+" → "+actors[a.id].n,"ally")}}
 if(!s.party.some(alive)){const cp=s.checkpoint;if(cp){Object.assign(s,copy(cp));s.checkpoint=null;log(s,"全滅……出発時点へ戻った。")}else{Object.assign(s,fresh());log(s,"全滅……最初の町へ戻った。")}}else if(!b.foes.some(e=>e.hp>0))win(s);else{b.round++;b.orders={}}return pops}
 function retreat(s){if(s.phase==="battle"){if(s.battle.boss)return;s.battle=null;s.phase="explore";log(s,"逃走成功。報酬なし。消費したHP・カロリーは戻らない。")}else if(s.phase==="explore"){s.phase="town";s.stage=null;s.checkpoint=null;log(s,"町に帰還した。")}}
 function story(s){if(s.chapter===0)enter(s,"intro",true);else if(s.chapter===1){s.chapter=2;log(s,"一年後。ホテルグルメの小松がガララワニの捕獲を依頼。十夢の船でバロン諸島へ向かう。炎脚を習得。");enter(s,"baron1",true)}else if(s.chapter===2)enter(s,"baron1",true)}
 return {foods,enemies,actors,skills,stages,need,stats,fresh,actor,alive,available,log,add,meal,enter,encounter,battle,forward,resolve,retreat,story,damage};
})();
