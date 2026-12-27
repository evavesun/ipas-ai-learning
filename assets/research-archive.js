(function(){
'use strict';
const archive='pages/research-day01-20261206.html', date='2026-12-06';
const {topics,edges}=window.ResearchCatalog.data;
const key='aihub.research.mastery.v1',levels=['未評估','已接觸','能辨識','能解釋','能應用','能遷移'];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let view='topics',query='',course='all';
function read(){try{let v=JSON.parse(localStorage.getItem(key)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
function state(id){let n=read()[id];return Number.isInteger(n)&&n>=0&&n<=5?n:0}
function link(t){return t.lesson}
function card(t,courses){let c=courses.find(x=>x.id===t.course),n=state(t.id);return '<article class="panel rh-card"><div class="row spread"><span class="rh-symbol">'+t.icon+'</span><a href="#course/'+t.course+'">'+t.course+' '+esc(c?.title||'')+'</a></div><h3><a href="'+link(t)+'">'+esc(t.title)+'</a></h3><p>'+esc(t.question)+'</p><small>'+esc(t.tags)+'</small><details><summary>研究摘要與歷程</summary><p>'+esc(t.summary)+'</p>'+t.history.map(h=>'<p><small>'+esc(h.date)+' · '+esc(h.kind||'研究問題')+'</small><br>'+esc(h.question)+'</p>').join('')+'</details><div class="rh-bottom"><a class="btn" href="'+link(t)+'">開啟圖解與實驗 →</a><label>自評掌握程度<select data-rh-level="'+t.id+'">'+levels.map((x,i)=>'<option value="'+i+'"'+(n===i?' selected':'')+'>'+esc(x)+'</option>').join('')+'</select></label></div></article>'}
// A lesson may publish one record without losing searchable concepts, links or ratings.
const lessons=window.ResearchCatalog.lessons||{};
const pathOf=t=>t.lesson.split(/[?#]/)[0];
const recordId=t=>lessons[pathOf(t)]?.recordId||t.id;
function collect(items){
  const groups=new Map();
  for(const t of items){
    const id=recordId(t);
    if(!groups.has(id))groups.set(id,[]);
    groups.get(id).push(t);
  }
  return [...groups.values()].map(members=>{
    const first=members[0],path=pathOf(first),meta=lessons[path];
    if(!meta?.recordId)return first;
    const ids=new Set(members.map(t=>t.id));
    const sections=meta.sections.map(s=>({...s,topics:s.topics.filter(id=>ids.has(id))})).filter(s=>s.topics.length);
    const concepts=sections.flatMap(s=>s.topics.map(id=>members.find(t=>t.id===id)));
    const history=[...new Map(concepts.flatMap(t=>t.history).map(h=>[JSON.stringify(h),h])).values()];
    const combine=k=>concepts.map(t=>t.title+'｜'+t[k]).join('\n');
    return {id:meta.recordId,course:first.course,lesson:path,title:meta.name,question:meta.question,
      date:meta.date,icon:first.icon,summary:combine('summary'),formula:combine('formula'),
      tags:[...new Set(concepts.flatMap(t=>t.tags.split('、')))].join('、'),
      history:history.sort((a,b)=>a.date.localeCompare(b.date)),references:[...new Set(concepts.flatMap(t=>t.references))],
      sections,concepts,relations:edges.filter(([a,b])=>ids.has(a)&&ids.has(b))};
  });
}
function publication(courses,include=false){
  const nodes=new Map(topics.map(t=>[t.id,recordId(t)]));
  const mapped=edges.map(([a,b,k])=>[nodes.get(a),nodes.get(b),k]).filter(([a,b])=>a!==b);
  const project=t=>({...t,lesson:new URL(t.lesson,location.href).href,
    course_title:courses.find(c=>c.id===t.course)?.title||t.course,
    ...(t.concepts?{concepts:t.concepts.map(project)}:include?{mastery:state(t.id)}:{})});
  return {topics:collect(topics).map(project),edges:[...new Map(mapped.map(e=>[JSON.stringify(e),e])).values()]};
}
function recordCard(t){
  const rows=t.sections.map(s=>{
    const concepts=s.topics.map(id=>{
      const c=t.concepts.find(x=>x.id===id);
      const opts=levels.map((x,i)=>'<option value="'+i+'"'+(state(id)===i?' selected':'')+'>'+esc(x)+'</option>').join('');
      return '<div class="row spread"><a href="'+esc(c.lesson)+'">'+esc(c.title)+'</a><label>自評 <select aria-label="'+esc(c.title)+' 自評" data-rh-level="'+id+'">'+opts+'</select></label></div>'+
        '<details><summary>研究摘要與歷程</summary><p>'+esc(c.summary)+'</p>'+c.history.map(h=>'<p><small>'+esc(h.date)+' · '+esc(h.kind)+'</small><br>'+esc(h.question)+'</p>').join('')+'</details>';
    }).join('');
    return '<hr><h4><a href="'+esc(t.lesson+'#'+s.anchor)+'">'+esc(s.title)+'</a></h4>'+concepts;
  }).join('');
  return '<article class="panel rh-card" style="grid-column:1/-1" data-rh-record="'+esc(t.id)+'"><div class="row spread"><h3><a href="'+esc(t.lesson)+'">'+esc(t.title)+'</a></h3><a href="#course/'+t.course+'">回到 '+t.course+' 課程</a></div><p>'+esc(t.question)+'</p><details data-outline="'+esc(t.id)+'"'+(query?' open':'')+'><summary>展開章節、研究歷程與自評 · '+t.sections.length+' 節 / '+t.concepts.length+' 個主題</summary>'+rows+'</details></article>';
}
function filtered(){
  return topics.filter(t=>(course==='all'||t.course===course)&&[
    t.title,t.tags,t.question,t.course,t.summary,t.formula,t.id,...(t.aliases||[]),
    lessons[pathOf(t)]?.name,...t.history.map(h=>h.question)
  ].join(' ').toLowerCase().includes(query.toLowerCase()));
}
function draw(courses){let a=filtered();if(view==='review')a=a.filter(t=>state(t.id)<3);if(!a.length)return '<p class="empty">沒有符合的研究主題。</p>';if(view==='map'){let ids=new Set(a.map(t=>t.id));return '<div class="rh-graph">'+a.map(t=>'<div class="rh-node"><a href="'+link(t)+'">'+esc(t.title)+'</a><small>'+t.course+'</small></div>').join('')+'</div><h3>知識關係</h3><div class="rh-relations">'+edges.filter(e=>ids.has(e[0])&&ids.has(e[1])).map(([x,y,k])=>{let u=topics.find(t=>t.id===x),v=topics.find(t=>t.id===y);return '<div><a href="'+link(u)+'">'+esc(u.title)+'</a><span> — '+esc(k)+' → </span><a href="'+link(v)+'">'+esc(v.title)+'</a></div>'}).join('')+'</div>'}a=collect(a);if(view==='timeline')return '<ol class="research-records">'+a.slice().sort((x,y)=>y.date.localeCompare(x.date)).map(t=>'<li><time>'+t.date+' · '+t.course+'</time><div><a href="'+link(t)+'">'+esc(t.title)+'</a><p>'+esc(t.question)+'</p><small>'+esc(t.concepts?t.concepts.length+' 個主題 · '+t.sections.map(s=>s.title).join('、'):t.tags)+'</small></div></li>').join('')+'</ol>';return '<div class="grid">'+a.map(t=>t.concepts?recordCard(t):card(t,courses)).join('')+'</div>'}

// Generate complete lesson entries from the public catalog; future research pages appear automatically.
function completeLessons(){
  const groups=new Map();
  for(const t of topics){const path=t.lesson.split(/[?#]/)[0];if(!groups.has(path))groups.set(path,[]);groups.get(path).push(t);}
  const metadata=window.ResearchCatalog.lessons||{};
  const names={'pages/research-day01-20261206.html':'Day 1 完整互動研究教材','pages/research-c02-20261206.html':'C02 完整互動研究教材'};
  const descriptions={'pages/research-day01-20261206.html':'機器學習基礎、決策樹、隨機森林、深度學習與模型評估','pages/research-c02-20261206.html':'KNN、SVM、DBSCAN、RF Regressor、Logistic Regression｜5 個互動實驗、20 題測驗'};
  return '<section aria-label="完整研究教材" class="rh-complete"><h3>完整研究教材</h3><p class="muted">依研究批次閱讀完整教學、圖解、實驗與測驗，不受下方主題篩選影響。</p><div class="grid">'+[...groups].map(([path,ts])=>'<article class="panel rh-card"><small>'+esc([...new Set(ts.map(t=>t.course))].join(' / '))+' · '+esc(metadata[path]?.date||ts[0].date)+'</small><h3><a href="'+esc(path)+'">'+esc(metadata[path]?.name||names[path]||ts[0].course+' 完整互動研究教材')+'</a></h3><p>'+esc(metadata[path]?.description||descriptions[path]||ts.map(t=>t.title).join('、'))+'</p><a class="btn primary" href="'+esc(path)+'">開啟完整研究教材 →</a></article>').join('')+'</div></section>';
}

function page(courses,id){if(id&&topics.some(t=>t.course===id))course=id;let learned=topics.filter(t=>state(t.id)>=3).length;return '<section class="panel hero rh"><div class="eyebrow">LEARNING RESEARCH HUB / V2.1</div><h2>個人學習研究中心</h2><p>正式課程 → 提問 → 深入研究 → 互動驗證 → 複習</p><div class="grid"><div><small>研究主題</small><div class="metric">'+topics.length+'</div></div><div><small>關聯課程</small><div class="metric">'+new Set(topics.map(t=>t.course)).size+'</div></div><div><small>自評能解釋以上</small><div class="metric" id="rh-count">'+learned+'/'+topics.length+'</div></div></div><hr>'+completeLessons()+'<hr><div class="toolbar"><input id="rh-query" type="search" placeholder="搜尋理論、問題、關鍵字…" value="'+esc(query)+'"><select id="rh-course" aria-label="篩選課程"><option value="all">全部課程</option>'+[...new Set(topics.map(t=>t.course))].map(c=>'<option '+(course===c?'selected ':'')+'value="'+c+'">'+c+' '+esc(courses.find(x=>x.id===c)?.title||'')+'</option>').join('')+'</select></div><div class="toolbar" id="rh-tabs">'+[['topics','研究主題'],['timeline','時間軸'],['map','知識關聯'],['review','待複習']].map(([v,t])=>'<button type="button" data-rh-view="'+v+'" class="'+(view===v?'active':'')+'">'+t+'</button>').join('')+'</div><div id="rh-content">'+draw(courses)+'</div><p class="muted">掌握程度為手動自評，未評估及低於能解釋的主題列入待複習；尚未與正式課程測驗自動同步。</p><div class="row"><button id="rh-md">匯出研究摘要 Markdown</button><button id="rh-obsidian" class="primary">匯出至 Obsidian</button><label><input type="checkbox" id="rh-private"> 同時包含私人搜尋紀錄與自評</label><small id="rh-export-status" role="status"></small></div></section>'}
function bind(app,courses){let content=app.querySelector('#rh-content');if(!content)return;const refresh=()=>{content.innerHTML=draw(courses);app.querySelector('#rh-count').textContent=topics.filter(t=>state(t.id)>=3).length+'/'+topics.length};app.querySelector('#rh-query').oninput=e=>{query=e.target.value;refresh()};app.querySelector('#rh-course').onchange=e=>{course=e.target.value;refresh()};app.querySelector('#rh-tabs').onclick=e=>{let b=e.target.closest('[data-rh-view]');if(!b)return;view=b.dataset.rhView;app.querySelectorAll('[data-rh-view]').forEach(x=>x.classList.toggle('active',x===b));refresh()};content.onchange=e=>{let id=e.target.dataset.rhLevel;if(!topics.some(t=>t.id===id))return;let v=read();v[id]=+e.target.value;try{localStorage.setItem(key,JSON.stringify(v));
  const outline=e.target.closest('[data-outline]')?.dataset.outline;
  refresh();
  if(outline){
    const panel=[...content.querySelectorAll('[data-outline]')].find(d=>d.dataset.outline===outline);
    if(panel)panel.open=true;
    content.querySelector('[data-rh-level="'+id+'"]')?.focus({preventScroll:true});
  }}catch{alert('無法儲存自評，請檢查瀏覽器設定。')}};app.querySelector('#rh-obsidian').onclick=()=>{
  const status=app.querySelector('#rh-export-status');
  try{
    const include=app.querySelector('#rh-private').checked;
    const payload={format:'ai-learning-obsidian',schema_version:1,exported_at:new Date().toISOString(),
      ...publication(courses,include),...(include?{research:LearningResearch.read(localStorage)}:{})};
    ResearchUI.download(payload,'ai-learning-obsidian.json');
    status.textContent='已下載資料包；若已安裝本機工具，將自動歸檔。';
  }catch(e){status.textContent='匯出失敗：'+e.message}
};
app.querySelector('#rh-md').onclick=()=>{
  const published=publication(courses);
  const entries=published.topics.map(t=>{
    const related=published.edges.filter(e=>e[0]===t.id||e[1]===t.id)
      .map(e=>'[['+published.topics.find(x=>x.id===(e[0]===t.id?e[1]:e[0])).title+']]');
    const items=t.concepts||[t];
    const details=items.map(c=>[
      ...(t.concepts?['### ['+c.title+']('+c.lesson+')','']:[]),
      '- 關鍵字　'+c.tags,'- 自評　'+levels[state(c.id)],'- 核心摘要　'+c.summary,
      '- 公式　'+(c.formula||'—'),'- 研究歷程',
      ...c.history.map(h=>'  - '+h.date+'　'+h.question),'- 參考來源　'+c.references.join('、')
    ].join('\n')).join('\n\n');
    return ['## '+t.title,'','- 日期　'+t.date,'- 課程　'+t.course,'- 問題　'+t.question,
      '- [互動教材]('+t.lesson+')','- 關聯　'+[...new Set(related)].join('、'),'',details].join('\n');
  });
  const u=URL.createObjectURL(new Blob(['# AI 研究主題索引\n\n'+entries.join('\n\n')+'\n'],{type:'text/markdown;charset=utf-8'}));
  const a=document.createElement('a');a.href=u;a.download='AI-Research-Index.md';a.click();
  setTimeout(()=>URL.revokeObjectURL(u),1000);
};
}
window.ResearchArchive={page,bind,topics,edges,publication,readMastery:read};
})();
