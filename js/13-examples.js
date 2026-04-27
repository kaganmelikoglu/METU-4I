// ══════════════════ ÖRNEK ARAMALAR ══════════════════
const SEARCH_EXAMPLES=[
  "Diferansiyel denklemler finaline çalışıyorum; konuyu iyi bilen, akşam saatlerinde kütüphanede çalışabilecek sabırlı bir EEE veya Matematik öğrencisi arıyorum.",
  "Bitirme projemde mobil uygulama geliştireceğim; React Native veya Flutter deneyimi olan ve hafta sonu toplantılara katılabilecek yazılım odaklı takım arkadaşı arıyorum.",
  "Makine öğrenmesi alanında araştırma yapmak istiyorum; Kaggle veya akademik proje deneyimi olan, Python ve veri analizi bilen birini arıyorum.",
  "Erasmus başvurusu hazırlıyorum; daha önce Avrupa'da Erasmus yapmış ve başvuru sürecinde rehberlik edebilecek deneyimli bir öğrenciyle tanışmak istiyorum.",
  "Teknokent'te staj veya iş arıyorum; teknoloji girişimlerinde çalışmış, yazılım sektöründe ağı olan biriyle bağlantı kurmak istiyorum.",
  "Düzenli halı saha futbol takımı kuruyorum; rekabetçi ortamı seven, hafta içi akşamları müsait en az 4 kişi arıyorum.",
  "Tez yazım sürecindeyim; akademik İngilizce yazarlıkta güçlü, tez sürecini deneyimlemiş ve geri bildirim verebilecek bir öğrenciyle çalışmak istiyorum.",
  "Girişim fikrim var; iş modeli geliştirme ve pazar araştırmasında güçlü, TTO veya girişimcilik kulüplerinde aktif birini arıyorum.",
  "Almanca B1 seviyesindeyim; C1-C2 düzeyinde Almanca bilen, haftalık konuşma pratiği yapabileceğim bir tandem arkadaşı arıyorum, karşılığında Türkçe öğretebilirim.",
  "Gömülü sistemler konusunda deneyimli, STM32 veya Arduino projelerinde çalışmış, ürün prototipi geliştirmek için birlikte çalışabileceğim bir EEE öğrencisi arıyorum.",
  "Yurt dışı yüksek lisans başvurusu yapıyorum; SOP yazmış ve kabul almış, ABD veya Almanya üniversitelerini hedefleyen biriyle deneyim paylaşmak istiyorum.",
  "Fotoğrafçılığa yeni başladım; kompozisyon ve ışık konularında bilgili, kampüste birlikte çekim yapabileceğim deneyimli bir fotoğrafçı arıyorum.",
  "Veri yapıları ve algoritmalar konusunda zorlanıyorum; FAANG tarzı mülakat soruları çözmüş veya yazılım mühendisliğinde kariyer hedefleyen bir çalışma arkadaşı arıyorum.",
  "Psikoloji okuyorum; sosyal girişimcilik veya toplumsal etki odaklı proje başlatmak için farklı bölümlerden multidisipliner ekip arkadaşları arıyorum.",
  "Gitarı yeni öğreniyorum; müzikle ciddi ilgilenen, amatöre ders verebilecek deneyimli bir gitar çalıcısıyla tanışmak istiyorum.",
];
let _exIdx={srch:Math.floor(Math.random()*SEARCH_EXAMPLES.length), main:Math.floor(Math.random()*SEARCH_EXAMPLES.length)};
function getNextExample(type){
  _exIdx[type]=(_exIdx[type]+1)%SEARCH_EXAMPLES.length;
  return SEARCH_EXAMPLES[_exIdx[type]];
}
function refreshExample(type){
  const ex=getNextExample(type);
  const el=document.getElementById("srch-eg-"+type);
  if(el){el.textContent=ex; el.dataset.val=ex;}
}
function setExampleQ(type){
  const el=document.getElementById("srch-eg-"+type);
  if(!el)return;
  const val=el.dataset.val||el.textContent;
  if(type==="srch"){
    document.getElementById("srch-inp").value=val;updateSrchCost();
  } else {
    document.getElementById("main-srch").value=val;updateMainCost();
  }
}
function initExamples(){
  const s=SEARCH_EXAMPLES[_exIdx.srch];
  const m=SEARCH_EXAMPLES[_exIdx.main];
  const es=document.getElementById("srch-eg-srch");
  const em=document.getElementById("srch-eg-main");
  if(es){es.textContent=s;es.dataset.val=s;}
  if(em){em.textContent=m;em.dataset.val=m;}
}

function togglePw(inputId, btn){
  const inp=document.getElementById(inputId);
  if(!inp)return;
  if(inp.type==="password"){inp.type="text";btn.textContent="Gizle";}
  else{inp.type="password";btn.textContent="Göster";}
}

