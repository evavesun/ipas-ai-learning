// Standalone chat quiz records have their own identity and never replace a formal course exam.
(function(root,factory){
  const api=factory();
  if(typeof module==='object' && module.exports) module.exports=api;
  else root.ChatQuiz=api;
})(globalThis,function(){
  'use strict';
  const KEY='aihub.chat-quiz.v1', FORMAT='ai-learning-chat-quiz', BUNDLE=FORMAT+'-history';
  const MAX_BYTES=3000000;
  const size=text=>new TextEncoder().encode(text).length;
  const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const idOf=r=>[r.course_id,r.section_id,r.quiz_id,r.submitted_at].join('/');
  const weak=a=>!a.is_correct||a.unsure;
  const percent=(right,total)=>total?Math.round(right*1000/total)/10:0;
  const unique=a=>new Set(a).size===a.length;
  function string(v,name,max=5000){
    check(typeof v==='string' && v.trim() && v.length<=max && !/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(v),name+' 缺少內容或格式有誤。');
    return v;
  }
  function code(v,name){
    check(typeof v==='string' && /^[a-zA-Z0-9][a-zA-Z0-9_.-]{0,119}$/.test(v),name+' 格式有誤。');
    return v;
  }
  function instant(value){
    const match=typeof value==='string' && /^(\d{4}-\d\d-\d\d)T(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d{1,3})?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)$/.exec(value);
    check(match && Number.isFinite(Date.parse(value)) && new Date(match[1]).toISOString().slice(0,10)===match[1],'交卷日期無效，請提供含時區的 ISO 時間。');
    return new Date(value).toISOString();
  }
  function question(a,index){
    const prefix='第 '+(index+1)+' 題';
    check(object(a),prefix+' 資料缺漏。');
    const list=Array.isArray(a.options)?a.options.map((opt,i)=>[String.fromCharCode(65+i),opt]):object(a.options)?Object.entries(a.options):[];
    check(list.length>=2 && list.length<=26 && list.every(([k])=>/^[A-Z]$/.test(k)),prefix+' 選項需以 A～Z 標示。');
    const options=Object.fromEntries(list.sort(([a],[b])=>a.localeCompare(b)).map(([k,v])=>[k,string(v,prefix+' 選項 '+k,3000)]));
    function choices(raw){
      const arr=typeof raw==='string'?[raw]:raw;
      check(Array.isArray(arr)&&arr.length>0&&arr.length<=list.length&&unique(arr)&&arr.every(k=>typeof k==='string'&&Object.hasOwn(options,k)),prefix+' 所選答案或正解無效。');
      return [...arr].sort();
    }
    const selected=choices(a.selected),correct=choices(a.correct);
    const is_correct=selected.join('')===correct.join('');
    check(a.is_correct===undefined||a.is_correct===is_correct,prefix+' 的對錯標記和答案不一致。');
    check(a.unsure===undefined||typeof a.unsure==='boolean',prefix+' 信心標記格式有誤。');
    return {
      id:code(a.id,prefix+' ID'),
      ...(a.topic_id==null?{}:{topic_id:string(a.topic_id,prefix+' 主題',160)}),
      question:string(a.question,prefix+' 題幹'),options,selected,correct,is_correct,
      unsure:a.unsure===true,explanation:a.explanation==null||a.explanation===''?'':string(a.explanation,prefix+' 解析',10000)
    };
  }
  function normalize(r,courseIds){
    check(object(r)&&r.format===FORMAT&&r.schema_version===1,'請選擇對話測驗匯出的 ai-learning-chat-quiz v1 JSON。');
    // The first C03 download test used "course" and had no section or title.
    if(r.demo===true && r.course==='C03' && r.quiz_id==='C03-demo' && r.course_id===undefined){
      r={...r,course_id:r.course,section_id:r.section_id??r.course,title:r.title??'對話測驗示範'};
    }
    check(typeof r.course_id==='string'&&courseIds.includes(r.course_id),'找不到作答紀錄對應的課程。');
    const course_id=r.course_id,section_id=code(r.section_id,'章節 ID'),quiz_id=code(r.quiz_id,'測驗 ID');
    check(!/^[A-Z]\d\d(?:-|$)/.test(section_id)||section_id.slice(0,3)===course_id,'課程與章節編號不一致。');
    check(r.demo===undefined||typeof r.demo==='boolean','示範標記格式有誤。');
    const demo=r.demo===true||/(?:^|[-_.])demo(?:[-_.]|$)/i.test(quiz_id);
    check(Array.isArray(r.answers)&&r.answers.length>=1&&r.answers.length<=200,'每份測驗需包含 1 至 200 題作答。');
    const answers=r.answers.map(question);
    check(unique(answers.map(a=>a.id)),'測驗中有重複的題目 ID。');
    const correct=answers.filter(a=>a.is_correct).length,total=answers.length;
    check(object(r.score)&&r.score.correct===correct&&r.score.total===total,'成績與逐題答案不一致，請核對原始檔。');
    const review_question_ids=answers.filter(weak).map(a=>a.id);
    const reviewed=r.reviewed_question_ids===undefined?[]:r.reviewed_question_ids;
    check(Array.isArray(reviewed)&&unique(reviewed)&&reviewed.every(id=>review_question_ids.includes(id)),'已複習題號無效。');
    return {format:FORMAT,schema_version:1,course_id,section_id,quiz_id,title:string(r.title,'測驗名稱',300),demo,
      submitted_at:instant(r.submitted_at),score:{correct,total,percentage:percent(correct,total)},answers,
      review_question_ids,reviewed_question_ids:[...reviewed].sort()};
  }
  function bundle(records){
    check(records.length<=1000,'作答紀錄超過 1,000 筆，請先備份並整理舊紀錄。');
    const result={format:BUNDLE,schema_version:1,records};
    check(size(JSON.stringify(result))<=MAX_BYTES,'合併後的對話測驗超過 3 MB，請先備份並整理舊紀錄。');
    return result;
  }
  function validate(payload,courseIds){
    check(object(payload)&&payload.format===BUNDLE&&payload.schema_version===1&&Array.isArray(payload.records),'作答歷史備份格式有誤。');
    const records=payload.records.map(r=>normalize(r,courseIds));
    check(unique(records.map(idOf)),'作答歷史備份有重複的紀錄。');
    return bundle(records);
  }
  function parse(text,courseIds){
    check(typeof text==='string'&&size(text)<=MAX_BYTES,'單次匯入上限為 3 MB。');
    let raw;
    try{raw=JSON.parse(text.replace(/^\uFEFF/,''))}catch{throw Error('無法解析 JSON，請確認檔案完整。')}
    if(raw?.version===1&&raw.day1)throw Error('這是完整學習備份，請改用「匯入完整備份」。');
    if(raw?.format==='ai-learning-aib-quiz-history')throw Error('請改至「AIB 研究測驗作答紀錄」匯入這份檔案。');
    if(raw?.format===BUNDLE)return validate(raw,courseIds).records;
    const list=Array.isArray(raw)?raw:[raw];
    check(list.length>0&&list.length<=1000,'沒有作答紀錄或一次超過 1,000 筆。');
    return list.map(r=>normalize(r,courseIds));
  }
  function read(storage,courseIds){
    const raw=storage.getItem(KEY);
    if(raw===null)return bundle([]);
    try{return validate(JSON.parse(raw),courseIds)}
    catch{throw Error('本機對話測驗紀錄無法讀取。已停止寫入，請先保留原始資料。')}
  }
  // Check all sources first and issue a single storage write. Keep reviews on reimport.
  function prepare(storage,incoming,courseIds){
    const previous=read(storage,courseIds);
    const entries=new Map(previous.records.map(r=>[idOf(r),r]));
    const added=[],updated=[],duplicates=[];
    const signature=r=>JSON.stringify({...r,reviewed_question_ids:[]});
    for(const record of incoming){
      const item=normalize(record,courseIds),key=idOf(item),current=entries.get(key);
      if(!current){entries.set(key,item);added.push(item);continue}
      check(signature(current)===signature(item),'同一場測驗在相同交卷時間有不同內容。為保留原資料，整批未匯入。');
      const union=[...new Set([...current.reviewed_question_ids,...item.reviewed_question_ids])].sort();
      if(union.length>current.reviewed_question_ids.length){
        current.reviewed_question_ids=union;updated.push(item);
      }else duplicates.push(item);
    }
    const next=bundle([...entries.values()]);
    return {next,added,updated,duplicates};
  }
  function write(storage,data){
    try{storage.setItem(KEY,JSON.stringify(data))}
    catch{throw Error('無法寫入瀏覽器，原紀錄未變。請檢查儲存權限與空間。')}
  }
  function importRecords(storage,incoming,courseIds){
    const result=prepare(storage,incoming,courseIds);
    if(result.added.length||result.updated.length)write(storage,result.next);
    return result;
  }
  function change(storage,courseIds,key,questionId,checked){
    const current=read(storage,courseIds),record=current.records.find(r=>idOf(r)===key);
    check(record,'找不到這筆紀錄，請重新整理。');
    if(questionId===null) current.records=current.records.filter(r=>idOf(r)!==key);
    else{
      check(!record.demo&&record.review_question_ids.includes(questionId),'這題不在複習清單內。');
      const reviewed=new Set(record.reviewed_question_ids);
      if(checked)reviewed.add(questionId);else reviewed.delete(questionId);
      record.reviewed_question_ids=[...reviewed].sort();
    }
    write(storage,bundle(current.records));
  }
  function summary(records){
    let count=0,correct=0,total=0,wrong=0,uncertain=0,pending=0;
    for(const r of records){
      if(r.demo)continue;
      count++;correct+=r.score.correct;total+=r.score.total;
      wrong+=r.score.total-r.score.correct;
      uncertain+=r.answers.filter(a=>a.is_correct&&a.unsure).length;
      pending+=r.review_question_ids.length-r.reviewed_question_ids.length;
    }
    return {count,correct,total,wrong,uncertain,pending,percentage:percent(correct,total)};
  }
  return {KEY,FORMAT,BUNDLE,MAX_BYTES,idOf,weak,normalize,parse,validate,read,prepare,importRecords,change,summary};
});
