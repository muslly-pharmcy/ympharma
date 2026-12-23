// Candidate screening only. Inputs must be independently normalized and verified.
const valid=s=>typeof s==='string'&&s.trim()===s&&s.length>0;
export function candidateMatch(a,b){
 const signature=x=>{
  if(!x||x.verified!==true||!Array.isArray(x.components)||!x.components.length)return null;
  if(!['route','dosageForm','releaseType'].every(k=>valid(x[k])))return null;
  if(!x.components.every(c=>c&&valid(c.ingredientId)&&valid(c.strengthCanonical)))return null;
  const ids=x.components.map(c=>c.ingredientId);
  if(new Set(ids).size!==ids.length)return null;
  return JSON.stringify([x.route,x.dosageForm,x.releaseType,x.components.map(c=>[c.ingredientId,c.strengthCanonical]).sort((a,b)=>a[0].localeCompare(b[0]))]);
 };
 const x=signature(a),y=signature(b);return x!==null&&x===y;
}
