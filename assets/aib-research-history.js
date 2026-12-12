(function (root) {
  'use strict';

  const KEY = 'aihub.aib-research.quiz-history.v1';
  const FORMAT = 'ai-learning-aib-quiz-history';
  const MAX_RECORDS = 1000;
  const MAX_BYTES = 2_000_000;
  const empty = () => ({format: FORMAT, schema_version: 1, records: []});
  const textField = (value, limit) =>
    typeof value === 'string' && value.trim().length > 0 && value.length <= limit;

  function normalize(record) {
    if (!record || !textField(record.id, 100) || !/^[a-zA-Z0-9_-]+$/.test(record.id) ||
        !textField(record.topic, 64) || !/^[a-z0-9-]+$/.test(record.topic) ||
        !textField(record.source, 200) ||
        (record.answered_at !== null && (!textField(record.answered_at, 40) ||
          !Number.isFinite(Date.parse(record.answered_at)))) ||
        !Array.isArray(record.answers) || !record.answers.length || record.answers.length > 100) {
      throw Error('作答紀錄格式有誤。');
    }
    const answers = record.answers.map(answer => {
      if (!answer || !textField(answer.question, 1000) || !Array.isArray(answer.selected) ||
          !answer.selected.length || answer.selected.length > 12 ||
          answer.selected.some(option => !textField(option, 1000)) ||
          new Set(answer.selected).size !== answer.selected.length) {
        throw Error('題目或已選選項格式有誤。');
      }
      return {question: answer.question, selected: [...answer.selected].sort()};
    });
    if (new Set(answers.map(answer => answer.question)).size !== answers.length) {
      throw Error('同一筆作答紀錄含重複題目。');
    }
    const score = record.score;
    if (score !== null && (!score || !Number.isInteger(score.correct) ||
        score.correct < 0 || score.total !== answers.length || score.correct > score.total)) {
      throw Error('成績與已記錄的題數不符。');
    }
    return {
      id: record.id, topic: record.topic, source: record.source,
      answered_at: record.answered_at === null ? null : new Date(record.answered_at).toISOString(),
      score: score === null ? null : {correct: score.correct, total: score.total},
      answers
    };
  }

  function limitSize(text) {
    if (new TextEncoder().encode(text).length > MAX_BYTES) {
      throw Error('作答紀錄超過 2 MB。');
    }
    return text;
  }

  function parse(text) {
    const data = JSON.parse(limitSize(text).replace(/^\uFEFF/, ''));
    if (!data || data.format !== FORMAT || data.schema_version !== 1 ||
        !Array.isArray(data.records) || data.records.length > MAX_RECORDS) {
      throw Error('請選擇 AIB 研究測驗的 JSON 紀錄。');
    }
    const records = data.records.map(normalize);
    if (new Set(records.map(record => record.id)).size !== records.length) {
      throw Error('檔案含重複的作答紀錄 ID。');
    }
    return {...empty(), records};
  }

  function read(storage) {
    const raw = storage.getItem(KEY);
    return raw === null ? empty() : parse(raw);
  }

  function findRecord(records, topic, id) {
    const matches = records.filter(record => record.topic === topic);
    return matches.find(record => record.id === id) ?? matches.at(-1);
  }

  function restoreAnswers(questions, record) {
    const byQuestion = new Map(record.answers.map(answer => [answer.question, answer.selected]));
    return questions.map(question => {
      const selected = byQuestion.get(question.question) ?? [];
      const indexes = question.options.flatMap((option, i) => selected.includes(option) ? [i] : []);
      if (indexes.length !== selected.length || (question.answer.length === 1 && indexes.length > 1)) return [];
      return indexes;
    });
  }

  function merge(storage, incoming) {
    const previous = read(storage);
    const records = new Map(previous.records.map(record => [record.id, record]));
    let added = 0;
    for (const candidate of incoming) {
      const record = normalize(candidate);
      const existing = records.get(record.id);
      if (existing && JSON.stringify(existing) !== JSON.stringify(record)) {
        throw Error('相同 ID 的作答內容不同，整份檔案未匯入。');
      }
      if (!existing) {
        records.set(record.id, record);
        added++;
      }
    }
    if (records.size > MAX_RECORDS) throw Error('瀏覽器最多可保存 1,000 筆研究測驗紀錄。');
    if (added) storage.setItem(KEY, limitSize(JSON.stringify({...empty(), records: [...records.values()]})));
    return {added, skipped: incoming.length - added};
  }

  function save(incoming) {
    const write = () => merge(root.localStorage, incoming);
    return root.navigator.locks ? root.navigator.locks.request(KEY, write) : Promise.resolve().then(write);
  }

  if (typeof module === 'object' && module.exports) {
    module.exports = {KEY, FORMAT, parse, read, merge, findRecord, restoreAnswers};
    return;
  }
  root.AIBResearchHistory = {KEY, save, read, findRecord, restoreAnswers};

  const history = document.getElementById('aib-quiz-history');
  if (!history) return;
  const topics = [...root.AIBResearchPart1, ...root.AIBResearchPart2];
  const list = history.querySelector('#history-list');
  const file = history.querySelector('#history-import');
  const download = history.querySelector('#history-export');
  const status = history.querySelector('#history-status');
  const create = (tag, content) => {
    const node = document.createElement(tag);
    node.textContent = content;
    return node;
  };

  function answerDetails(answer, topic) {
    const item = document.createElement('li');
    const index = topic?.quiz.findIndex(question => question.question === answer.question) ?? -1;
    const question = topic?.quiz[index];
    item.append(create('p', question ? 'Q'+(index+1)+' '+question.zh : answer.question));
    if (!question) {
      item.append(create('p', '原作答　'+answer.selected.join('、')));
      return item;
    }
    const label = option => {
      const i = question.options.indexOf(option);
      return i < 0 ? option : String.fromCharCode(65+i)+'. '+question.optionsZh[i];
    };
    item.append(
      create('p', '我的作答　'+answer.selected.map(label).join('、')),
      create('p', '參考答案　'+question.answer.map(i => label(question.options[i])).join('、')),
      create('p', question.explanation)
    );
    return item;
  }

  function refresh(openNewest = false) {
    const openIds = new Set([...list.querySelectorAll('details[open]')].map(node => node.dataset.id));
    list.replaceChildren();
    download.disabled = true;
    try {
      const {records} = read(root.localStorage);
      if (!records.length) {
        list.append(create('p', '這個瀏覽器還沒有 AIB 研究測驗作答紀錄。'));
        return;
      }
      download.disabled = false;
      const ordered = [...records].reverse();
      for (const [i, record] of ordered.entries()) {
        const topic = topics.find(item => item.id === record.topic);
        const details = document.createElement('details');
        details.dataset.id = record.id;
        details.open = openIds.has(record.id) || (openNewest && i === 0);
        const result = record.score ? '得分 '+record.score.correct+' / '+record.score.total :
          '部分作答 · '+record.answers.length+' 題';
        const date = record.answered_at ? new Date(record.answered_at).toLocaleString('zh-TW') : '原作答時間未記錄';
        details.append(create('summary', (topic?.title || record.topic)+' · '+result),
          create('p', record.source+' · '+date));
        const answers = document.createElement('ul');
        answers.className = 'history-answers';
        answers.append(...record.answers.map(answer => answerDetails(answer, topic)));
        details.append(answers);
        if (topic) {
          const link = create('a', '在題目中查看這次作答');
          link.href = 'research-aib-20261212.html?topic='+topic.id+'#quiz-'+topic.id+'~'+record.id;
          details.append(link);
        }
        list.append(details);
      }
    } catch {
      list.append(create('p', '無法讀取本機作答紀錄。已保留原資料，請檢查瀏覽器儲存設定。'));
    }
  }

  file.onchange = async () => {
    const chosen = file.files[0];
    if (!chosen) return;
    file.disabled = true;
    try {
      if (chosen.size > MAX_BYTES) throw Error('作答紀錄超過 2 MB。');
      const {records} = parse(await chosen.text());
      const result = await save(records);
      refresh(true);
      status.textContent = '已匯入 '+result.added+' 筆，略過 '+result.skipped+' 筆相同紀錄。';
    } catch (error) {
      status.textContent = '匯入失敗。'+error.message;
    } finally {
      file.value = '';
      file.disabled = false;
    }
  };
  download.onclick = () => {
    try {
      const payload = read(root.localStorage);
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload)], {type: 'application/json'}));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'ai-learning-aib-quiz-history.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch {
      status.textContent = '匯出失敗。請檢查瀏覽器儲存設定。';
    }
  };
  root.addEventListener('storage', event => {
    if (event.key === KEY || event.key === null) refresh();
  });
  refresh(true);
})(globalThis);
