// ══════════════════ ONB TEST ══════════════════
let _onbQIdx=0, _onbAnswers=[];

function startOnbTest(){
  onbTestStarted=true;
  _onbQIdx=0;
  _onbAnswers=[];
  go("s-test-onb");
  renderOnbQ();
}

function renderOnbQ(){
  const q=ONB_QS[_onbQIdx];
  document.getElementById("onb-num").textContent="SORU "+(_onbQIdx+1);
  document.getElementById("onb-step").textContent="Soru "+(_onbQIdx+1)+" / "+ONB_QS.length;
  document.getElementById("onb-text").textContent=q.q;
  document.getElementById("onb-hint").textContent=q.h||"";
  document.getElementById("onb-ta").placeholder=q.ph||"";
  document.getElementById("onb-ta").value=_onbAnswers[_onbQIdx]||"";
  document.getElementById("onb-prog").style.width=((_onbQIdx/ONB_QS.length)*100)+"%";
  document.getElementById("onb-ctr").textContent=(document.getElementById("onb-ta").value.length)+" / 200";
  document.getElementById("onb-back").disabled=_onbQIdx===0;
  document.getElementById("onb-next").disabled=true;
  const ico=document.getElementById("onb-warn-ico");
  if(ico) ico.classList.remove("show");
  checkOnbQ();
}

function checkOnbQ(){
  const val=document.getElementById("onb-ta").value;
  _onbAnswers[_onbQIdx]=val;
  document.getElementById("onb-ctr").textContent=val.length+" / 200";
  const words=val.trim().split(/\s+/).filter(w=>w.length>0);
  const ok=words.length>=3&&val.trim().length>=15;
  document.getElementById("onb-next").disabled=!ok;
  const ico=document.getElementById("onb-warn-ico");
  if(ico){if(val.length>0&&!ok){ico.classList.add("show");}else{ico.classList.remove("show");}}
}

function nextOnbQ(){
  if(_onbQIdx<ONB_QS.length-1){_onbQIdx++;renderOnbQ();}
  else{finishOnbTest();}
}

function prevOnbQ(){
  if(_onbQIdx>0){_onbQIdx--;renderOnbQ();}
}

const ONB_QS=[
  {q:"ODTÜ'de boş zamanını nasıl geçiriyorsun?",h:"",ph:"Kafede oturuyorum, gitar çalıyorum, futbol..."},
  {q:"Bir grup çalışmasında genellikle ne yaparsın?",h:"",ph:"İş bölümü yaparım, kod yazarım, not tutarım..."},
  {q:"Hangi derste ya da konuda en rahat hissediyorsun?",h:"",ph:"Matematikten keyif alıyorum, C++ iyi biliyorum..."},
];

const EXP_CAT_DATA={
  ilgi:{name:"İlgi Alanları",icon:"🎯",color:"#EDE9FE",desc:"Spor, müzik, sanat ve hobi testleri.",tests:[
    {id:"giris",name:"Giriş Testi",icon:"⭐",desc:"3 kısa soru",badge:"Başla!",special:true},
    {id:"futbol",name:"Futbol",icon:"⚽",desc:"",badge:"+10 token"},
    {id:"gitar",name:"Gitar",icon:"🎸",desc:"",badge:"+10 token"},
    {id:"fotografcilik",name:"Fotoğrafçılık",icon:"📷",desc:"",badge:"+10 token"},
    {id:"oyun",name:"Oyun (Gaming)",icon:"🎮",desc:"",badge:"+10 token"},
    {id:"seyahat",name:"Seyahat",icon:"✈️",desc:"",badge:"+10 token"},
  ]},
  kisilik:{name:"Kişilik Özellikleri",icon:"🧠",color:"#D1FAE5",desc:"Çalışma tarzı, iletişim ve sosyal alışkanlıklar.",tests:[
    {id:"kisalikTipi",name:"Kişilik Tipi",icon:"🧩",desc:"",badge:"+15 token"},
    {id:"iletisimTarzi",name:"İletişim Tarzı",icon:"💬",desc:"",badge:"+15 token"},
    {id:"calismaTerc",name:"Çalışma Tercihleri",icon:"📋",desc:"",badge:"+15 token"},
    {id:"sosyalAliskanlik",name:"Sosyal Alışkanlıklar",icon:"🤝",desc:"",badge:"+15 token"},
  ]},
  akademik:{name:"Akademik Yetenekler",icon:"📚",color:"#DBEAFE",desc:"Teknik beceriler, araçlar ve akademik ilgi alanları.",tests:[
    {id:"programlama",name:"Programlama Dilleri",icon:"💻",desc:"",badge:"+20 token"},
    {id:"muhAraclari",name:"Mühendislik Araçları",icon:"⚙️",desc:"",badge:"+20 token"},
    {id:"matematikAnaliz",name:"Matematik ve Analiz",icon:"📐",desc:"",badge:"+20 token"},
    {id:"projeYon",name:"Proje Yönetimi",icon:"📊",desc:"",badge:"+20 token"},
  ]},
};

