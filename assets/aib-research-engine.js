(function(root){
'use strict';
const sum=a=>a.reduce((s,v)=>s+v,0),fmt=(x,d=2)=>Number(x).toLocaleString('zh-TW',{maximumFractionDigits:d}),esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const colors=['#2563eb','#0f766e','#d97706','#64748b','#7c3aed','#b45309'];
const normalize=w=>w.map(x=>x/sum(w));
function wsm(matrix,w){const n=normalize(w);return matrix.map(r=>sum(r.map((v,j)=>v*n[j])))}
function topsis(matrix,w){const n=normalize(w),v=matrix.map(r=>r.map((x,j)=>x*n[j]/(Math.hypot(...matrix.map(y=>y[j]))||1))),p=n.map((_,j)=>Math.max(...v.map(r=>r[j]))),m=n.map((_,j)=>Math.min(...v.map(r=>r[j])));return v.map(r=>{const dp=Math.hypot(...r.map((x,j)=>x-p[j])),dn=Math.hypot(...r.map((x,j)=>x-m[j]));return {dp,dn,score:dp+dn?dn/(dp+dn):.5}})}
function ahp(a,b,c){const m=[[1,a,b],[1/a,1,c],[1/b,1/c,1]],g=m.map(r=>Math.cbrt(r.reduce((s,x)=>s*x,1))),w=normalize(g),lambda=sum(m.map((r,i)=>sum(r.map((v,j)=>v*w[j]))/w[i]))/3;return {m,w,cr:Math.max(0,(lambda-3)/2/.58)}}
function dominates(a,b){return a.c<=b.c&&a.v>=b.v&&(a.c<b.c||a.v>b.v)}
function frontier(ps){return ps.filter(p=>!ps.some(q=>dominates(q,p))).sort((a,b)=>a.c-b.c)}
const projectData=[['A','數據中台',100,0,5],['B','會員流失',80,150,3],['C','個人化推薦',90,190,4],['D','AI 行銷助理',50,90,2],['E','營運 Agent',150,310,6],['F','招商分析',120,180,5],['G','客服助理',60,95,2]];
const allocData=[['A','流失預測',100,180,0],['B','素材生成',50,90,0],['C','商品推薦',120,250,0],['D','數據整合',100,0,0],['E','營運 Agent',180,350,0],['F','會員頭像',30,10,0]];
function summarize(data,ids,dependency,foundation,dependent){const ps=data.filter(p=>ids.includes(p[0])),c=sum(ps.map(p=>p[2])),v=sum(ps.map(p=>p[3])),h=sum(ps.map(p=>p[4]));return {id:ids.join('+')||'不投資',ids,c,v,h,net:v-c,missing:dependency&&dependent.some(k=>ids.includes(k))&&!ids.includes(foundation)}}
function enumerate(data,budget,human,dependency=true,foundation='A',dependent=['B','C','E']){return Array.from({length:2**data.length},(_,i)=>summarize(data,data.filter((_,j)=>i&(1<<j)).map(p=>p[0]),dependency,foundation,dependent)).filter(p=>!p.missing&&p.c<=budget&&p.h<=human)}
function rank(ps,objective='v'){return [...ps].sort((a,b)=>b[objective]-a[objective]||a.c-b.c||a.h-b.h)}
function utility(safe,high,p,alpha){const u=x=>100*(x/300)**alpha,ev=p*high,eu=p*u(high),ce=high*p**(1/alpha);return {u,ev,eu,ce,rp:ev-ce,safeEU:u(safe),threshold:(safe/high)**alpha}}
function assignment(m,ban){const all=[];for(let a=0;a<4;a++)for(let b=0;b<4;b++)for(let c=0;c<4;c++)if(new Set([a,b,c]).size===3&&(!ban||b!==2))all.push({r:[a,b,c],v:m[0][a]+m[1][b]+m[2][c]});all.sort((a,b)=>b.v-a.v);const g=[];for(let i=0;i<3;i++)g.push(m[i].map((v,j)=>({v,j})).filter(p=>!g.includes(p.j)&&(!ban||i!==1||p.j!==2)).sort((a,b)=>b.v-a.v)[0].j);return {best:all[0],g,greedy:sum(g.map((j,i)=>m[i][j])),count:all.length}}
function table(headers,rows){return '<div class="scroll"><table><thead><tr>'+headers.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'}
function bars(rows,max=Math.max(1,...rows.map(r=>Math.abs(r[1])))){return '<div class="bars">'+rows.map((r,i)=>'<div><div class="bar-label"><span>'+esc(r[0])+'</span><b>'+esc(fmt(r[1]))+(r[2]?' '+esc(r[2]):'')+'</b></div><div class="track"><i style="width:'+Math.min(100,Math.abs(r[1])/max*100)+'%;background:'+(r[1]<0?'#b91c1c':colors[i%colors.length])+'"></i></div></div>').join('')+'</div>'}
function plot(series,xmax,ymax,xlabel,ylabel,opts={}){const X=x=>48+500*x/xmax,Y=y=>250-218*y/ymax;let s='<svg viewBox="0 0 580 305" role="img" aria-label="'+esc(xlabel+' 與 '+ylabel)+'"><path d="M48 24V250H553" fill="none" stroke="#64748b"/>';for(let i=0;i<=4;i++){const x=xmax*i/4,y=ymax*i/4;s+='<path d="M48 '+Y(y)+'H548 M'+X(x)+' 32V250" stroke="#dbe4ee"/><text x="40" y="'+(Y(y)+4)+'" text-anchor="end">'+esc(fmt(y,1))+'</text><text x="'+X(x)+'" y="267" text-anchor="middle">'+esc(fmt(x,1))+'</text>'}if(opts.budget!=null)s+='<path d="M'+X(opts.budget)+' 32V250" stroke="#b91c1c" stroke-dasharray="4 4"/>';if(opts.min!=null)s+='<path d="M48 '+Y(opts.min)+'H548" stroke="#b91c1c" stroke-dasharray="4 4"/>';series.forEach((r,i)=>{let color=r.color||colors[i%colors.length];if(r.line&&r.points.length>1)s+='<polyline fill="none" stroke="'+color+'" stroke-width="2.5" '+(r.dash?'stroke-dasharray="5 4"':'')+' points="'+r.points.map(p=>X(p[0])+','+Y(p[1])).join(' ')+'"/>';if(r.dots!==false)r.points.forEach(p=>{s+='<circle cx="'+X(p[0])+'" cy="'+Y(p[1])+'" r="4.5" fill="'+color+'"/>';if(p[2])s+='<text x="'+(X(p[0])+7)+'" y="'+(Y(p[1])-7)+'">'+esc(p[2])+'</text>'})});s+='<text x="295" y="291" text-anchor="middle">'+esc(xlabel)+'</text><text x="14" y="140" text-anchor="middle" transform="rotate(-90 14 140)">'+esc(ylabel)+'</text></svg>';return s+'<div class="legend">'+series.filter(r=>r.name).map((r,i)=>'<span style="--c:'+(r.color||colors[i%colors.length])+'">'+esc(r.name)+'</span>').join('')+'</div>'}
const curve=(fn,max=100)=>Array.from({length:101},(_,i)=>[max*i/100,fn(max*i/100)]);
const rng=(key,label,min,max,step,value)=>({key,label,min,max,step,value}),sel=(key,label,options,value)=>({key,label,options,value}),chk=(key,label,value)=>({key,label,check:true,value});
function lab(title,controls,render,presets=[],actions=[]){return {title,controls,render,presets,actions}}
const criteria=['商業價值','可行性','策略一致性','永續性'],modelNames=['A 流失預測','B 素材生成','C 個人化推薦'],baseScores=[[5,3,5,4],[3,5,3,5],[4,4,5,5]];
const weightControls=(names,defaults,prefix='w')=>names.map((n,i)=>rng(prefix+i,n+' 相對權重',5,100,5,defaults[i]));
const weights=(s,n,prefix='w')=>Array.from({length:n},(_,i)=>s[prefix+i]);
const presets=[{label:'均衡',values:{w0:40,w1:25,w2:20,w3:15}},{label:'快速落地',values:{w0:20,w1:60,w2:10,w3:10}},{label:'營收優先',values:{w0:70,w1:10,w2:15,w3:5}},{label:'長期能力',values:{w0:10,w1:10,w2:30,w3:50}}];

function portfolioLab(data, budget, human, foundation, dependent, allocation = false) {
  const controls = [
    rng('budget','預算（萬元）',allocation ? 50 : 100,650,10,budget),
    rng('human','可用人月',2,30,1,human),
    sel('objective','最佳化目標',[['v','總效益'],['net','淨效益']],'v'),
    chk('dep','檢查前置依賴',true),
    ...data.map(([id,name,cost,value,months]) => chk(id,id+' '+name+'｜成本 '+cost+'、效益 '+value+'、人月 '+months,false))
  ];
  const ranked = state => rank(enumerate(data,state.budget,state.human,state.dep,foundation,dependent),state.objective);
  const applyBest = state => {
    const {ids} = ranked(state)[0];
    return Object.fromEntries(data.map(([id]) => [id,ids.includes(id)]));
  };
  return lab(allocation ? '有限預算配置' : '完整枚舉最佳化及組合前緣',controls,state => {
    const selected = data.filter(([id]) => state[id]).map(([id]) => id);
    const mine = summarize(data,selected,state.dep,foundation,dependent);
    const results = ranked(state);
    const best = results[0];
    const front = frontier(results);
    const total = 2 ** data.length;
    const issues = [];
    if (mine.missing) issues.push('缺少前置專案 '+foundation);
    if (mine.c > state.budget) issues.push('超出預算');
    if (mine.h > state.human) issues.push('超出可用人月');
    const roi = item => item.c ? fmt(item.net / item.c * 100,1)+'%' : '—';
    const compare = item => [item.id,item.c,item.v,item.net,item.h,roi(item)];
    return '<p data-portfolio-selection>我的組合：'+esc(mine.id)+'。'+
      (issues.length ? '不可行：'+issues.join('、') : '可行，與最佳目標差距 '+(best[state.objective]-mine[state.objective]))+'。</p>'+
      '<p>預算使用 '+mine.c+' / '+state.budget+' 萬元（剩餘 '+(state.budget-mine.c)+' 萬元）；人力 '+mine.h+' / '+state.human+' 人月。</p>'+
      '<p><b>最佳組合 '+esc(best.id)+'：成本 '+best.c+'，總效益 '+best.v+'，淨效益 '+best.net+'。</b> 共 '+total+
      ' 種組合，'+results.length+' 種可行、'+(total-results.length)+' 種不可行。</p>'+
      table(['組合','成本（萬）','總效益（萬）','淨效益（萬）','人月','ROI'],[compare(mine),compare(best)])+
      bars([['我的目標值',mine[state.objective]],['最佳目標值',best[state.objective]]])+
      table(['前五名','成本','總效益','淨效益','人月','ROI'],results.slice(0,5).map(compare))+
      plot([
        {name:'可行組合',points:results.map(p=>[p.c,p.v]),color:'#94a3b8'},
        {name:'非支配組合',points:front.map(p=>[p.c,p.v]),line:true,dash:true,color:'#2563eb'},
        {name:'最佳目標',points:[[best.c,best.v,best.id]],color:'#0f766e'}
      ],state.budget,Math.max(1,...results.map(p=>p.v)),'成本（萬）','總效益（萬）')+
      table(['非支配組合','成本','效益','淨效益'],front.map(p=>[p.id,p.c,p.v,p.net]))+
      '<p class="muted">完整枚舉；同分先取低成本，再取低人力。不投資也可行。關閉依賴僅作教學比較。</p>';
  },[],[{label:'自動套用最佳投資組合',apply:applyBest}]);
}

function certaintyEquivalentExercise(probability, prize) {
  const utility = amount => Math.sqrt(amount / 100);
  const ev = probability * prize;
  const eu = probability * utility(prize);
  const ce = prize * probability ** 2;
  return {utility,ev,eu,ce,rp:ev-ce};
}

function renderCertaintyEquivalent(state) {
  const p = state.p / 100;
  const {utility,ev,eu,ce,rp} = certaintyEquivalentExercise(p,state.x);
  const amounts = [...new Set([0,25,50,100,150,200,state.x,ce])].sort((a,b)=>a-b);
  const max = Math.max(200,state.x);
  return '<ol class="ce-steps">'+
    '<li><b>期望收益 EV</b> '+fmt(p,2)+' × '+fmt(state.x)+' ＋ '+fmt(1-p,2)+' × 0 ＝ '+fmt(ev)+' 萬美元</li>'+
    '<li><b>期望效用 EU</b> '+fmt(p,2)+' × √'+fmt(state.x/100)+' ＋ '+fmt(1-p,2)+' × √0 ＝ '+fmt(eu,5)+'</li>'+
    '<li><b>確定等價 CE</b> 找到 √x ＝ '+fmt(eu,5)+' 的金額。x ≈ '+fmt(eu,5)+'²（百萬美元），即 '+fmt(ce)+' 萬美元。</li>'+
    '<li><b>風險溢酬 RP</b> '+fmt(ev)+' − '+fmt(ce)+' ＝ '+fmt(rp)+' 萬美元</li></ol>'+
    plot([
      {name:'U(x)＝√(金額 ÷ 100)',points:curve(utility,max),line:true,dots:false},
      {name:'由 EU 反查 CE',points:[[0,eu],[ce,eu,'CE'],[ce,0]],line:true,dash:true}
    ],max,utility(max),'金額（萬美元）','效用')+
    table(['金額（萬美元）','效用','對照'],amounts.map(x=>[fmt(x),fmt(utility(x),5),x===ce?'← 確定等價 CE':'']))+
    bars([['EV',ev,'萬美元'],['CE',ce,'萬美元'],['RP',rp,'萬美元']])+
    '<p>效用是偏好尺度。平方是平方根的反函數，用來求出能提供同樣效用的確定金額。</p>';
}
const labMap={
alignment:lab('F1 與商業 ROI 比較',[rng('a','A 增量毛利（萬）',0,300,10,60),rng('ac','A 成本（萬）',10,200,10,100),rng('b','B 增量毛利（萬）',0,300,10,180),rng('bc','B 成本（萬）',10,200,10,60)],s=>bars([['A：F1=.95，ROI',(s.a-s.ac)/s.ac*100,'%'],['B：F1=.85，ROI',(s.b-s.bc)/s.bc*100,'%']])+'<p>技術表現固定；其他風險相近時，依商業淨效益／ROI與資源判斷。</p>'),
vdt:lab('會員營收 What-if 情境模擬',[rng('members','會員總數',50000,150000,5000,100000),rng('active','活躍率 %',10,60,1,30),rng('freq','每月頻率',1,4,.1,2),rng('basket','客單價（元）',500,2000,50,1000)],s=>{const v=s.members*s.active/100*s.freq*s.basket/10000;return '<p class="formula">'+fmt(s.members)+' × '+s.active+'% × '+s.freq+' × '+s.basket+' = <b>'+fmt(v)+' 萬元</b>（基準6000萬，變動 '+fmt((v/6000-1)*100)+'%）</p>'+bars([['基準營收',6000,'萬'],['調整營收',v,'萬']])+bars([['活躍率+5pp',1000],['頻率+0.2',600],['客單+100',600],['會員+5000',300]])+table(['基準情境策略','增量營收','毛利','成本','ROI'],[['活躍',1000,300,200,'50%'],['頻率',600,180,60,'200%'],['客單',600,180,50,'260%'],['會員',300,90,100,'−10%']])}),
quadrant:lab('價值 × 可行性矩陣',[rng('v','商業價值',1,5,1,5),rng('f','可行性',1,5,1,2)],s=>plot([{name:'Quick wins／其他候選',points:[[4,5,'流失'],[5,4,'素材'],[3.5,4.4,'推薦'],[1.5,1.5,'自訓LLM'],[4.8,1.8,'頭像']],color:'#94a3b8'},{name:'當前專案',points:[[s.f,s.v,'Agent']],color:'#2563eb'}],5,5,'可行性','商業價值',{budget:3,min:3})+'<p>'+ (s.v>=3?(s.f>=3?'Quick Wins：優先驗證':'Strategic Bets：補能力'):(s.f>=3?'Low Priority：低優先':'Avoid／Stop'))+'（本例以3分為界）</p>'),
prioritize:lab('加權專案排序',weightControls(criteria,[40,25,20,15]),s=>{const matrix=[[5,4,5,4],[4,5,4,4],[5,2,5,3],[3,4,5,5],[2,5,1,3],[5,3,5,4]],names=['流失預測','AI 素材','自主 Agent','數據中台','會員頭像','推薦'],w=weights(s,4),v=wsm(matrix,w);return '<p>正規化權重 '+normalize(w).map(x=>fmt(x*100)+'%').join('／')+'</p>'+bars(names.map((n,i)=>[n,v[i]]).sort((a,b)=>b[1]-a[1]),5)+table(['方案',...criteria],names.map((n,i)=>[n,...matrix[i]]))},presets),
allocation:portfolioLab(allocData,300,15,'D',['C','E'],true),
ahp:lab('AHP：兩兩比較及一致性', ['ab','ac','bc'].map((k,i)=>sel(k,['價值 vs 可行性','價值 vs 永續','可行性 vs 永續'][i],[...Array.from({length:8},(_,j)=>[String(1/(9-j)),'1/'+(9-j)]),...Array.from({length:9},(_,j)=>[String(j+1),String(j+1)])],['3','5','2'][i])),s=>{const a=ahp(+s.ab,+s.ac,+s.bc);return table(['準則','價值','可行性','永續'],a.m.map((r,i)=>[['價值','可行性','永續'][i],...r.map(x=>fmt(x,3))]))+bars(a.w.map((x,i)=>[['價值','可行性','永續'][i],x*100,'%']),100)+'<p><b>CR='+fmt(a.cr*100,3)+'%</b>；'+(a.cr<=.1?'一般可接受':'重新討論判斷')+'。一致性不等於正確。</p>'},[{label:'矛盾情境',values:{ab:'3',ac:String(1/5),bc:'3'}}]),
mcda:lab('WSM／TOPSIS 綜合實驗', [...weightControls(criteria,[40,25,20,15]),...baseScores.flatMap((r,i)=>r.map((x,j)=>rng('m'+i+j,modelNames[i]+'／'+criteria[j],1,5,1,x)))],s=>{const m=baseScores.map((r,i)=>r.map((_,j)=>s['m'+i+j])),w=weights(s,4),a=wsm(m,w),t=topsis(m,w);return bars(a.map((x,i)=>[modelNames[i]+' WSM',x]),5)+bars(t.map((x,i)=>[modelNames[i]+' TOPSIS',x.score]),1)+table(['方案','WSM','D⁺','D⁻','TOPSIS'],modelNames.map((n,i)=>[n,fmt(a[i],4),fmt(t[i].dp,5),fmt(t[i].dn,5),fmt(t[i].score,5)]))+'<p>各準則均越高越好；分數尺度不同，不能直接比絕對數值。</p>'},presets),
sensitivity:lab('商業價值權重敏感度',[rng('w','商業價值權重 %',0,90,1,40)],s=>{const sc=x=>wsm(baseScores,[x,25*(100-x)/60,20*(100-x)/60,15*(100-x)/60]);return plot(modelNames.map((n,i)=>({name:n,line:true,dots:false,points:curve(x=>sc(x)[i],90)})),90,5,'商業價值權重 %','WSM',{budget:s.w})+bars(sc(s.w).map((x,i)=>[modelNames[i],x]),5)+'<p>A、C 在 40% 同分。其餘權重固定依 25：20：15 分配；微調可能改變排序。</p>'}),
pareto:lab('成本與效益 Pareto 前緣',[rng('budget','預算上限（萬）',30,250,10,250),rng('min','最低效益（萬）',0,300,10,0),...[['A',50,80],['B',90,150],['C',140,200],['D',200,230],['E',100,120],['F',160,160]].flatMap(p=>[rng(p[0]+'c',p[0]+' 成本',10,250,10,p[1]),rng(p[0]+'v',p[0]+' 效益',10,300,10,p[2])])],s=>{const ps='ABCDEF'.split('').map(id=>({id,c:s[id+'c'],v:s[id+'v']})),f=ps.filter(p=>p.c<=s.budget&&p.v>=s.min),p=frontier(f),d=f.filter(x=>!p.includes(x));return plot([{name:'最適解',points:p.map(x=>[x.c,x.v,x.id]),line:true,dash:true,color:'#0f766e'},{name:'被支配',points:d.map(x=>[x.c,x.v,x.id]),color:'#94a3b8'},{name:'不符合限制',points:ps.filter(x=>!f.includes(x)).map(x=>[x.c,x.v,x.id]),color:'#b91c1c'}],250,300,'成本（萬，越低越好）','效益（萬，越高越好）',{budget:s.budget,min:s.min})+table(['方案','成本','效益','判斷'],ps.map(x=>[x.id,x.c,x.v,!f.includes(x)?'排除':p.includes(x)?'非支配':'被 '+f.filter(y=>dominates(y,x)).map(y=>y.id).join('、')+' 支配']))}),
'pareto-weights':lab('Pareto × MCDA：先篩選，再評分',weightControls(criteria,[70,10,15,5]),s=>{const w=weights(s,4),v=wsm([[2,5,3,2],[5,3,5,5]],w);return bars([['B 素材',v[0]],['C 推薦',v[1]]],5)+'<p>最高分：'+(v[0]===v[1]?'B、C 同分':v[0]>v[1]?'B 素材':'C 推薦')+'。A[4,3,5,4] 被 C 支配，互斥比較保留 B、C。</p>'},presets),
unsupported:lab('非支撐解：任意權重也無法選 B',[rng('w','X 權重 %',0,100,1,50)],s=>plot([{name:'離散非支配',points:[[1,5,'A'],[2,2,'B'],[5,1,'C']],line:true,color:'#0f766e'}],5,5,'X','Y')+bars([['A',5-4*s.w/100],['B',2],['C',1+4*s.w/100]],5)),
utility:lab('風險偏好、期望效用與成功門檻',[rng('alpha','效用曲率 α',.2,3,.1,.5),rng('p','成功機率 %',0,100,1,50),rng('high','成功收益（萬）',100,300,10,200),rng('safe','確定收益（萬）',20,200,10,100)],s=>{const u=utility(s.safe,s.high,s.p/100,s.alpha);return plot([{name:'效用函數',points:curve(u.u,300),line:true,dots:false},{name:'確定等價與平均效用',points:[[u.ce,u.eu,'CE'],[u.ev,u.eu,'EV,EU'],[s.safe,u.safeEU,'A']],color:'#0f766e'}],300,100,'收益（萬）','效用')+table(['指標','A 確定','B 探索'],[['EV',s.safe,fmt(u.ev)],['EU',fmt(u.safeEU),fmt(u.eu)],['CE',s.safe,fmt(u.ce)],['RP',0,fmt(u.rp)]])+'<p>偏好 '+(Math.abs(u.eu-u.safeEU)<1e-8?'相同':u.eu>u.safeEU?'B':'A')+'；成功門檻 '+fmt(u.threshold*100)+'%'+(u.threshold>1?'（不可達）':'')+'。</p>'},[{label:'趨避',values:{alpha:.5}},{label:'中立',values:{alpha:1}},{label:'偏好',values:{alpha:2}}]),

ce:lab('Q2 白話查表：金額 → 效用 → 金額',[
  rng('p','成功機率 %',0,100,5,50),
  rng('x','成功金額（萬美元）',50,500,50,200)
],renderCertaintyEquivalent),
'value-functions':lab('線性與非線性價值函數',[rng('w','商業效益權重 %',0,100,1,70),sel('mode','評分方式',[['linear','線性'],['nonlinear','非線性']],'nonlinear')],s=>{const a=100*s.w/100+(s.mode==='linear'?300/7:20)*(1-s.w/100),b=(s.mode==='linear'?70:88)*s.w/100+100*(1-s.w/100);return plot([{name:'線性',points:curve(x=>x),line:true,dots:false},{name:'凹型',points:curve(x=>100*Math.sqrt(x/100)),line:true,dots:false},{name:'門檻',points:curve(x=>x>=60?100:0),line:true,dots:false},{name:'S型',points:curve(x=>100*(x/100)**2*(3-2*x/100)),line:true,dots:false}],100,100,'指標表現','價值')+bars([['A 智慧推薦',a],['B 行銷助理',b]],100)+'<p>速度權重 '+(100-s.w)+'%。最高分：'+(Math.abs(a-b)<1e-8?'A、B 同分':a>b?'A 智慧推薦':'B 行銷助理')+'。</p>'}),
duplication:lab('招商：品牌重複率價值函數',[rng('dup','品牌重複率 %',0,100,1,45),rng('limit','理想上限 %',0,40,5,20),rng('penalty','價值歸零 %',45,100,5,60)],s=>{const u=x=>x<=s.limit?100:x>=s.penalty?0:100*(1-((x-s.limit)/(s.penalty-s.limit))**1.5);return plot([{name:'非線性',points:curve(u),line:true,dots:false},{name:'線性',points:[[0,100],[100,0]],line:true,dash:true,color:'#94a3b8'},{points:[[s.dup,u(s.dup),'目前']],color:'#2563eb'}],100,100,'重複率 %','價值分數')+bars([['線性',100-s.dup],['策略價值',u(s.dup)]],100)}),
prospect:lab('展望理論：參考點與損失趨避',[
  rng('loss','損失敏感倍數',1,3,.1,1.7),
  rng('money','兩種結果相距參考點的金額（萬）',10,200,10,100),
  rng('reference','參考點（萬）',0,400,10,200)
],s=>{
  const gain = 100*(s.money/200)**.65;
  const relativeValue = x => {
    const change = x-s.reference;
    return (change<0 ? -s.loss : 1)*100*(Math.abs(change)/200)**.65;
  };
  const left = s.reference-s.money;
  const right = s.reference+s.money;
  const height = Math.max(1,gain*s.loss);
  return '<p>以 '+s.reference+' 萬為參考點。'+left+' 萬被視為損失，'+right+' 萬被視為收益。</p>'+
    plot([{name:'主觀價值曲線',line:true,dots:false,points:curve(x=>relativeValue(left+x)+height,s.money*2)}],s.money*2,height+gain,
      '結果相對於左端（萬元）','主觀價值（以左端為零）',{budget:s.money,min:height})+
    bars([['收益價值',gain],['損失價值',-gain*s.loss]])+
    '<p>虛線交點是參考點的零價值。圖軸平移用於呈現正負值，數值幅度見下方比較。此實驗只示範價值函數。</p>';
}),
optimization:portfolioLab(projectData,300,15,'A',['B','C','E']),
synergy:lab('專案綜效與重疊',[rng('s','額外綜效（萬）',0,100,5,50),rng('o','重疊（萬）',0,80,5,20)],s=>bars([['獨立加總',180],['調整後',180+s.s-s.o]])+'<p class="formula">100+80+'+s.s+'−'+s.o+'='+ (180+s.s-s.o)+' 萬。</p>'),
assignment:lab('品牌與櫃位整體配置',[rng('a','A 進櫃01 分數',0,100,1,95),rng('b','A 進櫃02 分數',0,100,1,92),chk('ban','C 不得進櫃02',true)],s=>{const m=[[s.a,90,60,50],[s.b,65,55,50],[70,60,88,85]],a=assignment(m,s.ban);return table(['櫃位','A','B','C','D'],m.map((r,i)=>[i+1,...r.map((x,j)=>a.best.r[i]===j?'★ '+x:x)]))+bars([['貪婪 '+a.g.map(j=>'ABCD'[j]).join('/'),a.greedy],['整體最佳 '+a.best.r.map(j=>'ABCD'[j]).join('/'),a.best.v]],300)+'<p>可行配置 '+a.count+' 種，改善 '+(a.best.v-a.greedy)+' 分。★為最佳配置。</p>'}),
tco:lab('TCO 生命週期比較',[rng('years','年限',1,10,1,3),...[['Build',180,30],['Buy',20,90],['Partner',90,50]].flatMap((p,i)=>[rng('i'+i,p[0]+' 初期（萬）',0,300,10,p[1]),rng('o'+i,p[0]+' 年營運（萬）',0,150,5,p[2])])],s=>{const rows=['Build','Buy','Partner'].map((n,i)=>({name:n,points:[[0,s['i'+i]],[10,s['i'+i]+10*s['o'+i]]],line:true,dots:false})),v=rows.map((r,i)=>s['i'+i]+s.years*s['o'+i]);return plot(rows,10,Math.max(1,...rows.map(r=>r.points[1][1])),'年限','累積成本（萬）',{budget:s.years})+bars(v.map((x,i)=>[rows[i].name,x]))+'<p>最低 '+rows.filter((r,i)=>v[i]===Math.min(...v)).map(r=>r.name).join('、')+'；仍要比較效益、品質、合規及退出。</p>'}),
sourcing:lab('Build／Buy／Partner MCDA',weightControls(['差異化','速度','成本效益','控制權','內部適配'],[30,20,20,15,15]),s=>bars(wsm([[5,2,3,5,2],[2,5,4,2,5],[4,4,3,4,4]],weights(s,5)).map((x,i)=>[['Build','Buy','Partner'][i],x]),5),[{label:'快速上市',values:{w0:10,w1:50,w2:20,w3:5,w4:15}},{label:'核心自主',values:{w0:45,w1:5,w2:10,w3:35,w4:5}},{label:'成本控制',values:{w0:10,w1:10,w2:60,w3:10,w4:10}}]),
advantage:lab('營運價值與競爭優勢',[rng('a','自身工時',1,10,1,4),rng('b','競爭對手工時',1,10,1,10)],s=>bars([['原始工時',10,'小時'],['自身',s.a,'小時'],['競爭者',s.b,'小時']],10)+'<p>自身節省 '+fmt((10-s.a)/10*100)+'%；相對工時優勢 '+(s.b-s.a)+' 小時。'+(s.a===s.b?'競爭均勢（假設品質相同）':'')+'</p>'),
vrio:lab('VRIO 策略判斷',[chk('v','V 有價值',true),chk('r','R 稀有',true),chk('i','I 難模仿',false),chk('o','O 組織可實現',true)],s=>'<p><b>'+(!s.v?'競爭劣勢':!s.r?'競爭均勢':!s.i?'暫時優勢':!s.o?'潛在但未實現':'可能具持續競爭優勢')+'</b>；仍須取得證據，不保證永久。</p>'),
'unit-economics':lab('規模化 Unit Economics',[rng('q','月客服筆數',1000,100000,1000,50000),rng('c','每筆變動成本（元）',1,30,1,8),rng('f','每月固定成本（萬）',5,100,5,30)],s=>{const v=s.q*20/10000,c=s.q*s.c/10000+s.f;return bars([['月效益',v],['月成本',c],['月淨效益',v-c]])+'<p>損益兩平：'+(s.c>=20?'不可達（單位貢獻≤0）':fmt(Math.ceil(s.f*10000/(20-s.c)))+' 筆。')+'每筆可實現節省固定 20 元。'+(v>c?'本例為正淨效益。':v===c?'本例已損益兩平。':'本例為負淨效益，請檢查變動與固定成本。')+'</p>'}),
gate:lab('Stage-Gate 決策練習',[
  chk('alignment','仍符合策略',true),
  chk('value','有增量商業價值證據',true),
  chk('ready','具備擴展、成本與維運條件',false),
  chk('compliance','通過安全及合規門檻',true),
  chk('fix','障礙有合理改善路徑',true)
], state=>{
  if (!state.compliance) {
    return '<p><b>停止相關風險活動。</b> '+(state.fix?'Pause：完成安全／合規修正，再審查恢復條件。':'Terminate：安全／合規障礙無合理修復路徑。')+'</p>';
  }
  if (state.alignment&&state.value&&state.ready) return '<p><b>Scale：</b> 分階段擴展並持續監測成本、品質及合規。</p>';
  if (state.alignment&&state.fix) return '<p><b>Pause：</b> 為缺失證據或能力設定責任人、恢復條件及下次審查。</p>';
  return '<p><b>Terminate：</b> 策略已失去連結或無合理改善路徑，評估退出與資源重配。</p>';
}),
'cross-industry':lab('跨產業類比：相同能力，不同標籤與行動',[sel('industry','目標產業',[['retail','零售'],['telco','電信'],['bank','金融'],['saas','SaaS']],'retail')],s=>{const x={retail:['長期未購買／活躍下降','POS、APP、RFM','優惠、點數、品牌推薦','增量回訪、毛利','隱私、優惠預算、接觸疲勞'],telco:['解約／不續約','合約、用量、客服','續約方案','增量續約率','同意、成本、契約'],bank:['停用信用卡／流失','交易、持有產品','合適服務或續卡','留存、適合度','金融監管與隱私'],saas:['取消訂閱','登入、使用率、訂閱','導入輔助或續訂','續訂率、留存營收','契約、隱私']}[s.industry];return table(['適配項目','內容'],['標籤','特徵','行動','KPI','限制'].map((n,i)=>[n,x[i]]))+'<p>共通能力：流失預測與增量驗證；重新訓練並驗證，不直接移植模型。</p>'})
};
const api={wsm,topsis,ahp,frontier,dominates,enumerate,rank,utility,certaintyEquivalentExercise,assignment,labMap,projectData,allocData};
if(typeof module==='object'&&module.exports){module.exports=api;return}
root.AIBResearchEngine=api;

function mountLab(el,id) {
  const def = labMap[id];
  const defaults = Object.fromEntries(def.controls.map(control=>[control.key,control.value]));
  let state = {...defaults};
  el.id = 'lab-'+id;
  el.innerHTML = '<h4>'+esc(def.title)+'</h4><div class="controls">'+def.controls.map(control=>{
    const key = ' data-key="'+control.key+'"';
    let input;
    if (control.check) input = '<input type="checkbox"'+key+'>';
    else if (control.options) input = '<select'+key+'>'+control.options.map(
      ([value,label])=>'<option value="'+esc(value)+'">'+esc(label)+'</option>'
    ).join('')+'</select>';
    else input = '<b data-value="'+control.key+'"></b><input type="range"'+key+
      ' min="'+control.min+'" max="'+control.max+'" step="'+control.step+'">';
    return '<label><span>'+esc(control.label)+'</span> '+input+'</label>';
  }).join('')+'</div><div class="actions">'+def.presets.map((preset,i)=>
    '<button type="button" data-preset="'+i+'">'+esc(preset.label)+'</button>'
  ).join('')+def.actions.map((action,i)=>
    '<button type="button" data-action="'+i+'">'+esc(action.label)+'</button>'
  ).join('')+'<button type="button" data-reset>'+ (id==='ce'?'重設為 Q2 題目條件':'重設')+
    '</button></div><div class="lab-output" aria-live="polite"></div>';
  const output = el.querySelector('.lab-output');
  const draw = () => {
    for (const control of def.controls) {
      const input = el.querySelector('[data-key="'+control.key+'"]');
      const value = state[control.key];
      if (control.check) input.checked = value;
      else input.value = value;
      const label = el.querySelector('[data-value="'+control.key+'"]');
      if (label) label.textContent = fmt(value);
    }
    output.innerHTML = def.render(state);
  };
  el.addEventListener('input',event=>{
    const input = event.target;
    const key = input.dataset.key;
    if (!key) return;
    state[key] = input.type==='checkbox' ? input.checked : input.type==='range' ? +input.value : input.value;
    draw();
  });
  el.addEventListener('click',event=>{
    const button = event.target.closest('button');
    if (!button) return;
    if (button.hasAttribute('data-reset')) state = {...defaults};
    else if (button.dataset.preset !== undefined) Object.assign(state,def.presets[+button.dataset.preset].values);
    else if (button.dataset.action !== undefined) Object.assign(state,def.actions[+button.dataset.action].apply(state));
    else return;
    draw();
  });
  draw();
}

function mountQuiz(el,topic,record) {
  const questions = topic.quiz;
  el.id = 'quiz-'+topic.id;
  el.innerHTML = '<p class="quiz-restore muted" aria-live="polite" hidden></p>'+questions.map((q,i)=>{
    const multi = q.answer.length > 1;
    return '<fieldset><legend lang="en">Q'+(i+1)+'. '+esc(q.question)+'</legend>'+
      '<p class="quiz-translation">'+esc(q.zh)+'</p>'+
      q.options.map((option,j)=>'<label class="option"><input type="'+(multi?'checkbox':'radio')+
        '" name="'+topic.id+'-q-'+i+'" value="'+j+'"> <b>'+String.fromCharCode(65+j)+
        '.</b> <span lang="en">'+esc(option)+'</span><span class="option-zh">'+esc(q.optionsZh[j])+
        '</span></label>').join('')+'<p class="feedback" hidden></p></fieldset>';
  }).join('')+'<div class="actions"><button type="button" data-grade>提交答案與解析</button>'+
    '<button type="button" data-reset>重新測驗</button>'+
    '<a href="aib-quiz-history.html">查看作答紀錄</a></div>'+
    '<output aria-live="polite"></output><p class="muted" role="status"></p>';
  const fields = [...el.querySelectorAll('fieldset')];
  const output = el.querySelector('output');
  const saveStatus = el.querySelector('[role=status]');
  const grade = el.querySelector('[data-grade]');
  const restoreNotice = el.querySelector('.quiz-restore');
  let lastSaved = '';
  let editing = false;
  const clearFeedback = () => {
    for (const feedback of el.querySelectorAll('.feedback')) feedback.hidden = true;
    restoreNotice.hidden = true;
    output.textContent = '';
    saveStatus.textContent = '';
  };
  const showFeedback = answers => fields.reduce((score,field,i) => {
    const chosen = answers[i];
    if (!chosen.length) return score;
    const q = questions[i];
    const correct = chosen.length===q.answer.length && q.answer.every(answer=>chosen.includes(answer));
    const feedback = field.querySelector('.feedback');
    feedback.hidden = false;
    feedback.textContent = (correct?'答對！':'答錯。')+' 正確答案：'+q.answer.map(
      answer=>String.fromCharCode(65+answer)+' '+q.optionsZh[answer]
    ).join('、')+'。'+q.explanation;
    return score+Number(correct);
  },0);
  const restore = previous => {
    if (editing) return;
    clearFeedback();
    lastSaved = '';
    const restored = previous ? root.AIBResearchHistory.restoreAnswers(questions,previous) : questions.map(()=>[]);
    fields.forEach((field,i)=>{
      for (const input of field.querySelectorAll('input')) input.checked = restored[i].includes(+input.value);
    });
    const count = restored.filter(answer=>answer.length).length;
    if (!count) return;
    showFeedback(restored);
    restoreNotice.hidden = false;
    restoreNotice.textContent = '已帶回 '+count+' / '+questions.length+' 題的作答。'+
      (previous.score ? '當時得分 '+previous.score.correct+' / '+previous.score.total+'。' : '')+
      '來源為 '+previous.source+'。';
    if (count===questions.length && previous.score) lastSaved = JSON.stringify(restored);
  };
  restore(record);
  el.addEventListener('change',()=>{
    editing = true;
    clearFeedback();
  });
  grade.onclick = async () => {
    const answers = fields.map(field=>[...field.querySelectorAll('input:checked')].map(input=>+input.value));
    const missing = answers.findIndex(answer=>!answer.length);
    if (missing !== -1) {
      output.textContent = '請先完成第 '+(missing+1)+' 題。';
      return;
    }
    editing = true;
    const score = showFeedback(answers);
    output.textContent = '得分：'+score+' / '+questions.length;
    const signature = JSON.stringify(answers);
    if (signature === lastSaved) {
      saveStatus.textContent = '這次作答已儲存在此瀏覽器。';
      return;
    }
    grade.disabled = true;
    try {
      await root.AIBResearchHistory.save([{
        id: root.crypto.randomUUID(), topic: topic.id, source: 'AIB 研究測驗',
        answered_at: new Date().toISOString(), score: {correct: score, total: questions.length},
        answers: questions.map((question,i) => ({
          question: question.question, selected: answers[i].map(option => question.options[option])
        }))
      }]);
      lastSaved = signature;
      saveStatus.textContent = '這次作答已儲存在此瀏覽器。';
    } catch (error) {
      saveStatus.textContent = '已計分，作答紀錄儲存失敗。'+error.message;
    } finally {
      grade.disabled = false;
    }
  };
  el.querySelector('[data-reset]').onclick = () => {
    editing = true;
    for (const input of el.querySelectorAll('input')) input.checked = false;
    lastSaved = '';
    clearFeedback();
  };
  return restore;
}
function flow(items){const h=items.length*62;return '<svg class="flow" viewBox="0 0 400 '+h+'" role="img" aria-label="研究架構">'+items.map((t,i)=>'<rect x="35" y="'+(i*62+3)+'" width="330" height="43" rx="7" fill="'+(i===0?'#2563eb':'#eaf2ff')+'" stroke="#2563eb"/><text x="200" y="'+(i*62+29)+'" text-anchor="middle" style="fill:'+(i===0?'white':'#173c69')+';font-weight:600">'+esc(t)+'</text>'+(i===items.length-1?'':'<path d="M200 '+(i*62+46)+'v14 m-4 -5 4 5 4 -5" stroke="#64748b" fill="none"/>')).join('')+'</svg>'}

function mount() {
  const topics = [...root.AIBResearchPart1,...root.AIBResearchPart2];
  const app = document.getElementById('research-content');
  const path = 'research-aib-20261212.html';
  const [target, attemptId] = location.hash.slice(1).split('~',2);
  const history = root.AIBResearchHistory;
  const readRecords = () => {
    try {
      return history?.read?.(root.localStorage)?.records;
    } catch {
      // The history page reports read errors while lessons and quizzes remain usable.
      return undefined;
    }
  };
  const records = readRecords() ?? [];
  const pickRecord = (saved,topic) => history?.findRecord?.(saved,topic.id,
    target==='quiz-'+topic.id ? attemptId : undefined);
  const requested = new URLSearchParams(location.search).get('topic');
  const topicId = topics.find(topic=>topic.id===requested)?.id;
  const current = topicId ? topics.filter(t=>t.id===topicId) : topics;
  document.getElementById('topic-nav').innerHTML = topics.map(t=>'<a href="'+path+'#'+t.id+'">'+esc(t.title)+'</a>').join('');
  if (topicId) document.title = current[0].title+'｜AIB 研究教材';
  app.innerHTML = current.map(t=>{
    const labs = t.labs.map(id=>'<div class="lab" data-lab="'+id+'"></div>').join('');
    return '<section id="'+t.id+'"><div class="eyebrow">'+t.course+' · AIB '+esc(t.skill)+'</div>'+
      '<h2>'+esc(t.title)+'</h2><h3>研究問題與歷程</h3><p>'+esc(t.question)+'</p>'+
      (t.followups||[]).map(q=>'<p>追問：'+esc(q)+'</p>').join('')+
      '<p>'+esc(t.summary)+'</p>'+flow(t.flow)+'<div class="formula">'+esc(t.formula)+'</div>'+
      '<nav class="topic-links" aria-label="'+esc(t.title)+'教材導覽"><a href="#study-'+t.id+'">完整教學</a>'+
      '<a href="#labs-'+t.id+'">互動實驗</a><a href="#quiz-'+t.id+'">英文練習</a></nav>'+
      '<details class="topic-review"><summary>核心概念提要</summary>'+
      t.sections.map(([heading,text])=>'<h4>'+esc(heading)+'</h4><p>'+esc(text)+'</p>').join('')+'</details>'+
      '<div id="study-'+t.id+'" class="topic-study"></div>'+
      '<h3 id="labs-'+t.id+'">互動研究實驗室</h3>'+labs+
      '<h3>英文練習與中文解析（非官方原題）</h3><div class="quiz" data-quiz="'+t.id+'"></div>'+
      '<h3>參考來源與延伸閱讀</h3><ul>'+t.references.map(url=>
        '<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(url)+'</a></li>'
      ).join('')+'</ul><p><a href="../lessons/strategist/lesson.html?id='+t.course+'">返回 '+t.course+
      ' 正式課程</a> · <a href="../index.html#research">返回研究中心</a></p></section>';
  }).join('');
  const updateQuizzes = current.map(topic=>{
    const section = document.getElementById(topic.id);
    const template = document.getElementById('source-'+topic.id);
    const study = section.querySelector('.topic-study');
    study.append(template.content.cloneNode(true));
    for (const link of study.querySelectorAll('a[href^="#lab-"]')) {
      const hasLab = topic.labs.includes(link.hash.slice(5));
      if (hasLab) continue;
      const targetTopic = topics.find(candidate=>candidate.labs.includes(link.hash.slice(5)));
      link.href = path+'?topic='+targetTopic.id+link.hash;
    }
    for (const el of section.querySelectorAll('[data-lab]')) mountLab(el,el.dataset.lab);
    const restore = mountQuiz(section.querySelector('[data-quiz]'),topic,pickRecord(records,topic));
    return saved=>restore(pickRecord(saved,topic));
  });
  root.addEventListener('storage',event=>{
    if (event.key!==history?.KEY && event.key!==null) return;
    const saved = readRecords();
    if (saved) updateQuizzes.forEach(update=>update(saved));
  });
  const anchor = /^[a-z0-9-]+$/.test(target) ? document.getElementById(target) : null;
  if (anchor) anchor.scrollIntoView();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);else mount();
})(globalThis);
