const test = require('node:test');
const assert = require('node:assert/strict');
const history = require('../assets/aib-research-history.js');

function storage() {
  const entries = new Map();
  return {
    getItem: key => entries.get(key) ?? null,
    setItem: (key, value) => entries.set(key, value)
  };
}

const partial = {
  id: 'fixture-partial',
  topic: 'mcda',
  source: '匯入測試',
  answered_at: null,
  score: null,
  answers: [{question: 'Which option meets the criteria?', selected: ['Alternative C']}]
};
const full = {
  id: 'fixture-submission',
  topic: 'mcda',
  source: 'AIB 研究測驗',
  answered_at: '2026-12-12T09:00:00.000Z',
  score: {correct: 1, total: 1},
  answers: [{question: 'Select two criteria.', selected: ['Feasibility', 'Value']}]
};
const pack = records => JSON.stringify({format: history.FORMAT, schema_version: 1, records});

test('partial imports preserve the source and do not invent a date or score', () => {
  const target = storage();
  const packet = history.parse('\uFEFF'+pack([partial]));
  assert.deepEqual(history.merge(target, packet.records), {added: 1, skipped: 0});
  assert.deepEqual(history.read(target).records, [partial]);
  const exported = target.getItem(history.KEY);
  assert.deepEqual(history.parse(exported).records, [partial]);
});

test('importing the same data keeps existing graded attempts and skips duplicates', () => {
  const target = storage();
  history.merge(target, [full]);
  assert.deepEqual(history.merge(target, [partial, full]), {added: 1, skipped: 1});
  assert.deepEqual(history.merge(target, [partial]), {added: 0, skipped: 1});
  assert.deepEqual(history.read(target).records, [full, partial]);
});

test('a same-ID conflict or malformed answer rejects the entire batch', () => {
  const target = storage();
  history.merge(target, [full]);
  const conflict = {...full, score: {correct: 0, total: 1}};
  const corrupted = {...full, id: 'corrupted', answers: [{question: 'Broken', selected: []}]};
  assert.throws(() => history.merge(target, [partial, conflict]), /整份檔案未匯入/);
  assert.throws(() => history.merge(target, [partial, corrupted]), /格式有誤/);
  assert.deepEqual(history.read(target).records, [full]);
});

test('storage errors preserve saved data and the parser rejects invalid packages', () => {
  const target = storage();
  target.setItem(history.KEY, '{broken');
  assert.throws(() => history.merge(target, [partial]));
  assert.equal(target.getItem(history.KEY), '{broken');
  assert.throws(() => history.parse(pack([partial, partial])), /重複/);
  assert.throws(() => history.parse(pack([{...partial, score: {correct: 4, total: 5}}])), /題數/);
  assert.throws(() => history.parse(' '.repeat(2_000_001)), /2 MB/);
  const readOnly = {getItem: target.getItem, setItem() { throw Error('QuotaExceededError'); }};
  history.merge({getItem: () => null, setItem: target.setItem}, [full]);
  assert.throws(() => history.merge(readOnly, [partial]), /QuotaExceededError/);
  assert.deepEqual(history.read(target).records, [full]);
});

test('a topic uses its latest local record or the specific historical attempt', () => {
  const unrelated = {...full, id: 'another-topic', topic: 'utility-theory'};
  const records = [partial, full, unrelated];
  assert.equal(history.findRecord(records, 'mcda'), full);
  assert.equal(history.findRecord(records, 'mcda', partial.id), partial);
  assert.equal(history.findRecord(records, 'mcda', unrelated.id), full);
  assert.equal(history.findRecord(records, 'pareto-optimality'), undefined);
});

test('restoration matches question and option text even when their order changes', () => {
  const questions = [
    {question: 'Select two criteria.', options: ['Value', 'Risk', 'Feasibility'], answer: [0, 2]},
    {question: 'An unanswered question', options: ['Value', 'Risk'], answer: [0]}
  ];
  assert.deepEqual(history.restoreAnswers(questions, full), [[0, 2], []]);
  const changed = [{...questions[0], options: ['Value', 'New criterion']}];
  assert.deepEqual(history.restoreAnswers(changed, full), [[]]);
  assert.deepEqual(history.restoreAnswers([{...questions[0], answer: [0]}], full), [[]]);
});
