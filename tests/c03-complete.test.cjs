const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const catalog=require('../assets/research-catalog');
const old=require('../assets/c03-research-quiz');
const banks=require('../assets/c03-more-quiz');
const sets=[old.data,old.stats,require('../assets/c03-quality-quiz'),...Object.values(banks).map(b=>b.questions)];
const file='pages/research-c03-20261213.html',meta=catalog.lessons[file];
const read=p=>fs.readFileSync(path.join(__dirname,'..',p),'utf8');
const html=read(file);
const topics=catalog.data.topics.filter(t=>t.course==='C03');
const ids=new Set([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]));
test('one canonical lesson, seven sections, all search topics and old links',()=>{
  assert.deepEqual(Object.keys(catalog.lessons).filter(k=>k.includes('research-c03-')),[file]);
  const list=meta.sections.flatMap(s=>s.topics);
  assert.equal(meta.sections.length,7);
  assert.deepEqual(list.slice().sort(),topics.map(t=>t.id).sort());
  assert.equal((html.match(/class="lab"/g)||[]).length,22);
  assert.deepEqual([...html.matchAll(/實驗 (\d{2})/g)].map(m=>Number(m[1])),Array.from({length:22},(_,i)=>i+1));
  assert.equal((html.match(/<form /g)||[]).length,7);
  for(const s of meta.sections)assert.ok(ids.has(s.anchor));
  for(const t of topics){
    assert.ok(ids.has(t.id)&&t.history.length>=2&&t.references.length,t.id);
    assert.ok(t.references.every(r=>html.includes(r)),t.id);
    assert.ok(catalog.data.edges.some(([x,y])=>x===t.id||y===t.id),t.id);
    assert.equal(t.lesson,file+'?topic='+t.id+'#'+t.id);
  }
  const script=read('pages/research-c03-20261225.html').match(/<script>(.*?)<\/script>/s)[1];
  for(const [search,hash,target] of [['','','unit3'],['?topic=missing-data','','missing-data'],['','#exam','quality-exam'],['','#reading','quality-reading'],['','#leakage','leakage'],['','#quiz-quality','quiz-quality']]){
    let url;
    vm.runInNewContext(script,{URL,location:{href:'https://example.org/pages/research-c03-20261225.html',hash,search,replace:v=>url=v}});
    assert.equal(url,'https://example.org/'+file+search+'#'+target);
    assert.ok(ids.has(target));
  }
});
test('69 questions have resolvable review links, options, keys, hints and explanations',()=>{
  assert.deepEqual(sets.map(s=>s.length),[10,15,6,8,10,10,10]);
  assert.deepEqual(sets.slice(3).map(qs=>qs.map(q=>q.key).join(',')),[
    'B,D,A,C,D,B,C,A','C,B,D,A,B,C,A,D,BD,AC','B,D,A,C,B,C,A,D,AC,BD','D,C,A,B,D,B,C,A,BC,AD']);
  for(const q of sets.flat()){
    assert.ok(q.hint&&q.text&&ids.has(q.anchor||q.topic),q.topic);
    assert.ok(topics.some(t=>t.id===q.topic||t.aliases?.includes(q.topic)),q.topic);
    assert.ok(q.choices.every(c=>c.label&&(c.feedback||q.explanation)));
    assert.ok([...q.key].every(k=>q.choices['ABCDE'.indexOf(k)]));
  }
});
test('one card and one export retain concept ratings without exposing private state',()=>{
  const window={ResearchCatalog:catalog};
  const context={window,URL,location:{href:'https://evavesun.github.io/ipas-ai-learning/#research/C03'},
    localStorage:{getItem:()=>JSON.stringify({'data-quality':4})}};
  vm.runInNewContext(read('assets/research-archive.js'),context);
  const ar=window.ResearchArchive;
  const view=ar.page([],'C03');
  assert.equal(view.split('data-rh-record="c03-research"').length-1,1);
  const published=ar.publication([]);
  const matching=published.topics.filter(t=>t.course==='C03');
  assert.equal(matching.length,1);
  const item=matching[0];
  assert.equal(item.id,meta.recordId);
  assert.equal(item.concepts.length,topics.length);
  assert.equal(item.sections.length,7);
  assert.ok(!JSON.stringify(published).includes('"mastery"'));
  assert.ok(item.relations.some(e=>e[0]==='data-quality'));
  assert.ok(published.edges.every(([x,y])=>x!==y&&[x,y].every(id=>published.topics.some(t=>t.id===id))));
  assert.equal(ar.publication([],true).topics.find(t=>t.id===meta.recordId).concepts.find(t=>t.id==='data-quality').mastery,4);
  assert.equal(ar.readMastery()['data-quality'],4);
});
