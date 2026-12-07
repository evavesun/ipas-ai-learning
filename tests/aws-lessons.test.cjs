'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.resolve(__dirname,'..');
const read=p=>fs.readFileSync(path.join(root,p),'utf8');
const win={};vm.runInNewContext(read('assets/hub-data.js'),{window:win});vm.runInNewContext(read('assets/aws-lessons.js'),{window:win});
const courses=win.HUB_DATA.courses,lessons=win.AWS_LESSONS;
const ids=Array.from({length:7},(_,i)=>'A'+String(i+1).padStart(2,'0'));
test('A01-A07 are mapped to existing interactive lesson entry',()=>{
 for(const id of ids){
  const c=courses.find(x=>x.id===id);
  assert.ok(c,id);
  assert.equal(c.url,'lessons/aws/lesson.html?id='+id);
  assert.ok(lessons[id],id);
 }
 assert.match(read('index.html'),/aws-lessons\.js/);
 assert.match(read('lessons/aws/lesson.html'),/aws-engine\.js/);
 assert.match(read('lessons/aws/lesson.html'),/site-nav\.js/);
});
test('each lesson has real content, active flow and 15 scenario questions',()=>{
 for(const id of ids){
  const l=lessons[id];
  assert.ok(l.sections.length>=7,id);
  assert.equal(l.q.length,15,id);
  for(const s of l.sections){
    for(const k of ['title','why','how','retail','trap','flow'])assert.ok(typeof s[k]==='string'&&s[k].length>4,id+' '+k);
  }
  for(const [i,q] of l.q.entries()){
   assert.equal(q.length,5,id+' '+i);
   assert.equal(q[2].length,i<10?4:5,id+' '+i);
   const a=q[3];
   if(i<10)assert.ok(Number.isInteger(a)&&a>=0&&a<4,id+' '+i);
   else assert.ok(Array.isArray(a)&&a.length===2&&new Set(a).size===2&&a.every(n=>Number.isInteger(n)&&n>=0&&n<5),id+' '+i);
   assert.ok(q[4].length>=8,id+' '+i);
  }
 }
});
test('Hub integrates AWS quiz and backup uses existing local key shape',()=>{
 const hub=read('assets/hub.js'),backup=read('assets/backup.js'),engine=read('assets/aws-engine.js');
 assert.match(hub,/window\.AWS_LESSONS/);
 assert.match(hub,/id\.startsWith\('A'\)/);
 assert.match(backup,/A0\[1-7\]/);
 assert.match(engine,/aihub\.core\./);
 assert.match(engine,/state\.history\.push/);
});
test('all new script files parse as JavaScript',()=>{
 for(const p of ['assets/aws-lessons.js','assets/aws-engine.js','assets/hub.js','assets/hub-data.js','assets/backup.js'])new vm.Script(read(p),{filename:p});
});
