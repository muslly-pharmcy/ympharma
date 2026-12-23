const url='https://guide.muslly.com';
const response=await fetch(url,{signal:AbortSignal.timeout(30000)});
if(!response.ok) throw new Error('HTTP '+response.status);
const html=await response.text();
for(const asset of ['app.js','data.js','manifest.webmanifest']){
 if(!html.includes(asset)) throw new Error('Missing asset reference: '+asset);
}
console.log('Public HTML smoke check passed; browser behavior not tested.');
