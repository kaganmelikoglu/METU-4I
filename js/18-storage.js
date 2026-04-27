// ══════════════════ STORAGE ══════════════════
function getUsers(){try{return JSON.parse(localStorage.getItem("m4i_users")||"[]");}catch(e){return[];}}
function saveUsers(u){localStorage.setItem("m4i_users",JSON.stringify(u));}
function getStats(){try{return JSON.parse(localStorage.getItem("m4i_stats")||"{}");}catch(e){return{};}}
let _pushT=null;
function saveStats(s){
  localStorage.setItem("m4i_stats",JSON.stringify(s));
  clearTimeout(_pushT);
  _pushT=setTimeout(()=>{if(typeof currentUserEmail!=="undefined"&&currentUserEmail&&currentUserEmail!=="demo"){dbPushState(currentUserEmail);}},3000);
}

