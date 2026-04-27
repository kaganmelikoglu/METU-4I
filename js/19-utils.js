// ══════════════════ UTILS ══════════════════
function toggleStats(){document.getElementById("spanel").classList.toggle("on");updateMainUI();}
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.style.opacity="1";clearTimeout(t._t);t._t=setTimeout(()=>t.style.opacity="0",2400);}
// Init
updateMainUI();
