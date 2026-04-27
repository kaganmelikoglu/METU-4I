// ══════════════════ MAIN TEST ══════════════════
function startMainTest(testId, catId){
  const meta=getTestMeta(testId);
  if(!meta)return;
  currentMT={id:testId,name:meta.name,xp:meta.xp,cat:meta.catId,tokenReward:meta.tokenPer,qs:getTestQs(testId)};
  mtIdx=0; mtAnswers=new Array(currentMT.qs.length).fill("");
  renderMT(); go("s-main-test");
}
function renderMT(){
  const q=currentMT.qs[mtIdx],tot=currentMT.qs.length;
  document.getElementById("mt-cat-name").textContent=currentMT.name;
  document.getElementById("mt-step").textContent="Soru "+(mtIdx+1);
  document.getElementById("mt-total").textContent="/ "+tot;
  document.getElementById("mt-num").textContent="SORU "+(mtIdx+1);
  document.getElementById("mt-text").textContent=q.q;
  document.getElementById("mt-hint").textContent=q.h;
  const ta=document.getElementById("mt-ta"); ta.value=mtAnswers[mtIdx]; ta.placeholder=q.ph;
  document.getElementById("mt-prog").style.width=((mtIdx/tot)*100)+"%";
  document.getElementById("mt-ctr").textContent=mtAnswers[mtIdx].length+" / 200";
  document.getElementById("mt-back").disabled=mtIdx===0;
  document.getElementById("mt-next").textContent=mtIdx===tot-1?"Testi Bitir ✓":"Devam →";
  document.getElementById("mt-next").disabled=mtAnswers[mtIdx].trim().length<2;
  hideWarn("mt");
}
function checkMT(){
  const v=document.getElementById("mt-ta").value;
  mtAnswers[mtIdx]=v;
  document.getElementById("mt-ctr").textContent=v.length+" / 200";
  const tooShort = v.trim().length < 2;
  document.getElementById("mt-next").disabled = tooShort;
  if (!tooShort) hideWarn("mt");
}
function nextMT(){
  const v=document.getElementById("mt-ta").value;
  mtAnswers[mtIdx]=v;
  const res=validateAnswer(v);
  if(!res.ok){showWarn("mt");return;}
  hideWarn("mt");
  if(mtIdx<currentMT.qs.length-1){mtIdx++;renderMT();}else{document.getElementById("mt-prog").style.width="100%";finishMT();}
}
function prevMT(){if(mtIdx>0){mtIdx--;renderMT();}}

function finishMT(){
  completedTests[currentMT.id]=true;
  const s=getStats(); s.tests=(s.tests||0)+1; saveStats(s);
  // Cevapları Supabase'e kaydet
  if(currentUserEmail && currentUserEmail!=="demo"){
    dbSaveTestAnswers(currentUserEmail, currentMT.id, mtAnswers);
  }
  const result=awardXP(currentMT.xp);
  const overlay=document.getElementById("mt-tc-overlay");
  const lv=getLv(xp),next=getNextLv(xp);
  document.getElementById("mt-xp-num").textContent="+"+currentMT.xp+" XP";
  document.getElementById("mt-bar-lv").textContent="Seviye "+lv.level;
  document.getElementById("mt-bar-next").textContent=next?"Seviye "+next.level:"Max";
  overlay.classList.add("on");
  setTimeout(()=>{document.getElementById("mt-bar-fill").style.width=getLvProg(xp)+"%";},300);
  if(result.leveled){
    document.getElementById("mt-lv-ico").textContent=result.newLv.icon;
    document.getElementById("mt-lv-name").textContent=result.newLv.name;
    document.getElementById("mt-lv-sub").textContent="Seviye "+result.newLv.level+" · +"+result.tokEarned+" token kazandın!";
    document.getElementById("mt-fly-num").textContent="+"+result.tokEarned;
    const badge=document.getElementById("mt-lv-badge");
    setTimeout(()=>badge.style.display="block",1200);
    setTimeout(()=>{const fly=document.getElementById("mt-tok-fly");fly.classList.add("go");setTimeout(()=>fly.classList.remove("go"),1200);},1800);
    setTimeout(()=>{overlay.classList.remove("on");badge.style.display="none";document.getElementById("mt-bar-fill").style.width="0%";updateMainUI();renderTestCat(currentMT.cat);goBack();setTimeout(()=>showLU(result.newLv,result.tokEarned),400);},3200);
  }else{
    setTimeout(()=>{overlay.classList.remove("on");document.getElementById("mt-bar-fill").style.width="0%";updateMainUI();renderTestCat(currentMT.cat);goBack();toast("+"+currentMT.xp+" XP kazandın!");},2500);
  }
}

