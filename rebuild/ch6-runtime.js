/* Chapter 6 story runtime. Dependencies are supplied by the existing game engine. */
function createCh6Runtime(D){
 const {scenes,dialogues,allJoined,party,stats,growth,xp,sync,fullRecover,taste,victoryResult,saveVictoryResult,openDialogue,battle,beginStoryChain,endStoryChain,foeData,allocate,harvest,fieldFood,recover,combatStats,damage,courseBonus,coursePower,alive,storyReturn,log}=D;
 const order=Object.keys(scenes), noPort="c6S12_2NoPort";
 dialogues[noPort]={...dialogues.c6S12_2,lines:dialogues.c6S12_2.lines.map(row=>row[0]==="razuro"&&row[1].includes("ロズマやガルド")?[row[0],"なるほど。ロズマが敗れたというのも納得できるな",row[2]]:row)};
 function next(s,id){const n=order[order.indexOf(id===noPort?"c6S12_2":id)+1];if(n)openDialogue(s,n);}
 function reward(s,exp,food=null,regen=false){
  s._roundGrowth??={};s._roundIntake??={};const result=victoryResult(s,{foes:[]},0);result.kind="ch6Meal";
  for(const a of allJoined(s)){
   const row=result.actors.find(x=>x.id===a.id);
   if(exp){xp(s,a,exp);row.mealExp=exp;}
   if(food&&["basil","toriko","coco","sunny"].includes(a.id)){const intake=taste(s,a,food,1);row.intake=intake?[intake]:[];if(intake?.gain&&Object.keys(intake.gain).length)row.adapted.push(food);}
   if(regen&&a.id==="toriko"&&!a.ch6Regen){growth(a,()=>{a.ch6Regen={hp:1.2,atk:1.2,def:1.2,spd:1.1,cal:1.2}});}
   sync(s,a);
  }
  fullRecover(s);result.note=food?"センチュリースープ実食！":regen?"トリコの左腕が完全再生！":"食事経験値 "+exp.toLocaleString();saveVictoryResult(s,result);
  delete s._roundGrowth;delete s._roundIntake;
 }
 function stage(s,id,step=0){s.phase="explore";s.story=true;s.stage=id;s.step=step;s.freeRun=null;s.battle=null;s.rareFound=null;s.lastFind=null;}
 function fight(s,key,ids,roster,scene){if(roster)party(s,roster);s.ch6Fight=key;s.phase="explore";s.story=true;battle(s,ids,true,scene?{retryScene:scene}:{});}
 function start(s){s.chapter=7;party(s,["basil","toriko"]);openDialogue(s,"c6S01_1");}
 function forward(s,r,randomEvent){if(!s.story)return false;if(s.stage==="iceField"){s.step=Math.min(12,s.step+1);if(s.step===6&&!s.flags.dialogue_c6S08_2){openDialogue(s,"c6S08_1");return true}if(s.step>=12){openDialogue(s,"c6S09_1");return true}randomEvent(s,r);return true}if(s.stage==="iceMountain"){s.step=Math.min(10,s.step+1);if(s.step>=10){openDialogue(s,"c6S10_1");return true}randomEvent(s,r);return true}return false;}
 function dialogueNext(s,id){
  switch(id){
   case "c6S02_1":next(s,id);if(!s.flags.ch6Meal2){s.flags.ch6Meal2=true;reward(s,10000);}return;
   case "c6S03_1":next(s,id);if(!s.flags.ch6Meal3){s.flags.ch6Meal3=true;reward(s,20000);}return;
   case "c6S04_1":s.flags.setsunoOpen=true;break;
   case "c6S06_1":if(s.stage!=="iceShip")stage(s,"iceShip");fight(s,"ship",Array(3).fill("greatLeg"),["basil","toriko"],id);return;
   case "c6S07_2":stage(s,"iceField",1);return;
   case "c6S08_1":fight(s,"bison",Array(3).fill("freezerBison"),["basil","toriko"],id);return;
   case "c6S08_2":fullRecover(s);return;
   case "c6S09_1":stage(s,"iceMountain");return;
   case "c6S10_1":fight(s,"pairInsects",["jamGrasshopper","jongalStag","butterflyWorm"],["basil","toriko"],id);return;
   case "c6S12_1":delete s.ch6BasilIntroReplay;beginStoryChain(s,"ch6Basil",{scene:"c6S10_2"});fight(s,"basil1",Array(3).fill("jamGrasshopper"),["basil"],"c6S10_2");return;
   case "c6S13_1":fight(s,"razuro",["razuro"],["basil"],id);s.battle.foes[0].razuroPhase=1;s.battle.foes[0].razuroBalance20261215=true;return;
   case "c6S13Full":if(!razuroTransition(s)&&s.battle?.foes[0]?.hp<=0)win(s);return;
   case "c6S13_2":if(!razuroTransition(s)&&s.battle?.foes[0]?.hp<=0)win(s);return;
   case "c6S16_1":beginStoryChain(s,"ch6Tommy",{scene:id});fight(s,"tommy1",Array(3).fill("jamGrasshopper"),["toriko"],id);return;
   case "c6S16_2":fight(s,"tommy2",["tommyRod"],["toriko"],id);return;
   case "c6S16_3":{const a=s.party.find(a=>a.id==="toriko");a.hp=Math.max(a.hp,Math.ceil(stats(a).hp*.75));fight(s,"tommy3",["tommyRodFull"],["toriko"],id);s.battle.foes[0].hp=Math.max(0,700000-(s.ch6TommyDamage||0));if(s.battle.foes[0].hp===0)win(s);return;}
   case "c6S16_4":s.flags.ch6LegSkills=true;for(const a of s.party)sync(s,a);break;
   case "c6S18_1":party(s,["basil","toriko"]);for(const a of s.party){a.hp=Math.max(1,a.hp);a.cal=Math.max(1,a.cal)}break;
   case "c6S23_3":fullRecover(s);break;
   case "c6S28_1":s.flags.ch6ArmsLost=false;next(s,id);if(!s.flags.ch6Regen){s.flags.ch6Regen=true;reward(s,0,null,true);}return;
   case "c6S29_1":if(!s.flags.centurySoupClear){s.flags.centurySoupClear=true;party(s,["basil","toriko"]);reward(s,100000,"centurySoup");const t=s.party.find(a=>a.id==="toriko");growth(t,()=>{t.course??={};t.course["スープ"]="centurySoup";});s.phase="town";s.stage=null;s.step=0;s.battle=null;s.checkpoint=null;delete s.ch6TommyDamage;storyReturn(s);s.victory.kind="ch6Clear";s.victory.note="第6章クリア！ アイスヘル自由探索を解放。";s.victory.nextLabel="町へ戻る";}return;
  }
  next(s,id);
 }
 function razuroTransition(s){
  if(s.ch6Fight!=="razuro")return false;const b=s.battle,e=b?.foes[0];if(!e||e.id!=="razuro")return false;
  const max=foeData(e).hp,phase=e.razuroPhase||1;
  if(phase===1&&e.hp<=max*.7){e.razuroPhase=2;openDialogue(s,"c6S13Full");return true;}
  if(phase===2&&e.hp<=max*.4){e.razuroPhase=3;if(!s.flags.ch6HeatImpact){s.flags.ch6HeatImpact=true;for(const a of s.party)sync(s,a);openDialogue(s,"c6S13_2");return true;}}
  return false;
 }
 function afterRound(s,r){
  if(!s.story||!s.ch6Fight||!s.party.some(alive))return false;const b=s.battle,e=b.foes[0];
  if(s.ch6Fight==="razuro"&&razuroTransition(s)){b.round++;b.orders={};return true;}
  if(s.ch6Fight==="tommy3"&&(b.round>=3||e.hp<=0)){win(s,r);return true;}
  return false;
 }
 function win(s,r=Math.random){
  const b=s.battle,key=s.ch6Fight,e=b.foes[0],total=b.foes.reduce((v,f)=>v+foeData(f).xp,0),result=victoryResult(s,b,total),chain=!["ship","bison"].includes(key);result.noRecovery=chain;
  for(const a of allJoined(s)){const hp=a.hp,cal=a.cal;xp(s,a,total);if(chain){a.hp=hp;a.cal=cal;}}
  for(const f of b.foes){s.kills[f.id]=(s.kills[f.id]||0)+1;allocate(s,"kill",f.id,1);}
  if(!chain){const f=foeData(e).food;if(f){const n=b.foes.reduce((v,z)=>v+harvest(z.id,false,r),0);fieldFood(s,f,n,result);}if(key==="bison")fullRecover(s);else recover(s);}
  if(key==="tommy2"){const a=s.party.find(p=>p.id==="toriko"),st=combatStats(s,a);a.hp=Math.max(1,a.hp-Math.round(damage(1200,2.8,st.def,false,r)*(1-(courseBonus(a).damageReduction||0))));s.flags.ch6Nail13=true;s.flags.ch6ArmsLost=true;sync(s,a);let n=0;for(let i=0;i<13;i++)n+=damage(st.atk,1.3,450,false,r,coursePower(a,"nail13"));s.ch6TommyDamage=(e.ch6Damage||120000-e.hp)+n;log(s,"13連釘パンチ！ "+n.toLocaleString()+"ダメージ（消費CAL0）");}
  s.phase="explore";s.battle=null;delete s.ch6Fight;
  switch(key){
   case "ship":openDialogue(s,"c6S06_2");break;
   case "bison":openDialogue(s,"c6S08_2");break;
   case "pairInsects":openDialogue(s,"c6S10_2");break;
   case "basil1":fight(s,"basil2",Array(3).fill("jongalStag"));break;
   case "basil2":fight(s,"basil3",Array(2).fill("butterflyWorm"));break;
   case "basil3":openDialogue(s,s.flags.kyobakuClear?"c6S12_2":noPort);break;
   case "razuro":endStoryChain(s,"ch6Basil");openDialogue(s,"c6S14_1");break;
   case "tommy1":fight(s,"tommyInsects2",["jongalStag","jongalStag","butterflyWorm"],["toriko"]);break;
   case "tommyInsects2":openDialogue(s,"c6S16_2");break;
   case "tommy2":openDialogue(s,"c6S16_3");break;
   case "tommy3":endStoryChain(s,"ch6Tommy");s.flags.ch6LegSkills=true;for(const a of s.party)sync(s,a);openDialogue(s,"c6S16_4");break;
  }
  result.note="戦闘EXP "+total.toLocaleString()+(chain?"／連戦回復なし":"");saveVictoryResult(s,result);
 }
 return {start,forward,dialogueNext,afterRound,win};
}
