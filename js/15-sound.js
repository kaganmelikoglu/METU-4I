// ══════════════════ SES SİSTEMİ ══════════════════
let _ac = null;
function getAC() {
  if (!_ac) _ac = new (window.AudioContext || window.webkitAudioContext)();
  if (_ac.state === 'suspended') _ac.resume();
  return _ac;
}

// Buton tıklama: kalın mekanik click
function sndClick() {
  try {
    const ac = getAC(), now = ac.currentTime;
    // Noise burst için buffer
    const bufLen = ac.sampleRate * 0.04;
    const buf = ac.createBuffer(1, bufLen, ac.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < bufLen; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i/bufLen, 2);
    const src = ac.createBufferSource();
    src.buffer = buf;
    // Düşük-orta frekans bandpass filtre → mekanik his
    const bp = ac.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 180; bp.Q.value = 0.8;
    const hp = ac.createBiquadFilter();
    hp.type = 'highpass'; hp.frequency.value = 60;
    const gain = ac.createGain();
    gain.gain.setValueAtTime(1.4, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    src.connect(bp); bp.connect(hp); hp.connect(gain); gain.connect(ac.destination);
    src.start(now); src.stop(now + 0.1);

    // Alt tonluk "thud" - mekanik his için
    const osc = ac.createOscillator();
    osc.type = 'square'; osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(55, now + 0.06);
    const og = ac.createGain();
    og.gain.setValueAtTime(0.35, now);
    og.gain.exponentialRampToValueAtTime(0.001, now + 0.07);
    osc.connect(og); og.connect(ac.destination);
    osc.start(now); osc.stop(now + 0.08);
  } catch(e){}
}

// XP barı dolarken: yükselen sweep
function sndXpFill(duration) {
  try {
    const ac = getAC(), now = ac.currentTime;
    const dur = (duration || 800) / 1000;
    const osc = ac.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + dur * 0.85);
    const gain = ac.createGain();
    gain.gain.setValueAtTime(0.0, now);
    gain.gain.linearRampToValueAtTime(0.18, now + 0.05);
    gain.gain.setValueAtTime(0.18, now + dur * 0.75);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain); gain.connect(ac.destination);
    osc.start(now); osc.stop(now + dur + 0.05);
  } catch(e){}
}

// Seviye atlama: C-E-G-C majör arpeggio (triumphant)
function sndLevelUp() {
  try {
    const ac = getAC(), now = ac.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25]; // C4-E4-G4-C5
    notes.forEach((freq, i) => {
      const t = now + i * 0.13;
      const osc = ac.createOscillator();
      osc.type = 'triangle'; osc.frequency.value = freq;
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.0, t);
      gain.gain.linearRampToValueAtTime(0.28, t + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      // Küçük harmonik zenginlik
      const osc2 = ac.createOscillator();
      osc2.type = 'sine'; osc2.frequency.value = freq * 2;
      const g2 = ac.createGain();
      g2.gain.setValueAtTime(0.0, t);
      g2.gain.linearRampToValueAtTime(0.08, t + 0.02);
      g2.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
      osc.connect(gain); gain.connect(ac.destination);
      osc2.connect(g2); g2.connect(ac.destination);
      osc.start(t); osc.stop(t + 0.4);
      osc2.start(t); osc2.stop(t + 0.3);
    });
  } catch(e){}
}

// Token kazanma: iki hızlı coin sesi (E5-G5)
function sndTokenEarn() {
  try {
    const ac = getAC(), now = ac.currentTime;
    [[659.25, 0], [783.99, 0.14]].forEach(([freq, delay]) => {
      const t = now + delay;
      const osc = ac.createOscillator();
      osc.type = 'sine'; osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.08, t + 0.06);
      const gain = ac.createGain();
      gain.gain.setValueAtTime(0.0, t);
      gain.gain.linearRampToValueAtTime(0.22, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
      osc.connect(gain); gain.connect(ac.destination);
      osc.start(t); osc.stop(t + 0.25);
    });
  } catch(e){}
}

// Global: tüm buton tıklamalarına click sesi
document.addEventListener('click', function(e) {
  const el = e.target.closest('button, .sp-btn-main, .sp-btn-sec, .srch-go-big, .bar-back, .bar-back-dark, .qback, .dlink, .cat-tab, .srch-eg-refresh');
  if (el) sndClick();
}, true);

