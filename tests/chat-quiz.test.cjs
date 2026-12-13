const test=require('node:test');
const assert=require('node:assert/strict');
const quiz=require('../assets/chat-quiz');
const backup=require('../assets/backup');
const courseIds=['C03','B02'];
function storage(){
  const m=new Map();
  return {getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k),m};
}
// Synthetic examples only. No submitted personal files are kept in this repository.
function demo(){
  return {format:'ai-learning-chat-quiz',schema_version:1,course_id:'C03',section_id:'C03-02',
    quiz_id:'C03-02-demo',title:'統計測試',demo:true,submitted_at:'2026-01-01T08:00:00.000+08:00',
    score:{correct:0,total:1,percentage:0},answers:[
      {id:'q1',topic_id:'central-tendency',question:'哪個數字最小？',options:{A:'1',B:'2',C:'3',D:'4'},
        selected:['C'],correct:['A'],is_correct:false,unsure:true,explanation:'1 小於 2。'}
    ],review_question_ids:['q1']};
}
function attempt(){
  const data=demo();
  return {...data,demo:false,quiz_id:'C03-02-practice',score:{correct:1,total:2,percentage:50},
    answers:[...data.answers,{id:'q2',question:'選兩個偶數',selected:['C','A'],correct:['A','C'],
      options:['2','3','4'],is_correct:true,unsure:true,explanation:'2 和 4 可被 2 整除。'}]};
}
test('example download imports with confidence, date normalization, demo exclusion and BOM',()=>{
  const s=storage(), [r]=quiz.parse('\uFEFF'+JSON.stringify(demo()),courseIds);
  assert.equal(r.submitted_at,'2026-01-01T00:00:00.000Z');
  assert.equal(r.answers[0].unsure,true);
  assert.equal(quiz.normalize({...demo(),demo:false},courseIds).demo,true);
  const staged=quiz.prepare(s,[r],courseIds);
  assert.equal(s.getItem(quiz.KEY),null);
  assert.equal(staged.added.length,1);
  quiz.importRecords(s,[r],courseIds);
  assert.equal(quiz.summary(quiz.read(s,courseIds).records).count,0);
});
test('the original short C03 demo is accepted without editing the download',()=>{
  const example=demo();
  delete example.course_id;delete example.section_id;delete example.title;
  example.course='C03';example.quiz_id='C03-demo';
  example.answers[0].options=['1','2','3','4'];
  delete example.answers[0].explanation;
  const [parsed]=quiz.parse(JSON.stringify(example),courseIds);
  assert.equal(parsed.course_id,'C03');assert.equal(parsed.demo,true);
  assert.equal(parsed.answers[0].options.C,'3');
  assert.deepEqual(quiz.normalize(parsed,courseIds),parsed);
  assert.throws(()=>quiz.normalize({...example,demo:false},courseIds));
});
test('single, multiple, unsure and repeated attempts use per-question totals',()=>{
  const s=storage(), a=attempt(), b=attempt();
  b.submitted_at='2026-01-02T00:00:00Z';
  b.answers[1].unsure=false;
  const result=quiz.importRecords(s,quiz.parse(JSON.stringify([a,b,demo(),a]),courseIds),courseIds);
  assert.equal(result.added.length,3);assert.equal(result.duplicates.length,1);
  const records=quiz.read(s,courseIds).records;
  assert.deepEqual(records[0].answers[1].selected,['A','C']);
  assert.deepEqual(records[0].review_question_ids,['q1','q2']);
  assert.deepEqual(quiz.summary(records),{count:2,total:4,correct:2,wrong:2,uncertain:1,pending:3,percentage:50});
});
test('invalid ids, dates, shape, scores, options and schema do not write partial results',()=>{
  const s=storage();
  for(const mutate of [
    a=>a.schema_version=2, a=>a.course_id='C04',a=>a.section_id='B02-01',
    a=>a.submitted_at='2026-02-30T05:00:00Z',a=>a.submitted_at='2026-01-01',
    a=>a.answers[0].selected=['E'],a=>a.answers[0].selected=['C','C'],
    a=>a.answers[0].correct=[],a=>a.answers[0].is_correct=true,
    a=>a.answers[0].unsure=1,a=>a.score.correct=0,a=>a.answers[1].id='q1',
    a=>a.answers[1].id='../qa',a=>a.reviewed_question_ids=['q100']
  ]){
    const a=attempt();mutate(a);
    assert.throws(()=>quiz.importRecords(s,[demo(),a],courseIds));assert.equal(s.m.size,0);
  }
  for(const text of ['not json','[]','{}','x'.repeat(quiz.MAX_BYTES+1),'{"version":1,"day1":{}}','{"format":"ai-learning-aib-quiz-history"}'])
    assert.throws(()=>quiz.parse(text,courseIds));
});
test('same moment in another timezone deduplicates and conflicts are atomic',()=>{
  const s=storage(), a=attempt();
  quiz.importRecords(s,[a],courseIds);
  const prev=s.getItem(quiz.KEY);
  a.submitted_at='2026-01-01T00:00:00Z';
  assert.equal(quiz.importRecords(s,[a],courseIds).duplicates.length,1);
  a.answers[0].selected=['B'];
  assert.throws(()=>quiz.importRecords(s,[demo(),a],courseIds),/不同內容/);
  assert.equal(s.getItem(quiz.KEY),prev);
});
test('reimport does not lose reviews; removing one attempt leaves all other state alone',()=>{
  const s=storage();
  s.setItem('aihub.core.C03','keep');
  const pack=quiz.importRecords(s,[attempt(),demo()],courseIds).next;
  const key=quiz.idOf(pack.records[0]);
  quiz.change(s,courseIds,key,'q1',true);
  const re=quiz.importRecords(s,[attempt()],courseIds);
  assert.equal(re.duplicates.length,1);
  assert.equal(quiz.summary(re.next.records).pending,1);
  quiz.change(s,courseIds,key,'q1',false);
  assert.equal(quiz.summary(quiz.read(s,courseIds).records).pending,2);
  quiz.change(s,courseIds,key,null);
  assert.deepEqual(quiz.read(s,courseIds).records.map(r=>r.demo),[true]);
  assert.equal(s.getItem('aihub.core.C03'),'keep');
});
test('corrupt storage and browser quota fail safely',()=>{
  const s=storage();s.setItem(quiz.KEY,'bad');
  assert.throws(()=>quiz.importRecords(s,[attempt()],courseIds),/停止寫入/);
  assert.equal(s.getItem(quiz.KEY),'bad');
  s.removeItem(quiz.KEY);s.setItem=()=>{throw Error('quota')};
  assert.throws(()=>quiz.importRecords(s,[attempt()],courseIds),/寫入瀏覽器/);
  assert.equal(s.getItem(quiz.KEY),null);
});
test('full backup restores history and reviewed flags, merges existing entries and keeps old backups compatible',()=>{
  const a=storage(),b=storage();
  const r=quiz.importRecords(a,[attempt()],courseIds).added[0];
  quiz.change(a,courseIds,quiz.idOf(r),'q1',true);
  quiz.importRecords(b,[demo()],courseIds);
  const ctx={chatAPI:quiz,courseIds,coreMeta:{},sections:[],certIds:[]};
  const legacy={version:1,hub:{},day1:{done:{},answers:{},unsure:{},submitted:false}};
  const pack={...legacy,chatQuiz:quiz.read(a,courseIds)};
  for(const payload of [pack,legacy,pack]){
    backup.apply(b,backup.prepare(payload,ctx,b).writes);
    assert.equal(quiz.read(b,courseIds).records.length,2);
    assert.equal(quiz.summary(quiz.read(b,courseIds).records).pending,1);
  }
  const saved=b.getItem(quiz.KEY);
  pack.chatQuiz.records[0].score.total=9;
  assert.throws(()=>backup.prepare(pack,ctx,b));
  assert.equal(b.getItem(quiz.KEY),saved);
});
