// ══════════════════ LEVELS ══════════════════
const LEVELS=[
  {level:1,name:"Acemi Kaşif I",icon:"🌱",minXP:0,maxXP:99,xpNeeded:100,color:"#D1FAE5",tokenReward:0},
  {level:2,name:"Acemi Kaşif II",icon:"🌱",minXP:100,maxXP:199,xpNeeded:100,color:"#D1FAE5",tokenReward:10},
  {level:3,name:"Acemi Kaşif III",icon:"🌱",minXP:200,maxXP:399,xpNeeded:200,color:"#D1FAE5",tokenReward:15},
  {level:4,name:"Yükselen Yıldız I",icon:"⭐",minXP:400,maxXP:699,xpNeeded:300,color:"#FEF3C7",tokenReward:20},
  {level:5,name:"Yükselen Yıldız II",icon:"⭐",minXP:700,maxXP:999,xpNeeded:300,color:"#FEF3C7",tokenReward:25},
  {level:6,name:"Yükselen Yıldız III",icon:"⭐",minXP:1000,maxXP:1399,xpNeeded:400,color:"#FEF3C7",tokenReward:30},
  {level:7,name:"Bilgi Avcısı I",icon:"🔍",minXP:1400,maxXP:1799,xpNeeded:400,color:"#EDE9FE",tokenReward:35},
  {level:8,name:"Bilgi Avcısı II",icon:"🔍",minXP:1800,maxXP:2299,xpNeeded:500,color:"#EDE9FE",tokenReward:40},
  {level:9,name:"Bilgi Avcısı III",icon:"🔍",minXP:2300,maxXP:2799,xpNeeded:500,color:"#EDE9FE",tokenReward:50},
  {level:10,name:"Topluluk Ustası I",icon:"🏆",minXP:2800,maxXP:3399,xpNeeded:600,color:"#DBEAFE",tokenReward:60},
  {level:11,name:"Topluluk Ustası II",icon:"🏆",minXP:3400,maxXP:3999,xpNeeded:600,color:"#DBEAFE",tokenReward:70},
  {level:12,name:"Topluluk Ustası III",icon:"🏆",minXP:4000,maxXP:4699,xpNeeded:700,color:"#DBEAFE",tokenReward:80},
  {level:13,name:"METU Efsanesi I",icon:"🚀",minXP:4700,maxXP:5499,xpNeeded:800,color:"#FEE2E2",tokenReward:100},
  {level:14,name:"METU Efsanesi II",icon:"🚀",minXP:5500,maxXP:6499,xpNeeded:1000,color:"#FEE2E2",tokenReward:120},
  {level:15,name:"METU Efsanesi III",icon:"🚀",minXP:6500,maxXP:99999,xpNeeded:9999,color:"#FEE2E2",tokenReward:150},
];
function getLv(xp){return LEVELS.find(l=>xp>=l.minXP&&xp<=l.maxXP)||LEVELS[0];}
// Relative progress: always 0→100% within current level
function getLvProg(xp){const l=getLv(xp);return Math.min(100,Math.round((xp-l.minXP)/l.xpNeeded*100));}
function getNextLv(xp){const l=getLv(xp);return LEVELS.find(x=>x.level===l.level+1)||null;}


// ══════════════════ TESTS DATA ══════════════════
// Categories: ilgi (+10 token), kisilik (+15 token), akademik (+20 token)
// sequential lock: within same series, test N requires test N-1 completed


// ══════════════════ TOKEN PER CAT ══════════════════
const TOKEN_PER = {ilgi:10, kisilik:15, akademik:20};


// ══════════════════ GROUPED TEST STRUCTURE ══════════════════
const TEST_GROUPS = {
  ilgi: {label:"İlgi Alanları", icon:"♡", groups:[
    {id:"spor",desc:"Aktif yaptığın ve takip ettiğin sporlar", name:"Spor", tests:[
      {id:"futbol",name:"Futbol",xp:80},
      {id:"basketbol",name:"Basketbol",xp:80},
      {id:"yuzme",name:"Yüzme ve Su Sporları",xp:80},
      {id:"kosu",name:"Koşu ve Atletizm",xp:80},
      {id:"dagcilik",name:"Dağcılık ve Doğa Yürüyüşü",xp:80},
      {id:"bisiklet",name:"Bisiklet",xp:80},
      {id:"dovus",name:"Dövüş Sporları",xp:80},
      {id:"voleybol",name:"Voleybol",xp:80},
      {id:"tenis",name:"Tenis ve Masa Tenisi",xp:80},
      {id:"yoga",name:"Yoga ve Meditasyon",xp:80},
    ]},
    {id:"muzik_sanat",desc:"Müzik aletleri, üretim, görsel sanat ve dans", name:"Müzik ve Sanat", tests:[
      {id:"gitar",name:"Gitar",xp:80},
      {id:"muzikUretimi",name:"Müzik Üretimi ve DJ",xp:80},
      {id:"fotografcilik",name:"Fotoğrafçılık",xp:80},
      {id:"resimCizim",name:"Resim ve Çizim",xp:80},
      {id:"dans",name:"Dans",xp:80},
    ]},
    {id:"kultur",desc:"Film, kitap, oyun ve seyahat tercihlerin", name:"Kültür ve Eğlence", tests:[
      {id:"sinema",name:"Sinema ve Dizi",xp:80},
      {id:"kitap",name:"Kitap ve Okuma",xp:80},
      {id:"oyun",name:"Oyun (Gaming)",xp:80},
      {id:"masaOyunu",name:"Masa Oyunları",xp:80},
      {id:"seyahat",name:"Seyahat ve Keşif",xp:80},
    ]},
  ]},
  kisilik: {label:"Kişilik Özellikleri", icon:"🧠", groups:[
    {id:"sosyal_iletisim",desc:"İnsanlarla nasıl ilişki kurduğun ve iletişim tarzın", name:"Sosyal ve İletişim", tests:[
      {id:"kisalikTipi",name:"Kişilik Tipi",xp:90},
      {id:"iletisimTarzi",name:"İletişim Tarzı",xp:90},
      {id:"sosyalAliskanlik",name:"Sosyal Alışkanlıklar",xp:90},
      {id:"empati",name:"Empati ve Duygusal Zeka",xp:90},
      {id:"guvenIliski",name:"Güven ve İlişki Kurma",xp:90},
    ]},
    {id:"calisma_ogrenme",desc:"Çalışma ortamı, öğrenme biçimi ve üretkenlik alışkanlıkların", name:"Çalışma ve Öğrenme", tests:[
      {id:"calismaTerc",name:"Çalışma Tercihleri",xp:90},
      {id:"zamanYon",name:"Zaman Yönetimi",xp:90},
      {id:"ogrenmeStili",name:"Öğrenme Stili",xp:90},
      {id:"bagimsizlik",name:"Bağımsızlık ve İş Birliği",xp:90},
      {id:"hedefBelirleme",name:"Hedef Belirleme",xp:90},
    ]},
    {id:"liderlik_karar",desc:"Grup içindeki rolün ve karar alma tarzın", name:"Liderlik ve Karar", tests:[
      {id:"liderlikTarzi",name:"Liderlik Tarzı",xp:90},
      {id:"kararVerme",name:"Karar Verme Stili",xp:90},
      {id:"catismaCol",name:"Çatışma Çözümü",xp:90},
      {id:"sorumluluk",name:"Sorumluluk Alma",xp:90},
      {id:"ekipRol",name:"Ekip İçindeki Rol",xp:90},
    ]},
    {id:"kisisel_gelisim",desc:"Stres, motivasyon ve kendinle başa çıkma biçimin", name:"Kişisel Gelişim", tests:[
      {id:"stresYon",name:"Stres Yönetimi",xp:90},
      {id:"motivasyon",name:"Motivasyon Kaynakları",xp:90},
      {id:"elestiri",name:"Eleştiriyle Başa Çıkma",xp:90},
      {id:"yaraticilik",name:"Yaratıcılık ve Problem Çözme",xp:90},
      {id:"esneklik",name:"Esneklik ve Adaptasyon",xp:90},
    ]},
  ]},
  akademik: {label:"Akademik Yetenekler", icon:"🎓", groups:[
    {id:"yazilim_tek",desc:"Programlama dilleri, web, mobil ve yapay zeka", name:"Yazılım ve Teknoloji", tests:[
      {id:"programlama",name:"Programlama Dilleri",xp:100},
      {id:"webMobil",name:"Web ve Mobil Geliştirme",xp:100},
      {id:"yapayZeka",name:"Yapay Zeka ve Makine Öğrenmesi",xp:100},
      {id:"devreElektronik",name:"Devre ve Elektronik Tasarımı",xp:100},
    ]},
    {id:"muh_analiz",desc:"Mühendislik araçları, matematik ve enerji sistemleri", name:"Mühendislik ve Analiz", tests:[
      {id:"muhAraclari",name:"Mühendislik Araçları",xp:100},
      {id:"matematikAnaliz",name:"Matematik ve Analiz",xp:100},
      {id:"veriAnaliz",name:"Veri Analizi ve İstatistik",xp:100},
      {id:"termodinamik",name:"Termodinamik ve Enerji",xp:100},
    ]},
    {id:"doga_bilimleri",desc:"Kimya, biyoloji ve malzeme bilimleri", name:"Doğa Bilimleri", tests:[
      {id:"kimyaLab",name:"Kimya ve Laboratuvar",xp:100},
      {id:"biyoloji",name:"Biyoloji ve Araştırma",xp:100},
      {id:"yapiMalzeme",name:"Yapı ve Malzeme",xp:100},
    ]},
    {id:"mesleki",desc:"Proje yönetimi, iletişim, tasarım ve girişimcilik", name:"Mesleki Beceriler", tests:[
      {id:"projeYon",name:"Proje Yönetimi",xp:100},
      {id:"akademikYazarlik",name:"Akademik Yazarlık",xp:100},
      {id:"sunumIletisim",name:"Sunum ve İletişim",xp:100},
      {id:"girisimcilik",name:"İşletme ve Girişimcilik",xp:100},
      {id:"tasarimYaz",name:"Tasarım Yazılımları",xp:100},
    ]},
    {id:"akademik_gelisim",desc:"Araştırma yöntemleri, dil becerileri ve mentorluk", name:"Akademik Gelişim", tests:[
      {id:"arastirmaYon",name:"Bilimsel Araştırma Yöntemleri",xp:100},
      {id:"dilBecerileri",name:"Dil Becerileri ve Çeviri",xp:100},
      {id:"ogretimMentor",name:"Öğretim ve Mentorluk",xp:100},
      {id:"ekonomiVeri",name:"Ekonomi ve Veri Yorumlama",xp:100},
    ]},
  ]},
};

// Flat lookup: testId -> {catId, tokenPer, xp, name}
function getTestMeta(testId){
  for(const [catId, cat] of Object.entries(TEST_GROUPS)){
    for(const grp of cat.groups){
      const t=grp.tests.find(x=>x.id===testId);
      if(t) return {...t, catId, tokenPer:TOKEN_PER[catId]};
    }
  }
  return null;
}

