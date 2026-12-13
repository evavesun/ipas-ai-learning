const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.join(__dirname,'..'),topics=[...require('../assets/aib-research-part1.js'),...require('../assets/aib-research-part2.js')],e=require('../assets/aib-research-engine.js'),{data,validate}=require('../assets/research-catalog.js');
test('catalog and AIB lesson references',()=>{validate(data);assert.equal(topics.length,11);assert.equal(new Set(data.topics.map(t=>t.id)).size,data.topics.length);for(const t of topics){const n=data.topics.find(x=>x.id===t.id);assert.ok(n);assert.equal(n.course,t.course);assert.ok(fs.existsSync(path.join(root,n.lesson.split(/[?#]/)[0])));assert.ok(n.lesson.endsWith('#'+t.id));assert.ok(n.history.length);assert.ok(n.references.length);for(const id of t.labs)assert.ok(e.labMap[id]);for(const q of t.quiz){assert.ok(q.answer.length);assert.ok(q.answer.every(i=>Number.isInteger(i)&&i>=0&&i<q.options.length));assert.ok(q.explanation)}}assert.equal(topics.reduce((s,t)=>s+t.quiz.length,0),43);assert.equal(Object.keys(e.labMap).length,26)});
test('MCDA, AHP, TOPSIS and utility numeric fixtures',()=>{const m=[[5,3,5,4],[3,5,3,5],[4,4,5,5]],w=[40,25,20,15];assert.ok(Math.abs(e.wsm(m,w)[0]-4.35)<1e-9);assert.ok(Math.abs(e.topsis(m,w)[0].score-.63020693)<1e-7);assert.ok(e.ahp(3,5,2).cr<.1);assert.ok(e.ahp(3,1/5,3).cr>.1);assert.equal(e.utility(100,200,.5,.5).ce,50);assert.equal(e.utility(100,200,.5,1).ce,100)});
test('portfolio and tenant assignment exact enumeration',()=>{const p=e.enumerate(e.projectData,300,15);assert.equal(e.rank(p)[0].id,'A+D+E');assert.equal(e.rank(p)[0].v,400);assert.equal(e.rank(p,'net')[0].id,'D+F+G');assert.equal(e.rank(p,'net')[0].net,135);const a=e.assignment([[95,90,60,50],[92,65,55,50],[70,60,88,85]],true);assert.equal(a.best.v,270);assert.equal(a.greedy,248);assert.equal(a.count,18)});
test('all lab default states and presets render finite results',()=>{for(const [id,l] of Object.entries(e.labMap)){const d=Object.fromEntries(l.controls.map(c=>[c.key,c.value]));for(const p of [{values:{}},...l.presets]){const v=l.render({...d,...p.values});assert.equal(typeof v,'string',id);assert.doesNotMatch(v,/NaN|undefined/,id)}}});

function defaults(lab) {
  return Object.fromEntries(lab.controls.map(control => [control.key, control.value]));
}

test('public inventory keeps all topic IDs, relationships, source chapters and lab links', () => {
  const originalTopics = ['tasks', 'km', 'tree', 'rf', 'cnn', 'rnn', 'transformer',
    'classification', 'regression', 'knn', 'svm', 'dbscan', 'logistic'];
  // Preserve the full pre-C03 inventory, while allowing subsequent courses to extend it.
  const legacy = [...originalTopics, ...topics.map(topic => topic.id)];
  assert.deepEqual(data.topics.map(topic => topic.id).filter(id => legacy.includes(id)), legacy);
  assert.equal(data.edges.filter(([a,b]) => legacy.includes(a) && legacy.includes(b)).length, 40);
  const lesson = fs.readFileSync(path.join(root, 'pages/research-aib-20261212.html'), 'utf8');
  assert.equal((lesson.match(/<template id="source-/g) || []).length, 11);
  for (const topic of topics) {
    const chapter = lesson.split('<template id="source-' + topic.id + '">')[1]?.split('</template>')[0];
    assert.ok(chapter?.includes('<h3>完整教學</h3>'), topic.id);
    assert.ok(chapter.includes('<svg '), topic.id);
    assert.ok(chapter.includes('href="#quiz-' + topic.id + '"'), topic.id);
    const entry = new URL(data.topics.find(node => node.id === topic.id).lesson, 'https://example.com');
    assert.equal(entry.searchParams.get('topic'), topic.id);
    for (const question of topic.quiz) {
      assert.match(question.zh, /[\u3400-\u9fff]/);
      assert.equal(question.optionsZh.length, question.options.length);
      assert.ok(question.optionsZh.every(option => /[\u3400-\u9fff]/.test(option)));
      assert.ok(question.explanation.length >= 22);
    }
  }
  for (const [, id] of lesson.matchAll(/href="#lab-([\w-]+)"/g)) {
    assert.ok(e.labMap[id], id);
  }
  assert.doesNotMatch(lesson, /目前的值無法使用|目前的選取項目無法使用/);
});

test('auto-apply replaces selection and respects objective, budget, staffing and dependencies', () => {
  const experiment = e.labMap.optimization;
  const start = {...defaults(experiment), C: true, F: true};
  const [{apply}] = experiment.actions;
  const select = overrides => Object.entries(apply({...start, ...overrides}))
    .filter(([, enabled]) => enabled).map(([id]) => id);
  assert.deepEqual(select({}), ['A', 'D', 'E']);
  assert.deepEqual(select({objective: 'net'}), ['D', 'F', 'G']);
  assert.deepEqual(select({budget: 100, human: 2}), ['G']);
  assert.deepEqual(select({budget: 100, human: 2, objective: 'net'}), ['D']);
  assert.deepEqual(select({budget: 150, dep: false}), ['E']);
  assert.notDeepEqual(select({budget: 150, dep: true}), ['E']);
  assert.deepEqual(select({budget: 10}), []);
  assert.match(experiment.render({...start, ...apply(start)}), /我的組合：A\+D\+E.*差距 0/);
  assert.match(experiment.render({...start, A: false, E: true}), /缺少前置專案 A/);
  assert.equal(e.labMap.allocation.actions.length, 1);
});

test('Q2 converts millions to ten-thousands, handles endpoints and recomputes without rounding EU', () => {
  const q2 = e.certaintyEquivalentExercise(.5, 200);
  assert.equal(q2.ev, 100);
  assert.equal(q2.eu, Math.SQRT2 / 2);
  assert.equal(q2.ce, 50);
  assert.equal(q2.rp, 50);
  assert.equal(e.certaintyEquivalentExercise(0, 500).ce, 0);
  assert.equal(e.certaintyEquivalentExercise(1, 500).ce, 500);
  assert.equal(e.certaintyEquivalentExercise(.25, 400).ce, 25);
  const display = e.labMap.ce.render({p: 50, x: 200});
  assert.match(display, /0\.70711/);
  assert.match(display, /由 EU 反查 CE/);
  assert.match(display, /50 萬美元/);
});

test('mandatory safety gate vetoes otherwise valid scaling; no strategy means termination', () => {
  const gate = e.labMap.gate;
  const base = {...defaults(gate), ready: true, value: true};
  assert.match(gate.render(base), /Scale/);
  assert.doesNotMatch(gate.render({...base, compliance: false}), /Scale/);
  assert.match(gate.render({...base, compliance: false, fix: false}), /Terminate/);
  assert.match(gate.render({...base, alignment: false}), /Terminate/);
  assert.match(gate.render({...base, ready: false}), /Pause/);
});

test('every lab handles both directions or endpoints for each control', () => {
  for (const [id, experiment] of Object.entries(e.labMap)) {
    const start = defaults(experiment);
    for (const control of experiment.controls) {
      const values = control.options?.map(([value]) => value) ??
        (control.check ? [false, true] : [control.min, control.max]);
      for (const value of values) {
        assert.doesNotMatch(experiment.render({...start, [control.key]: value}),
          /NaN|undefined|Infinity/, id + ' / ' + control.key);
      }
    }
  }
});
