// ══════════════════ ADMIN ══════════════════
let tapC=0,tapT=null;
function logoTap(){tapC++;clearTimeout(tapT);tapT=setTimeout(()=>tapC=0,2000);if(tapC>=5){tapC=0;const pw=prompt("Admin şifresi:");if(pw==="metu4i.44"){openAdmin();}else if(pw!==null){toast("Hatalı şifre 🔒");}}}
function openAdmin(){
  const users=getUsers(),s=getStats();
  document.getElementById("a-total").textContent=users.length;
  document.getElementById("a-dept").textContent=new Set(users.map(u=>u.department)).size;
  document.getElementById("a-tests").textContent=s.tests||0;
  document.getElementById("a-srch").textContent=s.searches||0;
  const wrap=document.getElementById("a-table");
  if(!users.length){wrap.innerHTML="<div style='font-size:13px;color:var(--tl);text-align:center;padding:14px;'>Henüz kayıt yok.</div>";}
  else{
    const g={};
    users.forEach(u=>{const d=u.department||"Bilinmiyor";if(!g[d])g[d]=[];g[d].push(u);});
    let h="<table class='adm-tbl'><thead><tr><th>Ad</th><th>Bölüm</th><th>Sınıf</th><th>Tarih</th><th></th></tr></thead><tbody>";
    Object.keys(g).sort().forEach(dept=>{
      h+=`<tr><td colspan='5' style='font-size:10px;font-weight:700;color:var(--pm);background:var(--pp);padding:3px 8px;'>${dept} (${g[dept].length})</td></tr>`;
      g[dept].forEach(u=>{
        const ds=new Date(u.timestamp).toLocaleDateString("tr-TR");
        h+=`<tr><td>${u.name||"-"}</td><td>${u.department||"-"}</td><td>${u.year||"-"}</td><td style='font-size:9px;'>${ds}</td><td><button class='delbtn' onclick='delUser("${u.id}")'>Sil</button></td></tr>`;
      });
    });
    h+="</tbody></table>"; wrap.innerHTML=h;
  }
  document.getElementById("admin-modal").classList.add("on");
}
function closeAdmin(){document.getElementById("admin-modal").classList.remove("on");}
function delUser(id){const u=getUsers().filter(u=>u.id!==id);saveUsers(u);openAdmin();}
function resetData(){if(confirm("Tüm veriler silinecek. Emin misiniz?")){
  Object.keys(localStorage).filter(k=>k.startsWith("m4i_")).forEach(k=>localStorage.removeItem(k));
  xp=0;tokens=0;completedTests={};userInfo={};totalConnects=0;searchHistory=[];mainSearchHistory=[];
  onboardingDone=false;srchBoverShown=false;currentUserEmail="demo";
  openAdmin();toast("Sıfırlandı 🗑");
}}
function exportCSV(){
  const users=getUsers();
  if(!users.length){toast("Veri yok.");return;}
  const h="ID,Ad,Doğum,Bölüm,Sınıf,Tarih";
  const rows=users.map(u=>`${u.id},"${u.name||""}","${u.birthdate||""}","${u.department||""}","${u.year||""}","${u.timestamp||""}"`);
  const blob=new Blob([[h,...rows].join("\n")],{type:"text/csv;charset=utf-8;"});
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="metu4i_users.csv";a.click();
}

