// Conservative candidate matching; not clinical interchangeability approval.
export function candidateMatch(a,b) {
 const keys=['ingredientId','strengthCanonical','route','dosageForm','releaseType'];
 if (!a || !b || !Array.isArray(a.ingredientId) || !Array.isArray(b.ingredientId)) return false;
 const valid=x=>typeof x==='string'&&x.trim().length>0;
 if (!a.ingredientId.length || !b.ingredientId.length || !a.ingredientId.every(valid)||!b.ingredientId.every(valid)) return false;
 return JSON.stringify([...a.ingredientId].sort())===JSON.stringify([...b.ingredientId].sort()) && keys.slice(1).every(k=>valid(a[k])&&valid(b[k])&&a[k]===b[k]);
}
