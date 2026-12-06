const test = require('node:test');
const assert = require('node:assert/strict');
const research = require('../assets/research.js');
const backup = require('../assets/backup.js');
const fs = require('node:fs');
const path = require('node:path');
const catalogLine = fs.readFileSync(path.join(__dirname, '../assets/hub-data.js'), 'utf8').split('\n')[0];
const catalog = JSON.parse(catalogLine.slice(catalogLine.indexOf('=')+1).replace(/;$/, ''));
function mappedEvent(id = 'C01') {
  const course = catalog.courses.find(item => item.id === id);
  return event({schema_version: 2, course_id: course.id, source_course: course.title, source_course_url: new URL(course.url || '#course/'+id, 'https://example.com/').href, ...research.curriculumFields(course, catalog.certs, catalog.curriculum)});
}

function storage(seed = {}) {
  const items = new Map(Object.entries(seed));
  return {getItem: key => items.get(key) ?? null, setItem: (key, value) => items.set(key, value), removeItem: key => items.delete(key), items};
}
function event(overrides = {}) {
  return {schema_version: 1, event_id: 'lr-test-event-001', searched_at: '2026-12-06T10:30:00+08:00', timezone: 'Asia/Taipei', search_keywords: ['分類', 'Recall'], course_id: 'C01', source_platform: 'ipas-ai-learning', source_course: '機器學習基礎', source_course_url: 'https://example.com/lessons/core/lesson.html?id=C01', research_question: '如何評估分類模型？', reference_urls: ['https://example.com/reference'], notes: '測試資料', ...overrides};
}
const bundle = events => ({schema_version: 1, events});
const context = {sections: ['map'], certIds: ['ipas'], coreMeta: {C02: {sections: 7, questions: 15}}};
const legacy = () => ({version: 1, hub: {hours: 8}, day1: {done: {map: true}, answers: {}, unsure: {}, submitted: false}});

test('research export round trip preserves Unicode, timestamps, and course query', () => {
  const s = storage();
  research.commit(s, research.prepare(s, bundle([event()])));
  assert.deepEqual(research.read(s), bundle([event()]));
  assert.match(research.read(s).events[0].source_course_url, /\?id=C01$/);
});
test('reimport deduplicates the full 1000-event limit', () => {
  const events = Array.from({length: 1000}, (_, i) => event({event_id: 'lr-unique-event-'+String(i).padStart(4, '0')}));
  const s = storage({[research.KEY]: JSON.stringify(bundle(events))});
  assert.equal(research.prepare(s, bundle(events)).events.length, 1000);
});
test('an ID conflict rejects the batch without changing storage', () => {
  const s = storage({[research.KEY]: JSON.stringify(bundle([event()]))});
  const before = s.getItem(research.KEY);
  assert.throws(() => research.prepare(s, bundle([event({research_question: '另一個問題'})])));
  assert.equal(s.getItem(research.KEY), before);
});
test('deleting one event preserves other research and learning progress', () => {
  const keep = event({event_id:'lr-keep-event-002',research_question:'保留的問題'});
  const s = storage({[research.KEY]:JSON.stringify(bundle([event(),keep])), 'aihub.v1':'{"hours":8}'});
  research.remove(s,event().event_id);
  assert.deepEqual(research.read(s).events,[keep]);
  assert.equal(s.getItem('aihub.v1'),'{"hours":8}');
  research.remove(s,event().event_id);
  assert.deepEqual(research.read(s).events,[keep]);
  const broken = storage({[research.KEY]:'{broken'});
  assert.throws(()=>research.remove(broken,event().event_id));
  assert.equal(broken.getItem(research.KEY),'{broken');
});
test('invalid URLs, dates, and path-like event IDs are rejected', () => {
  for (const invalid of [{reference_urls: ['javascript:alert(1)']}, {reference_urls: ['https://user:password@example.com']}, {searched_at: '2026-02-30T10:00:00Z'}, {searched_at: '2026-12-06T10:00:00'}, {event_id: '../../escape'}]) assert.throws(() => research.validateEvent(event(invalid)));
});
test('corrupt local research data is preserved and reported', () => {
  const s = storage({[research.KEY]: '{broken'});
  assert.throws(() => research.read(s));
  assert.equal(s.getItem(research.KEY), '{broken');
});
test('legacy backup leaves current research untouched', () => {
  const s = storage({[research.KEY]: JSON.stringify(bundle([event()]))});
  const original = s.getItem(research.KEY);
  backup.apply(s, backup.prepare(legacy(), context, s, research).writes);
  assert.equal(s.getItem(research.KEY), original);
  assert.equal(JSON.parse(s.getItem('ipas.d1.done')).map, true);
});
test('new backup merges research and preserves complete core quiz histories', () => {
  const answers = Object.fromEntries(Array.from({length: 15}, (_, i) => [i, 1]));
  const p = {...legacy(), research: bundle([event()]), core: {C02: {done: {}, answers, unsure: {}, submitted: true, history: [{date: '2026-12-06T02:00:00Z', answers, unsure: {}}]}}};
  const s = storage();
  backup.apply(s, backup.prepare(p, context, s, research).writes);
  assert.equal(research.read(s).events.length, 1);
  assert.equal(JSON.parse(s.getItem('aihub.core.C02')).history.length, 1);
  backup.apply(s, backup.prepare(p, context, s, research).writes);
  assert.equal(research.read(s).events.length, 1);
});
test('malformed research rejects the entire backup before any write', () => {
  const s = storage({'aihub.v1': '{"hours":4}'});
  const before = [...s.items];
  assert.throws(() => backup.prepare({...legacy(), research: bundle([event({course_id: '../x'})])}, context, s, research));
  assert.deepEqual([...s.items], before);
});
test('invalid core history does not silently become an empty history', () => {
  assert.throws(() => backup.prepare({...legacy(), core: {C02: {history: false}}}, context, storage(), research));
});
test('storage failure rolls back partially applied backup values', () => {
  const s = storage({'aihub.v1': '{"hours":4}', 'ipas.d1.done': '{"map":false}'});
  const original = new Map(s.items);
  const normalSet = s.setItem;
  let writes = 0;
  s.setItem = (key, value) => { if (++writes === 2) throw Error('quota'); normalSet(key, value); };
  assert.throws(() => backup.apply(s, backup.prepare(legacy(), context, s, research).writes));
  assert.deepEqual(new Map(s.items), original);
});
test('course prefixes route to exactly one stable learning branch', () => {
  for (const [id, branch] of [['C01','共同核心'],['I01','iPAS專屬'],['A01','AWS專屬'],['M01','Microsoft專屬'],['B01','AWS AIB專屬']]) {
    assert.equal(research.notePath(mappedEvent(id)), '05-knowledge/learning/'+branch+'/'+id+'/lr-test-event-001/如何評估分類模型？.md');
  }
  assert.equal(research.notePath(event()), '00-inbox/learning-events/lr-test-event-001/如何評估分類模型？.md');
});
test('question titles stay readable and distinct events can share the same title', async () => {
  const first = mappedEvent(), second = {...first, event_id:'lr-another-event-002'};
  assert.notEqual(research.notePath(first), research.notePath(second));
  assert.equal(path.posix.basename(research.notePath(first)), first.research_question+'.md');
  assert.equal(research.noteTitle('../RAG: A/B? #1 [test]'), '..／RAG： A／B？ ＃1 ［test］');
  assert.equal(research.noteTitle('CON'), '＿CON');
  const long = '學'.repeat(100);
  assert.ok(Buffer.byteLength(research.noteTitle(long)) <= 180);
  const note = await research.obsidianNote({...first,research_question:long});
  assert.ok(note.includes('title: '+JSON.stringify(long)));
  assert.ok(note.includes('# '+long));
});
test('shared core keeps all syllabus mappings without duplicating the note', () => {
  const value = mappedEvent();
  assert.deepEqual(value.ipas_objectives, ['L113']);
  assert.deepEqual(value.aws_objectives, ['1.1','1.2']);
  assert.deepEqual(value.microsoft_objectives, ['M1']);
  assert.match(value.microsoft_syllabus_version, /2026-07-22/);
  assert.equal(research.validateEvent(value).curriculum_mapping_status, 'platform-planning');
});
test('native URI encodes the Vault, branch, complete note and fingerprint', async () => {
  const record = mappedEvent();
  const uri = new URL(await research.obsidianUri(record, '第二大腦'));
  assert.equal(uri.protocol, 'obsidian:');
  assert.equal(uri.hostname, 'new');
  assert.equal(uri.searchParams.get('vault'), '第二大腦');
  assert.equal(uri.searchParams.get('file'), research.notePath(record));
  assert.ok(uri.searchParams.get('content').includes('課綱版本/'+catalog.curriculum.version));
  assert.ok(uri.searchParams.get('content').includes('source_event_sha256: "'+await research.eventDigest(record)+'"'));
  assert.match(uri.searchParams.get('content'), /如何評估分類模型/);
  assert.ok(!uri.href.includes('+'), 'spaces use percent encoding for the native URI handler');
  assert.equal(decodeURIComponent(uri.search.split('&content=')[1]), await research.obsidianNote(record));
  assert.match(uri.searchParams.get('content'), /https:\/\/example.com\/lessons\/day01.html/);
  for (const unsafe of ['overwrite','append','prepend','path']) assert.equal(uri.searchParams.has(unsafe), false);
  assert.equal((await research.obsidianUri(record, '第二大腦')), (await research.obsidianUri(record, '第二大腦')));
});
test('URI does not silently truncate long content or accept Vault paths', async () => {
  await assert.rejects(() => research.obsidianUri(mappedEvent(), '../Vault'));
  await assert.rejects(() => research.obsidianUri({...mappedEvent(), notes:'學'.repeat(4000), research_question:'問'.repeat(4000)}, '第二大腦'), /JSON/);
});
test('invalid curriculum versions and inconsistent branches are rejected', () => {
  assert.throws(() => research.validateEvent({...mappedEvent(), curriculum_version:'../escape'}));
  assert.throws(() => research.validateEvent({...mappedEvent(), learning_branch:'aws'}));
});
test('new and old event schemas coexist and survive full backups', () => {
  const s = storage({[research.KEY]:JSON.stringify(bundle([event()]))});
  const newer = {...mappedEvent(), event_id:'lr-new-mapped-002'};
  backup.apply(s, backup.prepare({...legacy(), research:bundle([newer])}, context, s, research).writes);
  assert.deepEqual(research.read(s).events.map(x=>x.schema_version), [1,2]);
  assert.equal(research.read(s).events[1].curriculum_version, catalog.curriculum.version);
});
test('installed curriculum manifest matches website course structure', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(__dirname, '../tools/learning-curriculum.json'), 'utf8'));
  assert.deepEqual(manifest.courses, catalog.courses);
  assert.deepEqual(manifest.curriculum, catalog.curriculum);
});
test('new main catalog retains published core and strategist courses with AIB mappings',()=>{
  assert.equal(catalog.courses.length,36);
  assert.equal(catalog.courses.filter(c=>/^C/.test(c.id)&&c.url).length,14);
  assert.equal(catalog.courses.filter(c=>/^B/.test(c.id)&&c.url).length,6);
  assert.equal(catalog.certs.length,4);
  assert.ok(mappedEvent('B01').aib_objectives.length);
  assert.deepEqual(research.validateEvent(mappedEvent('B01')).aib_objectives,mappedEvent('B01').aib_objectives);
  const old = mappedEvent(); delete old.aib_objectives; delete old.aib_syllabus_version;
  assert.deepEqual(research.validateEvent(old),old);
});
test('backup retains main branch multi-answer grading, C14 review keys and research mastery',()=>{
  const s=storage(), current={...context,coreMeta:{B01:{sections:1,questions:1,answerSpecs:[{count:4,multi:2}]}}};
  const p={...legacy(),hub:{review:{'C14-14':{date:'2026-12-06',signature:'test'}}},core:{B01:{done:{},answers:{0:[0,2]},unsure:{},submitted:true,history:[]}},researchMastery:{'sample-topic':4}};
  backup.apply(s,backup.prepare(p,current,s,research).writes);
  assert.deepEqual(JSON.parse(s.getItem('aihub.core.B01')).answers,{0:[0,2]});
  assert.equal(JSON.parse(s.getItem('aihub.v1')).review['C14-14'].signature,'test');
  assert.equal(JSON.parse(s.getItem('aihub.research.mastery.v1'))['sample-topic'],4);
});
