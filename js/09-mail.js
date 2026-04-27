// ══════════════════ MAIL ══════════════════
function goToMail(){
  const s=getStats(); s.connects=(s.connects||0)+1; saveStats(s); totalConnects++; saveState();
  go("s-mail");
}
// ── Ana uygulama mail overlay fonksiyonları ──
function mmOpen(){
  if(!selectedProfile){ toast("Profil seçilmedi"); return; }
  // Tüm bover'ları kapat — tıklamaları bloke etmesin
  ["done-bover","mail-bover","tok-bover","srch-bover","exp-bover"].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.classList.remove("on");
  });
  document.getElementById("mm-title").textContent=selectedProfile.name+" ile Bağlantı";
  document.getElementById("mm-addr").textContent=selectedProfile.mail;
  const ov=document.getElementById("main-mail-overlay");
  ov.style.display="flex";
  ov.style.flexDirection="column";
  ov.style.alignItems="center";
  ov.style.justifyContent="center";
}
function mmClose(){
  document.getElementById("main-mail-overlay").style.display="none";
  goTo("s-main");
  switchTab("ara", document.getElementById("tb-ara"));
}
function mmOpenGmail(){
  if(!selectedProfile) return;
  const s=encodeURIComponent("METU 4I - Merhaba");
  const b=encodeURIComponent("Merhaba,\n\nMETU 4I üzerinden seninle bağlantı kurmak istedim.\n\nİyi günler!");
  window.open("https://mail.google.com/mail/?view=cm&to="+selectedProfile.mail+"&su="+s+"&body="+b,"_blank");
}
function mmCopyMail(){
  if(!selectedProfile) return;
  navigator.clipboard.writeText(selectedProfile.mail).then(()=>toast("Mail kopyalandı ✓")).catch(()=>toast(selectedProfile.mail));
}
function mmMailSent(){
  mmClose();
  toast((selectedProfile?selectedProfile.name+" ile bağlantı kuruldu! 🎉":"Bağlantı kuruldu! 🎉"));
  goTo("s-main");
  switchTab("ara", document.getElementById("tb-ara"));
}
function showMailBubble(){
  if(!selectedProfile)return;
  document.getElementById("mail-bubble-title").textContent="Bağlantı Kurma Zamanı!";
  document.getElementById("mail-bubble-text").textContent=selectedProfile.name+" ile bağlantı kurmak için bu METU mail adresini kullanabilirsin.";
  document.getElementById("mail-title").textContent=selectedProfile.name+" ile Bağlantı";
  document.getElementById("mail-addr").textContent=selectedProfile.mail;
  document.getElementById("mail-bover").classList.add("on");
}
function closeMailBubble(){document.getElementById("mail-bover").classList.remove("on");}
function openGmail(){
  if(!selectedProfile)return;
  const userName=userInfo.name||"";
  const profileName=selectedProfile.name||"";
  const s=encodeURIComponent("METU 4I - Merhaba "+profileName+"!");
  const b=encodeURIComponent("Merhaba "+profileName+",\n\nSana METU 4I üzerinden ulaştım. Profilini inceledim ve ihtiyaç duyduğum konuda bana yardımcı olabileceğini düşünüyorum.\n\n[Buraya arama amacınızı ve iletişim yönteminizi ekleyin]\n\nUmarım ilgini çeker ve kısa sürede iletişime geçebiliriz.\n\n"+userName);
  window.open("https://mail.google.com/mail/?view=cm&to="+selectedProfile.mail+"&su="+s+"&body="+b,"_blank");
}
function copyMail(){
  if(!selectedProfile)return;
  navigator.clipboard.writeText(selectedProfile.mail).then(()=>toast("Mail kopyalandı ✓")).catch(()=>toast(selectedProfile.mail));
}
function mailSent(){
  if(!onboardingDone){
    showDoneBubble();
  } else {
    document.getElementById("mail-bover").classList.remove("on");
    document.getElementById("done-bover").classList.remove("on");
    toast((selectedProfile?selectedProfile.name+" ile bağlantı kuruldu! 🎉":"Bağlantı kuruldu! 🎉"));
    // s-main'e dön (arama sekmesi açık gelsin)
    goTo("s-main");
    switchTab("ara", document.getElementById("tb-ara"));
  }
}
function mailSkipped(){
  if(!onboardingDone){
    showDoneBubble();
  } else {
    document.getElementById("mail-bover").classList.remove("on");
    document.getElementById("done-bover").classList.remove("on");
    goTo("s-main");
    switchTab("ara", document.getElementById("tb-ara"));
  }
}
function showDoneBubble(){document.getElementById("done-bover").classList.add("on");}

function finishOnboarding(){
  onboardingDone=true;
  const onbKey="m4i_onboarded_"+currentUserEmail;
  localStorage.setItem(onbKey,"1");
  saveState();
  // Tüm bover'ları kapat
  ["done-bover","mail-bover","tok-bover","srch-bover","exp-bover"].forEach(id=>{
    const el=document.getElementById(id);
    if(el) el.classList.remove("on");
  });
  go("s-main");
}

