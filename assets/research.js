(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  else root.LearningResearch = api;
})(globalThis, function () {
  'use strict';
  const KEY = 'aihub.research.v1';
  const MAX_EVENTS = 1000;
  const VAULT_KEY = 'aihub.obsidian.vault';
  const BRANCHES = {C: {id: 'common-core', name: '共同核心'}, I: {id: 'ipas', name: 'iPAS專屬'}, A: {id: 'aws', name: 'AWS專屬'}, M: {id: 'microsoft', name: 'Microsoft專屬'}, B: {id:'aws-aib', name:'AWS AIB專屬'}};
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
    if (!object(value) || ![1, 2].includes(value.schema_version)) throw Error('研究紀錄版本不支援。');
    const id = text(value.event_id, '紀錄 ID', 84);
    if (!/^lr-[A-Za-z0-9_-]{8,80}$/.test(id)) throw Error('研究紀錄 ID 格式不正確。');
    const course = text(value.course_id, '課程 ID', 3);
    if (!/^[CIAMB]\d{2}$/.test(course)) throw Error('課程 ID 格式不正確。');
    const timezone = text(value.timezone, '時區', 80);
    try { new Intl.DateTimeFormat('en', {timeZone: timezone}); } catch { throw Error('研究紀錄的時區不正確。'); }
    if (value.source_platform !== 'ipas-ai-learning') throw Error('研究紀錄來源平台不正確。');
    const event = {
      schema_version: value.schema_version,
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
    if (value.schema_version === 2) {
      if (value.learning_branch !== BRANCHES[course[0]].id || value.curriculum_id !== 'ai-professional-learning-hub' || value.curriculum_mapping_status !== 'platform-planning') throw Error('學習分支或課綱來源不正確。');
      Object.assign(event, {
        learning_branch: value.learning_branch,
        curriculum_id: value.curriculum_id,
        curriculum_version: text(value.curriculum_version, '平台課綱版本', 100),
        curriculum_mapping_status: 'platform-planning'
      });
      if (!/^\d{4}-\d{2}-\d{2}\.\d+$/.test(event.curriculum_version)) throw Error('平台課綱版本格式不正確。');
      for (const track of ['ipas', 'aws', 'microsoft']) {
        event[track+'_objectives'] = stringList(value[track+'_objectives'], '課綱對應', x => text(x, '課綱碼', 100));
        event[track+'_syllabus_version'] = text(value[track+'_syllabus_version'], '證照課綱版本', 200);
      }
      if ('aib_objectives' in value || 'aib_syllabus_version' in value || course[0] === 'B') {
        event.aib_objectives = stringList(value.aib_objectives, 'AIB 課綱對應', x => text(x, '課綱碼', 100));
        event.aib_syllabus_version = text(value.aib_syllabus_version, 'AIB 證照課綱版本', 200);
      }
    }
    return event;
  }
  function curriculumFields(course, certs, curriculum) {
    if (!curriculum || curriculum.id !== 'ai-professional-learning-hub') throw Error('找不到平台課綱設定。');
    const result = {learning_branch: BRANCHES[course.id[0]].id, curriculum_id: curriculum.id, curriculum_version: curriculum.version, curriculum_mapping_status: 'platform-planning'};
    for (const [field, id] of [['ipas','ipas'], ['aws','aws'], ['microsoft','ms']]) {
      const cert = certs.find(c => c.id === id);
      if (!cert) throw Error('課綱對應設定不完整。');
      result[field+'_objectives'] = course[id].slice();
      result[field+'_syllabus_version'] = cert.version;
    }
    const aib = certs.find(c => c.id === 'aib');
    if (aib) { result.aib_objectives = (course.aib || []).slice(); result.aib_syllabus_version = aib.version; }
    return result;
  }
  function noteFolder(raw) {
    const event = validateEvent(raw);
    return event.schema_version === 2 ? '05-knowledge/learning/'+BRANCHES[event.course_id[0]].name+'/'+event.course_id : '00-inbox/learning-events';
  }
  function noteTitle(question) {
    const replacements = {'/':'／', '\\':'＼', ':':'：', '*':'＊', '?':'？', '"':'＂', '<':'＜', '>':'＞', '|':'｜', '#':'＃', '[':'［', ']':'］', '^':'＾'};
    const clean = question.normalize('NFC').replace(/[\\/:*?"<>|#\[\]^]/g, char => replacements[char]).replace(/[\r\n\t]+/g, ' ').replace(/ +/g, ' ').trim();
    let title = '';
    for (const char of clean) {
      if (new TextEncoder().encode(title+char).length > 180) break;
      title += char;
    }
    title = title.replace(/[. ]+$/g, '') || '研究問題';
    if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\.|$)/i.test(title)) title = '＿'+title;
    return title;
  }
  function notePath(raw) {
    const event = validateEvent(raw);
    return noteFolder(event)+'/'+event.event_id+'/'+noteTitle(event.research_question)+'.md';
  }
  async function eventDigest(raw) {
    const event = validateEvent(raw);
    const canonical = JSON.stringify(event, Object.keys(event).sort());
    const hash = await globalThis.crypto.subtle.digest('SHA-256', new TextEncoder().encode(canonical));
    return Array.from(new Uint8Array(hash), x => x.toString(16).padStart(2, '0')).join('');
  }
  const markdown = value => value.replace(/([\\`*_{}\[\]<>#|])/g, '\\$1');
  async function obsidianNote(raw) {
    const event = validateEvent(raw);
    const properties = {type: 'learning-search-event', title: event.research_question, ...event, source_event_sha256: await eventDigest(event), source_repository: 'https://github.com/evavesun/ipas-ai-learning', status: 'captured', tags: ['learning','research']};
    const courseLink = event.schema_version === 2 ? noteFolder(event)+'/_index' : null;
    if (courseLink) properties.course_note = '[['+courseLink+']]';
    if (event.schema_version === 2) properties.curriculum_note = '[[05-knowledge/learning/課綱版本/'+event.curriculum_version+']]';
    let body = '# '+markdown(event.research_question)+'\n\n## 搜尋情境\n\n- 搜尋時間：'+event.searched_at+'\n- 時區：'+event.timezone+'\n- 關鍵字：'+markdown(event.search_keywords.join('、'))+'\n- 課程：'+markdown(event.course_id+' '+event.source_course)+'\n';
    body += '- [課程來源](<'+event.source_course_url+'>)\n';
    if (courseLink) body += '- 課程分支：[['+courseLink+']]\n';
    if (event.schema_version === 2) {
      body += '\n## 課綱對應\n\n平台版本：'+markdown(event.curriculum_version)+'。以下為平台規劃對照，尚非官方逐項認證。\n';
      body += '課綱結構：[[05-knowledge/learning/課綱版本/'+event.curriculum_version+']]\n';
      for (const track of ['ipas','aws','microsoft','aib']) if (event[track+'_objectives']?.length) body += '- '+track+': '+markdown(event[track+'_objectives'].join('、'))+'（'+markdown(event[track+'_syllabus_version'])+'）\n';
    }
    body += '\n## 參考來源\n\n'+(event.reference_urls.length ? event.reference_urls.map(u => '- [開啟來源](<'+u+'>)').join('\n') : '尚未加入參考網址。')+'\n';
    if (event.notes) body += '\n## 原始筆記\n\n'+markdown(event.notes)+'\n';
    return '---\n'+Object.entries(properties).map(([k,v]) => k+': '+JSON.stringify(v)+'\n').join('')+'---\n\n'+body;
  }
  async function obsidianUri(raw, vault) {
    vault = text(vault, 'Obsidian 儲存庫名稱', 100);
    if (/[\/\\\r\n]/.test(vault)) throw Error('請填寫儲存庫名稱，不要填寫本機路徑。');
    const params = new URLSearchParams({vault, file: notePath(raw), content: await obsidianNote(raw)});
    const uri = 'obsidian://new?'+params.toString().replace(/\+/g, '%20');
    if (uri.length > 32000) throw Error('這筆內容較長，已保留完整紀錄。請使用研究 JSON 匯入，避免內容遺失。');
    return uri;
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
  function remove(storage, eventId) {
    const current = read(storage);
    return commit(storage, {...current, events: current.events.filter(event => event.event_id !== eventId)});
  }
  return {KEY, VAULT_KEY, BRANCHES, validateEvent, validateBundle, read, prepare, commit, remove, curriculumFields, noteFolder, noteTitle, notePath, eventDigest, obsidianNote, obsidianUri};
});

if (typeof window !== 'undefined') {
  window.ResearchUI = (function () {
    'use strict';
    const R = window.LearningResearch;
    let draft = {}, notice = '', limit = 20, bridgeToken = '', connectedVault = '', deleteId = '', deleting = false;
    const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
    function seed(values) { draft = {...draft, ...values, searched_at: new Date().toISOString()}; }
    function download(payload, name, indent = 2) {
      const uri = URL.createObjectURL(new Blob([JSON.stringify(payload, null, indent)], {type: 'application/json'}));
      const link = document.createElement('a'); link.href = uri; link.download = name; link.click();
      setTimeout(() => URL.revokeObjectURL(uri), 1000);
    }
    function page(courses, courseId) {
      if (courses.some(c => c.id === courseId)) draft.course_id = courseId;
      if (!draft.searched_at) draft.searched_at = new Date().toISOString();
      let events = [], error = '';
      try { events = R.read(localStorage).events; } catch { error = '無法讀取研究紀錄。原資料仍保留，請先匯出原始研究資料供檢查，避免清除瀏覽器儲存空間。'; }
      const selected = draft.course_id || 'C01';
      let vault = '第二大腦';
      try { vault = localStorage.getItem(R.VAULT_KEY) || vault; } catch {}
      if (draft.vault !== undefined) vault = draft.vault;
      const targetFolder = courseId => '05-knowledge/learning/'+R.BRANCHES[courseId[0]].name+'/'+courseId;
      const selectedCourse = courses.find(c => c.id === selected) || courses[0];
      const mappingText = course => [['iPAS',course.ipas],['AWS AIF',course.aws],['Microsoft',course.ms],['AWS AIB',course.aib||[]]].filter(([,ids])=>ids.length).map(([name,ids])=>name+' '+ids.join('、')).join(' · ');
      const rows = events.slice().sort((a, b) => Date.parse(b.searched_at) - Date.parse(a.searched_at)).slice(0, limit).map(item => '<li><time datetime="'+escape(item.searched_at)+'">'+escape(new Date(item.searched_at).toLocaleString('zh-TW', {timeZone: item.timezone}))+'<br><small>'+escape(item.timezone)+'</small></time><div><small>'+escape(item.course_id+' '+item.source_course)+'</small><details><summary>'+escape(item.research_question)+'</summary><p>關鍵字：'+escape(item.search_keywords.join('、'))+'</p><p><a href="'+escape(item.source_course_url)+'">課程來源</a></p>'+item.reference_urls.map(u => '<p><a href="'+escape(u)+'" target="_blank" rel="noopener">'+escape(u)+'</a></p>').join('')+(item.notes?'<p class="research-notes">'+escape(item.notes)+'</p>':'')+'</details><p class="research-target">'+escape(R.noteFolder(item))+'</p><button data-obsidian-event="'+escape(item.event_id)+'">送到 Obsidian</button> <button data-delete-event="'+escape(item.event_id)+'">刪除紀錄</button></div></li>').join('');
      return '<div class="top"><div><div class="eyebrow">LEARNING RESEARCH</div><h1>研究紀錄</h1><p>記下搜尋目的、課程與來源，匯出後可整理到 Obsidian。</p></div></div>'+
        (window.ResearchArchive?ResearchArchive.page(courses,courseId):'<section class="panel"><h2>個人學習研究中心</h2><p>研究目錄暫時無法載入，原有教材與個人紀錄仍可使用。</p><a href="pages/research-day01-20261206.html">開啟完整 Day 1 互動研究教材 →</a></section>')+'<section class="panel"><h2>新增研究紀錄</h2><p class="muted">完成表單後才會儲存。紀錄僅保存在這個瀏覽器，請定期匯出。</p>'+
        '<form id="research-form"><div class="research-fields"><label for="research-course">來源課程<select id="research-course" name="course_id">'+courses.map(c => '<option value="'+escape(c.id)+'" '+(c.id===selected?'selected':'')+'>'+escape(c.id+' '+c.title)+(c.url?'':'（規劃中）')+'</option>').join('')+'</select></label>'+
        '<label for="research-keywords">搜尋關鍵字<input id="research-keywords" name="keywords" type="text" required maxlength="4000" value="'+escape(draft.keywords)+'" placeholder="例如：RAG 評估、Recall" aria-describedby="keywords-help"><small id="keywords-help">多個詞組以逗號或頓號分隔。</small></label></div>'+
        '<label for="research-question">研究問題<textarea id="research-question" name="question" rows="3" required maxlength="4000" placeholder="這次搜尋想解決什麼問題？">'+escape(draft.question)+'</textarea></label>'+
        '<details'+(draft.references||draft.notes?' open':'')+'><summary>參考網址與筆記（選填）</summary><label for="research-references">參考網址<textarea id="research-references" name="references" rows="3" maxlength="40000" placeholder="每行一個完整網址">'+escape(draft.references)+'</textarea></label><label for="research-notes">研究筆記<textarea id="research-notes" name="notes" rows="3" maxlength="4000">'+escape(draft.notes)+'</textarea></label></details>'+
        '<label for="obsidian-vault">Obsidian 儲存庫<input id="obsidian-vault" type="text" maxlength="100" value="'+escape(vault)+'" required><small>填寫 Obsidian 中顯示的儲存庫名稱。</small></label><p class="research-target" id="research-target">筆記位置：'+escape(targetFolder(selected))+'</p><p class="muted" id="research-mapping">課綱對應：'+escape(mappingText(selectedCourse))+'</p>'+ 
        '<p id="research-error" role="alert" class="research-error">'+escape(error)+'</p><div class="row"><button type="submit" class="primary" name="action" value="obsidian"'+(error?' disabled':'')+'>儲存並送到 Obsidian</button><button type="submit" name="action" value="save"'+(error?' disabled':'')+'>僅儲存研究紀錄</button></div><small>搜尋時間：'+escape(new Date(draft.searched_at).toLocaleString('zh-TW'))+'</small></form></section>'+
        '<section class="panel"><div class="row spread"><h2>'+(error?'紀錄讀取失敗':'已儲存 '+events.length+' 筆')+'</h2><button id="research-export"'+(!events.length||error?' disabled':'')+'>匯出研究 JSON</button></div><p role="status" id="research-status">'+escape(notice)+'</p>'+
        (error?'<p>先保留原始資料，再檢查備份格式。</p><button id="research-recovery">匯出原始研究資料</button>':events.length?'<ol class="research-records">'+rows+'</ol>'+(events.length>limit?'<button id="research-more">顯示更多紀錄</button>':''):'<p class="empty">尚無研究紀錄。先儲存一個想深入了解的問題，再匯出至 Vault。</p>')+'</section>'+
        '<details class="panel"><summary>Obsidian 刪除連線設定</summary><p>同時刪除 Obsidian 筆記需先啟動本機工具。筆記會移到 Vault 垃圾桶；課綱及共用來源索引會保留。</p><label for="bridge-token">本機配對碼<input id="bridge-token" type="password" autocomplete="off" value="'+escape(bridgeToken)+'"><small>只在這個頁面的記憶體中使用，重新整理後需再輸入。</small></label><button id="bridge-connect" type="button">連線本機工具</button><p id="bridge-status" role="status">'+escape(connectedVault?'已連線：'+connectedVault:'尚未連線')+'</p></details>'+
        '<dialog id="research-delete-dialog" aria-labelledby="delete-heading"><h2 id="delete-heading">刪除研究紀錄</h2><p id="delete-question"></p><label class="delete-option"><input id="delete-obsidian" type="checkbox">同時刪除 Obsidian 筆記</label><p id="delete-connection"></p><p id="delete-error" class="research-error" role="alert"></p><div class="row"><button id="delete-cancel" type="button">取消</button><button id="delete-confirm" type="button">確認刪除</button></div></dialog>';
    }
    function bind(app, courses, render, context) {
      if(window.ResearchArchive) ResearchArchive.bind(app,courses);
      const form = app.querySelector('#research-form');
      const dialog = app.querySelector('#research-delete-dialog');
      dialog.addEventListener('cancel', event => { if (deleting) event.preventDefault(); });
      app.querySelector('#bridge-token').oninput = event => { bridgeToken = event.target.value.trim(); connectedVault = ''; app.querySelector('#bridge-status').textContent = '尚未連線'; };
      app.querySelector('#bridge-connect').onclick = async event => {
        event.target.disabled = true;
        try { const status = await window.VaultBridge.connect(bridgeToken); connectedVault = status.vault; app.querySelector('#bridge-status').textContent = '已連線：'+connectedVault; }
        catch (error) { connectedVault = ''; app.querySelector('#bridge-status').textContent = error.message; }
        finally { event.target.disabled = false; }
      };
      async function send(record) {
        try {
          const vault = app.querySelector('#obsidian-vault').value.trim();
          const uri = await R.obsidianUri(record, vault);
          localStorage.setItem(R.VAULT_KEY, vault);
          const link = document.createElement('a'); link.href = uri; link.click();
          notice = '已請求開啟 Obsidian，請在應用程式確認筆記；此頁無法判定寫入是否成功。';
          app.querySelector('#research-status').textContent = notice;
        } catch (error) { app.querySelector('#research-error').textContent = '研究紀錄已保留。'+error.message; }
      }
      app.querySelectorAll('[data-obsidian-event]').forEach(button => {
        button.onclick = async () => {
          try { const record = R.read(localStorage).events.find(item => item.event_id === button.dataset.obsidianEvent); if(record) await send(record); }
          catch (error) { app.querySelector('#research-error').textContent = error.message; }
        };
      });
      app.querySelectorAll('[data-delete-event]').forEach(button => {
        button.onclick = () => {
          const record = R.read(localStorage).events.find(item => item.event_id === button.dataset.deleteEvent);
          if (!record) return;
          deleteId = record.event_id;
          app.querySelector('#delete-question').textContent = record.research_question;
          const vault = app.querySelector('#obsidian-vault').value.trim(), ready = !!connectedVault && connectedVault === vault;
          app.querySelector('#delete-obsidian').checked = false;
          app.querySelector('#delete-obsidian').disabled = !ready;
          app.querySelector('#delete-connection').textContent = ready ? '目標儲存庫：'+vault+'。勾選後將筆記移到 Vault 垃圾桶。未勾選則只刪網站紀錄。' : '目前只刪網站紀錄。若要一起刪除筆記，請先取消並在下方設定連線相同的儲存庫。';
          app.querySelector('#delete-error').textContent = '';
          dialog.showModal(); app.querySelector('#delete-cancel').focus();
        };
      });
      app.querySelector('#delete-cancel').onclick = () => dialog.close();
      app.querySelector('#delete-confirm').onclick = async event => {
        deleting = true;
        event.target.disabled = true; app.querySelector('#delete-cancel').disabled = true;
        try {
          const result = await window.VaultBridge.remove(localStorage, deleteId, {includeObsidian:app.querySelector('#delete-obsidian').checked, vault:app.querySelector('#obsidian-vault').value.trim(), token:bridgeToken});
          notice = result ? result.moved ? '已刪除網站紀錄，並將 '+result.moved+' 份 Obsidian 筆記移到 Vault 垃圾桶。' : '已刪除網站紀錄；本機工具確認沒有找到對應筆記。' : '已刪除網站紀錄，Obsidian 筆記保留。';
          dialog.close(); render();
        } catch (error) { app.querySelector('#delete-error').textContent = error.message; }
        finally { deleting = false; event.target.disabled = false; const cancel=app.querySelector('#delete-cancel'); if(cancel)cancel.disabled=false; }
      };
      form.addEventListener('input', event => {
        const values = new FormData(form);
        draft = {...draft, course_id: values.get('course_id'), keywords: values.get('keywords'), question: values.get('question'), references: values.get('references'), notes: values.get('notes'), vault: app.querySelector('#obsidian-vault').value};
        if (event.target.id === 'obsidian-vault' && draft.vault.trim() && !/[\/\\\r\n]/.test(draft.vault)) {
          try { localStorage.setItem(R.VAULT_KEY, draft.vault.trim()); } catch {}
        }
        app.querySelector('#research-references').removeAttribute('aria-invalid');
        const course = courses.find(c => c.id === values.get('course_id'));
        if (course) {
          app.querySelector('#research-target').textContent = '筆記位置：05-knowledge/learning/'+R.BRANCHES[course.id[0]].name+'/'+course.id;
          app.querySelector('#research-mapping').textContent = '課綱對應：'+[['iPAS',course.ipas],['AWS AIF',course.aws],['Microsoft',course.ms],['AWS AIB',course.aib||[]]].filter(([,ids])=>ids.length).map(([name,ids])=>name+' '+ids.join('、')).join(' · ');
        }
      });
      form.addEventListener('change', event => {
        if (event.target.id === 'research-course') location.hash = 'research/'+event.target.value;
        if (event.target.id === 'obsidian-vault') {
          try {
            const vault = event.target.value.trim();
            if (!vault || vault.length > 100 || /[\/\\\r\n]/.test(vault)) throw Error('請填寫儲存庫名稱，不要填寫本機路徑。');
            localStorage.setItem(R.VAULT_KEY, vault);
          } catch (error) { app.querySelector('#research-error').textContent = error.message; }
        }
      });
      form.addEventListener('submit', async event => {
        event.preventDefault();
        try {
          const values = new FormData(form), course = courses.find(c => c.id === values.get('course_id'));
          if (!course) throw Error('請選擇有效課程。');
          const refs = String(values.get('references')).split(/\r?\n/).map(x => x.trim()).filter(Boolean);
          const record = R.validateEvent({schema_version: 2, ...R.curriculumFields(course, context.certs, context.curriculum), event_id: 'lr-'+crypto.randomUUID(), searched_at: draft.searched_at, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Taipei', search_keywords: String(values.get('keywords')).split(/[,，、\n]/).map(x => x.trim()).filter(Boolean), course_id: course.id, source_platform: 'ipas-ai-learning', source_course: course.title, source_course_url: new URL(course.url || '#course/'+course.id, location.href).href, research_question: values.get('question'), reference_urls: refs, notes: values.get('notes')});
          const vault = app.querySelector('#obsidian-vault').value.trim();
          localStorage.setItem(R.VAULT_KEY, vault);
          const merged = R.prepare(localStorage, {schema_version: 1, events: [record]});
          R.commit(localStorage, merged);
          draft = {course_id: course.id}; notice = '研究紀錄已儲存，可匯出研究 JSON。'; render();
          app.querySelector('#research-status').scrollIntoView({block: 'nearest'});
          app.querySelector('#research-keywords').focus({preventScroll: true});
          if (event.submitter?.value === 'obsidian') await send(record);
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
