import test from 'node:test';
import assert from 'node:assert/strict';
import {candidateMatch} from '../src/strict-alternatives.mjs';
const a={verified:true,route:'oral',dosageForm:'tablet',releaseType:'immediate',components:[{ingredientId:'A',strengthCanonical:'100 mg'},{ingredientId:'B',strengthCanonical:'200 mg'}]};
test('reordered components',()=>assert.equal(candidateMatch(a,{...a,components:[...a.components].reverse()}),true));
test('swapped strengths',()=>assert.equal(candidateMatch(a,{...a,components:[{ingredientId:'A',strengthCanonical:'200 mg'},{ingredientId:'B',strengthCanonical:'100 mg'}]}),false));
test('unverified',()=>assert.equal(candidateMatch(a,{...a,verified:false}),false));
test('duplicate ingredient',()=>assert.equal(candidateMatch(a,{...a,components:[a.components[0],a.components[0]]}),false));
for(let i=0;i<1000;i++)test('synthetic strength mismatch '+i,()=>assert.equal(candidateMatch(a,{...a,components:[{ingredientId:'A',strengthCanonical:(i+101)+' mg'},a.components[1]]}),false));
