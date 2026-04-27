// ══════════════════ SEARCH ══════════════════
function calcCost(txt){const w=txt.trim().split(/\s+/).filter(w=>w.length>0);return Math.max(3,Math.min(15,w.length));}
function updateSrchCost(){const v=document.getElementById("srch-inp").value;document.getElementById("srch-cost-num").textContent=v.trim().length>0?calcCost(v):"—";document.getElementById("srch-bal-display").textContent=tokens;}
function updateMainCost(){const v=document.getElementById("main-srch")?document.getElementById("main-srch").value:"";const costEl=document.getElementById("main-cost");const tok2El=document.getElementById("main-tok2");if(costEl)costEl.textContent=v.trim().length>0?calcCost(v):"—";if(tok2El)tok2El.textContent=tokens;}
function closeSrchBubble(){document.getElementById("srch-bover").classList.remove("on");}
function extractTitle(q){
  // TODO: replace with Claude API call in production
  // Yol 1: JS keyword extraction — remove Turkish stop words, take first 4 meaningful words
  const stops=new Set(["bir","ve","ile","için","ya","da","de","bu","o","ne","ki","mi","mu","mü","mı","ama","fakat","çok","daha","en","ben","sen","biz","siz","onlar","olan","olan","bana","sana","bunu","şunu","şu","veya","veya","hem","ya"]);
  const words=q.replace(/["""''.,!?;:()]/g,"").split(/\s+/).filter(w=>w.length>2&&!stops.has(w.toLowerCase()));
  return words.slice(0,4).join(" ") || q.slice(0,30);
}
function doSearch(){
  const q=document.getElementById("srch-inp").value.trim();
  if(!q){toast("Ne aradığını yaz 💬");return;}
  const cost=calcCost(q);
  if(tokens<cost){toast("Yeterli tokenın yok! Önce test çöz.");return;}
  tokens-=cost; const s=getStats(); s.searches=(s.searches||0)+1; saveStats(s);
  const title=extractTitle(q);
  const profiles=getProfilesForQuery(); // capture snapshot
  const entry={q,title,profiles};
  searchHistory.unshift(entry); if(searchHistory.length>10)searchHistory=searchHistory.slice(0,10);
  updateSrchCost(); saveState();
  runSearch(q,"srch-results","srch-hint","think-box","think-txt","hist-box","hist-list",searchHistory,p=>{selectedProfile=p;openProfileDetail(p);});
}
function getProfilesForQuery(){return [...ALL_PROFILES].sort(()=>Math.random()-.5).slice(0,3).sort((a,b)=>b.match-a.match);}
function setSrchQ(el){document.getElementById("srch-inp").value=el.textContent.replace(/"/g,"").trim();updateSrchCost();}
function toggleSrchTip(e){e.stopPropagation();const t=document.getElementById("srch-cost-tip");t.style.display=t.style.display==="none"?"block":"none";}
function doMainSearch(){
  const q=document.getElementById("main-srch").value.trim();
  if(!q){toast("Ne aradığını yaz 💬");return;}
  const cost=calcCost(q);
  if(tokens<cost){toast("Yeterli tokenın yok! Test çöz, seviye atla.");return;}
  tokens-=cost; const s=getStats(); s.searches=(s.searches||0)+1; saveStats(s);
  const title=extractTitle(q);
  const profiles=getProfilesForQuery();
  const entry={q,title,profiles};
  mainSearchHistory.unshift(entry); if(mainSearchHistory.length>10)mainSearchHistory=mainSearchHistory.slice(0,10);
  updateMainUI(); saveState();
  runSearch(q,"main-results","main-hint","main-think","main-think-txt","main-hist","main-hist-list",mainSearchHistory,p=>{selectedProfile=p;openProfileDetail(p);});
}
function openProfileDetail(p){
  selectedProfile=p; // always set before navigating
  document.getElementById("pd-av").textContent=p.av;
  document.getElementById("pd-name").textContent=p.name;
  document.getElementById("pd-info").textContent=p.dept+" · "+p.year;
  document.getElementById("pd-match").textContent=p.match+"% uyum";
  document.getElementById("pd-badges").innerHTML=p.badges.map(b=>`<span class="bdg ${b.cls}">${b.i} ${b.t}</span>`).join("");
  document.getElementById("pd-reason").textContent=p.reason;
  document.getElementById("pd-mail").textContent=p.mail;
  go("s-profile-detail");
}
function renderHistList(histListId, histBoxId, hist, resId, hintId, thinkId, thinkTxtId, onSel){
  const l=document.getElementById(histListId);
  if(!l)return;
  if(!hist.length){l.innerHTML='<div class="shist-empty">Henüz arama yapılmadı</div>';return;}
  l.innerHTML="";
  hist.forEach((entry)=>{
    const q=typeof entry==="string"?entry:entry.q;
    const title=typeof entry==="string"?extractTitle(entry):entry.title;
    const profiles=typeof entry==="object"&&entry.profiles?entry.profiles:null;
    const d=document.createElement("button"); d.className="shist-btn";
    d.innerHTML=`<span class="shist-btn-name">${title}</span>`;
    d.onclick=()=>{
      const inp=document.getElementById(resId==="srch-results"?"srch-inp":"main-srch");
      if(inp) inp.value=q;
      if(resId==="srch-results") updateSrchCost(); else updateMainCost();
      if(profiles){
        document.getElementById(hintId).style.display="block";
        const c=document.getElementById(resId); c.innerHTML="";
        profiles.forEach((p,i)=>{
          const pd=document.createElement("div"); pd.className="pcard";
          pd.innerHTML=`<div class="pctop"><div class="pcav" style="background:${p.bg}">${p.av}</div><div><div class="pcname">${p.name}</div><div class="pcinfo">${p.dept} · ${p.year}</div></div><div class="pcmatch"><div class="pcpct">${p.match}%</div><div class="pcplbl">UYUM</div></div></div><div class="pcbadges">${p.badges.map(b=>`<span class="bdg ${b.cls}">${b.i} ${b.t}</span>`).join("")}</div><div class="pcreason">💡 ${p.reason}</div>`;
          pd.onclick=()=>{selectedProfile=p;openProfileDetail(p);}; c.appendChild(pd); setTimeout(()=>pd.classList.add("on"),i*100);
        });
      } else {
        runSearch(q,resId,hintId,thinkId,thinkTxtId,histBoxId,histListId,hist,onSel);
      }
    };
    l.appendChild(d);
  });
}
function runSearch(q,resId,hintId,thinkId,thinkTxtId,histBoxId,histListId,hist,onSel){
  document.getElementById(resId).innerHTML="";
  document.getElementById(hintId).style.display="none";
  document.getElementById(thinkId).classList.add("on");
  const msgs=["Profiller taranıyor...","Uyum skoru hesaplanıyor...","En iyi eşleşmeler bulunuyor..."];
  let mi=0; const iv=setInterval(()=>document.getElementById(thinkTxtId).textContent=msgs[++mi%msgs.length],700);
  setTimeout(()=>{
    clearInterval(iv); document.getElementById(thinkId).classList.remove("on");
    document.getElementById(hintId).style.display="block";
    const c=document.getElementById(resId); c.innerHTML="";
    getRandProfiles().forEach((p,i)=>{
      const d=document.createElement("div"); d.className="pcard";
      d.innerHTML=`<div class="pctop"><div class="pcav" style="background:${p.bg}">${p.av}</div><div><div class="pcname">${p.name}</div><div class="pcinfo">${p.dept} · ${p.year}</div></div><div class="pcmatch"><div class="pcpct">${p.match}%</div><div class="pcplbl">UYUM</div></div></div><div class="pcbadges">${p.badges.map(b=>`<span class="bdg ${b.cls}">${b.i} ${b.t}</span>`).join("")}</div><div class="pcreason">💡 ${p.reason}</div>`;
      d.onclick=()=>onSel(p); c.appendChild(d); setTimeout(()=>d.classList.add("on"),i*130);
    });
    // Update history
    renderHistList(histListId, histBoxId, hist, resId, hintId, thinkId, thinkTxtId, onSel);
  },2400);
}


// ══════════════════ MAIN SEARCH HELPERS ══════════════════
function setMainQ(el){
  document.getElementById("main-srch").value=el.textContent.replace(/"/g,"").trim();
  updateMainCost();
}
function toggleMainTip(e){
  e.stopPropagation();
  const t=document.getElementById("main-cost-tip");
  t.style.display=t.style.display==="none"?"block":"none";
}


