// ══════════════════ MY PROFILE ══════════════════
function renderMyProfile(){
  const lv=getLv(xp),next=getNextLv(xp),prog=getLvProg(xp);
  const n=userInfo.name||"Kullanıcı";
  document.getElementById("my-name").textContent=n;
  document.getElementById("my-dept").textContent=userInfo.department||"ODTÜ";
  document.getElementById("my-year").textContent=userInfo.year||"";
  document.getElementById("my-badge-ico").textContent=lv.icon;
  document.getElementById("my-badge-bg").style.background=lv.color;
  document.getElementById("my-badge-name").textContent=lv.name;
  document.getElementById("my-badge-level").textContent="Seviye "+lv.level;
  document.getElementById("my-pfill").style.width=prog+"%";
  document.getElementById("my-lv-from").textContent="Seviye "+lv.level;
  document.getElementById("my-lv-to").textContent=lv.xpNeeded+" XP";
  loadAvatar();
  const sobj=getStats();
  document.getElementById("ps-tests").textContent=sobj.tests||0;
  document.getElementById("ps-conn").textContent=totalConnects;
  document.getElementById("ps-help").textContent=0;
  // Level badges — one badge per level, 5 names × 3 = 15 possible levels
  const lvBg=document.getElementById("my-badges-lv"); if(lvBg)lvBg.innerHTML="";
  const BADGE_NAMES=[
    {name:"Acemi Kaşif",icon:"🌱"},
    {name:"Yükselen Yıldız",icon:"⭐"},
    {name:"Bilgi Avcısı",icon:"🔍"},
    {name:"Topluluk Ustası",icon:"🏆"},
    {name:"METU Efsanesi",icon:"🚀"},
  ];
  const ROMAN=["I","II","III"];
  // Generate up to 15 badge entries
  let badgeList=[];
  BADGE_NAMES.forEach((b,bi)=>{
    ROMAN.forEach((r,ri)=>{
      badgeList.push({name:b.name+" "+r, icon:b.icon, requiredLevel: bi*3+ri+1});
    });
  });
  badgeList.forEach(b=>{
    const unlocked=lv.level>=b.requiredLevel;
    const d=document.createElement("div");
    d.className="badge-item "+(unlocked?"unl":"lck");
    if(unlocked){const lvDef=LEVELS[Math.min(Math.floor((b.requiredLevel-1)/3),LEVELS.length-1)];d.style.background=lvDef.color;}
    d.innerHTML=`<div class="badge-ico">${b.icon}</div><div class="badge-name">${b.name}</div><div class="badge-lbl">Seviye ${b.requiredLevel}</div>`;
    if(lvBg)lvBg.appendChild(d);
  });
  // Help badges (3 tiers, based on connections)
  const helpBg=document.getElementById("my-badges-help"); if(helpBg)helpBg.innerHTML="";
  const helpTiers=[{name:"Yeni Bağlantı",t:1},{name:"Güvenilir Rehber",t:3},{name:"Topluluk Öncüsü",t:5}];
  helpTiers.forEach((ht,i)=>{
    const unlocked=totalConnects>=ht.t;
    const d=document.createElement("div");
    d.className="badge-item "+(unlocked?"unl":"lck");
    if(unlocked)d.style.background="#D1FAE5";
    d.innerHTML=`<div class="badge-ico">❤️</div><div class="badge-name">${ht.name}</div><div class="badge-lbl">${ht.t}+ yardım</div>`;
    if(helpBg)helpBg.appendChild(d);
  });
}



// ══════════════════ LEVEL BAR TOOLTIPS ══════════════════
function showLvTip(){
  const lv=getLv(xp),needed=lv.xpNeeded,rel=xp-lv.minXP;
  const el=document.getElementById("tst-lv-tip");
  if(el){el.textContent=rel+" / "+needed+" XP";el.style.display="block";}
}
function hideLvTip(){const el=document.getElementById("tst-lv-tip");if(el)el.style.display="none";}
function toggleLvTip(){const el=document.getElementById("tst-lv-tip");if(el)el.style.display=el.style.display==="none"?"block":"none";}
function showProfLvTip(){
  const lv=getLv(xp),needed=lv.xpNeeded,rel=xp-lv.minXP;
  const el=document.getElementById("my-lv-tip");
  if(el){el.textContent=rel+" / "+needed+" XP";el.style.display="block";}
}
function hideProfLvTip(){const el=document.getElementById("my-lv-tip");if(el)el.style.display="none";}
function toggleProfLvTip(){const el=document.getElementById("my-lv-tip");if(el)el.style.display=el.style.display==="none"?"block":"none";}


// ══════════════════ BADGE SECTIONS ══════════════════
function toggleBadgeSec(type){
  const body=document.getElementById("bdg-"+type+"-body");
  const arrow=document.getElementById("bdg-"+type+"-arrow");
  if(!body)return;
  const open=body.style.display!=="none";
  body.style.display=open?"none":"block";
  if(arrow)arrow.style.transform=open?"":"rotate(90deg)";
}


// ══════════════════ AVATAR SYSTEM ══════════════════
const AVATARS=[
  {id:"m1",emoji:"🧑"},
  {id:"m2",emoji:"🧔"},
  {id:"m3",emoji:"👱‍♂️"},
  {id:"f1",emoji:"👩"},
  {id:"f2",emoji:"👩‍🦱"},
  {id:"f3",emoji:"👩‍🦰"},
];
let _selAvatar=null, _photoData=null;

function getAvatarKey(){
  return "m4i_av_"+currentUserEmail;
}
function loadAvatar(){
  const key=getAvatarKey();
  const saved=localStorage.getItem(key);
  const el=document.getElementById("my-av");
  if(!el)return;
  if(saved){
    if(saved.startsWith("data:")){
      el.innerHTML=`<img src="${saved}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
    } else {
      const av=AVATARS.find(a=>a.id===saved);
      el.innerHTML=`<span style="font-size:36px;">${av?av.emoji:"🧑"}</span>`;
    }
  } else {
    // Default: initials
    const n=userInfo.name||"";
    const initials=n.split(" ").map(w=>w[0]||"").slice(0,2).join("").toUpperCase()||"👤";
    el.innerHTML=`<span style="font-size:${initials.length>1?22:30}px;font-weight:800;color:#fff;">${initials}</span>`;
  }
}
function saveAvatar(val){
  localStorage.setItem(getAvatarKey(),val);
  loadAvatar();
}
function deleteAvatar(){
  localStorage.removeItem(getAvatarKey());
  loadAvatar();
  closeAvatarModal();
}
function openAvatarPicker(){
  showAvatarMain();
  document.getElementById("avatar-modal").classList.add("on");
}
function closeAvatarModal(){
  document.getElementById("avatar-modal").classList.remove("on");
  _selAvatar=null;_photoData=null;
}
function showAvatarMain(){
  document.getElementById("av-main-choice").style.display="block";
  document.getElementById("av-grid-choice").style.display="none";
  document.getElementById("av-photo-choice").style.display="none";
}
function showAvatarGrid(){
  document.getElementById("av-main-choice").style.display="none";
  document.getElementById("av-grid-choice").style.display="block";
  _selAvatar=null;
  const grid=document.getElementById("avatar-grid");
  grid.innerHTML=AVATARS.map(a=>`
    <div class="av-item" id="av-${a.id}" onclick="selectAvatar('${a.id}')" style="padding:14px 8px;">
      <span style="font-size:52px;display:block;line-height:1.1;">${a.emoji}</span>
    </div>`).join("");
  document.getElementById("av-confirm-btn").disabled=true;
  document.getElementById("av-confirm-btn").style.opacity=".5";
}
function selectAvatar(id){
  _selAvatar=id;
  document.querySelectorAll(".av-item").forEach(el=>el.classList.remove("sel"));
  const sel=document.getElementById("av-"+id);
  if(sel)sel.classList.add("sel");
  const btn=document.getElementById("av-confirm-btn");
  btn.disabled=false;btn.style.opacity="1";
}
function confirmAvatar(){
  if(!_selAvatar)return;
  saveAvatar(_selAvatar);
  closeAvatarModal();
}
function triggerPhotoUpload(){
  document.getElementById("photo-input").click();
}
function handlePhotoUpload(e){
  const file=e.target.files[0];
  if(!file)return;
  const reader=new FileReader();
  reader.onload=ev=>{
    _photoData=ev.target.result;
    document.getElementById("av-main-choice").style.display="none";
    document.getElementById("av-photo-choice").style.display="block";
    const prev=document.getElementById("av-photo-preview");
    prev.innerHTML=`<img src="${_photoData}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">`;
  };
  reader.readAsDataURL(file);
}
function confirmPhoto(){
  if(!_photoData)return;
  saveAvatar(_photoData);
  closeAvatarModal();
}

