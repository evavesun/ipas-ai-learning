(function(root){
  'use strict';
  const sum=values=>values.reduce((a,b)=>a+b,0);
  function reconcile(count,grouped,equal){
    const bills=equal?[500,500]:[1000,2000],paid=sum(bills);
    const pairs=bills.flatMap((v,i)=>Array.from({length:count},(_,j)=>['T0'+(i+1),'ABCDE'[j],v]));
    const rows=grouped?[[bills.length,count,paid]]:pairs;
    const total=sum(rows.map(row=>row[2]));
    return {rows,total,paid,excess:total-paid,percent:Math.round(100*(total-paid)/paid)};
  }
  function audience(fillZero,arrived){
    const cases=[['A',10,'已開啟'],['B',0,'完整追蹤'],['C',null,'未安裝'],['D',null,'SDK 異常'],
      ['E',arrived?4:null,arrived?'已補齊':'資料延遲'],['F',null,'未同意追蹤']];
    return cases.map(([id,n,cause])=>({id,n,cause,chosen:n===0||(n===null&&fillZero)}));
  }
  function impute(vip){
    const data=[100,200,300,400,vip].sort((a,b)=>a-b);
    return {mean:sum(data)/data.length,median:data[2],total:sum(data)};
  }
  function ages(crm,app,proof){
    const entered=[crm,app].filter(v=>v!=='');
    const valid=entered.filter(v=>Number.isInteger(+v)&&+v>=0&&+v<=120).length;
    const accurate=proof?entered.filter(v=>+v===35).length:null;
    return {filled:entered.length,valid,consistent:entered.length<2?null:+crm===+app,accurate};
  }
  function completion(filled,required,goal){
    return {rate:required?100*filled/required:null,missing:required-filled,
      gap:required?Math.max(0,Math.ceil(required*goal/100)-filled):null};
  }
  if(typeof module==='object'&&module.exports){
    module.exports={reconcile,audience,impute,ages,completion};return;
  }
  const $=id=>document.getElementById(id);
  const fmt=x=>x.toLocaleString('zh-TW',{maximumFractionDigits:2});
  const cash=x=>fmt(x)+' 元';
  const metrics=entries=>'<div class="metrics">'+entries.map(([label,v,state=''])=>
    '<div class="'+state+'"><small>'+label+'</small><b>'+v+'</b></div>').join('')+'</div>';
  const advice=(warn,msg)=>'<p class="answer'+(warn?' warn':'')+'">'+msg+'</p>';
  function table(headers,rows){
    return '<div class="table"><table><thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+
      '</tr></thead><tbody>'+rows.map(row=>'<tr>'+row.map(cell=>'<td>'+cell+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
  }
  function bars(values,max,goal=null){
    return '<div class="chart-pair">'+values.map(([label,v,color,unit])=>{
      const name=label+' '+fmt(v)+unit+(goal===null?'':'，目標 '+goal+'%');
      return '<div><span>'+label+'</span><b>'+fmt(v)+unit+'</b></div>'+
        '<svg role="img" aria-label="'+name+'" width="100%"><rect width="100%" height="100%" rx="3" fill="#dfe8f4"/>'+
        '<rect width="'+100*v/max+'%" height="100%" rx="3" fill="'+color+'"/>'+
        (goal===null?'':'<line x1="'+goal+'%" x2="'+goal+'%" y1="-2" y2="110%" stroke="#162f50" stroke-width="3"/>')+'</svg>';
    }).join('')+'</div>';
  }
  const blue='#2265bd',green='#00816d',orange='#c56324';
  function lab(name,render){
    const section=$('lab-'+name);
    const draw=()=>{$(name+'-out').innerHTML=render()};
    section.addEventListener('input',draw);
    draw();
  }
  lab('fanout',()=>{
    const n=+$('vouchers').value,grouped=$('join-mode').value==='grouped',equal=$('equal').checked;
    const r=reconcile(n,grouped,equal);
    $('vouchers-n').textContent=n;
    $('join-rows').innerHTML=table(grouped?['訂單數','領券數','金額（元）']:['訂單','領券','金額（元）'],
      r.rows.map(([a,b,c])=>[a,b,fmt(c)]));
    const verdict=grouped?'兩表各自彙總成一列後再合併，調整券數不會改變消費額。':
      n===1?'只有一張券時加總恰巧正確。增加一張券，再看交易金額。':
      '每筆交易被加總 '+n+' 次，多算 '+cash(r.excess)+'。切換成「兩表先各自按會員彙總」確認差額歸零。';
    return bars([['原始訂單合計',r.paid,green,' 元'],['合併後的報表',r.total,r.excess?orange:blue,' 元']],Math.max(r.paid,r.total))+
      metrics([['合併後列數',r.rows.length+' 列'],['多算金額',cash(r.excess)],['高估比例',r.percent+'%',r.excess?'check':'pass']])+
      advice(!!r.excess,verdict)+(equal?'<p>若按相同金額去重，只剩 500 元。兩筆訂單的 ID 不同，實際合計 1,000 元。</p>':'');
  });
  lab('app',()=>{
    const rows=audience($('app-policy').value==='zero',$('late-arrival').checked);
    const selected=rows.filter(r=>r.chosen),extra=selected.filter(r=>r.n===null).length;
    return table(['會員','開啟次數','資料狀態','名單'],rows.map(r=>[r.id,r.n??'NULL',r.cause,
      r.chosen?(r.n===null?'<strong class="warn">誤納</strong>':'<strong class="answer">納入</strong>'):'排除']))+
      advice(extra>0,'選出 '+selected.length+' 人（'+selected.map(r=>r.id).join('、')+'）。'+
      (extra?'其中 '+extra+' 人缺乏零開啟的證據。':'只有 B 符合已安裝、全程可觀測、零開啟三個條件。'));
  });
  lab('impute',()=>{
    const vip=+$('vip-bill').value,r=impute(vip);
    $('vip-n').textContent=fmt(vip);
    return '<p class="math">已知五筆合計 '+cash(r.total)+'。平均數＝'+fmt(r.total)+' ÷ 5＝'+cash(r.mean)+'。</p>'+
      bars([['平均數填補',r.mean,blue,' 元'],['中位數填補',r.median,green,' 元']],Math.max(r.mean,r.median))+
      advice(false,r.mean===r.median?'兩種填補相同。提高第五筆消費，觀察差距。':
        '兩種估計相差 '+cash(r.mean-r.median)+'。第五筆仍排最後，排序中間的 300 元維持不變。');
  });
  for(const [id,v] of [['ordinary',500],['large',99000]]){
    $(id).onclick=()=>{$('vip-bill').value=v;$('vip-bill').dispatchEvent(new Event('input',{bubbles:true}))};
  }
  lab('quality',()=>{
    const a=$('crm-age').value,b=$('app-age').value,r=ages(a,b,$('age-proof').checked);
    const tally=(key,n,suffix)=>[key,n===null||!r.filled?'待核實':n+' / '+r.filled+' '+suffix,
      n===null||!r.filled?'pending':n===r.filled?'pass':'check'];
    return metrics([['完整性',r.filled+' / 2 已填',r.filled===2?'pass':'check'],
      tally('有效性',r.valid,'合規'),
      ['一致性',r.consistent===null?'資料不足':r.consistent?'一致':'不一致',r.consistent===null?'pending':r.consistent?'pass':'check'],
      tally('準確性',r.accurate,'準確')])+
      advice(false,r.filled<2?'有欄位未填，先查完整性。有效性與準確性只檢查已填的欄位。':
      r.accurate===null?'尚未核對真實年齡。規則可以找出不合理的值，單靠兩邊相同無法證明真實年齡。':
      r.accurate===2?'兩個數值都與已核對的 35 歲相同。':
      r.consistent?'兩邊都記成 '+a+' 歲，數值一致，卻都和真實的 35 歲不同。':
      r.accurate===1?'只有 '+(a==='35'?'CRM':'APP')+' 與實際年齡相符。':'兩個系統都與真實年齡不同。');
  });
  lab('complete',()=>{
    const n=+$('filled').value,goal=parseInt($('goal').value,10),r=completion(n,10000,goal);
    $('filled-n').textContent=fmt(n);
    return bars([['完整率 · 目標線 '+goal+'%',r.rate,r.gap?blue:green,'%']],100,goal)+
      '<p class="math">'+fmt(n)+' ÷ 10,000 × 100%＝'+fmt(r.rate)+'%</p>'+
      advice(!!r.gap,'仍有 '+fmt(r.missing)+' 筆未填。'+(r.gap?'距 '+goal+'% 還差 '+fmt(r.gap)+' 筆。':'已達完整率目標，下一步檢查格式與準確性。'));
  });
  root.C03Practice('quality',root.C03QualityQuiz,{
    section:'C03-03', title:'資料清洗與品質｜百貨情境練習', quizId:'C03-03-retail-quality-v1', allowSave:true
  });
  const topic=new URLSearchParams(location.search).get('topic');
  if(!location.hash&&topic&&$(topic)?.matches('section[data-note]'))location.hash=topic;
})(globalThis);
