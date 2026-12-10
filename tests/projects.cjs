const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const html = fs.readFileSync('dist/index.html','utf8');
const data = JSON.parse(html.match(/<script id="project-data" type="application\/json">(.*?)<\/script>/s)[1]);
function element(dataset={}) { return {dataset,hidden:false,textContent:'',attributes:{},listeners:{},addEventListener(event,fn){this.listeners[event]=fn;},setAttribute(k,v){this.attributes[k]=v;}}; }
const names=['RelayOps','tollgate','nux'];
const cards=data.map(p=>element({project:p.name,category:p.group,featured:String(names.includes(p.name))}));
const filters=['All','Systems','AI','Apps'].map(filter=>element({filter}));
const items=new Map();
const get=selector=>{if(!items.has(selector))items.set(selector,element());return items.get(selector);};
get('#project-data').textContent=JSON.stringify(data);
get('#project-dialog').showModal=function(){this.open=true;};
const document={querySelector:get,querySelectorAll:selector=>selector==='[data-project]'?cards:filters};
const source=fs.readFileSync('dist/app.js','utf8');
vm.runInNewContext(source.slice(source.indexOf('const projectDataElement')), {document});
const visible=()=>cards.filter(c=>!c.hidden).map(c=>c.dataset.project);
assert.deepEqual(visible(),names);
get('#show-projects').listeners.click();assert.equal(visible().length,9);
get('#show-projects').listeners.click();assert.deepEqual(visible(),names);
for(const [filter,count] of [['Apps',2],['AI',6],['Systems',1]]){
 filters.find(x=>x.dataset.filter===filter).listeners.click();
 assert.equal(visible().length,count);
 assert(cards.filter(c=>!c.hidden).every(c=>c.dataset.category===filter));
 assert(get('#show-projects').hidden);
}
filters[0].listeners.click();assert.deepEqual(visible(),names);
cards.find(c=>c.dataset.project==='EvidenceRank').listeners.click();
assert(get('#project-dialog').open);
assert.equal(get('#project-title').textContent,'EvidenceRank');
assert(get('#project-context').textContent.includes('BM25 still led relevance'));
assert.equal(get('#project-link').href,'https://github.com/LakshBharani/EvidenceRank');
console.log('Passed: featured/all toggles, category filtering, detail content, source links, and benchmark caveats.');
