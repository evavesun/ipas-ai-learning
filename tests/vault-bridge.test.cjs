const test = require('node:test');
const assert = require('node:assert/strict');
const B = require('../assets/vault-bridge.js');
const R = require('../assets/research.js');
const record = {schema_version:1,event_id:'lr-delete-test-001',searched_at:'2026-12-06T10:30:00+08:00',timezone:'Asia/Taipei',search_keywords:['測試'],course_id:'C01',source_platform:'ipas-ai-learning',source_course:'測試課程',source_course_url:'https://example.com',research_question:'測試刪除問題？',reference_urls:[],notes:''};
const token='x'.repeat(43);
function storage() {
  const values=new Map([[R.KEY,JSON.stringify({schema_version:1,events:[record]})],['aihub.v1','{"hours":8}']]);
  return {getItem:key=>values.get(key)??null,setItem:(key,value)=>values.set(key,value)};
}
test('browser-only deletion never connects to the Vault', async()=>{
  const s=storage();
  await B.remove(s,record.event_id,{},()=>{throw Error('must not call');});
  assert.equal(R.read(s).events.length,0);
  assert.equal(s.getItem('aihub.v1'),'{"hours":8}');
});
test('combined deletion sends only identity and removes browser record after verified reply',async()=>{
  const s=storage();
  const result=await B.remove(s,record.event_id,{includeObsidian:true,vault:'vault',token},async(url,options)=>{
    assert.equal(R.read(s).events.length,1);
    assert.equal(url,B.ENDPOINT+'/trash');
    const payload=JSON.parse(options.body);
    assert.deepEqual(Object.keys(payload).sort(),['course_id','event_id','schema_version','source_event_sha256','vault']);
    assert.equal(payload.source_event_sha256,await R.eventDigest(record));
    assert.equal(options.credentials,'omit');
    return {ok:true,json:async()=>({ok:true,vault:'vault',event_id:record.event_id,moved:1,status:'trashed'})};
  });
  assert.equal(result.moved,1);
  assert.equal(R.read(s).events.length,0);
});
test('network failure, conflict, or mismatched response retains browser record',async()=>{
  for(const fetcher of [async()=>{throw TypeError('offline');},async()=>({ok:false}),async()=>({ok:true,json:async()=>({ok:true,vault:'other',event_id:record.event_id,moved:1,status:'trashed'})})]) {
    const s=storage();
    await assert.rejects(()=>B.remove(s,record.event_id,{includeObsidian:true,vault:'vault',token},fetcher));
    assert.equal(R.read(s).events.length,1);
  }
});
test('connection pairing validates service and does not accept missing tokens',async()=>{
  await assert.rejects(()=>B.connect(''));
  await assert.rejects(()=>B.connect(token,async()=>({ok:true,json:async()=>({service:'other',version:1,vault:'vault'})})));
  assert.equal((await B.connect(token,async()=>({ok:true,json:async()=>({service:'learning-vault-bridge',version:1,vault:'vault'})}))).vault,'vault');
});
