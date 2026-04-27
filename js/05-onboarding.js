// ══════════════════ EXPLORE ONBOARDING ══════════════════
const EXP_BUBBLES=[
  {icon:"🔍",title:"METU 4I Nasıl Çalışır?",text:"METU 4I, kullanıcıların çözdüğü testler sayesinde kullanıcıları tanır ve ihtiyaç duyduğun kişiyi en isabetli şekilde seninle buluşturur.",btn:"Devam →"},
  {icon:"📋",title:"Kategorileri Keşfet",text:"Profilini üç boyutta oluşturuyoruz: ilgi alanları, kişilik özellikleri ve akademik yetenekler. Şimdi bunlara bir göz atalım.",btn:"Göster →"},
];
function showExpBubbles(){
  if(expBubblesShown) return; // don't show again if user went back from test
  expBubblesShown=true;
  expBubbleStep=0; renderExpBubble();
  document.getElementById("exp-bover").classList.add("on");
}
function renderExpBubble(){
  const b=EXP_BUBBLES[expBubbleStep];
  document.getElementById("exp-bicon").textContent=b.icon;
  document.getElementById("exp-btitle").textContent=b.title;
  document.getElementById("exp-btext").textContent=b.text;
  document.getElementById("exp-bbtn").textContent=b.btn;
  document.getElementById("exp-bdots").innerHTML=EXP_BUBBLES.map((_,i)=>`<div class="bcdot ${i===expBubbleStep?"on":""}"></div>`).join("");
}
function skipExpBubble(){
  document.getElementById("exp-bover").classList.remove("on");
  document.getElementById("exp-bskip").style.display="none";
  // User stays on explore, ilgi tab pulses to remind them
  document.querySelectorAll(".cat-tab").forEach(t=>t.classList.remove("pulse-ring"));
  document.getElementById("ct-ilgi").classList.add("pulse-ring");
  document.getElementById("exp-hint-txt").textContent="İstediğinde Giriş Testini başlatabilirsin 👆";
}
function nextExpBubble(){
  document.getElementById("exp-bskip").style.display="none";
  if(expBubbleStep===99){document.getElementById("exp-bover").classList.remove("on");startOnbTest();return;}
  expBubbleStep++;
  if(expBubbleStep<EXP_BUBBLES.length) renderExpBubble();
  else document.getElementById("exp-bover").classList.remove("on");
}
function selectExpCat(cat){
  document.querySelectorAll(".cat-tab").forEach(t=>t.classList.remove("sel","pulse-ring"));
  document.getElementById("ct-"+cat).classList.add("sel");
  renderExpContent(cat);

  if(!expCatVisited[cat]){
    expCatVisited[cat]=true;

    // Sequential pulsing: ilgi → kisilik → akademik
    if(cat==="ilgi" && !expCatVisited.kisilik){
      setTimeout(()=>{
        document.getElementById("ct-kisilik").classList.add("pulse-ring");
        document.getElementById("exp-hint-txt").textContent="Şimdi Kişilik Özellikleri kategorisine dokun 👆";
      },500);
    } else if(cat==="kisilik" && !expCatVisited.akademik){
      setTimeout(()=>{
        document.getElementById("ct-akademik").classList.add("pulse-ring");
        document.getElementById("exp-hint-txt").textContent="Son olarak Akademik Yetenekler kategorisine dokun 👆";
      },500);
    } else if(cat==="akademik"){
      // All 3 visited — 500ms update hint, then 3.5s later show "Hazır mısın?" bubble
      setTimeout(()=>{
        expCatPhase=3;
        document.getElementById("exp-hint-txt").textContent="Harika! Hazırlanıyoruz...";
      },500);
      setTimeout(()=>{
        document.getElementById("exp-bicon").textContent="🚀";
        document.getElementById("exp-btitle").textContent="Hazır mısın?";
        document.getElementById("exp-btext").textContent="3 kısa soru — kısa cevaplar yeterli. Profilini oluşturmaya başlayalım!";
        document.getElementById("exp-bbtn").textContent="Teste Başla →";
        document.getElementById("exp-bskip").style.display="block";
        document.getElementById("exp-bdots").innerHTML="";
        expBubbleStep=99;
        document.getElementById("exp-bover").classList.add("on");
      },3500);
    }
  }
}
function renderExpContent(cat){
  const catData=TEST_GROUPS[cat];
  const tok=TOKEN_PER[cat];
  const cc=document.getElementById("cat-content");
  let html="";
  // Giriş testi — pulsing if feat
  if(cat==="ilgi" && expCatPhase>=1){
    const feat=expCatPhase>=3 || onbTestStarted;
    html+=`<div class="grp-hdr open" id="gh-exp-giris" onclick="toggleExpGrp('exp-giris')">
      <span class="grp-hdr-name">Giriş</span>
      <span class="grp-hdr-meta"><span class="grp-hdr-arrow">›</span></span>
    </div>`;
    html+=`<div class="grp-body open" id="gb-exp-giris">`;
    html+=`<div class="tli ${feat?"feat pulseCard":""}" onclick="startOnbTest()">
      <div class="tli-row1"><span class="tli-name">⭐ Giriş Testi</span><span class="tli-badge ${feat?"new":"gold"}">Başla!</span></div>
      <div class="tli-prog-row"><span class="tli-prog-lbl">İlerleme</span><span class="tli-prog-pct">0%</span></div>
      <div class="tli-bar"><div class="tli-bar-fill" style="width:0%"></div></div>
    </div>`;
    html+=`</div>`;
  }
  // Locked groups
  catData.groups.forEach((grp,gi)=>{
    const eid='exp-'+cat+gi;
    html+=`<div class="grp-hdr" id="gh-${eid}" onclick="toggleExpGrp('${eid}')">
      <span class="grp-hdr-name">${grp.name}</span>
      <span class="grp-hdr-meta">${grp.tests.length} test 🔒 <span class="grp-hdr-arrow">›</span></span>
    </div>`;
    html+=`<div class="grp-body" id="gb-${eid}">`;
    grp.tests.forEach(t=>{
      html+=`<div class="tli" onclick="toast('Ana uygulamadan erişilebilir 🔒')">
        <div class="tli-row1"><span class="tli-name" style="color:var(--tl);">🔒 ${t.name}</span><span class="tli-badge gold">+${tok} token</span></div>
        <div class="tli-prog-row"><span class="tli-prog-lbl">İlerleme</span><span class="tli-prog-pct">0%</span></div>
        <div class="tli-bar"><div class="tli-bar-fill" style="width:0%"></div></div>
      </div>`;
    });
    html+=`</div>`;
  });
  cc.innerHTML=html;
}
function toggleExpGrp(id){
  const hdr=document.getElementById('gh-'+id);
  const body=document.getElementById('gb-'+id);
  if(hdr&&body){hdr.classList.toggle('open');body.classList.toggle('open');}
}

