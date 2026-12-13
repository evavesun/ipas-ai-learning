(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LearningBackup = api;
})(globalThis, function () {
  'use strict';
  const object = value => value && typeof value === 'object' && !Array.isArray(value);
  function prepare(payload, context, storage, research) {
    const p = payload;
    if (!object(p) || p.version !== 1 || !object(p.hub) || !object(p.day1) || !object(p.day1.done) || !object(p.day1.answers) || !object(p.day1.unsure) || typeof p.day1.submitted !== 'boolean') throw Error('備份格式不正確。');
    const validIndex = (key, count) => /^(0|[1-9]\d*)$/.test(key) && Number(key) < count;
    const validAnswers = (value, count, flag = false) => object(value) && Object.entries(value).every(([k, v]) => validIndex(k, count) && (flag ? typeof v === 'boolean' : Number.isInteger(v) && v >= 0 && v <= 4));
    if (!Object.entries(p.day1.done).every(([k, v]) => context.sections.includes(k) && typeof v === 'boolean') || !validAnswers(p.day1.answers, 10) || !validAnswers(p.day1.unsure, 10, true) || (p.day1.submitted && Object.keys(p.day1.answers).length !== 10)) throw Error('Day 1 備份紀錄不正確。');
    const h = p.hub;
    const hub = {
      targets: Object.fromEntries(context.certIds.filter(id => typeof h.targets?.[id] === 'string' && /^(\d{4}-\d{2}-\d{2})?$/.test(h.targets[id])).map(id => [id, h.targets[id]])),
      booked: Object.fromEntries(context.certIds.map(id => [id, h.booked?.[id] === true])),
      hours: Number.isFinite(Number(h.hours)) ? Math.min(40, Math.max(1, Math.round(Number(h.hours) || 8))) : 8,
      review: Object.fromEntries(Object.entries(object(h.review) ? h.review : {}).filter(([k, v]) => /^(?:[0-9]|(?:C0[2-9]|C1[0-4]|B0[1-6]|A0[1-7])-(?:[0-9]|1[0-4]))$/.test(k) && typeof v?.date === 'string' && typeof v?.signature === 'string').map(([k, v]) => [k, {date: v.date.slice(0, 20), signature: v.signature.slice(0, 100)}]))
    };
    const writes = Object.entries(p.day1).filter(([k]) => ['done', 'answers', 'unsure', 'submitted'].includes(k)).map(([k, v]) => ['ipas.d1.'+k, JSON.stringify(v)]);
    if (p.core !== undefined) {
      if (!object(p.core)) throw Error('核心課程備份格式不正確。');
      for (const [id, meta] of Object.entries(context.coreMeta)) {
        const value = p.core[id];
        if (value === undefined) continue;
        if (!object(value)) throw Error(id+' 備份格式不正確。');
        const validCore = (obj, complete=false) => !meta.answerSpecs ? validAnswers(obj, meta.questions) : object(obj) && Object.entries(obj).every(([k,v])=>{if(!validIndex(k,meta.questions))return false;const spec=meta.answerSpecs[Number(k)];if(v===-1)return true;if(!spec.multi)return Number.isInteger(v)&&v>=0&&v<spec.count;return Array.isArray(v)&&new Set(v).size===v.length&&v.length<=spec.count&&(!complete||v.length===spec.multi)&&v.every(n=>Number.isInteger(n)&&n>=0&&n<spec.count)});
        const done = value.done ?? {}, answers = value.answers ?? {}, unsure = value.unsure ?? {}, history = value.history ?? [];
        if (!validAnswers(done, meta.sections, true) || !validCore(answers,value.submitted===true) || !validAnswers(unsure, meta.questions, true) || !Array.isArray(history) || history.length > 10000) throw Error(id+' 進度或作答格式不正確。');
        const cleanHistory = history.map(item => {
          if (!object(item) || typeof item.date !== 'string' || !Number.isFinite(Date.parse(item.date)) || !validCore(item.answers,true) || Object.keys(item.answers).length !== meta.questions || !validAnswers(item.unsure || {}, meta.questions, true)) throw Error(id+' 歷史作答格式不正確。');
          return {date: item.date.slice(0, 40), answers: item.answers, unsure: item.unsure || {}};
        });
        if (value.submitted === true && Object.keys(answers).length !== meta.questions) throw Error(id+' 已提交的作答不完整。');
        writes.push(['aihub.core.'+id, JSON.stringify({done, answers, unsure, history: cleanHistory, submitted: value.submitted === true})]);
      }
    }
    if (p.chatQuiz !== undefined) {
      const api=context.chatAPI;
      if(!api||!context.courseIds)throw Error('此版本無法驗證對話測驗紀錄。');
      const incoming=api.validate(p.chatQuiz,context.courseIds);
      const {next}=api.prepare(storage,incoming.records,context.courseIds);
      writes.push([api.KEY,JSON.stringify(next)]);
    }
    if (p.research !== undefined) {
      const merged = research.prepare(storage, p.research);
      const serialized = JSON.stringify(merged);
      if (new TextEncoder().encode(serialized).length > 2000000) throw Error('合併後的研究紀錄超過儲存上限。');
      writes.push([research.KEY, serialized]);
    }
    if (p.researchMastery !== undefined) {
      const m = p.researchMastery;
      if (!object(m) || Object.keys(m).length > 1000 || !Object.entries(m).every(([k,v])=>/^[-a-z0-9]{1,64}$/.test(k) && Number.isInteger(v) && v>=0 && v<=5)) throw Error('研究掌握度備份格式不正確。');
      writes.push(['aihub.research.mastery.v1', JSON.stringify(m)]);
    }
    if(p.aibMock!==undefined){if(!context.mockAPI)throw Error('此版本無法驗證模考備份。');const mock=context.mockAPI.validate(p.aibMock);writes.push([context.mockAPI.KEY,JSON.stringify(mock)]);}
    writes.push(['aihub.v1', JSON.stringify(hub)]);
    return {hub, writes};
  }
  function apply(storage, writes) {
    const before = writes.map(([key]) => [key, storage.getItem(key)]);
    try { for (const [key, value] of writes) storage.setItem(key, value); }
    catch (error) {
      try {
        for (const [key] of before) storage.removeItem(key);
        for (const [key, value] of before) if (value !== null) storage.setItem(key, value);
      } catch { throw Error('匯入未完成，且儲存空間無法還原全部紀錄。請保留備份檔並檢查本機資料。'); }
      throw Error('瀏覽器無法寫入，已還原原紀錄。請檢查儲存空間後重試。');
    }
  }
  return {prepare, apply};
});
