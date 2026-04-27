// ══════════════════ PROFILES ══════════════════
const ALL_PROFILES=[
  {name:"Ege Kaya",mail:"ege.kaya3847@metu.edu.tr",av:"👨‍💻",bg:"#EDE9FE",dept:"Bilgisayar Müh.",year:"3. Sınıf",match:96,badges:[{cls:"bdg-gold",i:"🏆",t:"Top %5"},{cls:"bdg-green",i:"✅",t:"14 yardım"},{cls:"bdg-purple",i:"📋",t:"Seviye 3"}],reason:"Benzer çalışma saatleri, yüksek sabır skoru. Daha önce 4 kişiye Calculus mentorluğu yapmış."},
  {name:"Can Erdoğan",mail:"can.erdogan3301@metu.edu.tr",av:"🧑‍💻",bg:"#EDE9FE",dept:"Bilgisayar Müh.",year:"4. Sınıf",match:91,badges:[{cls:"bdg-gold",i:"🏆",t:"Top %3"},{cls:"bdg-green",i:"✅",t:"22 yardım"},{cls:"bdg-purple",i:"📋",t:"Seviye 4"}],reason:"Full-stack deneyimi var, proje liderliği yapmış."},
  {name:"Selin Arslan",mail:"selin.arslan2156@metu.edu.tr",av:"👩‍🎓",bg:"#D1FAE5",dept:"Matematik",year:"4. Sınıf",match:88,badges:[{cls:"bdg-green",i:"✅",t:"9 yardım"},{cls:"bdg-purple",i:"📋",t:"Seviye 2"}],reason:"Sistematik çalışma stili; açıklama becerisini başkaları da puanlamış."},
  {name:"Oğuzhan Demir",mail:"oguzhan.demir6612@metu.edu.tr",av:"🧑‍🚀",bg:"#FEF3C7",dept:"Havacılık Müh.",year:"Yüksek Lisans",match:88,badges:[{cls:"bdg-gold",i:"🏆",t:"Top %8"},{cls:"bdg-green",i:"✅",t:"13 yardım"}],reason:"Aerodinamik ve sistem tasarımı uzmanı."},
  {name:"Nazlı Aydın",mail:"nazli.aydin1145@metu.edu.tr",av:"👩‍📚",bg:"#FCE7F3",dept:"Psikoloji",year:"3. Sınıf",match:86,badges:[{cls:"bdg-green",i:"✅",t:"8 yardım"},{cls:"bdg-purple",i:"📋",t:"Seviye 2"}],reason:"İletişim becerileri yüksek, motivasyon ve grup dinamikleri konusunda deneyimli."},
  {name:"Ayşe Kılıç",mail:"ayse.kilic4521@metu.edu.tr",av:"👩‍💻",bg:"#DBEAFE",dept:"Endüstri Müh.",year:"2. Sınıf",match:85,badges:[{cls:"bdg-green",i:"✅",t:"5 yardım"}],reason:"Proje yönetimi konusunda deneyimli, akşam saatlerinde müsait."},
  {name:"Merve Kaya",mail:"merve.kaya2234@metu.edu.tr",av:"👩‍💼",bg:"#D1FAE5",dept:"İşletme",year:"4. Sınıf",match:83,badges:[{cls:"bdg-green",i:"✅",t:"6 yardım"}],reason:"Girişimcilik ve proje yönetiminde aktif."},
  {name:"Mert Yıldız",mail:"mert.yildiz6734@metu.edu.tr",av:"🧑‍🎓",bg:"#FCE7F3",dept:"Fizik",year:"Yüksek Lisans",match:82,badges:[{cls:"bdg-gold",i:"🏆",t:"Top %10"},{cls:"bdg-green",i:"✅",t:"11 yardım"}],reason:"Araştırma deneyimi yüksek, metodolojik yaklaşımıyla öne çıkıyor."},
  {name:"Burak Demir",mail:"burak.demir7291@metu.edu.tr",av:"🧑‍🔬",bg:"#FEF3C7",dept:"EEE",year:"3. Sınıf",match:79,badges:[{cls:"bdg-gold",i:"⭐",t:"Güvenilir"},{cls:"bdg-purple",i:"📋",t:"Seviye 2"}],reason:"Calculus geçmişi var, çalışma grubu deneyimi."},
  {name:"Hakan Çelik",mail:"hakan.celik9023@metu.edu.tr",av:"🧑‍🔧",bg:"#DBEAFE",dept:"Makine Müh.",year:"2. Sınıf",match:80,badges:[{cls:"bdg-purple",i:"📋",t:"Seviye 1"}],reason:"Katı cisim mekaniği ve termodinamikte güçlü."},
  {name:"Zeynep Öztürk",mail:"zeynep.ozturk8812@metu.edu.tr",av:"👩‍🔬",bg:"#D1FAE5",dept:"Kimya Müh.",year:"3. Sınıf",match:77,badges:[{cls:"bdg-purple",i:"📋",t:"Seviye 1"}],reason:"Deney tasarımı ve analitik düşünme güçlü."},
  {name:"İrem Doğan",mail:"irem.dogan4490@metu.edu.tr",av:"👩‍🔭",bg:"#DBEAFE",dept:"Fizik",year:"2. Sınıf",match:76,badges:[{cls:"bdg-purple",i:"📋",t:"Seviye 1"}],reason:"Matematiksel fizik konularında güçlü teorik altyapısı var."},
  {name:"Elif Şahin",mail:"elif.sahin5567@metu.edu.tr",av:"👩‍🎨",bg:"#FEF3C7",dept:"Endüstriyel Tasarım",year:"3. Sınıf",match:74,badges:[{cls:"bdg-green",i:"✅",t:"7 yardım"}],reason:"UX/UI tasarım perspektifi, yaratıcı problem çözme."},
  {name:"Serkan Yılmaz",mail:"serkan.yilmaz8871@metu.edu.tr",av:"🧑‍💼",bg:"#FCE7F3",dept:"Uluslararası İlişkiler",year:"3. Sınıf",match:73,badges:[{cls:"bdg-green",i:"✅",t:"4 yardım"}],reason:"Analitik yazarlık ve sunum becerileri güçlü."},
  {name:"Tolga Aslan",mail:"tolga.aslan7788@metu.edu.tr",av:"🧑‍🎸",bg:"#EDE9FE",dept:"EEE",year:"1. Sınıf",match:71,badges:[{cls:"bdg-purple",i:"📋",t:"Seviye 1"}],reason:"Devre tasarımı ve sinyal işleme konularında temel bilgisi var."},
];
function getRandProfiles(){return [...ALL_PROFILES].sort(()=>Math.random()-.5).slice(0,3).sort((a,b)=>b.match-a.match);}

// ══════════════════ ONB TEST ══════════════════


