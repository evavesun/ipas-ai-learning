const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {data,validate}=require('../assets/research-catalog');
const quiz=require('../assets/c03-research-quiz');
const {describe,box,linear,lift,group,timeClass,offers}=require('../assets/c03-research');
const file='pages/research-c03-20261213.html';
const html=fs.readFileSync(path.resolve(__dirname,'..',file),'utf8');
const topics=data.topics.filter(t=>t.lesson.split('?')[0]===file&&t.date==='2026-12-13');
test('C03 entry points, anchors, history, links and references',()=>{
  validate(data);
  assert.equal(topics.length,8);
  const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for(const [,href] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(href),href);
  for(const t of topics){
    assert.equal(t.course,'C03');
    assert.equal(t.lesson,file+'?topic='+t.id+'#'+t.id);
    assert.ok(ids.includes(t.id)&&t.history.length>=2&&t.references.length>0);
    for(const url of t.references)assert.ok(html.includes(url),url);
    assert.ok(t.summary&&t.formula&&data.edges.some(([a,b])=>[a,b].includes(t.id)));
  }
  // Keep the original 17 relationships intact as later units link back to this one.
  const ids3=new Set(data.topics.filter(t=>t.course==='C03'&&!topics.includes(t)).map(t=>t.id));
  const edges=data.edges.filter(([a,b])=>!ids3.has(a)&&!ids3.has(b)&&topics.some(t=>t.id===a||t.id===b));
  assert.equal(new Set(edges.map(e=>e.join('/'))).size,17);
  assert.equal((html.split('id="unit3"')[0].match(/class="lab"/g)||[]).length,10);
});
test('C03 two practice sets, original multi-select and equivalent chat version',()=>{
  assert.equal(quiz.data.length,10);assert.equal(quiz.stats.length,15);
  assert.deepEqual(quiz.data.map(q=>q.key),[...'BBDCDBCDC','AC']);
  assert.equal(quiz.combination.key,'B');
  assert.equal(quiz.stats.map(q=>q.key).join(''),'BCBCADBCBCADBCB');
  for(const q of [...quiz.data,...quiz.stats,quiz.combination]){
    assert.ok(topics.some(t=>q.topic===t.id)&&q.text&&q.hint);
    assert.ok(q.choices.every(c=>c.label&&c.feedback));
    assert.equal(q.choices.length,q.key.length===2?5:4);
    assert.ok([...q.key].every(k=>q.choices['ABCDE'.indexOf(k)]));
  }
});
test('C03 group totals and cutoff times including late arrivals and boundaries',()=>{
  assert.deepEqual([0,1,2,3].map(i=>group(i).length),[6,3,2,5]);
  for(let i=0;i<4;i++)assert.equal(group(i).reduce((s,g)=>s+g[1],0),9000);
  assert.equal(new Map(group(3)).get('C · MUJI'),4500);
  assert.deepEqual([[-91,-91],[-90,-90],[-1,1],[0,0],[29,29],[30,30]].map(pair=>timeClass(...pair,90)),
    ['early','feature','late','label','label','later']);
});
test('C03 variance, interpolated quartiles and outlier fence equality',()=>{
  const a=[90,95,100,105,110];
  assert.equal(describe(a).variance,50);
  assert.equal(describe(a,true).variance,62.5);
  assert.equal(describe([20,40,100,160,180]).variance,4000);
  assert.equal(box([100,200,300,500,600,1200]).q2,400);
  const fixed=[100,200,300,400,500,600,700,800];
  assert.equal(box([...fixed,1300]).max,1300);
  assert.deepEqual(box([...fixed,3000]),{q1:300,q2:500,q3:700,iqr:400,lo:-300,hi:1300,min:100,max:800,out:[3000]});
});
test('C03 linear, zero, undefined and positive/negative incremental effects',()=>{
  const x=[-3,-2,-1,0,1,2,3];
  assert.equal(linear(x,x).r,1);assert.equal(linear(x,x.map(v=>-v)).r,-1);
  assert.equal(linear(x,x.map(v=>v*v)).r,0);
  assert.equal(linear(x,[5,10,15,20,15,10,5]).r,0);
  assert.equal(linear(x,x.map(()=>10)).r,null);
  assert.equal(lift(1000,750).extra,250);
  assert.equal(lift(1000,750).points,5);
  assert.equal(lift(1000,0).relative,null);
  assert.equal(lift(500,750).extra,-250);
  assert.deepEqual(offers(100,1000).map(t=>[t.id,t.net]),[['B',200],['C',50],['A',-50],['D',-80]]);
  assert.ok(offers(400,1000).every(t=>t.net<0));
});
