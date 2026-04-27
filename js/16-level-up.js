// ══════════════════ LEVEL UP ══════════════════
function showLU(lv,tok){
  document.getElementById("lu-ico").textContent=lv.icon;
  document.getElementById("lu-name").textContent=lv.name;
  document.getElementById("lu-tok").innerHTML=`<span style="font-size:16px;">🪙</span> +${tok} token`;
  document.getElementById("lu-sub").textContent="Seviye "+lv.level+" rozetini kazandın!";
  document.getElementById("lu-sheet").classList.add("on");
}
function closeLU(){document.getElementById("lu-sheet").classList.remove("on");}

