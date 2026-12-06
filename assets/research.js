(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LearningResearch = api;
})(globalThis, function () {
  'use strict';
  const KEY = 'aihub.research.v1';
  const MAX_EVENTS = 1000;
  const object = x => x && typeof x === 'object' && !Array.isArray(x);
  function text(value, label, limit, optional = false) {
    if (optional && value === undefined) return '';
    if (typeof value !== 'string' || (!optional && !value.trim()) || value.length > limit || /[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(value)) {
      throw Error(label + '格式不正確或超過長度限制。');
    }
    return value.trim();
  }
  function url(value) {
    value = text(value, '網址', 2000);
    let parsed;
    try { parsed = new URL(value); } catch { throw Error('請填寫完整的 http 或 https 網址。'); }
    if (!['http:', 'https:'].includes(parsed.protocol) || !parsed.hostname || parsed.username || parsed.password) throw Error('網址僅接受不含帳密的 http 或 https 連結。');
    return parsed.href;
  }
  function timestamp(value) {
    value = text(value, '搜尋時間', 50);
    if (!/^\d{4}-\d{2}-\d{2}T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,6})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.test(value) || !Number.isFinite(Date.parse(value))) throw Error('搜尋時間必須包含日期、時間與時區。');
    const [y, m, d] = value.slice(0, 10).split('-').map(Number);
    if (m < 1 || m > 12 || d < 1 || d > new Date(Date.UTC(y, m, 0)).getUTCDate()) throw Error('搜尋日期不存在。');
    return value;
  }
  function stringList(value, label, validate, required = false) {
    if (!Array.isArray(value) || value.length > 20 || (required && !value.length)) throw Error(label + '需為清單，最多 20 筆。');
    return [...new Set(value.map(validate))];
  }
  function validateEvent(value) {
    if (!object(value) || value.schema_version !== 1) throw Error('研究紀錄版本不支援。');
    const id = text(value.event_id, '紀錄 ID', 84);
    if (!/^lr-[A-Za-z0-9_-]{8,80}$/.test(id)) throw Error('研究紀錄 ID 格式不正確。');
    const course = text(value.course_id, '課程 ID', 3);
    if (!/^[CIAM]\d{2}$/.test(course)) throw Error('課程 ID 格式不正確。');
    const timezone = text(value.timezone, '時區', 80);
    try { new Intl.DateTimeFormat('en', {timeZone: timezone}); } catch { throw Error('研究紀錄的時區不正確。'); }
    if (value.source_platform !== 'ipas-ai-learning') throw Error('研究紀錄來源平台不正確。');
    return {
      schema_version: 1,
      event_id: id,
      searched_at: timestamp(value.searched_at),
      timezone,
      search_keywords: stringList(value.search_keywords, '關鍵字', x => text(x, '關鍵字', 200), true),
      course_id: course,
      source_platform: 'ipas-ai-learning',
      source_course: text(value.source_course, '課程名稱', 200),
      source_course_url: url(value.source_course_url),
      research_question: text(value.research_question, '研究問題', 4000),
      reference_urls: stringList(value.reference_urls, '參考網址', url),
      notes: text(value.notes, '研究筆記', 4000, true)
    };
  }
  function validateBundle(value) {
    if (!object(value) || value.schema_version !== 1 || !Array.isArray(value.events) || value.events.length > MAX_EVENTS) throw Error('研究備份格式不正確，或超過 1000 筆。');
    const seen = new Map();
    for (const raw of value.events) {
      const event = validateEvent(raw);
      const old = seen.get(event.event_id);
      if (old && JSON.stringify(old) !== JSON.stringify(event)) throw Error('相同研究紀錄 ID 有不同內容，已停止匯入。');
      seen.set(event.event_id, event);
    }
    return {schema_version: 1, events: [...seen.values()]};
  }
  function read(storage) {
    const raw = storage.getItem(KEY);
    return raw === null ? {schema_version: 1, events: []} : validateBundle(JSON.parse(raw));
  }
  function prepare(storage, incoming) {
    const current = read(storage);
    const addition = validateBundle(incoming);
    const merged = new Map(current.events.map(event => [event.event_id, event]));
    for (const event of addition.events) {
      const old = merged.get(event.event_id);
      if (old && JSON.stringify(old) !== JSON.stringify(event)) throw Error('相同研究紀錄 ID 有不同內容，已停止匯入。');
      merged.set(event.event_id, event);
    }
    return validateBundle({schema_version: 1, events: [...merged.values()]});
  }
  function commit(storage, bundle) {
    const clean = validateBundle(bundle);
    const serialized = JSON.stringify(clean);
    if (new TextEncoder().encode(serialized).length > 2000000) throw Error('研究紀錄已接近儲存上限，請先匯出備份。');
    storage.setItem(KEY, serialized);
    return clean;
  }
  return {KEY, validateEvent, validateBundle, read, prepare, commit};
});

if (typeof window !== 'undefined') {
  window.ResearchUI = (function () {
    'use strict';
    const R = window.LearningResearch;
    let draft = {}, notice = '', limit = 20;
    const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
    function seed(values) { draft = {...draft, ...values, searched_at: new Date().toISOString()}; }
    function download(payload, name) {
      const uri = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], {type: 'application/json'}));
      const link = document.createElement('a'); link.href = uri; link.download = name; link.click();
      setTimeout(() => URL.revokeObjectURL(uri), 1000);
    }
    function page(courses, courseId) {
      if (courses.some(c => c.id === courseId)) draft.course_id = courseId;
      if (!draft.searched_at) draft.searched_at = new Date().toISOString();
      let events = [], error = '';
      try { events = R.read(localStorage).events; } catch { error = '無法讀取研究紀錄。原資料仍保留，請先匯出原始研究資料供檢查，避免清除瀏覽器儲存空間。'; }
      const selected = draft.course_id || 'C01';
      const rows = events.slice().sort((a, b) => Date.parse(b.searched_at) - Date.parse(a.searched_at)).slice(0, limit).map(item => '<li><time datetime="'+escape(item.searched_at)+'">'+escape(new Date(item.searched_at).toLocaleString('zh-TW', {timeZone: item.timezone}))+'<br><small>'+escape(item.timezone)+'</small></time><div><small>'+escape(item.course_id+' '+item.source_course)+'</small><details><summary>'+escape(item.research_question)+'</summary><p>關鍵字：'+escape(item.search_keywords.join('、'))+'</p><p><a href="'+escape(item.source_course_url)+'">課程來源</a></p>'+item.reference_urls.map(u => '<p><a href="'+escape(u)+'" target="_blank" rel="noopener">'+escape(u)+'</a></p>').join('')+(item.notes?'<p class="research-notes">'+escape(item.notes)+'</p>':'')+'</details></div></li>').join('');
      return '<div class="top"><div><div class="eyebrow">LEARNING RESEARCH</div><h1>研究紀錄</h1><p>記下搜尋目的、課程與來源，匯出後可整理到 Obsidian。</p></div></div>'+
        '<section class="panel"><div class="eyebrow">VISUAL RESEARCH ARCHIVE</div><h2>2026-12-06｜Day 1 延伸研究</h2><p>分類、回歸、分群；K-means、決策樹、隨機森林；CNN、RNN、Transformer；Recall、F1、RMSE。</p><p>包含可操作的 SVG 圖解、模型模擬與複習題。對應 C01、C02、C04、C05。</p><a href="pages/research-day01-20261206.html">開啟視覺化研究筆記 →</a></section>'+'<section class="panel"><h2>新增研究紀錄</h2><p class="muted">完成表單後才會儲存。紀錄僅保存在這個瀏覽器，請定期匯出。</p>'+
        '<form id="research-form"><div class="research-fields"><label for="research-course">來源課程<select id="research-course" name="course_id">'+courses.map(c => '<option value="'+escape(c.id)+'" '+(c.id===selected?'selected':'')+'>'+escape(c.id+' '+c.title)+(c.url?'':'（規劃中）')+'</option>').join('')+'</select></label>'+
        '<label for="research-keywords">搜尋關鍵字<input id="research-keywords" name="keywords" type="text" required maxlength="4000" value="'+escape(draft.keywords)+'" placeholder="例如：RAG 評估、Recall" aria-describedby="keywords-help"><small id="keywords-help">多個詞組以逗號或頓號分隔。</small></label></div>'+
        '<label for="research-question">研究問題<textarea id="research-question" name="question" rows="3" required maxlength="4000" placeholder="這次搜尋想解決什麼問題？">'+escape(draft.question)+'</textarea></label>'+
        '<details'+(draft.references||draft.notes?' open':'')+'><summary>參考網址與筆記（選填）</summary><label for="research-references">參考網址<textarea id="research-references" name="references" rows="3" maxlength="40000" placeholder="每行一個完整網址">'+escape(draft.references)+'</textarea></label><label for="research-notes">研究筆記<textarea id="research-notes" name="notes" rows="3" maxlength="4000">'+escape(draft.notes)+'</textarea></label></details>'+
        '<p id="research-error" role="alert" class="research-error">'+escape(error)+'</p><div class="row"><button type="submit" class="primary"'+(error?' disabled':'')+'>儲存研究紀錄</button><small>搜尋時間：'+escape(new Date(draft.searched_at).toLocaleString('zh-TW'))+'</small></div></form></section>'+
        '<section class="panel"><div class="row spread"><h2>'+(error?'紀錄讀取失敗':'已儲存 '+events.length+' 筆')+'</h2><button id="research-export"'+(!events.length||error?' disabled':'')+'>匯出研究 JSON</button></div><p role="status" id="research-status">'+escape(notice)+'</p>'+
        (error?'<p>先保留原始資料，再檢查備份格式。</p><button id="research-recovery">匯出原始研究資料</button>':events.length?'<ol class="research-records">'+rows+'</ol>'+(events.length>limit?'<button id="research-more">顯示更多紀錄</button>':''):'<p class="empty">尚無研究紀錄。先儲存一個想深入了解的問題，再匯出至 Vault。</p>')+'</section>';
    }
    function bind(app, courses, render) {
      const form = app.querySelector('#research-form');
      form.addEventListener('input', () => {
        const values = new FormData(form);
        draft = {...draft, course_id: values.get('course_id'), keywords: values.get('keywords'), question: values.get('question'), references: values.get('references'), notes: values.get('notes')};
        app.querySelector('#research-references').removeAttribute('aria-invalid');
      });
      form.addEventListener('submit', event => {
        event.preventDefault();
        try {
          const values = new FormData(form), course = courses.find(c => c.id === values.get('course_id'));
          if (!course) throw Error('請選擇有效課程。');
          const refs = String(values.get('references')).split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          const record = R.validateEvent({schema_version: 1, event_id: 'lr-'+crypto.randomUUID(), searched_at: draft.searched_at, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Taipei', search_keywords: String(values.get('keywords')).split(/[,，、\n]/).map(x => x.trim()).filter(Boolean), course_id: course.id, source_platform: 'ipas-ai-learning', source_course: course.title, source_course_url: new URL(course.url || '#course/'+course.id, location.href).href, research_question: values.get('question'), reference_urls: refs, notes: values.get('notes')});
          const merged = R.prepare(localStorage, {schema_version: 1, events: [record]});
          R.commit(localStorage, merged);
          draft = {course_id: course.id}; notice = '研究紀錄已儲存，可匯出研究 JSON。'; render();
          app.querySelector('#research-status').scrollIntoView({block: 'nearest'});
          app.querySelector('#research-keywords').focus({preventScroll: true});
        } catch (error) {
          app.querySelector('#research-error').textContent = error.name==='QuotaExceededError'?'瀏覽器空間不足，這筆尚未儲存。請先匯出現有紀錄，再重試。':error.message;
          if (/網址/.test(error.message)) { app.querySelector('#research-references').setAttribute('aria-invalid', 'true'); app.querySelector('#research-references').closest('details').open = true; app.querySelector('#research-references').focus(); }
        }
      });
      app.querySelector('#research-export').onclick = () => {
        try { download({format: 'ai-learning-research', ...R.read(localStorage), exported_at: new Date().toISOString()}, 'ai-learning-research.json'); }
        catch (error) { app.querySelector('#research-error').textContent = '匯出失敗：'+error.message; }
      };
      const more = app.querySelector('#research-more');
      if (more) more.onclick = () => { limit += 20; render(); };
      const recovery = app.querySelector('#research-recovery');
      if (recovery) recovery.onclick = () => {
        try {
          const raw = localStorage.getItem(R.KEY);
          const uri = URL.createObjectURL(new Blob([raw || ''], {type: 'text/plain'}));
          const link = document.createElement('a'); link.href = uri; link.download = 'ai-learning-research-recovery.txt'; link.click();
          setTimeout(() => URL.revokeObjectURL(uri), 1000);
        } catch { app.querySelector('#research-error').textContent = '瀏覽器目前禁止讀取儲存空間，請保留此頁並檢查瀏覽器設定。'; }
      };
    }
    return {seed, page, bind, download};
  })();
}
