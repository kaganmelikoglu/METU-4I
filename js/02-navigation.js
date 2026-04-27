// ══════════════════ NAVIGATION ══════════════════
let cur="s-splash";
function go(id){
  const c=document.getElementById(cur),n=document.getElementById(id);
  if(!c||!n)return;
  navStack.push(cur);
  c.classList.add("exit"); setTimeout(()=>c.classList.remove("active","exit"),330);
  n.classList.add("active"); cur=id; onEnter(id);
}
function goTo(id){
  const c=document.getElementById(cur),n=document.getElementById(id);
  if(!c||!n)return;
  c.classList.add("exit"); setTimeout(()=>c.classList.remove("active","exit"),330);
  n.classList.add("active"); cur=id; onEnter(id);
}
function goBack(){if(navStack.length)goTo(navStack.pop());}
function onEnter(id){
  if(id==="s-token"){
    updateTokScreen();
    navStack=[];  // no going back — prevents XP exploit
  }
  if(id==="s-search" && !onboardingDone){
    navStack=[];  // no going back from onboarding search either
  }
  if(id==="s-login"){
    // Always clear login fields for security
    document.getElementById("l-mail").value="";
    document.getElementById("l-pass").value="";
    document.getElementById("login-err").classList.remove("on");
  }
  if(id==="s-explore"){
    if(onbTestStarted && !onboardingDone){
      // User came back from test — show reminder, pulse ilgi + giris testi
      setTimeout(()=>{
        document.querySelectorAll(".cat-tab").forEach(t=>t.classList.remove("pulse-ring"));
        document.getElementById("ct-ilgi").classList.add("pulse-ring");
        document.getElementById("exp-hint-txt").textContent="İstediğinde Giriş Testini başlatabilirsin 👆";
        // Also re-render ilgi so giris testi card pulses
        if(document.getElementById("ct-ilgi").classList.contains("sel")) renderExpContent("ilgi");
      },200);
    } else {
      setTimeout(showExpBubbles,400);
    }
  }
  if(id==="s-search"){initExamples();if(!srchBoverShown){srchBoverShown=true;setTimeout(()=>document.getElementById("srch-bover").classList.add("on"),600);}}
  if(id==="s-mail"){
    // Her girişte tüm bover'ları kapat
    document.getElementById("done-bover").classList.remove("on");
    document.getElementById("mail-bover").classList.remove("on");
    // Mail verilerini doldur
    if(selectedProfile){
      document.getElementById("mail-title").textContent=selectedProfile.name+" ile Bağlantı";
      document.getElementById("mail-addr").textContent=selectedProfile.mail;
    }
    // onboardingDone'ı localStorage'dan tekrar oku (en güvenli yol)
    const _onbKey="m4i_onboarded_"+currentUserEmail;
    const _isOnboarded=!!localStorage.getItem(_onbKey);
    if(_isOnboarded) onboardingDone=true;
    // Sadece gerçekten eğitimdeyse balonu göster
    if(!onboardingDone) setTimeout(showMailBubble,400);
  }
  if(id==="s-my-profile"){ renderMyProfile(); }
  if(id==="s-main"){ renderTestCat(curTestCat); updateMainUI(); initExamples(); }
}

