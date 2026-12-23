import test from 'node:test';
import assert from 'node:assert/strict';
import {candidateMatch} from '../src/alternatives.mjs';
const a={ingredientId:['paracetamol'],strengthCanonical:'500 mg',route:'oral',dosageForm:'tablet',releaseType:'immediate'};
test('exact candidate',()=>assert.equal(candidateMatch(a,{...a}),true));
for(const [key,value] of Object.entries({ingredientId:['ibuprofen'],strengthCanonical:'250 mg',route:'iv',dosageForm:'solution',releaseType:'extended'})){
 test('reject mismatch '+key,()=>assert.equal(candidateMatch(a,{...a,[key]:value}),false));
 test('reject missing '+key,()=>assert.equal(candidateMatch(a,{...a,[key]:null}),false));
}
test('reject missing records',()=>assert.equal(candidateMatch(null,a),false));
