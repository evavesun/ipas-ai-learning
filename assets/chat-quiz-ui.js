(function(root,quiz){
  'use strict';
  const courseIds=root.HUB_DATA.courses.map(c=>c.id);
  const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const time=r=>new Date(r.submitted_at).toLocaleString('zh-TW',{hour12:false});
  const title=r=>`<strong>${esc(r.section_id)}　${esc(r.title)}</strong> ${r.demo?'<span class="tag warn">示範 · 不計分</span>':''}`;
  const score=r=>`${r.score.correct} / ${r.score.total} 題 · ${r.score.percentage}%`;
  const get=()=>quiz.read(localStorage,courseIds);
  const slot='<section class="panel cq" id="chat-quiz" aria-label="對話測驗"></section>';
  const heading='<div class="eyebrow">CHAT QUIZZES</div>';
  const go='<a class="btn" href="#progress">管理作答紀錄</a>';
  const reviewLink='<a class="btn" href="#review">查看錯題與複習</a>';
  const stats=s=>`<div class="cq-stats">${[
    ['測驗次數',s.count],['累計答對',s.correct+' / '+s.total],['答對率',s.total?s.percentage+'%':'—'],['待複習',s.pending+' 題']
  ].map(([key,v])=>`<div><small>${key}</small><b>${v}</b></div>`).join('')}</div>`;
  const newest=(a,b)=>b.submitted_at.localeCompare(a.submitted_at);
  const report=p=>`新增 ${p.added.length} 筆，略過重複 ${p.duplicates.length} 筆`+(p.updated.length?'，合併複習標記 '+p.updated.length+' 筆':'')+'。';
  function dashboard(el,records){
    const s=quiz.summary(records),latest=records.find(r=>!r.demo);
    el.innerHTML=`<div class="row spread"><div>${heading}<h2>對話測驗</h2></div><a class="btn primary" href="#progress">匯入作答 JSON</a></div>
      ${latest?stats(s)+`<p>最近一次　${title(latest)}　${score(latest)}</p>
      <div class="row spread"><span>累計答錯 ${s.wrong} 題，答對但沒把握 ${s.uncertain} 題。</span>${reviewLink}</div>`:
      '<p>匯入對話測驗的 JSON，就能追蹤答對率、錯題與沒把握的題目。</p>'+
      (records.length?'<small>目前只有示範紀錄，不列入統計。</small>':'')}`;
  }
  function details(a,i){
    const topic=root.ResearchCatalog?.data.topics.find(t=>t.id===a.topic_id||t.aliases?.includes(a.topic_id));
    const label=keys=>keys.map(k=>k+' · '+esc(a.options[k])).join(' ／ ');
    const state=a.is_correct?(a.unsure?'答對但沒把握':'答對'):(a.unsure?'答錯且沒把握':'答錯');
    return `<div class="question"><span class="tag ${a.is_correct&&!a.unsure?'ready':'warn'}">Q${i+1} · ${state}</span>
      ${topic?'<a class="cq-topic" href="'+esc(topic.lesson)+'">'+esc(topic.title)+' ↗</a>':a.topic_id?'<small> '+esc(a.topic_id)+'</small>':''}
      <p><b>${esc(a.question)}</b></p><p>你的答案　${label(a.selected)}</p>
      <details><summary>查看選項、正解與解析</summary>
      ${Object.entries(a.options).map(([k,v])=>'<p>'+k+' · '+esc(v)+'</p>').join('')}
      <p class="cq-correct">正解　${label(a.correct)}</p><p class="cq-explanation">${esc(a.explanation||'原始紀錄未提供解析。')}</p></details></div>`;
  }
  function filters(records){
    const ids=[...new Set(records.map(r=>r.course_id))].sort();
    return '<select aria-label="篩選對話測驗課程" id="cq-course"><option value="">全部課程</option>'+
      ids.map(id=>'<option>'+esc(id)+'</option>').join('')+'</select>';
  }
  function review(el,records){
    const all=records.filter(r=>!r.demo), s=quiz.summary(all);
    el.innerHTML=`<div class="row spread"><div>${heading}<h2>對話測驗複習</h2></div>${go}</div>
      <p>歷次作答共 ${s.wrong} 題答錯、${s.uncertain} 題答對但沒把握。每次作答分開複習。</p>
      <div class="row">${filters(all)}
      <select id="cq-state" aria-label="篩選複習狀態"><option value="open">待複習</option><option value="wrong">待複習 · 答錯</option><option value="unsure">待複習 · 答對但沒把握</option><option value="done">已複習</option></select>
      <strong id="cq-remaining" role="status"></strong></div><div id="cq-items"></div>`;
    const items=el.querySelector('#cq-items'),course=el.querySelector('#cq-course'),state=el.querySelector('#cq-state');
    function show(){
      let count=0;
      items.innerHTML=all.map((r,i)=>{
        if(course.value&&course.value!==r.course_id)return '';
        const questions=r.answers.map((a,j)=>{
          const done=r.reviewed_question_ids.includes(a.id);
          if(!quiz.weak(a)||done!==(state.value==='done')||(state.value==='wrong'&&a.is_correct)||(state.value==='unsure'&&!a.is_correct))return '';
          count++;
          return `<div class="cq-question">${details(a,j)}<label><input type="checkbox" data-record="${i}" data-question="${j}" ${done?'checked':''}> 已複習</label></div>`;
        }).join('');
        return questions?`<div class="cq-set">${title(r)}　<small>${time(r)}</small>${questions}</div>`:'';
      }).join('')||'<p class="muted">這個範圍沒有符合的題目。</p>';
      el.querySelector('#cq-remaining').textContent=count+' 題';
    }
    course.onchange=state.onchange=show;
    items.onchange=e=>{
      const input=e.target;
      if(!input.matches('[data-question]'))return;
      const r=all[+input.dataset.record],q=r.answers[+input.dataset.question];
      try{
        quiz.change(localStorage,courseIds,quiz.idOf(r),q.id,input.checked);
        r.reviewed_question_ids=input.checked?[...r.reviewed_question_ids,q.id]:r.reviewed_question_ids.filter(id=>id!==q.id);
        show();
      }catch(error){input.checked=!input.checked;alert(error.message)}
    };
    show();
  }
  function history(el,records){
    const target=el.querySelector('#cq-list'),course=el.querySelector('#cq-course');
    function show(){
      target.innerHTML=records.map((r,i)=>{
        if(course.value&&r.course_id!==course.value)return '';
        return `<details class="cq-record"><summary>${title(r)}<span>${score(r)}</span>
          <small>${time(r)} · ${r.demo?'僅供測試':'待複習 '+(r.review_question_ids.length-r.reviewed_question_ids.length)+' 題'}</small></summary>
          <div class="row"><button data-save="${i}">下載這次作答</button><button data-remove="${i}">移除此筆</button></div>
          <div class="cq-answers"></div></details>`;
      }).join('');
      target.querySelectorAll('.cq-record').forEach(row=>{
        row.ontoggle=()=>{
          const container=row.querySelector('.cq-answers');
          if(row.open&&!container.childElementCount)container.innerHTML=records[+row.querySelector('[data-save]').dataset.save].answers.map(details).join('');
        };
      });
    }
    target.onclick=e=>{
      const {save,remove}=e.target.dataset;
      if(save!==undefined){
        const r=records[+save];
        root.ResearchUI.download(r,'ai-learning-chat-quiz-'+r.section_id+'-'+r.submitted_at.replace(/[:.]/g,'-')+'.json',0);
      }
      if(remove!==undefined){
        const r=records[+remove];
        if(!confirm('移除 '+r.section_id+'「'+r.title+'」'+time(r)+' 的作答與複習標記？原始下載檔不受影響。'))return;
        try{
          quiz.change(localStorage,courseIds,quiz.idOf(r),null);
          mount('progress','已從此瀏覽器移除一筆紀錄。');
        }catch(error){alert(error.message)}
      }
    };
    course.onchange=show;
    show();
  }
  function progress(el,records,message){
    const s=quiz.summary(records);
    el.innerHTML=`<div class="row spread"><div>${heading}<h2>匯入對話測驗作答紀錄</h2></div>
      ${records.length?'<button id="cq-export">匯出作答紀錄</button>':''}</div>
      <p>可一次選多份 JSON，先預覽再合併。紀錄只保存在目前瀏覽器，不會改動正式課程進度。</p>
      <div id="cq-drop">
        <input type="file" accept=".json,application/json" id="cq-files" multiple hidden>
        <button type="button" class="primary" id="cq-pick">選擇作答 JSON</button>
        <span>或將檔案拖到這裡</span>
      </div>
      <details id="cq-paste"><summary>直接貼上 JSON</summary>
        <textarea rows="5" aria-label="作答 JSON 內容" placeholder="貼上測驗產生的完整 JSON" spellcheck="false"></textarea>
        <button id="cq-read">預覽內容</button></details>
      <p id="cq-message" role="status" tabindex="-1"></p><div id="cq-preview"></div>
      ${records.length?stats(s):''}
      <div class="row spread"><h3>歷次作答（${records.length}）</h3>${records.length?filters(records):''}</div>
      ${records.length?'<div id="cq-list"></div>':'<p class="muted">尚未匯入作答紀錄。可使用對話測驗的下載檔或 C03 研究教材交卷後匯出的 JSON。</p>'}
      <div class="row spread"><small>示範紀錄僅供檢視。完整備份包含這裡的作答與複習狀態。</small>${reviewLink}</div>`;
    if(records.length){
      history(el,records);
      el.querySelector('#cq-export').onclick=()=>root.ResearchUI.download({format:quiz.BUNDLE,schema_version:1,records},'ai-learning-chat-quiz-history.json',0);
    }
    const find=s=>el.querySelector(s),preview=find('#cq-preview'),files=find('#cq-files'),drop=find('#cq-drop');
    const status=(text,error=false)=>{
      find('#cq-message').textContent=text;
      find('#cq-message').className=error?'research-error':'cq-correct';
    };
    status(message);
    let version=0;
    function reset(){
      version++;
      preview.replaceChildren();
      status('');
    }
    async function stage(sources){
      reset();
      const token=version;
      try{
        if(!sources.length)return;
        if(sources.length>100||sources.reduce((sum,s)=>sum+s.size,0)>quiz.MAX_BYTES)
          throw Error('每批最多 100 份檔案，合計 3 MB。請分批選擇。');
        const incoming=[];
        status('正在檢查作答內容…');
        for(const src of sources){
          try{incoming.push(...quiz.parse(await src.text(),courseIds))}
          catch(e){throw Error((src.name?src.name+' · ':'')+e.message)}
          if(token!==version)return;
        }
        if(!incoming.length)throw Error('檔案內沒有作答紀錄。');
        const staged=quiz.prepare(localStorage,incoming,courseIds);
        const change=staged.added.length||staged.updated.length;
        status((change?'匯入預覽 · 尚未寫入。':'沒有需要匯入的變更。')+report(staged));
        preview.innerHTML=`<div class="cq-stage">${incoming.map(r=>`<div class="row spread">${title(r)}<span>${score(r)}</span><small>${time(r)} · 答錯 ${r.score.total-r.score.correct} 題 · 沒把握 ${r.answers.filter(a=>a.unsure).length} 題</small></div>`).join('')}</div>
          <div class="row">${change?'<button id="cq-commit" class="primary">確認匯入</button>':''}<button id="cq-cancel">${change?'取消':'關閉'}</button></div>`;
        find('#cq-cancel').onclick=reset;
        if(change)find('#cq-commit').onclick=()=>{
          try{
            const result=quiz.importRecords(localStorage,incoming,courseIds);
            mount('progress','匯入完成。'+report(result));
            document.getElementById('cq-message').focus();
          }catch(error){status(error.message,true)}
        };
      }catch(error){if(token===version)status('無法匯入。'+error.message,true)}
    }
    find('#cq-pick').onclick=()=>files.click();
    files.onchange=()=>{const selected=Array.from(files.files);files.value='';stage(selected)};
    find('textarea').oninput=reset;
    find('#cq-read').onclick=()=>stage([new Blob([find('textarea').value])]);
    drop.ondragover=e=>{e.preventDefault();drop.classList.add('cq-over')};
    drop.ondragleave=()=>drop.classList.remove('cq-over');
    drop.ondrop=e=>{e.preventDefault();drop.classList.remove('cq-over');stage(Array.from(e.dataTransfer.files))};
    el.stageQuiz=stage;
  }
  function mount(page,message=''){
    const el=document.getElementById('chat-quiz');
    if(!el)return;
    try{
      const records=get().records.sort(newest);
      if(page==='progress')progress(el,records,message);
      else if(page==='review')review(el,records);
      else dashboard(el,records);
    }catch(error){
      el.innerHTML='<h2>對話測驗</h2><p class="research-error"></p>';
      el.querySelector('p').textContent=error.message;
      if(page==='progress'){
        const button=document.createElement('button');
        button.textContent='匯出原始紀錄';
        button.onclick=()=>{
          const raw=localStorage.getItem(quiz.KEY);
          if(!raw)return;
          const a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));
          a.download='ai-learning-chat-quiz-recovery.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
        };
        el.append(button);
      }
    }
  }
  root.ChatQuizUI={slot,mount,get,courseIds};
})(globalThis,window.ChatQuiz);
