// ══════════════════ CEVAP VALİDASYON ══════════════════
function validateAnswer(text) {
  // Kural 1: Min 15 karakter
  if (text.trim().length < 15) return { ok: false };
  // Kural 2: Min 3 farklı kelime
  const words = text.trim().split(/\s+/).filter(w => w.length > 1);
  const uniqueWords = new Set(words.map(w => w.toLowerCase()));
  if (uniqueWords.size < 3) return { ok: false };
  // Kural 3: %70 harf oranı
  const letters = (text.match(/[a-zA-ZğüşıöçĞÜŞİÖÇ]/g) || []).length;
  if (letters / text.length < 0.70) return { ok: false };
  return { ok: true };
}

function showWarn(prefix) {
  const ico = document.getElementById(prefix + "-warn-ico");
  if (ico) ico.classList.add("show");
}
function hideWarn(prefix) {
  const ico = document.getElementById(prefix + "-warn-ico");
  if (ico) { ico.classList.remove("show"); ico.classList.remove("active"); }
}

