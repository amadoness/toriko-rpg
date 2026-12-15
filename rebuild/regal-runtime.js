/* Chapter 4 story and encounter controller. Dependencies are passed from the existing battle core. */
function createRegalRuntime(ctx){
 const {allJoined,actor,sync,log,stages,openDialogue,battle,stats,foeData,alive,unlockAuto,weighted,rnd,collectFood,victoryResult,xp,allocate,enemies,repeatYields,yields,randomInt,harvest,fieldFood,recover,saveVictoryResult,need,markFood,taste,growth,adaptationGain,fullRecover,storyReturn,enter,damage,snapshot,encounter,nearbyHuntPool,beginStoryChain,endStoryChain,resetPrematureJewel}=ctx;
 function regalParty(s,ids){const people=allJoined(s);for(const id of ids){if(!people.some(a=>a.id===id)){const t=people.find(a=>a.id==="toriko");people.push(actor(id,Math.max(1,(t?.lv||20)-(id==="coco"?5:0))))}}s.party=ids.map(id=>people.find(a=>a.id===id));s.reserve=people.filter(a=>!ids.includes(a.id));for(const a of s.party)delete a.away;for(const a of s.reserve)a.away=true;for(const a of s.party)sync(s,a)}
 function regalStage(s,id,step=0){if(s.storyReplay?.stage!==id)delete s.storyReplay;s.stage=id;s.step=step;s.phase="explore";s.story=true;s.freeRun=null;s.battle=null;s.rareFound=null;s.lastFind=null;log(s,stages[id].n+"へ進んだ")}
 function regalScene(s,id){s.battle=null;s.phase="explore";openDialogue(s,id)}
 function regalSolo(s,id,enemy,phase=0){const scene=enemy==="starjun"&&phase===3?"rFinal":{gido:"rGidoFight",sedoll:"rSedoll",rozma:"rRozma"}[enemy],retry=scene?snapshot(s):null;if(retry){if(enemy==="sedoll")retry.step=9;if(enemy==="rozma")retry.step=7;if(enemy==="starjun"&&phase===3){retry.stage="regalDeep";retry.step=8;}}regalParty(s,[id]);regalStage(s,"regalSolo");battle(s,[enemy],true,retry?{retryState:retry,retryScene:scene}:{});s.battle.starPhase=phase;if(enemy==="starjun"){s.battle.foes[0].hp=s.flags.starHp??30000;if(phase===2){s.battle.auto.toriko={end:5,used:true};log(s,"トリコ：オートファジー発動！ "+autoBuffText()+"（5ラウンド）");}if(phase===3)s.flags.starFinalStart=s.battle.foes[0].hp}}
 const autoFactors={atk:1.5,def:1.3,spd:1.5};
 function autoBuffText(){return "攻撃力+"+Math.round((autoFactors.atk-1)*100)+"%・防御力+"+Math.round((autoFactors.def-1)*100)+"%・素早さ+"+Math.round((autoFactors.spd-1)*100)+"%"}
 function autoRemaining(s,a){const z=s.battle?.auto?.[a.id];return z&&alive(a)?Math.max(0,z.end-s.battle.round+1):0}
 function combatStats(s,a){const q=stats(a);if(autoRemaining(s,a))for(const [k,v] of Object.entries(autoFactors))q[k]=Math.floor(q[k]*v);return q}
 function regalFloor(s,e){const b=s.battle;if(["gido","sedoll"].includes(e.id))return Math.ceil(foeData(e).hp*.2);if(e.id==="rozma"&&!s.flags.heatFreeze)return Math.ceil(foeData(e).hp*.5);if(e.id==="starjun"&&(b.starPhase<3||!e.armCut))return 1;return 0}
 function regalInterruption(s){const b=s.battle;if(!s.story||!b||!s.stage?.startsWith("regal"))return false;const e=b.foes[0],t=s.party[0];return e.id==="rozma"&&!s.flags.heatFreeze&&e.hp<=regalFloor(s,e)||e.id==="starjun"&&(b.starPhase===1&&(t.hp<=Math.ceil(stats(t).hp*.3)||t.cal<=0)||b.starPhase===2&&(!alive(t)))}
 function regalAfterRound(s,r){const b=s.battle;if(!b||!s.story||!s.stage?.startsWith("regal"))return false;const e=b.foes[0],t=s.party[0];if(e.id==="rozma"&&!s.flags.heatFreeze&&e.hp<=regalFloor(s,e)&&alive(t)){b.round++;b.orders={};openDialogue(s,"rHeatFreeze");return true}if(e.id!=="starjun")return false;
 if(b.starPhase===1&&(t.hp<=Math.ceil(stats(t).hp*.3)||!alive(t))){s.flags.starHp=e.hp;regalScene(s,"rRinHurt");return true}
 if(b.starPhase===2){if(!alive(t)||b.round>=5){s.flags.starHp=e.hp;const first=!s.flags.dialogue_rAutoTalk;regalScene(s,first?"rAutoTalk":"rDefeat");s.flags.starAutoDefeat=true;return true}if(!s.flags.dialogue_rAutoTalk){b.round++;b.orders={};openDialogue(s,"rAutoTalk");return true}}
 if(b.starPhase===3&&!alive(t))return false;
 if(b.starPhase===3&&b.round===1&&!e.armCut){b.round=2;b.orders={};openDialogue(s,"rArm");return true}return false}
 function regalRandom(s,r,nearby=false){const id=s.stage,p=r(),free=!s.story&&!s.special,inside=id==="regalInside"||id==="regalDeep",white=id==="regalWhite",limit=white?.65:.60;
 if(!nearby&&free&&id==="regalPlateau"&&p>=.86&&p<.87){battle(s,["regalMammoth"],true);return}
 if(!nearby&&free&&id==="regalFree"&&s.freeRun?.bossDone&&p>=.87&&p<.89){battle(s,["devilKeeper"],true,{freeBoss:"repeat"});return}
 if(p<limit){battle(s,encounter(id,r,nearby?nearbyHuntPool(s):stages[id].pool));return}
 if(p<limit+.25){const f=weighted(REGAL_CHAPTER.gather[id],r),n=1+rnd(3,r);s.lastFind=collectFood(s,f,n);return}
 if(p<limit+.26){const f=inside?"rock_cheese":"silver_melon";s.lastFind=collectFood(s,f,inside?5:1,!inside);if(!inside)s.rareFound=f;return}
 if(p<(limit+.26+1)/2){battle(s,encounter(id,r,nearby?nearbyHuntPool(s):stages[id].pool));return}const f=weighted(REGAL_CHAPTER.gather[id],r);s.lastFind=collectFood(s,f,1+rnd(3,r))}
 function regalForward(s,r){s.step++;switch(s.stage){case "regalBlack":if(s.step>=6){s.step=6;openDialogue(s,"rRock");return}break;case "regalWhite":if(s.step===6&&!(s.storyReplay?.stage===s.stage&&s.storyReplay.passed>=6)){battle(s,["rubanda"],false,{localRetry:true});return}if(s.step===11&&!s.flags.dialogue_rRin){openDialogue(s,"rRin");return}if(s.step>=15){s.step=15;openDialogue(s,"rHigh");return}break;case "regalInside":if(s.step>=10){s.step=10;openDialogue(s,"rSedoll");return}break;case "regalDeep":if(s.step>=8){s.step=8;openDialogue(s,"rRozma");return}break;default:return}regalRandom(s,r)}
 function regalWin(s,r){const b=s.battle,first=b.foes[0],id=first.id,solo=s.story&&["gido","sedoll","rozma","starjun"].includes(id),chain=s.story&&(solo||b.boss),free=!s.story&&!s.special,total=b.foes.reduce((v,e)=>{const d=foeData(e);return v+(free&&!["devilKeeper","regalMammoth"].includes(e.id)?Math.round(d.xp*(d.food?.5:.75)):d.xp)},0),res=victoryResult(s,b,total);
 res.noRecovery=chain;const before=Object.fromEntries(allJoined(s).map(a=>[a.id,[a.hp,a.cal]]));for(const a of allJoined(s)){const reward=solo&&!s.party.includes(a)?0:total;const row=res.actors.find(x=>x.id===a.id);row.battleExp=reward;if(reward)xp(s,a,reward)}
 const quantities={};for(const e of b.foes){if(e.captured)continue;const old=s.kills[e.id]||0;s.kills[e.id]=old+1;allocate(s,"kill",e.id,1);const food=enemies[e.id].food;if(!food)continue;let n;if(["devilKeeper","regalMammoth"].includes(e.id)){const q=old?repeatYields[e.id]:yields[e.id];n=randomInt(q[0],q[1],r)}else n=free?Math.ceil(harvest(e.id,false,r)/2):harvest(e.id,false,r);quantities[food]=(quantities[food]||0)+n;if(free&&s.stage==="regalPlateau"&&e.id==="regalMammoth")quantities.jewel_meat=(quantities.jewel_meat||0)+randomInt(1,3,r)}
 for(const [f,n] of Object.entries(quantities))fieldFood(s,f,n,res);if(chain){for(const a of allJoined(s)){a.hp=before[a.id][0];a.cal=before[a.id][1]}}else recover(s);s.battle=null;s.phase="explore";
 if(solo){if(id==="starjun")endStoryChain(s,"starjun");const next={gido:"rGidoWin",sedoll:"rSedollWin",rozma:"rRozWin",starjun:"rFinish"}[id];openDialogue(s,next);res.note="タイマン戦：戦闘EXPは本人のみ／回復なし"}
 else if(s.story&&b.boss&&id==="rockDrum")openDialogue(s,"rSplit");
 else if(s.story&&b.boss&&id==="heavycliff")openDialogue(s,"rCoco");
 else if(free&&id==="devilKeeper"&&b.freeBoss){s.freeRun??={bossDone:false,bossWins:0};s.freeRun.bossDone=true;s.freeRun.bossWins++;res.note="デビルキーパー撃破！ 探索を続けられる。"}
 else if(free&&id==="regalMammoth")res.note="リーガルマンモス撃破！ 肉とジュエルミートを獲得！";
 if(chain&&!res.note)res.note="連戦回復なし";saveVictoryResult(s,res)}
 function jewelRecover(a){const st=stats(a);a.hp=st.hp;a.cal=st.cal;}
 function regalJewel(s,first){const ids=first?["toriko"]:["basil","coco","sunny"],flag=first?"jewelToriko":"jewelFeast";if(s.flags[flag])return;
 const rows=allJoined(s).map(a=>({id:a.id,lvBefore:a.lv,before:stats(a),battleExp:0,mealExp:0,adapted:[],intake:[]}));s._roundGrowth={};s._roundIntake={};s.flags[flag]=true;markFood(s,"jewel_meat");
 if(first&&!s.flags.jewelLegacyExpKept){const exp=Math.max(30000,...allJoined(s).map(a=>need(a.lv)-a.xp));for(const a of allJoined(s)){xp(s,a,exp);rows.find(x=>x.id===a.id).mealExp=exp}}
 for(const a of allJoined(s).filter(a=>ids.includes(a.id))){const row=rows.find(x=>x.id===a.id),record=taste(s,a,"jewel_meat",1);growth(a,()=>{a.jewelEvolved=true});row.intake=[record].filter(Boolean);row.adapted=["jewel_meat"];sync(s,a);jewelRecover(a);row.fullRecovery=true;log(s,a.id==="toriko"?"トリコ：ジュエルミート実食！ HP・カロリー全回復！":({basil:"バジル",coco:"ココ",sunny:"サニー"}[a.id]||a.id)+"：HP・カロリー全回復！")}
 for(const row of rows){const a=allJoined(s).find(x=>x.id===row.id);row.afterMeal=stats(a);row.after=stats(a);row.adaptGain=ids.includes(a.id)?adaptationGain("jewel_meat",a.id,a.eaten.jewel_meat||0,a):{}}
 if(!first)fullRecover(s);const result={kind:"jewelFeast",version:1,food:[],captured:[],sales:[],goldBefore:s.gold,battleExp:0,actors:rows,note:first?"ジュエルミート実食！ フォーク5倍・ナイフ6倍・10連釘パンチ習得":"ジュエルミート実食！ バジル・ココ・サニーのグルメ細胞が進化／バジルの全5技が強化"};saveVictoryResult(s,result);delete s._roundGrowth;delete s._roundIntake;}
 function regalClear(s){s.flags.regalClear=true;s.phase="town";s.stage=null;s.step=0;s.story=false;s.freeRun=null;s.battle=null;s.checkpoint=null;fullRecover(s);regalParty(s,["basil","toriko","terry"]);storyReturn(s);log(s,"第4章 ジュエルミート編 CLEAR！ 第1ビオトープ自由探索解放。")}
 function regalDialogueNext(s,id){const next=x=>openDialogue(s,x);switch(id){
 case "rMeal":if(!s.flags.regalMeal){for(const a of allJoined(s))xp(s,a,2000);fullRecover(s);s.flags.regalMeal=true}next("rSunny");break;
 case "rSunny":regalParty(s,["basil","toriko","sunny","terry"]);if(s.phase==="town")enter(s,"regalBlack",true);else regalStage(s,"regalBlack");s.step=1;next("rStart");break;
 case "rStart":case "rRin":break;
 case "rRock":battle(s,["rockDrum","rockDrum","rockDrum"],true,{retryScene:"rRock"});break;
 case "rSplit":regalParty(s,["basil","toriko"]);regalStage(s,"regalWhite",1);break;
 case "rHigh":regalParty(s,["basil","toriko","sunny"]);battle(s,["heavycliff","heavycliff","heavycliff"],true,{retryScene:"rHigh"});break;
 case "rCoco":regalParty(s,["basil","toriko","sunny","coco"]);s.flags.regalCoco=true;for(const a of s.party)sync(s,a);next("rPoison");break;
 case "rPoison":next("rGido");break;
 case "rGido":next("rRozIntro");break;
 case "rRozIntro":next("rTerry");break;
 case "rTerry":next("rGidoFight");break;
 case "rGidoFight":regalSolo(s,"coco","gido");break;
 case "rGidoWin":regalParty(s,["basil","toriko","sunny"]);regalStage(s,"regalInside");next("rInside");break;
 case "rInside":break;
 case "rSedoll":regalSolo(s,"sunny","sedoll");break;
 case "rSedollWin":next("rSunnyOut");break;
 case "rSunnyOut":regalParty(s,["basil","toriko"]);regalStage(s,"regalDeep");next("rStarApproach");break;
 case "rStarApproach":break;
 case "rRozma":regalSolo(s,"basil","rozma");break;
 case "rHeatFreeze":s.flags.heatFreeze=true;{const a=s.party[0];sync(s,a);a.cal=Math.max(a.cal,45)}break;
 case "rRozWin":regalParty(s,["basil","toriko"]);next("rStar");break;
 case "rStar":{resetPrematureJewel(s);delete s.flags.auto_toriko;regalParty(s,["basil","toriko"]);const state=snapshot(s);state.stage="regalDeep";state.step=8;state.phase="explore";state.story=true;for(const k of ["starHp","starFinalStart","starAutoDefeat","dialogue_rAutoTalk","dialogue_rArm"])delete state.flags[k];beginStoryChain(s,"starjun",{scene:"rStar"},state);for(const k of ["starHp","starFinalStart","starAutoDefeat","dialogue_rAutoTalk","dialogue_rArm"])delete s.flags[k];regalSolo(s,"toriko","starjun",1);break;}
 case "rRinHurt":next("rDemon");break;
 case "rDemon":next("rAuto");break;
 case "rAuto":{const t=s.party[0];unlockAuto(s,"toriko");t.hp=Math.ceil(stats(t).hp*.5);t.cal=stats(t).cal;regalSolo(s,"toriko","starjun",2)}break;
 case "rAutoTalk":if(s.flags.starAutoDefeat)next("rDefeat");break;
 case "rDefeat":next("rBasil");break;
 case "rBasil":next("rJewel");break;
 case "rJewel":next("rAwake");break;
 case "rAwake":next("rFinal");regalJewel(s,true);break;
 case "rFinal":{const t=allJoined(s).find(a=>a.id==="toriko");if(t&&s.flags.jewelToriko&&!s.retryingFinal){jewelRecover(t);log(s,"ジュエルミートの効果：トリコのHP・カロリー全回復！")}delete s.retryingFinal;regalSolo(s,"toriko","starjun",3);break;}
 case "rArm":{const b=s.battle,e=b.foes[0],t=s.party[0];e.armCut=true;e.hp=Math.max(0,e.hp-damage(stats(t).atk,6,foeData(e).def));if(e.hp<=0)regalWin(s,Math.random());}break;
 case "rFinish":next("rRinSaved");break;
 case "rRinSaved":next("rReunion");break;
 case "rReunion":regalParty(s,["basil","toriko","coco","sunny"]);next("rFeast");break;
 case "rFeast":regalJewel(s,false);regalClear(s);if(s.victory)s.victory.nextLabel="町へ戻る";break;
 }}
 return {combatStats,autoBuffText,autoRemaining,regalFloor,regalInterruption,regalAfterRound,regalRandom,regalForward,regalWin,regalDialogueNext};
}
