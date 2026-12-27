(function(root){
  'use strict';
  const $=id=>document.getElementById(id);
  const fmt=(v,digits)=>v.toLocaleString('zh-TW',{maximumFractionDigits:digits});
  // Research practice is isolated from scored core lessons and public exports.
  const letters='ABCDE';
  function practice(id,original,{section,title,quizId=section+'-research',allowSave=false}) {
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
    function attempt(qs){
      const answers=qs.map((q,i)=>({
        id:'q'+(i+1),topic_id:q.topic,question:q.text+(q.context?' '+q.context:''),
        options:Object.fromEntries(q.choices.map((c,j)=>[letters[j],c.label])),
        selected:[...selection(i)],correct:[...q.key],is_correct:selection(i)===q.key,unsure:!!state.flags[i],
        explanation:q.explanation||q.choices.map((c,j)=>letters[j]+' · '+c.feedback).join('\n')
      }));
      const correct=answers.filter(a=>a.is_correct).length,total=answers.length;
      return {format:'ai-learning-chat-quiz',schema_version:1,course_id:'C03',section_id:section,
        quiz_id:quizId,title,
        submitted_at:state.submittedAt,demo:false,score:{correct,total,percentage:Math.round(1000*correct/total)/10},
        answers,review_question_ids:answers.filter(a=>!a.is_correct||a.unsure).map(a=>a.id)};
    }
    function downloadAttempt(payload){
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
          ${q.explanation?'<p>' + q.explanation + '</p>':q.choices.map(({feedback},j)=>`<p><b>${letters[j]}${q.key.includes(letters[j])?' ✓':''}</b>　${feedback}</p>`).join('')}
          <a href="#${q.anchor||q.topic}">回看本題觀念 ↑</a>　<a href="#${id}-score">返回成績</a></div>`:'';
        return `<div id="${id}-q${num}">${mode}<fieldset>
          <legend><small>Q${num}　${multi?'複選，選兩項':'單選'}</small>${q.text}</legend>
          ${q.tableId?$(q.tableId).innerHTML:''}
          ${done?'':'<details><summary>提示</summary>'+q.hint+'</details>'}
          ${opts}<label class="flag"><input type="checkbox" name="f${i}"${state.flags[i]?' checked':''}${locked}>沒把握，列入複習</label>
          <div class="warn" role="alert"></div>${feedback}
        </fieldset></div>`;
      }).join('');
      form.innerHTML=`<p class="sub storage">作答草稿只在此分頁暫存。研究練習不計入正式課程，個人答案不隨研究摘要匯出。</p>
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
          <p>有把握且答對 ${confident} 題。每題下方可查看正解與解析。</p>${review.join('')||'全數答對，沒有標記複習題。'}`;
        const res=$(id+'-score');
        if(state.submittedAt){
          const save=document.createElement('button');
          save.type='button';save.textContent='下載作答 JSON';
          const record=attempt(qs);
          save.onclick=()=>downloadAttempt(record);
          const link=document.createElement('a');
          link.href='../index.html#progress';link.textContent='前往學習紀錄匯入';
          const tools=document.createElement('div');tools.className='qstatus';
          if(allowSave&&root.ChatQuiz&&root.HUB_DATA){
            const add=document.createElement('button'),status=document.createElement('span');
            add.type='button';add.className='primary';add.textContent='存入學習紀錄';
            status.setAttribute('role','status');
            add.onclick=()=>{
              try{
                const result=root.ChatQuiz.importRecords(localStorage,[record],root.HUB_DATA.courses.map(c=>c.id));
                status.textContent=result.added.length?'已存入這個瀏覽器。錯題與沒把握的題目可在「錯題與複習」查看。':'已保留同一筆作答，沒有重複計分。';
                add.disabled=true;
              }catch(error){status.textContent=error.message+' 可先下載作答 JSON。'}
            };
            link.textContent='查看學習紀錄';
            const reviewLink=document.createElement('a');
            reviewLink.href='../index.html#review';reviewLink.textContent='錯題與複習';
            tools.append(add,save,link,reviewLink,status);
          }else tools.append(save,link);
          res.append(tools);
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
  root.C03Practice=practice;
})(globalThis);
