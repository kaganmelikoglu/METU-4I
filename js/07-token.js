// ══════════════════ TOKEN BUBBLES ══════════════════
const TOK_BUBBLES=[
  {icon:"🎉",title:"Test Tamamlandı!",text:"Profiline ilk adımı attın. Bu cevaplar sayesinde 4I seni çok daha iyi tanıyor."},
  {icon:"🔍",title:"Token ile Ara",text:"Her arama token harcar. Yazdığın kelime sayısına göre değişir — 3 ile 15 token arasında."},
  {icon:"⬆️",title:"Seviye Atla, Token Kazan",text:"Test çözdükçe XP kazanırsın. Yeterli XP biriktirince seviye atlar ve yeni tokenlar hesabına düşer."},
];
function updateTokScreen(){
  const lv=getLv(xp),next=getNextLv(xp),prog=getLvProg(xp);
  document.getElementById("tok-lv-ico").textContent=lv.icon;
  document.getElementById("tok-lv-name").textContent=lv.name;
  document.getElementById("tok-lv-num").textContent="Seviye "+lv.level;
  document.getElementById("tok-lv-fill").style.width=prog+"%";
  document.getElementById("tok-bal-num").textContent=tokens;
  document.getElementById("tok-reward-num").textContent=tokens;
  document.getElementById("tok-lv-from").textContent="Seviye "+lv.level;
  document.getElementById("tok-lv-to").textContent=lv.xpNeeded+" XP";
}
function showXpTooltip(prefix){
  const lv=getLv(xp),next=getNextLv(xp);
  if(!next)return;
  const el=document.getElementById(prefix+"-xp-tooltip");
  if(el){el.textContent=xp+" / "+next.minXP+" XP";el.style.display="block";}
}
function hideXpTooltip(prefix){
  const el=document.getElementById(prefix+"-xp-tooltip");
  if(el)el.style.display="none";
}
let _onbProceedFn=null;
function proceedFromOverlay(){
  document.getElementById("onb-tc-overlay").classList.remove("on");
  document.getElementById("onb-tc-btn").style.display="none";
  document.getElementById("onb-lv-badge").style.display="none";
  if(_onbProceedFn){_onbProceedFn();_onbProceedFn=null;}
}
function showTokBubbles(){tokBubbleStep=0;renderTokBubble();setTimeout(()=>document.getElementById("tok-bover").classList.add("on"),300);}
function renderTokBubble(){
  const b=TOK_BUBBLES[tokBubbleStep];
  const isLast=tokBubbleStep===TOK_BUBBLES.length-1;
  document.getElementById("tok-bicon").textContent=b.icon;
  document.getElementById("tok-btitle").textContent=b.title;
  document.getElementById("tok-btext").textContent=b.text;
  document.getElementById("tok-bbtn").textContent=isLast?"Tamam →":"Devam →";
  document.getElementById("tok-bdots").innerHTML=TOK_BUBBLES.map((_,i)=>`<div class="bcdot ${i===tokBubbleStep?"on":""}"></div>`).join("");
}
function nextTokBubble(){
  tokBubbleStep++;
  if(tokBubbleStep<TOK_BUBBLES.length) renderTokBubble();
  else document.getElementById("tok-bover").classList.remove("on");
  // Navigation handled by "Şimdi Ara" button on the token screen itself
}

