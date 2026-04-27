// ══════════════════ REGISTER / KVKK ══════════════════
function toggleInfoTip(e){
  e.stopPropagation();
  const t=document.getElementById("info-tip");
  t.style.display=t.style.display==="none"?"block":"none";
}
function handleKvkkRowClick(e){
  if(e.target.id==="kvkk-read-link")return;
  if(!kvkkRead){toast("Önce 'Oku →' butonuna bas.");return;}
  kvkkChecked=!kvkkChecked;
  document.getElementById("kvkk-cb").checked=kvkkChecked;
  document.getElementById("kvkk-mcb").checked=kvkkChecked;
  checkReg();
}
function checkReg(){
  const m=document.getElementById("r-mail").value;
  const p=document.getElementById("r-pass").value;
  const p2=document.getElementById("r-pass2").value;
  const mok=m.endsWith("@metu.edu.tr"),pok=p.length>=8,p2ok=p===p2&&p.length>0;
  const mm=document.getElementById("rm-m"),pm=document.getElementById("rp-m"),p2m=document.getElementById("rp2-m");
  if(m.length>3){mm.className="im "+(mok?"ok":"err");mm.textContent=mok?"✓ Geçerli METU maili":"Yalnızca @metu.edu.tr kabul edilir";}
  if(p.length>0){pm.className="im "+(pok?"ok":"err");pm.textContent=pok?"✓ Şifre uygun":"En az 8 karakter gerekli";}
  if(p2.length>0){p2m.className="im "+(p2ok?"ok":"err");p2m.textContent=p2ok?"✓ Şifreler eşleşiyor":"Şifreler eşleşmiyor";}
  document.getElementById("r-btn").disabled=!(mok&&pok&&p2ok&&kvkkChecked);
}
async function doRegister(){
  const email=document.getElementById("r-mail").value;
  const pass=document.getElementById("r-pass").value;
  const btn=document.getElementById("r-btn");
  btn.disabled=true;
  btn.textContent="Kaydediliyor...";
  const result = await dbRegisterUser(email, pass);
  if(!result.success){
    toast(result.error);
    btn.disabled=false;
    btn.textContent="Kayıt Ol";
    return;
  }
  document.getElementById("reg-ok").classList.add("on");
  setTimeout(()=>go("s-login"),2000);
}
function openKVKK(){
  kvkkRead=true;
  document.getElementById("kvkk-mcb").checked=kvkkChecked;
  document.getElementById("kvkk-modal").classList.add("on");
}
function closeKVKK(){document.getElementById("kvkk-modal").classList.remove("on");}
function toggleModalCB(){
  const mcb=document.getElementById("kvkk-mcb");
  mcb.checked=!mcb.checked;
  kvkkChecked=mcb.checked;
  document.getElementById("kvkk-cb").checked=kvkkChecked;
  checkReg();
}
function acceptKVKK(){
  kvkkChecked=true;
  document.getElementById("kvkk-mcb").checked=true;
  document.getElementById("kvkk-cb").checked=true;
  closeKVKK(); checkReg();
}


// ══════════════════ LOGIN ══════════════════
async function doLogin(){
  const email=document.getElementById("l-mail").value.trim();
  const pass=document.getElementById("l-pass").value;
  const eb=document.getElementById("login-err"),et=document.getElementById("login-err-txt");
  const btn=document.getElementById("l-btn");
  btn.disabled=true;
  btn.textContent="Giriş yapılıyor...";
  const result = await dbLoginUser(email, pass);
  if(!result.success){
    et.textContent=result.error;
    eb.classList.add("on");
    btn.disabled=false;
    btn.textContent="Giriş Yap";
    return;
  }
  eb.classList.remove("on");
  currentUserEmail=email;
  clearIncompleteState(email);
  await dbSyncOnLogin(email);
  const onbKey="m4i_onboarded_"+email;
  if(localStorage.getItem(onbKey)){loadSavedState(email);go("s-main");}
  else{go("s-info");}
}
function demoSkip(){
  currentUserEmail="demo";
  if(localStorage.getItem("m4i_onboarded_demo")){
    loadSavedState("demo"); go("s-main");
  } else {
    go("s-info");
  }
}


// ══════════════════ INFO ══════════════════
function checkInfo(){
  const n=document.getElementById("i-name").value.trim();
  const b=document.getElementById("i-bdate").value;
  const y=document.getElementById("i-year").value;
  const d=document.getElementById("i-dept").value;
  document.getElementById("i-btn").disabled=!(n&&b&&y&&d);
  if(n&&b&&y&&d) userInfo={name:n,birthdate:b,year:y,department:d};
}
function saveInfo(){
  const profileData={
    name: userInfo.name||"",
    birthdate: userInfo.birthdate||"",
    year: userInfo.year||"",
    department: userInfo.department||""
  };

  // Profil verisini ayrı key'e kaydet (dbPushState bunu okuyacak)
  localStorage.setItem("m4i_profile_"+currentUserEmail, JSON.stringify(profileData));

  const entry={id:Date.now().toString(36)+Math.random().toString(36).slice(2),timestamp:new Date().toISOString(),...profileData};
  const users=getUsers(); users.push(entry); saveUsers(users);

  const avatar=localStorage.getItem("m4i_av_"+currentUserEmail)||"";

  // Doğrudan Supabase'e yaz
  dbSaveUser({
    email: currentUserEmail,
    name: profileData.name,
    department: profileData.department,
    year: profileData.year,
    birthdate: profileData.birthdate,
    avatar
  }).then(()=>dbSaveState(currentUserEmail,{
    xp:0, tokens:50, level:1,
    completed_tests:{}, total_connects:0, search_history:[]
  }));

  go("s-explore");
}
