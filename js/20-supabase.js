// ══════════════════ SUPABASE ══════════════════
const SUPABASE_URL = "https://nhfdtqreecjkuvxghpgp.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5oZmR0cXJlZWNqa3V2eGdocGdwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY4ODkwOTYsImV4cCI6MjA5MjQ2NTA5Nn0.JffLg3FYoMgR-bAS04abiyQA2GNSD6LmQ1WYVNUVLJQ";
const USE_DB = true;

let _sb = null;
function getSB() {
  if (!_sb) _sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
  return _sb;
}

// ── ŞİFRE HASH ────────────────────────────────
async function hashPassword(password) {
  const msgBuffer = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest("SHA-256", msgBuffer);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, "0")).join("");
}

// ── KAYIT / GİRİŞ ─────────────────────────────
async function dbRegisterUser(email, password) {
  const existing = await dbGetUser(email);
  if (existing) return { success: false, error: "Bu mail zaten kayıtlı." };
  const password_hash = await hashPassword(password);
  const { error } = await getSB().from("users").insert({ email, password_hash, name: "" });
  if (error) return { success: false, error: "Kayıt sırasında hata oluştu." };
  return { success: true };
}

async function dbLoginUser(email, password) {
  const user = await dbGetUser(email);
  if (!user) return { success: false, error: "Bu mail kayıtlı değil." };
  const password_hash = await hashPassword(password);
  if (user.password_hash !== password_hash) return { success: false, error: "Şifre hatalı." };
  return { success: true, user };
}

// ── KULLANICI ──────────────────────────────────
async function dbGetUser(email) {
  if (!USE_DB) return null;
  const { data, error } = await getSB()
    .from("users")
    .select("*")
    .eq("email", email)
    .maybeSingle();
  if (error) return null;
  return data;
}

async function dbSaveUser(userData) {
  if (!USE_DB) return;
  const { password_hash, ...safeData } = userData;
  const { error } = await getSB()
    .from("users")
    .upsert(safeData, { onConflict: "email", ignoreDuplicates: false });
  if (error) console.error("dbSaveUser hatası:", error);
}

async function dbGetAllUsers() {
  if (!USE_DB) return [];
  const { data, error } = await getSB()
    .from("users")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) return [];
  return data;
}

// ── STATE ──────────────────────────────────────
async function dbGetState(email) {
  if (!USE_DB) return null;
  const user = await dbGetUser(email);
  if (!user) return null;
  const { data, error } = await getSB()
    .from("user_state")
    .select("*")
    .eq("user_id", user.id)
    .maybeSingle();
  if (error) return null;
  return data;
}

async function dbSaveState(email, stateData) {
  if (!USE_DB) return;
  const user = await dbGetUser(email);
  if (!user) return;
  const existing = await dbGetState(email);
  const payload = { ...stateData, user_id: user.id, updated_at: new Date().toISOString() };
  if (existing) {
    await getSB().from("user_state").update(payload).eq("user_id", user.id);
  } else {
    await getSB().from("user_state").insert(payload);
  }
}

// ── LOGIN SYNC ─────────────────────────────────
async function dbSyncOnLogin(email) {
  if (!USE_DB) return;
  const [user, state] = await Promise.all([dbGetUser(email), dbGetState(email)]);

  if (user) {
    localStorage.setItem("m4i_creds", JSON.stringify({ email, name: user.name }));

    // Profil verisini ayrı key'e kaydet — renderMyProfile ve dbPushState bunu okur
    if (user.name || user.department) {
      const profileData = {
        name: user.name || "",
        department: user.department || "",
        year: user.year || "",
        birthdate: user.birthdate || ""
      };
      localStorage.setItem("m4i_profile_" + email, JSON.stringify(profileData));
      // userInfo globalini de güncelle
      userInfo = profileData;
    }

    // Onboarding tamamlandı mı? İsim ve bölüm varsa evet
    const onbKey = "m4i_onboarded_" + email;
    if (user.name && user.department && !localStorage.getItem(onbKey)) {
      localStorage.setItem(onbKey, "1");
    }
  }

  if (state) {
    const stKey = "m4i_state_" + email;
    const merged = {
      xp: state.xp || 0,
      tokens: state.tokens || 50,
      level: state.level || 1,
      completedTests: state.completed_tests || {},
      totalConnects: state.total_connects || 0,
      searchHistory: state.search_history || []
    };
    localStorage.setItem(stKey, JSON.stringify(merged));
  }

  if (user && user.avatar) {
    localStorage.setItem("m4i_av_" + email, user.avatar);
  }
}

// ── STATE PUSH ─────────────────────────────────
async function dbPushState(email) {
  if (!USE_DB) return;

  const stKey = "m4i_state_" + email;
  const local = JSON.parse(localStorage.getItem(stKey) || "{}");
  const avKey = "m4i_av_" + email;
  const avatar = localStorage.getItem(avKey) || "";

  // Profil verisini m4i_profile_ key'inden oku (artık güvenilir)
  const profileKey = "m4i_profile_" + email;
  const profile = JSON.parse(localStorage.getItem(profileKey) || "{}");

  await dbSaveUser({
    email,
    name: profile.name || userInfo.name || "",
    department: profile.department || userInfo.department || "",
    year: profile.year || userInfo.year || "",
    birthdate: profile.birthdate || userInfo.birthdate || "",
    avatar
  });

  await dbSaveState(email, {
    xp: local.xp || 0,
    tokens: local.tokens || 50,
    level: local.level || 1,
    completed_tests: local.completedTests || {},
    total_connects: local.totalConnects || 0,
    search_history: local.searchHistory || []
  });
}

// ── TEST CEVAPLARI ─────────────────────────────
async function dbSaveTestAnswers(email, testId, answers) {
  if (!USE_DB) return;
  const user = await dbGetUser(email);
  if (!user) { console.warn("dbSaveTestAnswers: user bulunamadı →", email); return; }
  const { error } = await getSB()
    .from("test_answers")
    .upsert(
      { user_id: user.id, test_id: testId, answers: answers, updated_at: new Date().toISOString() },
      { onConflict: "user_id,test_id" }
    );
  if (error) console.error("dbSaveTestAnswers hatası:", error.message, error.code, error.details, error.hint);
}

async function dbGetAllTestAnswers(email) {
  if (!USE_DB) return [];
  const user = await dbGetUser(email);
  if (!user) return [];
  const { data, error } = await getSB()
    .from("test_answers")
    .select("test_id, answers, summary, updated_at")
    .eq("user_id", user.id);
  if (error) return [];
  return data;
}
