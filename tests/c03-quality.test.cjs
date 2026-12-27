const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const {data,validate,lessons}=require('../assets/research-catalog');
const quiz=require('../assets/c03-quality-quiz');
const {reconcile,audience,impute,ages,completion}=require('../assets/c03-quality');
const file='pages/research-c03-20261213.html';
const read=name=>fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
const html=read(file);
const topics=data.topics.filter(t=>['transaction-reconciliation','data-quality','missing-data'].includes(t.id));
const ids=Array.from(html.matchAll(/\bid="([^"]+)"/g),m=>m[1]);
test('C03-03 consolidated course entry, research metadata and append-only histories',()=>{
  validate(data);
  assert.equal(new Set(ids).size,ids.length);
  assert.equal(topics.length,3);
  assert.equal((html.split('id="unit3"')[1].split('id="unit4"')[0].match(/class="lab"/g)||[]).length,5);
  assert.ok(lessons[file].sections[2].title.includes('資料清洗與品質'));
  assert.ok(read('pages/research-c03-20261225.html').includes('research-c03-20261213.html'));
  for(const [,href] of html.matchAll(/href="#([^"]+)"/g))assert.ok(ids.includes(href),href);
  for(const t of topics){
    assert.equal(t.course,'C03');
    assert.equal(t.lesson,file+'?topic='+t.id+'#'+t.id);
    assert.ok(ids.includes(t.id)&&t.history.length>=3&&t.references.length>0);
    assert.ok(t.history[0].question.includes('資料清洗與品質'));
    assert.ok(t.formula&&t.summary&&t.tags&&t.references.every(u=>html.includes(u)));
    assert.ok(data.edges.some(([a,b])=>[a,b].includes(t.id)));
  }
  for(const id of ['data-grain','time-windows','central-tendency','distribution-iqr']){
    const old=data.topics.find(t=>t.id===id);
    assert.equal(old.history[0].date,'2026-12-13');
    assert.ok(old.history.some(h=>h.date==='2026-12-25'));
  }
  const later=new Set(lessons[file].sections.slice(3).flatMap(s=>s.topics));
  const edges=data.edges.filter(([a,b])=>!later.has(a)&&!later.has(b)&&topics.some(t=>t.id===a||t.id===b));
  assert.equal(new Set(edges.map(e=>e.join('/'))).size,8);
  assert.ok(edges.every(e=>['前置知識','組成原理','商業應用','評估方法'].includes(e[2])));
});
test('six retail questions retain options, explanations, receipt context and review links',()=>{
  assert.equal(quiz.length,6);
  assert.equal(quiz.map(q=>q.key).join(''),'BDACBC');
  for(const q of quiz){
    assert.ok(ids.includes(q.anchor)&&q.text&&q.hint);
    assert.ok(data.topics.some(t=>t.id===q.topic&&t.course==='C03'));
    assert.equal(q.choices.length,4);
    assert.equal(new Set(q.choices.map(c=>c.label)).size,4);
    assert.ok(q.choices.every(c=>c.feedback&&c.label));
  }
  assert.ok(ids.includes(quiz[0].tableId));
  assert.equal(quiz[0].context.match(/T88／02/g).length,2);
  assert.ok(quiz[0].context.includes('−100'));
});
test('order reconciliation distinguishes a many-to-many join from same-amount orders',()=>{
  for(const equal of [false,true]){
    const paid=equal?1000:3000;
    for(let n=1;n<=5;n++){
      const raw=reconcile(n,false,equal),summary=reconcile(n,true,equal);
      assert.equal(raw.total,n*paid);
      assert.equal(raw.percent,(n-1)*100);
      assert.equal(raw.rows.length,2*n);
      assert.equal(summary.total,paid);
      assert.equal(summary.rows.length,1);
      assert.equal(summary.excess,0);
    }
  }
});
test('only observed zero qualifies, even when the late batch is processed',()=>{
  for(const arrived of [false,true]){
    assert.deepEqual(audience(false,arrived).filter(row=>row.chosen).map(row=>row.id),['B']);
    assert.equal(audience(true,arrived).filter(row=>row.chosen).length,arrived?4:5);
  }
});
test('VIP increases the mean while the median stays at 300',()=>{
  assert.deepEqual(impute(99000),{total:100000,mean:20000,median:300});
  assert.deepEqual(impute(500),{total:1500,mean:300,median:300});
});
test('valid, matching or absent entries never stand in for a verified value',()=>{
  assert.deepEqual(ages('40','40',true),{filled:2,valid:2,consistent:true,accurate:0});
  assert.deepEqual(ages('35','40',true),{filled:2,valid:2,consistent:false,accurate:1});
  assert.deepEqual(ages('250','250',true),{filled:2,valid:0,consistent:true,accurate:0});
  assert.deepEqual(ages('35','',false),{filled:1,valid:1,consistent:null,accurate:null});
});
test('completeness respects the eligible denominator and rounds required records upward',()=>{
  assert.deepEqual(completion(8500,10000,99),{rate:85,missing:1500,gap:1400});
  assert.equal(completion(1,3,90).gap,2);
  assert.equal(completion(10000,10000,99).gap,0);
  assert.deepEqual(completion(0,0,99),{rate:null,missing:0,gap:null});
});
