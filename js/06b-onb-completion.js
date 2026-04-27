// ══════════════════ ONB COMPLETION FLOW ══════════════════
let _onbDone=false, _onbResult=null, _onbStep=0, _onbTokRevealed=false;

function showOnbCard(innerHTML, afterShow){
  const bg=document.getElementById("onb-blur-bg");
  const card=document.getElementById("onb-card");
  const inner=document.getElementById("onb-card-inner");
  bg.style.display="block";
  if(card.classList.contains("open")){
    // fade out, swap, fade in
    card.style.opacity="0";
    card.style.transform="translate(-50%,calc(-50% + 16px))";
    setTimeout(()=>{
      inner.innerHTML=innerHTML;
      card.style.transform="translate(-50%,calc(-50% - 8px))";
      setTimeout(()=>{
        card.style.opacity="1";
        card.style.transform="translate(-50%,-50%)";
        if(afterShow) setTimeout(afterShow, 420);
      },40);
    },260);
  } else {
    inner.innerHTML=innerHTML;
    setTimeout(()=>{
      card.classList.add("open");
      if(afterShow) setTimeout(afterShow, 420);
    },40);
  }
}

function onbStep1(result){
  showOnbCard(`
    <div class="oc-xp-badge oc-xp-anim" style="flex-direction:column;gap:6px;padding:24px;">
      <div class="oc-xp-num" style="font-size:52px;">+100</div>
      <div style="font-size:16px;font-weight:700;color:rgba(255,255,255,.85);letter-spacing:.5px;">XP</div>
    </div>
    <div class="oc-title" style="text-align:center;margin-top:16px;">Giriş testini tamamladın! 🎉</div>
    <button class="oc-btn" style="margin-top:20px;" onclick="onbStep2()">Devam →</button>
  `);
}

function onbStep2(){
  showOnbCard(`
    <div class="xp-gem-wrap"><div class="xp-gem"></div></div>
    <div class="oc-title">XP sistemi nasıl çalışır?</div>
    <div class="oc-sub">METU 4I'da her test çözdüğünde XP kazanırsın. Yeterli XP biriktirdiğinde seviye atlarsın — ve seviye atlamak seni özel ödüllere taşır.</div>
    <button class="oc-btn" onclick="onbStep3()">Göster →</button>
  `);
}

function onbStep3(){
  const result=_onbResult;
  const prev=LEVELS.find(l=>l.level===result.oldLv.level);
  const needed=prev?prev.xpNeeded:100;
  const cardHTML=`
    <div class="oc-title">Seviye Atlıyorsun</div>
    <div style="margin:14px 0 18px;">
      <div class="oc-lv-bar-lbs">
        <span>Seviye ${result.oldLv.level}</span>
        <span>${needed} XP</span>
      </div>
      <div class="oc-lv-bar-track">
        <div class="oc-lv-bar-fill" id="oc-bar-fill"></div>
      </div>
      <div style="font-size:11px;color:#9CA3AF;text-align:right;margin-top:4px;">Seviye ${result.newLv.level}: ${result.newLv.name} ${result.newLv.icon}</div>
    </div>
    <div id="oc-level-reveal" style="display:none;">
      <div class="oc-lv-row">
        <span class="oc-lv-row-ico">${result.newLv.icon}</span>
        <div>
          <div style="font-size:14px;font-weight:800;color:#1E1B2E;">Seviye Atladın! 🎉</div>
          <div style="font-size:12px;color:var(--pm);font-weight:600;">${result.newLv.name}</div>
        </div>
      </div>
      <div id="oc-tok-pack" class="oc-tok-pack" style="margin-top:18px;">
        <span class="oc-gift" id="oc-tok-coin">🎁</span>
        <div class="oc-tok-pack-lbl">Sana özel bir ödül var</div>
        <button class="oc-tok-collect-btn" onclick="onbCollectToken()">Topla →</button>
      </div>
    </div>
  `;
  showOnbCard(cardHTML, ()=>{
    const bar=document.getElementById("oc-bar-fill");
    if(bar){
      bar.style.width="0%";
      void bar.offsetWidth;
      bar.style.width="100%";
    }
    setTimeout(()=>{
      const rev=document.getElementById("oc-level-reveal");
      if(rev) rev.style.display="block";
    },2400);
  });
}

function onbCollectToken(){
  const result=_onbResult;
  // Coin pop animation
  const coin=document.getElementById("oc-tok-coin");
  if(coin) coin.classList.add("collected");
  setTimeout(()=>{
    // Replace pack with counter
    const pack=document.getElementById("oc-tok-pack");
    if(!pack) return;
    pack.innerHTML=`
      <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
        <span class="tok-sym-inline" style="font-size:14px;padding:4px 8px;border-radius:8px;">4I</span>
        <div class="oc-tok-counter" id="oc-tok-counter">0</div>
      </div>
      <div class="oc-tok-counter-lbl">token kazandın</div>
      <button class="oc-btn" onclick="onbStep4()" style="margin-top:8px;">Devam →</button>
    `;
    // Animate counter
    const target=result.tokEarned||50;
    let current=0;
    const duration=900;
    const steps=30;
    const increment=target/steps;
    const iv=setInterval(()=>{
      current=Math.min(current+increment, target);
      const el=document.getElementById("oc-tok-counter");
      if(el) el.textContent=Math.round(current);
      if(current>=target) clearInterval(iv);
    }, duration/steps);
    _onbTokRevealed=true;
  },400);
}

function onbStep4(){
  showOnbCard(`
    <div style="display:inline-flex;align-items:center;justify-content:center;background:linear-gradient(135deg,var(--pm),var(--pd));color:#fff;font-size:18px;font-weight:900;border-radius:12px;padding:10px 16px;margin-bottom:14px;">4I</div>
    <div class="oc-title">Token nasıl kazanılır?</div>
    <div class="oc-sub">Seviye atladıkça hesabına token gelir. Seviyen ne kadar yüksekse, kazandığın token o kadar fazla olur.</div>
    <button class="oc-btn" onclick="onbStep5()">Peki ne işe yarar? →</button>
  `);
}

function onbStep5(){
  showOnbCard(`
    <div style="font-size:36px;margin-bottom:12px;">🔍</div>
    <div class="oc-title">Token ile ara</div>
    <div class="oc-sub">İhtiyaç duyduğun kişiye ulaşmak tokenlar aracılığıyla mümkün. Kazandığın tokenları 4I'da kullan.</div>
    <button class="oc-btn" onclick="onbStep6()">Tamam →</button>
  `);
}
function onbStep6(){
  showOnbCard(`
    <div style="font-size:36px;margin-bottom:12px;">💡</div>
    <div class="oc-title">Arama Yapma</div>
    <div class="oc-sub">Arama yaparken ihtiyaç duyduğun durumu ve aradığın kişinin sahip olmasını istediğin özellikleri anlat.</div>
    <button class="oc-btn" onclick="goToSearch()">Hemen Ara →</button>
  `);
}
function goToSearch(){
  // Close card with fade-out, go to onboarding search screen
  const card=document.getElementById("onb-card");
  const bg=document.getElementById("onb-blur-bg");
  if(card && card.classList.contains("open")){
    card.style.transition="opacity .35s ease-out";
    card.style.opacity="0";
    if(bg) bg.style.transition="opacity .35s ease-out";
    if(bg) bg.style.opacity="0";
    setTimeout(()=>{
      if(bg){ bg.style.display="none"; bg.style.opacity="1"; bg.style.transition=""; }
      card.classList.remove("open");
      card.style.opacity="1";
      card.style.transition="";
      go("s-search");
    },380);
  } else {
    if(bg) bg.style.display="none";
    go("s-search");
  }
}

function finishOnbTest(){
  document.getElementById("onb-prog").style.width="100%";
  navStack=[];  // testi bitirince geri dönüş yok
  // header back button'u gizle
  const backBtn=document.querySelector("#s-test-onb .bar-back");
  if(backBtn) backBtn.style.visibility="hidden";
  if(_onbDone){ showOnbCard(""); onbStep3(); return; } // back button: show last state
  const s=getStats(); s.tests=(s.tests||0)+1; saveStats(s);
  _onbResult=awardXP(100);
  _onbDone=true;
  // Giriş testi cevaplarını Supabase'e kaydet
  if(currentUserEmail && currentUserEmail!=="demo"){
    dbSaveTestAnswers(currentUserEmail, "giris", _onbAnswers);
  }
  _onbStep=1;
  onbStep1(_onbResult);
}


