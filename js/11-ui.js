// ══════════════════ MAIN APP: TESTLER TAB ══════════════════
function switchTestCat(cat, el){
  curTestCat=cat;
  document.querySelectorAll(".tct").forEach(t=>t.classList.remove("on"));
  el.classList.add("on");
  renderTestCat(cat);
}
function toggleGrp(id){
  const hdr=document.getElementById('gh-'+id);
  const body=document.getElementById('gb-'+id);
  hdr.classList.toggle('open');
  body.classList.toggle('open');
}
function renderTestCat(cat){
  const catData=TEST_GROUPS[cat];
  const tok=TOKEN_PER[cat];
  const c=document.getElementById("tst-content"); let html="";
  catData.groups.forEach((grp,gi)=>{
    const doneCount=grp.tests.filter(t=>completedTests[t.id]).length;
    const total=grp.tests.length;
    const gid=cat+gi;
    html+=`<div class="grp-hdr" id="gh-${gid}" onclick="toggleGrp('${gid}')">
      <span class="grp-hdr-name">${grp.name}</span>
      <span class="grp-hdr-meta">${doneCount}/${total} <span class="grp-hdr-arrow">›</span></span>
    </div>`;
    html+=`<div class="grp-body" id="gb-${gid}">`;
    grp.tests.forEach(t=>{
      const done=completedTests[t.id];
      const pct=done?100:0;
      html+=`<div class="tc2 ${done?"done":""}" onclick="${done?"toast('Tamamlandı!')":"startMainTest('"+t.id+"','"+cat+"')"}">
        <div class="tc2-row1"><span class="tc2-name">${t.name}</span><span class="tc2-badge ${done?"done":"gold"}">${done?"✓ Tamamlandı":"+"+t.xp+" XP"}</span></div>
        <div class="tc2-prog-row"><span class="tli-prog-lbl">İlerleme</span><span class="tli-prog-pct">${pct}%</span></div>
        <div class="tc2-bar"><div class="tc2-bar-fill" style="width:${pct}%"></div></div>
      </div>`;
    });
    html+=`</div>`;
  });
  c.innerHTML=html;
}

function updateMainUI(){
  const lv=getLv(xp),next=getNextLv(xp),prog=getLvProg(xp);
  document.getElementById("main-tok").textContent=tokens;
  document.getElementById("main-tok2").textContent=tokens;
  // testler level bar
  document.getElementById("tst-lv-ico").textContent=lv.icon;
  document.getElementById("tst-lv-name").textContent=lv.name;
  document.getElementById("tst-lv-num").textContent="Seviye "+lv.level;
  document.getElementById("tst-lv-pct").textContent=prog+"%";
  document.getElementById("tst-lv-pf").style.width=prog+"%";
  saveState();
}

function switchTab(name,el){
  document.querySelectorAll(".tp").forEach(p=>p.classList.remove("on"));
  document.querySelectorAll(".tb").forEach(t=>t.classList.remove("on"));
  document.getElementById("tp-"+name).classList.add("on"); el.classList.add("on");
  if(name==="test") renderTestCat(curTestCat);
}
function switchK(name){
  document.querySelectorAll(".kpanel").forEach(p=>p.classList.remove("on"));
  document.querySelectorAll(".ktab").forEach(t=>t.classList.remove("on"));
  document.getElementById("kp-"+name).classList.add("on");
  document.getElementById("kt-"+name).classList.add("on");
}

