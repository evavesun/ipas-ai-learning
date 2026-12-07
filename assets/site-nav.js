(()=>{'use strict';
const script=document.currentScript,root=new URL('../',script.src),home=script.dataset.home==='true',activePage=script.dataset.page||'';
const items=[["#dashboard","◈ 學習儀表板"],["#knowledge","◎ 互動知識地圖"],["#interleaved","⇄ 交錯學習路線"],["#courses","▤ 課程中心"],["#certs","◇ 證照專區"],["#mapping","▦ 考綱對照"],["#schedule","◷ 考照時程"],["pages/aib-mock.html","◇ AIB-C01 模考中心"],["#review","↻ 錯題與複習"],["#research","⌕ 研究紀錄"],["#progress","▥ 學習紀錄"],["#library","＋ 顧問知識庫"]];
const key='aihub.siteNav.collapsed',mq=matchMedia('(max-width:800px)');
let desktopClosed=false,mobileOpen=false;try{desktopClosed=localStorage.getItem(key)==='1'}catch{}
let side=home?document.querySelector('.shell>.side'):document.createElement('aside');
if(!side)return;
side.classList.add('site-nav');side.setAttribute('aria-label','全站選單');
const menu=document.createElement('nav');menu.id=home?'nav':'site-global-nav';menu.setAttribute('aria-label','全站主選單');
for(const [href,label] of items){const a=document.createElement('a');a.textContent=label;a.href=home?href:new URL(href.startsWith('#')?'index.html'+href:href,root).href;a.dataset.section=href;menu.append(a)}
const brand=document.createElement('div');brand.className='site-nav-brand';brand.innerHTML='<span>AI PROFESSIONAL</span>Learning Hub';
const note=document.createElement('small');note.textContent='非官方備考平台 · 個人紀錄僅存在本機';
const toggle=document.createElement('button');toggle.type='button';toggle.className='site-nav-toggle';toggle.setAttribute('aria-controls',menu.id);toggle.innerHTML='<span aria-hidden="true">☰</span>';
const backdrop=document.createElement('div');backdrop.className='site-nav-backdrop';backdrop.hidden=true;
side.replaceChildren(brand,menu,note);document.body.prepend(toggle,backdrop);if(!home)document.body.prepend(side);
document.body.classList.add('site-nav-enabled');if(home)document.body.classList.add('site-nav-home');else document.body.classList.add('site-nav-standalone');
if(script.dataset.page==='research')document.body.classList.add('site-nav-research');
function updateActive(){const section=home?(location.hash.slice(1).split('/')[0]||'dashboard'):activePage;for(const a of menu.querySelectorAll('a')){const k=a.dataset.section;const active=k===(section==='mock'?'pages/aib-mock.html':'#'+(section==='course'?'courses':section));a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}}
function sync(){const closed=mq.matches?!mobileOpen:desktopClosed;document.body.classList.toggle('site-nav-collapsed',closed);document.body.classList.toggle('site-nav-mobile-open',mq.matches&&mobileOpen);side.inert=closed;side.setAttribute('aria-hidden',String(closed));toggle.setAttribute('aria-expanded',String(!closed));toggle.setAttribute('aria-label',closed?'展開全站選單':'收合全站選單');toggle.title=closed?'展開全站選單':'收合全站選單';backdrop.hidden=!(mq.matches&&mobileOpen)}
toggle.addEventListener('click',()=>{if(mq.matches)mobileOpen=!mobileOpen;else{desktopClosed=!desktopClosed;try{localStorage.setItem(key,desktopClosed?'1':'0')}catch{}}sync()});
function closeMobile(){if(mq.matches&&mobileOpen){mobileOpen=false;sync();toggle.focus()}}
backdrop.addEventListener('click',closeMobile);menu.addEventListener('click',e=>{if(e.target.closest('a'))closeMobile()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(mq.matches)closeMobile();else if(!desktopClosed){desktopClosed=true;try{localStorage.setItem(key,'1')}catch{}sync();toggle.focus()}}});
mq.addEventListener('change',()=>{mobileOpen=false;sync()});window.addEventListener('hashchange',updateActive);window.addEventListener('pageshow',()=>{try{desktopClosed=localStorage.getItem(key)==='1'}catch{}sync();updateActive()});sync();updateActive();
})();