// ══════════════════ STATE ══════════════════
let xp=0, tokens=0, completedTests={}, totalConnects=0;
let searchHistory=[], mainSearchHistory=[], userInfo={};
let currentMT=null, mtIdx=0, mtAnswers=[];
let selectedProfile=null, navStack=[];
let expCatVisited={ilgi:false,kisilik:false,akademik:false};
let expCatPhase=0, expBubbleStep=0, kvkkRead=false, kvkkChecked=false, expBubblesShown=false, onbTestStarted=false;
let tokBubbleStep=0, curTestCat='ilgi', onboardingDone=false, srchBoverShown=false;
let currentUserEmail='demo'; // tracks logged-in user for state key



function clearIncompleteState(currentEmail){
  // Reset runtime state
  xp=0; tokens=0; completedTests={}; userInfo={};
  // Clear any temp form data
  ["i-name","i-bdate"].forEach(id=>{const el=document.getElementById(id);if(el)el.value="";});
  const yr=document.getElementById("i-year");if(yr)yr.value="";
  const dp=document.getElementById("i-dept");if(dp)dp.value="";
  // Remove incomplete (non-onboarded) state keys from other users
  Object.keys(localStorage).filter(k=>
    k.startsWith("m4i_state_") && !k.endsWith(currentEmail)
  ).forEach(k=>{
    // Only delete if that user hasn't finished onboarding
    const onbK = "m4i_onboarded_" + k.replace("m4i_state_","");
    if(!localStorage.getItem(onbK)) localStorage.removeItem(k);
  });
}
function loadSavedState(emailKey){
  try{
    const k = "m4i_state_" + (emailKey||"demo");
    const saved=JSON.parse(localStorage.getItem(k)||"{}");
    // Use !== undefined to handle 0 values correctly
    if(saved.xp !== undefined) xp=saved.xp;
    if(saved.tokens !== undefined) tokens=saved.tokens;
    if(saved.completedTests) completedTests=saved.completedTests;
    if(saved.userInfo) userInfo=saved.userInfo;
    if(saved.totalConnects !== undefined) totalConnects=saved.totalConnects;
    if(saved.searchHistory) searchHistory=saved.searchHistory;
    if(saved.mainSearchHistory) mainSearchHistory=saved.mainSearchHistory;
    // Derive onboardingDone from localStorage (survives page refresh)
    const onbKey="m4i_onboarded_"+(emailKey||"demo");
    onboardingDone=!!localStorage.getItem(onbKey);
    srchBoverShown=onboardingDone; // if onboarded, don't show bubble again
  }catch(e){}
}
function saveState(){
  const k = "m4i_state_" + currentUserEmail;
  localStorage.setItem(k, JSON.stringify({
    xp, tokens, completedTests, userInfo,
    totalConnects, searchHistory, mainSearchHistory
  }));
}