// ══════════════════ XP & TOKENS ══════════════════
function awardXP(amount){
  const oldLv=getLv(xp); xp+=amount;
  const newLv=getLv(xp);
  let tokEarned=0, leveled=newLv.level>oldLv.level;
  if(leveled){
    for(let l=oldLv.level+1;l<=newLv.level;l++){
      const ld=LEVELS.find(x=>x.level===l);
      if(ld&&ld.tokenReward){tokens+=ld.tokenReward;tokEarned+=ld.tokenReward;}
    }
  }
  saveState(); // persist after every XP/token change
  return{leveled,newLv,oldLv,tokEarned};
}

