(function (root) {
  'use strict';
  const sum = a => a.reduce((x,y)=>x+y,0);
  function describe(a, sample=false) {
    const n=a.length, mean=sum(a)/n, d=a.map(x=>x-mean), ss=sum(d.map(v=>v*v));
    const variance=ss/(n-Number(sample));
    return {n,mean,d,ss,variance,sd:Math.sqrt(variance)};
  }
  function box(a) {
    const sorted=[...a].sort((a,b)=>a-b);
    const quantile=p=>{
      const pos=(a.length-1)*p, i=Math.floor(pos);
      return sorted[i]+(pos-i)*(sorted[Math.ceil(pos)]-sorted[i]);
    };
    const q1=quantile(.25),q2=quantile(.5),q3=quantile(.75),iqr=q3-q1;
    const lo=q1-1.5*iqr,hi=q3+1.5*iqr;
    const inside=sorted.filter(x=>x>=lo&&x<=hi);
    return {q1,q2,q3,iqr,lo,hi,min:inside[0],max:inside.at(-1),out:sorted.filter(x=>x<lo||x>hi)};
  }
  function linear(x,y) {
    const a=describe(x),b=describe(y),xy=sum(a.d.map((v,i)=>v*b.d[i]));
    const denom=Math.sqrt(a.ss*b.ss);
    // A symmetric curve can leave floating-point residue around zero.
    const r=denom===0?null:Math.abs(xy)<1e-14*denom?0:Math.max(-1,Math.min(1,xy/denom));
    const slope=a.ss?xy/a.ss:null;
    return {r,slope,predict:v=>b.mean+slope*(v-a.mean)};
  }
  function lift(t,c,n=5000) {
    return {points:100*(t-c)/n,relative:c===0?null:100*(t-c)/c,extra:t-c};
  }
  const rows=[
    ['T001','A','UNIQLO',1000],['T002','A','MUJI',2000],['T003','B','UNIQLO',500],
    ['T004','C','MUJI',3000],['T005','C','MUJI',1500],['T006','C','UNIQLO',1000]
  ];
  function group(grain) {
    const keys=[[0,1,2],[1],[2],[1,2]][grain], totals=new Map();
    for(const row of rows) {
      const k=keys.map(i=>row[i]).join(' · ');
      totals.set(k,(totals.get(k)||0)+row[3]);
    }
    return [...totals];
  }
  function timeClass(day,available,days) {
    if(day>=0) return day<30?'label':'later';
    if(day< -days) return 'early';
    return available<0?'feature':'late';
  }
  function offers(cost,margin) {
    return [[85,80],[65,35],[30,15],[10,8]].map(([a,b],i)=>
      ({id:'ABCD'[i],a,b,d:a-b,net:(a-b)*margin/100-cost})).sort((x,y)=>y.net-x.net);
  }
  if(typeof module==='object'&&module.exports){
    module.exports={describe,box,linear,lift,group,timeClass,offers};return;
  }
  const $=id=>document.getElementById(id);
  const value=id=>Number($(id).value);
  const index=id=>$(id).selectedIndex;
  const fmt=(v,digits=2)=>v.toLocaleString('zh-TW',{maximumFractionDigits:digits});
  const signed=x=>(x>0?'+':'')+fmt(x);
  const blue='#2365bd',teal='#008578',rust='#b75613';
  const svg=(title,body,h=208)=>`<svg class="plot" role="img" aria-label="${title}" viewBox="0 0 500 ${h}">${body}</svg>`;
  const line=(x,y,x2,y2,color='#bdcde3',dash='')=>`<line x1="${x}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.7" stroke-dasharray="${dash||'none'}"/>`;
  const rect=(x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}"/>`;
  const dot=(x,y,fill,r=5)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const label=(x,y,s,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${s}</text>`;
  const curve=(coords,color)=>`<polyline points="${coords.map(p=>p.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="3" stroke-linejoin="round"/>`;
  const metrics=obj=>'<div class="metrics">'+Object.entries(obj).map(([key,v])=>`<div><small>${key}</small><b>${v}</b></div>`).join('')+'</div>';
  const table=(heads,values)=>'<div class="table"><table><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+
    values.map(row=>'<tr>'+row.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  function lab(id,draw) {
    function refresh() {
      for(const range of $(id).querySelectorAll('input[type=range]')) $(range.id+'-v').textContent=fmt(+range.value);
      $(id.substring(4)+'-out').innerHTML=draw();
    }
    $(id).addEventListener('input',refresh);
    refresh();
  }
  lab('lab-grain',()=>{
    const i=index('grain'), groups=group(i), total=sum(groups.map(t=>t[1]));
    return metrics({'列數':groups.length,'總額':fmt(total),'平均每列':fmt(total/groups.length)})+
      table([['交易 · 會員 · 櫃位','會員','櫃位','會員 · 櫃位'][i],'金額（元）'],groups.map(([k,v])=>[k,fmt(v)]))+
      '<p class="answer">'+['一次結帳算一列。','消費頻繁的會員仍只算一次。','合計各品牌營收，無法由加總還原個人偏好。','C 在 MUJI 消費 3,000＋1,500＝4,500 元，合併成一列。'][i]+'</p>';
  });
  lab('lab-join',()=>{
    const n=value('coupons'), agg=$('preaggregate').checked;
    const joined=agg?[['A',2,n,'3,000']]:[1000,2000].flatMap((v,i)=>
      Array.from({length:n},(_,j)=>['A','T00'+(i+1),'C0'+(j+1),fmt(v)]));
    return metrics({'結果列數':joined.length,'加總營收':fmt(agg?3000:3000*n),'正確營收':'3,000'})+
      table(agg?['會員','交易數','券數','金額']:['會員','交易','券','金額'],joined)+
      '<p class="answer">'+(agg?'會員層級對齊後，一位會員只出現一次。':
        n===1?'目前只有一張券，加總恰巧正確。再加一張試試。':`2 × ${n}＝${2*n} 列。每筆交易被重複加總 ${n} 次。`)+'</p>';
  });
  lab('lab-time',()=>{
    const days=value('window-days'), cut=Date.UTC(2026,3,1);
    const day=(m,d)=>(Date.UTC(2026,m-1,d)-cut)/86400000;
    const [at,available]=[[day(2,12),day(2,12)],[-1,1],[17,17],[0,0],[30,30]][index('event')];
    const cls=timeClass(at,available,days);
    const start=new Date(cut-days*86400000);
    const stamp=(start.getUTCMonth()+1)+'/'+start.getUTCDate();
    const messages={
      feature:'在觀察窗內且預測前已可取得，可以納入 X。',
      late:'事件發生在觀察窗，但 4/2 才可用。回放 4/1 的預測不可補進 X。',
      label:'落在目標窗，只能用於判定 Y。即使恰好在 4/1 零時，也不能放進 X。',
      early:'早於觀察窗，這次不計。試著改用較長的觀察窗。',
      later:'5/1 是目標窗右端點，不含在這次 30 天的 Y 中。'
    };
    const x=at<0?308+at*260/days:308+at*148/30;
    const px=Math.min(475,Math.max(18,x));
    const graphic=rect(48,43,260,43,'#c7dfff')+rect(308,43,148,43,'#b5ece0')+
      line(308,30,308,100,blue)+label(178,70,'X　觀察 '+days+' 天')+label(382,70,'Y　30 天')+
      label(48,111,stamp)+label(308,111,'4/1')+label(456,111,'5/1')+
      line(px,25,px,42,rust)+dot(px,37,rust)+label(px,18,cls==='early'?'← 窗外':'事件',px<42?'start':px>440?'end':'middle');
    return svg('觀察窗從 '+stamp+' 至 4/1 前，目標窗 4/1 至 5/1 前，分段示意不等比例',graphic,123)+
      '<p class="sub">2026 年，分段示意，非等比例。橘點為事件發生時間。</p><p class="answer">'+messages[cls]+'</p>';
  });
  lab('lab-offer',()=>{
    const data=offers(value('cost'),value('margin')), best=data[0];
    const answer=best.net<=0?'沒有正淨效益的選項，可以不發。':'優先選 '+best.id+'，預期多得 '+fmt(best.net)+' 元。';
    return table(['會員','不發流失率','發券流失率','降低百分點','淨效益（元）'],
      [...data].sort((a,b)=>a.id.localeCompare(b.id)).map(t=>[t.id,t.a+'%',t.b+'%',t.d,signed(t.net)]))+
      '<p class="answer">'+answer+'</p>';
  });
  lab('lab-center',()=>{
    const a=[100,200,200,300,value('vip')],{mean}=describe(a), total=sum(a);
    return metrics({'平均數':fmt(mean),'中位數':fmt(box(a).q2),'眾數':200,'E 營收占比':fmt(100*a[4]/total)+'%'})+
      svg('A 至 E 五位會員的消費，單位為元',a.map((v,i)=>label(20,26+32*i,'ABCDE'[i])+rect(40,11+32*i,326*v/a[4],19,i===4?teal:blue)+label(476,26+32*i,fmt(v),'end')).join(''),165)+
      `<p class="answer">低於平均的會員有 ${a.filter(v=>v<mean).length} 位。E 的金額上升只拉動平均數，中央名次與最常見金額未變。</p>`;
  });
  lab('lab-variance',()=>{
    const values=[[90,95,100,105,110],[20,40,100,160,180]], sample=index('population')===1;
    const active=index('counter'), a=values[active],s=describe(a,sample);
    let g=[0,50,100,150,200].map(v=>line(49,182-v*.78,460,182-v*.78)+label(41,187-v*.78,v,'end')).join('');
    g+=a.map((_,i)=>label(56+i*98,204,'週'+'一二三四五'[i])).join('');
    values.forEach((arr,j)=>{
      const color=[blue,teal][j], points=arr.map((v,i)=>[56+i*98,182-v*.78]);
      g+=curve(points,color)+points.map(([x,y])=>j===0?dot(x,y,color,6):rect(x-3.5,y-3.5,7,7,color)).join('');
    });
    return svg('週一至週五，藍色圓點 A 與綠色方點 B 的每日營收',g,214)+
      '<p class="sub">藍色圓點 A　／　綠色方點 B　·　兩線在週三重合</p>'+
      table(['營收','離差','平方離差'],a.map((v,i)=>[v,s.d[i],fmt(s.d[i]**2)]).concat([['合計',sum(s.d),fmt(s.ss)]]))+
      metrics({'平均':s.mean,'分母':s.n-Number(sample),'變異數':fmt(s.variance),'標準差':fmt(s.sd)})+
      `<p class="answer">${sample?'樣本估計':'母體描述'}：${fmt(s.ss)} ÷ ${s.n-Number(sample)}＝${fmt(s.variance)}，開平方根後為 ${fmt(s.sd)}。</p>`;
  });
  lab('lab-shape',()=>{
    const type=index('shape'),band=value('band');
    $('band-label').hidden=type!==0;
    $('band-label').style.display=type===0?'block':'none';
    if(type===0) {
      const x=z=>250+z*68, y=z=>168-145*Math.exp(-z*z/2);
      const pts=Array.from({length:137},(_,i)=>(i-68)/20);
      const coords=zs=>zs.map(z=>[x(z),y(z)]);
      const shade=coords(pts.filter(z=>Math.abs(z)<=band));
      const graph=`<polygon fill="#97ddce" points="${x(-band)},168 ${shade.map(p=>p.join(',')).join(' ')} ${x(band)},168"/>`+
        curve(coords(pts),blue)+line(15,168,485,168)+line(250,20,250,168,blue,'4 4')+
        [-3,-2,-1,0,1,2,3].map(z=>label(x(z),192,z===0?'μ':signed(z)+'σ')).join('');
      return svg('常態機率密度，著色區表示平均數加減 '+band+' 個標準差',graph)+
        '<p class="answer">在 '+fmt(10000-band*1000)+' 到 '+fmt(10000+band*1000)+' 人之間，理論比例約 '+[0,68.27,95.45,99.73][band]+'%。陰影面積表示機率。</p>';
    }
    const right=type===1,counts=right?[65,95,78,50,35,23,15,10,7,5,3,2]:[1,2,4,7,12,20,35,65,95,80];
    const w=458/counts.length;
    const bars=counts.map((v,i)=>{
      const x=21+w*i;
      return rect(x+2,165-1.4*v,w-4,1.4*v,right?blue:teal)+label(x+w/2,155-1.4*v,v)+label(x+w/2,188,i+1);
    }).join('');
    return svg(right?'會員消費右偏分布，柱高為人數':'考試分數左偏分布，柱高為人數',bars+line(18,165,483,165))+
      '<p class="sub">橫軸每格 '+(right?'100 元（第 12 格為 1,200 元）':'10 分（第 10 格為 100 分）')+'，柱上為人數。</p>'+
      '<p class="answer">'+(right?'少數高消費者形成右尾，平均值往高金額移動。':'少數低分者形成左尾，平均值往低分移動。')+'</p>';
  });
  lab('lab-iqr',()=>{
    const last=value('last'),a=[100,200,300,400,500,600,700,800,last],b=box(a);
    const x=v=>24+(v+300)*452/(Math.max(last,1550)+300);
    const g=line(x(b.min),69,x(b.max),69,blue)+
      rect(x(b.q1),43,x(b.q3)-x(b.q1),52,'#9fdfd4')+
      [b.min,b.q2,b.max].map(v=>line(x(v),43,x(v),95,blue)).join('')+
      [b.lo,b.hi].map(v=>line(x(v),28,x(v),108,rust,'4 4')+label(x(v),20,v)).join('')+
      b.out.map(v=>dot(x(v),69,rust,6)).join('')+
      label(x(b.min),126,b.min)+label(x(b.max),126,b.max)+
      (b.out.length?label(x(last),126,last):'');
    return metrics({'Q1 / Q2 / Q3':[b.q1,b.q2,b.q3].join(' / '),'IQR':b.iqr,'下界 / 上界':b.lo+' / '+fmt(b.hi),'下鬚 / 上鬚':b.min+' / '+fmt(b.max)})+
      svg('箱型圖，虛線為界線，箱內直線為中位數，上鬚為 '+b.max,g,140)+
      '<p class="answer">'+(b.out.length?fmt(last)+' 元超過上界。橘色離群點需查核，藍色上鬚仍停在 800。':'最後一筆在界線內，上鬚跟著這筆實際金額移動。')+'</p>';
  });
  lab('lab-r',()=>{
    const sets=[
      [[100,200,300,400,500],[1000,2000,3000,4000,5000],'人流','營收','人流每增加 100，營收就增加 1,000。'],
      [[5,10,15,20,25],[100,90,80,70,60],'等待分鐘','滿意度','等待每多 5 分鐘，滿意度就減少 10。'],
      [[-3,-2,-1,0,1,2,3],[9,4,1,0,1,4,9],'X','X²','左右兩邊抵銷，Y 卻完全由 X 決定。'],
      [[0,1,2,3,4,5,6],[5,10,15,20,15,10,5],'每週推播次數','購買率 %','3 次的購買率最高。水平直線無法表達先升後降的趨勢。'],
      [[0,1,2,3,4,5,6],[10,10,10,10,10,10,10],'每週推播次數','購買率 %','所有 Y 都是 10%，標準差為 0，分母為零。']
    ];
    const [xs,ys,xTitle,yTitle,msg]=sets[index('relation')],fit=linear(xs,ys);
    const x=v=>72+390*(v-xs[0])/(xs.at(-1)-xs[0]),y=v=>180-147*v/Math.max(...ys);
    const points=xs.map((v,i)=>[x(v),y(ys[i])]);
    let g=line(61,180,480,180)+line(61,22,61,180)+
      [...new Set(ys)].map(v=>label(52,y(v)+4,v,'end')+line(61,y(v),479,y(v),'#cbdcec','3 5')).join('');
    if($('fit').checked)g+=line(x(xs[0]),y(fit.predict(xs[0])),x(xs.at(-1)),y(fit.predict(xs.at(-1))),rust,'7 4');
    g+=points.map(([a,b],i)=>dot(a,b,blue,6)+label(a,202,xs[i])).join('');
    return svg(xTitle+'與'+yTitle+'的散佈圖',g,212)+
      '<p class="sub">橫軸 '+xTitle+'　／　縱軸 '+yTitle+'　·　藍點為觀測值'+($('fit').checked?'，橘色虛線為線性擬合':'')+'</p>'+
      '<p class="answer">Pearson r＝'+(fit.r===null?'未定義':fmt(fit.r))+'。'+msg+'</p>';
  });
  lab('lab-ab',()=>{
    const t=value('treat'),c=value('control'),l=lift(t,c);
    const g=rect(128,3,244,34,'#dfebff')+label(250,25,'10,000 人隨機分派')+
      line(250,37,250,48)+line(119,48,381,48)+line(119,48,119,61)+line(381,48,381,61)+
      [[t,'發券',blue],[c,'對照',teal]].map(([n,title,color],i)=>{
        const x=10+i*260;
        return label(x+110,80,title+'組 5,000 人')+rect(x,93,220,18,'#dbe6f3')+rect(x,93,220*n/5000,18,color)+label(x+110,137,fmt(n)+' 人購買（'+fmt(n/50)+'%）');
      }).join('');
    return svg('實驗與對照各 5,000 人，發券組購買 '+t+' 人，對照組 '+c+' 人',g,150)+
      metrics({'購買率差':signed(l.points)+' 個百分點','相對提升':l.relative===null?'未定義':signed(l.relative)+'%','估計增量':signed(l.extra)+' 人'})+
      '<p class="answer">'+(c===0?'對照購買率為零，無法計算相對提升。':'')+(l.extra>0?'購買率差為正，仍要評估不確定性與活動成本。':l.extra===0?'這次兩組的觀測購買率一致，未證明真實效果恰為零。':'此樣本的發券組購買率較低，先調查原因再擴大。')+'</p>';
  });

  // Research practice is isolated from scored core lessons and public exports.
  const letters='ABCDE';
  function practice(id,original) {
    const form=$(id), key='aihub.research.c03.'+id+'.v1';
    const empty=()=>({answers:{},flags:{},combination:false,submitted:false});
    let state=empty(),saved=true;
    try {
      const obj=JSON.parse(sessionStorage.getItem(key));
      if(obj && obj.answers && obj.flags) {
        state.combination=id==='data' && obj.combination===true;
        original.forEach((q,i)=>{
          const item=state.combination && i===9?root.C03Quiz.combination:q;
          const answer=obj.answers[i];
          if(typeof answer==='string' && answer===letters.slice(0,item.choices.length).split('').filter(ch=>answer.includes(ch)).join('')){
            state.answers[i]=answer;
          }
          state.flags[i]=obj.flags[i]===true;
        });
        if(typeof obj.submittedAt==='string'&&Number.isFinite(Date.parse(obj.submittedAt)))state.submittedAt=new Date(obj.submittedAt).toISOString();
        state.submitted=obj.submitted===true && original.every((q,i)=>
          state.answers[i]?.length===(state.combination && i===9?1:q.key.length));
      }
    } catch {saved=false}
    const questions=()=>original.map((q,i)=>id==='data'&&i===9&&state.combination?root.C03Quiz.combination:q);
    const selection=i=>state.answers[i]||'';
    const valid=(q,i)=>selection(i).length===q.key.length;
    function persist() {
      try {sessionStorage.setItem(key,JSON.stringify(state))} catch {saved=false}
      if(!saved)form.querySelector('.storage').textContent='此瀏覽器無法暫存，重新整理後作答將消失。';
    }
    function downloadAttempt(qs){
      const section=id==='data'?'C03-01':'C03-02';
      const answers=qs.map((q,i)=>({
        id:'q'+(i+1),topic_id:q.topic,question:q.text,
        options:Object.fromEntries(q.choices.map((c,j)=>[letters[j],c.label])),
        selected:[...selection(i)],correct:[...q.key],is_correct:selection(i)===q.key,unsure:!!state.flags[i],
        explanation:q.choices.map((c,j)=>letters[j]+' · '+c.feedback).join('\n')
      }));
      const correct=answers.filter(a=>a.is_correct).length,total=answers.length;
      const payload={format:'ai-learning-chat-quiz',schema_version:1,course_id:'C03',section_id:section,
        quiz_id:section+'-research',title:id==='data'?'資料與分析目標':'統計基礎與分布',
        submitted_at:state.submittedAt,demo:false,score:{correct,total,percentage:Math.round(1000*correct/total)/10},
        answers,review_question_ids:answers.filter(a=>!a.is_correct||a.unsure).map(a=>a.id)};
      const link=document.createElement('a');
      link.href=URL.createObjectURL(new Blob([JSON.stringify(payload)],{type:'application/json'}));
      link.download='ai-learning-chat-quiz-'+section+'-'+state.submittedAt.replace(/[:.]/g,'-')+'.json';
      document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000);
    }
    function render() {
      const qs=questions(), done=state.submitted;
      const locked=done?' disabled':'';
      const questionHTML=qs.map((q,i)=>{
        const got=selection(i), ok=got===q.key, num=i+1, multi=q.key.length>1;
        const mode=id==='data'&&i===9?`<label>第 10 題形式　<select name="mode"${locked}><option>原題 · 複選</option><option ${state.combination?'selected':''}>對話版 · 組合單選</option></select></label><small>切換時只清除本題選項。</small>`:'';
        const opts=q.choices.map(({label},j)=>{
          const ch=letters[j], selected=got.includes(ch);
          const cls=done?(q.key.includes(ch)?'correct':selected?'wrong':''):'';
          return `<label class="${cls}"><input name="q${i}" type="${multi?'checkbox':'radio'}" value="${ch}"${selected?' checked':''}${locked}><strong>${ch}</strong><span>${label}</span></label>`;
        }).join('');
        const feedback=done?`<div class="explain">
          <strong class="${ok?'answer':'warn'}">${ok?'答對':'答錯'} · 你的選擇 ${got} · 正解 ${q.key}</strong>
          ${q.choices.map(({feedback},j)=>`<p><b>${letters[j]}${q.key.includes(letters[j])?' ✓':''}</b>　${feedback}</p>`).join('')}
          <a href="#${q.topic}">回看本題觀念 ↑</a>　<a href="#${id}-score">返回成績</a></div>`:'';
        return `<div id="${id}-q${num}">${mode}<fieldset>
          <legend><small>Q${num}　${multi?'複選，選兩項':'單選'}</small>${q.text}</legend>
          ${done?'':'<details><summary>提示</summary>'+q.hint+'</details>'}
          ${opts}<label class="flag"><input type="checkbox" name="f${i}"${state.flags[i]?' checked':''}${locked}>沒把握，列入複習</label>
          <div class="warn" role="alert"></div>${feedback}
        </fieldset></div>`;
      }).join('');
      form.innerHTML=`<p class="sub storage">選項與信心標記僅在此分頁暫存，不計入正式課程，也不隨研究摘要匯出。</p>
        <div class="feedback" id="${id}-score" tabindex="-1" role="status"></div>
        ${questionHTML}
        <div class="qstatus"><button class="primary" type="submit">${done?'重新作答本節':'送出本節並看解析'}</button>
        <strong class="count" aria-live="polite"></strong>${done?'<a href="#'+id+'-score">返回成績 ↑</a>':''}</div>`;
      if(done) {
        let correct=0,confident=0,review=[];
        qs.forEach((q,i)=>{
          const ok=selection(i)===q.key;
          if(ok)correct++;
          if(ok&&!state.flags[i])confident++;
          else review.push(`<a href="#${id}-q${i+1}">Q${i+1} · ${ok?'答對但沒把握':'答錯'}</a>`);
        });
        $(id+'-score').innerHTML=`<h4>答對 ${correct} / ${qs.length} 題（${fmt(100*correct/qs.length,1)}%）</h4>
          <p>有把握且答對 ${confident} 題。每題下方可查看各選項解析。</p>${review.join('')||'全數答對，沒有標記複習題。'}`;
        const res=$(id+'-score');
        if(state.submittedAt){
          const save=document.createElement('button');
          save.type='button';save.textContent='下載作答 JSON';
          save.onclick=()=>downloadAttempt(qs);
          const link=document.createElement('a');
          link.href='../index.html#progress';link.textContent='前往學習紀錄匯入';
          const tools=document.createElement('div');tools.className='qstatus';tools.append(save,link);res.append(tools);
        }else{
          res.insertAdjacentHTML('beforeend','<p>此筆舊版暫存沒有交卷時間，無法產生含時間的作答紀錄。</p>');
        }
      }
      update();
    }
    function update(){
      const qs=questions();
      form.querySelector('.count').textContent='已作答 '+qs.filter(valid).length+' / '+qs.length;
      persist();
    }
    function focusAt(el){el.focus({preventScroll:true});el.scrollIntoView({block:'center'})}
    form.onchange=e=>{
      const el=e.target;
      if(state.submitted)return;
      if(el.name==='mode'){
        state.combination=el.selectedIndex===1;
        delete state.answers[9];render();focusAt(form.elements.mode);return;
      }
      const i=+el.name.slice(1);
      if(el.name.startsWith('f'))state.flags[i]=el.checked;
      else {
        state.answers[i]=Array.from(form.querySelectorAll('[name="q'+i+'"]:checked'),node=>node.value).join('');
        el.closest('fieldset').querySelector('[role=alert]').textContent=selection(i).length>questions()[i].key.length?'此題只選兩項，請取消多餘選項。':'';
      }
      update();
    };
    form.onsubmit=e=>{
      e.preventDefault();
      if(state.submitted){
        state=empty();render();$(id+'-q1').scrollIntoView();form.querySelector('input').focus({preventScroll:true});return;
      }
      const qs=questions(), i=qs.findIndex((q,i)=>!valid(q,i));
      if(i>=0){
        const field=$(id+'-q'+(i+1));
        field.querySelector('[role=alert]').textContent='請選取 '+qs[i].key.length+' 個選項再送出。';
        focusAt(field.querySelector('input'));return;
      }
      state.submittedAt=new Date().toISOString();state.submitted=true;render();focusAt($(id+'-score'));
    };
    render();
  }
  practice('data',root.C03Quiz.data);
  practice('stats',root.C03Quiz.stats);
  const topic=new URLSearchParams(location.search).get('topic');
  if(!location.hash && topic && $(topic)?.matches('section.block')) location.hash=topic;
})(globalThis);
