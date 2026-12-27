(()=>{
  'use strict';
  const $=id=>document.getElementById(id);
  const bind=(ids,update)=>{
    ids.forEach(id=>$(id).addEventListener('input',update));
    update();
  };
  const metrics=(id,items)=>{
    $(id).replaceChildren(...items.map(([key,value])=>{
      const cell=document.createElement('div'),n=document.createElement('b');
      n.textContent=value;cell.append(key,n);return cell;
    }));
  };
  const distance=()=>{
    const cash=+$('money').value,upper=$('vip-limit').checked?99000:2000;
    $('money-v').textContent=cash.toLocaleString('zh-TW');
    const rows=[['元',1,1],['千元',1000,1],['Min–Max',upper-1000,10]];
    $('distance-rows').replaceChildren(...rows.map(([unit,m,f])=>{
      const b=Math.hypot(100/m,8/f),c=Math.hypot((cash-1000)/m,1/f);
      const row=document.createElement('tr');
      for(const value of [unit,b.toFixed(4),c.toFixed(4),Math.abs(b-c)<1e-10?'B、C 並列':b<c?'B':'C'])row.insertCell().textContent=value;
      return row;
    }));
    $('distance-tip').textContent='訓練範圍為 1,000～'+upper.toLocaleString('zh-TW')+' 元、0～10 次。'+(upper>2000?'VIP 拉大分母，原本 1,000 元的差距縮小為約 0.0102。':'把 C 設在 1,800 元，觀察縮放後是否並列。');
  };
  bind(['money','vip-limit'],distance);
  $('distance-reset').onclick=()=>{$('money').value=1800;$('vip-limit').checked=false;distance()};
  bind(['transform-x'],()=>{
    const x=+$('transform-x').value;
    $('transform-v').textContent=x;
    metrics('transform-out',[['Min–Max',(x-100)/400],['Z-score',(x-300)/100],['Robust',(x-300)/200]]);
    $('range-warning').textContent=x>500||x<100?'這筆金額在訓練範圍之外，仍須使用原訓練參數。':'將金額拉到 600，觀察 Min–Max 是否會停在 1。';
  });
  bind(['cat-picks'],()=>{
    const picks=[...$('cat-picks').querySelectorAll('input')].map(el=>+el.checked);
    const count=picks.reduce((a,b)=>a+b,0);
    metrics('cat-vector',['餐飲','美妝','服飾'].map((name,i)=>[name,picks[i]]));
    $('cat-tip').textContent='['+picks.join(', ')+']　'+(count>1?'同一位會員有多個標記，需要 Multi-Hot。':count?'若規則限定只能選一種，就能用 One-Hot。':'先辨別沒有購買與無法追蹤，不要讓缺失和零混在一起。');
  });
  const maturity=()=>{
    const i=+$('snap-offset').value,days=30-Math.max(i,0);
    const date=d=>d<=0?'5/'+(31+d):d<=30?'6/'+d:'7/'+(d-30);
    $('snap-day').textContent=date(i);
    $('known-window').style.width=100*days/30+'%';
    $('window-msg').textContent='目標窗 '+date(i+1)+'～'+date(i+30)+'，已觀察 '+days+' / 30 天。'+(days===30?'標籤窗已完整。':'還差 '+i+' 天，未回購者的結果仍未知。');
  };
  bind(['snap-offset'],maturity);
  $('snap-last').onclick=()=>{$('snap-offset').value=0;maturity()};
  for(const [form,bank] of Object.entries(window.C03MoreQuiz))window.C03Practice(form,bank.questions,{...bank,allowSave:true});
  // Keep the section navigation accurate on reload, manual scroll and old deep links.
  const picker=$('chapter-jump'),units=[...picker.options].map(o=>$(o.value));
  const quiz=()=>$('jump-quiz').href='#quiz-'+picker.selectedOptions[0].dataset.quiz;
  picker.onchange=()=>{location.hash=picker.value;quiz()};
  let pending=false;
  function sync(){
    pending=false;
    picker.selectedIndex=Math.max(0,units.filter(el=>el.getBoundingClientRect().top<=105).length-1);
    quiz();
  }
  window.addEventListener('scroll',()=>{if(!pending){pending=true;requestAnimationFrame(sync)}},{passive:true});
  sync();
  function reveal(){
    const target=$(location.hash.slice(1));
    if(!target)return;
    const section=target.closest('section[id^="quiz-"]');
    if(section)section.querySelector('details.exercise').open=true;
    target.scrollIntoView();
  }
  document.addEventListener('click',event=>{
    const link=event.target.closest('a[href^="#quiz-"]');
    if(link&&link.hash===location.hash)reveal();
  });
  window.addEventListener('hashchange',reveal);
  window.addEventListener('load',reveal);
})();

(()=>{
  const root=document.getElementById('c305-member');
  const part=k=>root.querySelector('#ms-'+k);
  const dates=[...root.querySelectorAll('button[data-day]')];
  const counters=['餐飲','美妝','服飾'];
  const orders=[
    {d:8,seen:8,kind:1,value:1200},
    {d:26,seen:26,kind:0,value:500},
    {d:26,seen:26,kind:1,value:800},
    {d:29,seen:31,kind:2,value:1500},
    {d:33,seen:33,kind:0,value:400}
  ];
  const date=d=>d<1?'5/'+(31+d):d<=30?'6/'+d:d<=61?'7/'+(d-30):'8/'+(d-61);
  const fmt=x=>x.toLocaleString('zh-TW');
  function show(t){
    dates.forEach(btn=>btn.setAttribute('aria-pressed',String(Number(btn.dataset.day)===t)));
    part('from').textContent='觀察窗　'+date(t-29)+'～'+date(t);
    part('to').textContent='目標窗　'+date(t+1)+'～'+date(t+30);
    const known=[],body=part('events'),days=new Map();
    body.replaceChildren();
    for(const o of orders){
      const status=o.d>t?'尚未發生':o.seen>t?'尚未入庫':o.d<t-29?'窗外':'計入';
      const active=status==='計入';
      if(active){
        known.push(o);
        if(!days.has(o.d))days.set(o.d,new Set());
        days.get(o.d).add(o.kind);
      }
      const tr=document.createElement('tr');
      tr.className=(active?'ms-on':'ms-off')+' tabular-nums';
      [date(o.d),counters[o.kind],fmt(o.value),date(o.seen),status].forEach((v,i)=>{
        const cell=document.createElement('td');
        cell.textContent=v;
        cell.className=['ms-keep','','text-end ms-keep','text-center ms-keep','text-end'][i];
        tr.append(cell);
      });
      body.append(tr);
    }
    const cross=[...days.values()].filter(s=>s.size>=2).length;
    const vector=counters.map((_,i)=>Number(known.some(o=>o.kind===i)));
    part('heading').textContent=date(t)+' 結束時可用的特徵';
    part('r').textContent=known.length?(t-Math.max(...days.keys()))+' 天':'未知';
    part('f').textContent=known.length+' 筆';
    part('m').textContent=fmt(known.reduce((sum,o)=>sum+o.value,0))+' 元';
    part('share').textContent=days.size?Number((cross/days.size*100).toFixed(1))+'%':'未定義';
    part('bought').textContent='餐飲、美妝、服飾　['+vector.join(', ')+']';
    part('days').textContent='跨櫃 '+cross+' 天 ／ 消費 '+days.size+' 天';
  }
  dates.forEach(btn=>btn.addEventListener('click',()=>show(Number(btn.dataset.day))));
  show(30);
})();

(()=>{
  const root=document.getElementById('c306-pca'),get=k=>root.querySelector('#pc-'+k);
  const svg=root.querySelector('svg'),box=get('drawing'),buttons=[...root.querySelectorAll('button[data-axis]')];
  const data=[[7,9,true],[9,7,false],[1,3,true],[3,1,false],[13,15,true],[15,13,false]].map(([x,y,buy],i)=>({id:'ABCDEF'[i],x,y,buy}));
  const mean=k=>data.reduce((s,d)=>s+d[k],0)/data.length;
  const mx=mean('x'),my=mean('y');
  const ss=k=>data.reduce((s,d)=>s+(d[k]-mean(k))**2,0);
  const total=ss('x')+ss('y');
  const cross=data.reduce((s,d)=>s+(d.x-mx)*(d.y-my),0);
  const first=Math.atan2(2*cross,ss('x')-ss('y'))/2;
  const directions=[first,first+Math.PI/2];
  const score=(d,a)=>(d.x-mx)*Math.cos(a)+(d.y-my)*Math.sin(a);
  const fmt=n=>Math.abs(n)<.005?'0.00':(n<0?'−':'+')+Math.abs(n).toFixed(2);
  const ns='http://www.w3.org/2000/svg',ink='var(--foreground)',rule='var(--border)';
  const mark=d=>d.buy?'var(--viz-series-1)':'var(--viz-series-2)';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let mode=0,angle=directions[0],frame=0,updateGraphic=null;
  function node(tag,attrs={},value='',parent=svg){
    const el=document.createElementNS(ns,tag);
    for(const [key,v] of Object.entries(attrs))el.setAttribute(key,v);
    if(value)el.textContent=value;
    parent.append(el);return el;
  }
  function write(){
    const a=directions[mode],values=data.map(d=>score(d,a));
    const pct=100*values.reduce((s,v)=>s+v*v,0)/total;
    buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(mode===i)));
    get('column').textContent='PC'+(mode+1);
    get('share').textContent='解釋變異 '+Math.round(pct)+'%';
    const rows=get('rows');rows.replaceChildren();
    data.forEach((d,i)=>{
      const tr=document.createElement('tr'),th=document.createElement('th'),symbol=document.createElement('span');
      th.scope='row';symbol.className=d.buy?'pc-round':'pc-square';symbol.setAttribute('aria-hidden','true');
      th.setAttribute('aria-label',d.id+(d.buy?'，下期回購':'，下期未回購'));
      th.append(symbol,document.createTextNode(d.id));tr.append(th);
      [d.x,d.y,fmt(values[i])].forEach(v=>{const td=document.createElement('td');td.className='text-end';td.textContent=v;tr.append(td)});
      rows.append(tr);
    });
    get('result').textContent=mode===0?'A、B 同為 0 分，兩人投影在同一點。':'A 為 '+fmt(values[0])+'，B 為 '+fmt(values[1])+'，兩人的增減方向相反。';
    if(get('note'))get('note').textContent=get('result').textContent;
  }
  function hide(){get('pop').hidden=true}
  function build(){
    get('main').classList.toggle('pc-stack',root.clientWidth<544);
    const w=Math.floor(box.getBoundingClientRect().width);
    if(w<160)return;
    const left=64,top=12,side=w-left-14,bottom=top+side,h=bottom+53;
    const all=data.flatMap(d=>[d.x,d.y]),D=window.d3;
    const [lo,hi]=D?.extent?D.extent(all):[Math.min(...all),Math.max(...all)];
    const pad=(hi-lo)/7,low=lo-pad,high=hi+pad;
    const scale=(a,b)=>D?.scaleLinear?D.scaleLinear().domain([low,high]).range([a,b]):v=>a+(v-low)/(high-low)*(b-a);
    const X=scale(left,left+side),Y=scale(bottom,top);
    const ticks=D?.ticks?D.ticks(low,high,w<380?3:5):Array.from({length:w<380?3:5},(_,i)=>low+pad/2+i*(high-low-pad)/(w<380?2:4));
    svg.setAttribute('viewBox','0 0 '+w+' '+h);svg.setAttribute('height',h);
    svg.replaceChildren();hide();
    node('title',{id:'pc-caption'},'六名會員的兩期消費筆數，空心圓代表投影位置');
    node('desc',{id:'pc-note'},get('result').textContent);
    const textNodes=[];
    const label=(a,s)=>{const el=node('text',{fill:ink,'font-size':12,...a},s);textNodes.push(el);return el};
    node('rect',{'data-chart-frame':'',x:left,y:top,width:side,height:side,fill:'none',stroke:rule});
    ticks.filter(v=>v>=0&&v<=high).forEach(v=>{
      node('line',{x1:X(v),x2:X(v),y1:top,y2:bottom,stroke:rule,'stroke-width':1});
      node('line',{x1:left,x2:left+side,y1:Y(v),y2:Y(v),stroke:rule,'stroke-width':1});
      label({x:X(v),y:bottom+18,'text-anchor':'middle'},String(v));
      label({x:left-9,y:Y(v)+4,'text-anchor':'end'},String(v));
    });
    label({class:'axis-title',x:left+side/2,y:bottom+43,'text-anchor':'middle'},'前 30 天消費筆數（筆）');
    label({class:'axis-title',transform:'translate(17 '+(top+side/2)+') rotate(-90)',x:0,y:0,'text-anchor':'middle'},'近 30 天消費筆數（筆）');
    const axis=node('line',{stroke:ink,'stroke-width':1.7,opacity:.82});
    const links=data.map(d=>node('line',{x1:X(d.x),y1:Y(d.y),stroke:mark(d),'stroke-width':1.5,opacity:.65,'stroke-dasharray':'4 3'}));
    const rings=data.map(()=>node('circle',{r:8,fill:'none',stroke:ink,'stroke-width':1.4}));
    data.forEach(d=>{
      const cx=X(d.x),cy=Y(d.y);
      if(d.buy)node('circle',{cx,cy,r:4.7,fill:mark(d)});
      else node('rect',{x:cx-4,y:cy-4,width:8,height:8,fill:mark(d),transform:'rotate(45 '+cx+' '+cy+')'});
      label({x:cx,y:cy+(d.buy?-11:20),'text-anchor':'middle','font-weight':500},d.id);
    });
    updateGraphic=a=>{
      const c=Math.cos(a),s=Math.sin(a),r=Math.min(mx-low,high-mx,my-low,high-my)/Math.max(Math.abs(c),Math.abs(s))*.985;
      const pos=(el,k,x,y)=>{el.setAttribute(k[0],x);el.setAttribute(k[1],y)};
      pos(axis,['x1','y1'],X(mx-c*r),Y(my-s*r));
      pos(axis,['x2','y2'],X(mx+c*r),Y(my+s*r));
      const seen=new Set();
      data.forEach((d,i)=>{
        const v=score(d,a),x=X(mx+c*v),y=Y(my+s*v),key=Math.round(x)+','+Math.round(y);
        pos(links[i],['x2','y2'],x,y);
        pos(rings[i],['cx','cy'],x,y);
        rings[i].setAttribute('visibility',seen.has(key)?'hidden':'visible');seen.add(key);
      });
    };
    updateGraphic(angle);
    const hit=node('rect',{x:left,y:top,width:side,height:side,fill:'transparent','data-chart-hit':'','data-chart-hover-overlay':'cross-series',class:'cursor-interaction'});
    const pop=get('pop');
    function inspect(e){
      const rect=svg.getBoundingClientRect(),xx=e.clientX-rect.left,yy=e.clientY-rect.top;
      const dist=d=>Math.hypot(X(d.x)-xx,Y(d.y)-yy);
      const d=data.slice().sort((a,b)=>dist(a)-dist(b))[0];
      if(dist(d)>26){hide();return}
      pop.textContent=d.id+'　'+d.x+' → '+d.y+' 筆　PC'+(mode+1)+' '+fmt(score(d,directions[mode]));
      pop.hidden=false;
      pop.style.left=Math.max(1,Math.min(w-pop.offsetWidth-1,X(d.x)-pop.offsetWidth/2))+'px';
      pop.style.top=(Y(d.y)>pop.offsetHeight+23?Y(d.y)-pop.offsetHeight-22:Y(d.y)+22)+'px';
    }
    hit.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')inspect(e)});
    hit.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch')hide()});
    hit.addEventListener('click',e=>{if(e.pointerType==='touch'&&!pop.hidden)hide();else inspect(e)});
    requestAnimationFrame(()=>{
      const taken=[];
      for(const t of textNodes){
        if(!t.isConnected)continue;
        const b=t.getBoundingClientRect();
        if(taken.some(z=>b.left<z.right+4&&b.right>z.left-4&&b.top<z.bottom+4&&b.bottom>z.top-4)&&!t.classList.contains('axis-title'))t.setAttribute('visibility','hidden');
        else taken.push(b);
      }
    });
  }
  function change(index){
    if(mode===index)return;
    cancelAnimationFrame(frame);mode=index;hide();write();
    const from=angle,to=directions[mode],t0=performance.now();
    function move(t){
      const u=reduced.matches?1:Math.min(1,Math.max(0,(t-t0)/340));
      angle=from+(to-from)*u*u*(3-2*u);
      if(updateGraphic)updateGraphic(angle);
      if(u<1)frame=requestAnimationFrame(move);
    }
    frame=requestAnimationFrame(move);
  }
  buttons.forEach((b,i)=>b.addEventListener('click',()=>change(i)));
  write();build();
  let previous=root.clientWidth;
  new ResizeObserver(()=>{if(previous!==root.clientWidth){previous=root.clientWidth;build()}}).observe(root);
})();

(()=>{
  const root=document.getElementById('c307-lift');
  const el=k=>root.querySelector('#cl-'+k);
  const fmt=v=>v.toLocaleString('zh-TW',{maximumFractionDigits:1});
  const show=(k,v)=>{el(k).textContent=v};
  const group=n=>fmt(n)+' 人（'+fmt(n/10)+'%）';
  function update(){
    const b=Number(el('b').value),a=1000-b,cost=Number(el('cost').value);
    const baseline=(a*78+b*30)/100,treatment=(a*80+b*40)/100,inc=treatment-baseline;
    const profit=300*inc,spend=1000*cost,net=profit-spend;
    show('a',fmt(a)+' 張');show('count',fmt(b)+' 張');show('price',fmt(cost)+' 元');
    el('b').setAttribute('aria-valuetext','A 群 '+a+' 張，B 群 '+b+' 張');
    el('cost').setAttribute('aria-valuetext',cost+' 元');
    show('base-label',group(baseline));show('treat-label',group(treatment));
    for(const k of ['base','hold'])el(k).style.width=(baseline/10)+'%';
    el('extra').style.width=(inc/10)+'%';
    el('compare').setAttribute('aria-label','同一批 1,000 位會員，不發券估計回館 '+baseline+' 人，發券估計回館 '+treatment+' 人');
    show('diff',fmt(inc)+' 人（+'+fmt(inc/10)+' 個百分點）');
    show('margin',fmt(profit)+' 元');show('spend',fmt(spend)+' 元');
    show('net',(net===0?'':net>0?'+':'−')+fmt(Math.abs(net))+' 元');
  }
  for(const k of ['b','cost'])el(k).addEventListener('input',update);
  update();
})();
