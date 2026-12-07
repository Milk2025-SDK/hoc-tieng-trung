// Điểm của cả bốn phần thuộc cùng một lần thi. Phần nói dùng bản thu và phiếu tự đánh giá.
window.createFinalExam = function(level, api) {
  const {mixed, catalog, escape, skillNames} = window.HSKStudy;
  const vocabulary = catalog(level.number);
  const selected = mixed(vocabulary).slice(0,30);
  const items = [];
  function choices(skill, prompt, source, answer, options) {
    items.push({skill,prompt,source,answer,options:mixed([answer,...options])});
  }
  for(const [part,skill] of ['doc','nghe','viet'].entries()){
    const tasks=api.questions(level).filter(q=>(skill==="nghe" ? q.audio : q.text) && q.entry && level.lessons.some(lesson=>lesson.reading.includes(q.entry)));
    for(let i=0;i<10;i++){
      const w=selected[part*10+i];
      if(skill==='viet'){
        const lesson=level.lessons[i%4];
        if(i<4){
          const bank=Math.random()<0.5 ? window.HSK_GRAMMAR : window.HSK_MORE_GRAMMAR;
          const g=bank[(level.number-1)*4+i];
          items.push({skill,prompt:'Điền cụm ngữ pháp còn thiếu',source:g[3].replace(g[6],' ____ ')+' · '+g[5],answer:g[6]});
        }else if(i>=8){
          const line=lesson.reading.at(-1);
          items.push({skill,prompt:'Gõ câu bằng chữ Hán theo pinyin',source:line.pinyin+' · '+line.vi,answer:line.han});
        }else items.push({skill,prompt:'Gõ từ bằng chữ Hán',source:w.pinyin+' · '+w.vi,answer:w.han});
      } else if(i<tasks.length){
        const task=tasks[i];
        choices(skill,task.comprehension?task.prompt.replace(/^.*?trả lời\. /,''):'Chọn nghĩa phù hợp.',task.text||task.audio,task.answer,task.options.filter(x=>x!==task.answer));
      } else {
        choices(skill,'Chọn nghĩa phù hợp.',w.han,w.vi,mixed([...new Set(vocabulary.map(entry=>entry.vi))].filter(v=>v!==w.vi)).slice(0,3));
      }
    }
  }
  const speakingLessons=mixed(level.lessons).slice(0,2);
  speakingLessons.forEach((lesson,i)=>items.push({skill:'noi',prompt:i===0?'Đọc thành tiếng đoạn sau':'Trình bày bằng tiếng Trung',source:i===0?lesson.reading[0].han:(level.number<=2?'Nói hai câu về ':level.number<=4?'Kể tình huống và giải thích cách xử lý về ':'Nêu quan điểm, lý do và một ví dụ về ')+lesson.title}));
  let index=0,done=false;
  const scores={doc:0,nghe:0,viet:0,noi:0};
  const criteria=['Đủ nội dung yêu cầu','Âm đầu và âm cuối','Thanh điệu','Dùng từ và cấu trúc','Nhịp nói và độ rõ'];
  function html(){
    const q=items[index];
    if(!q) return '<section class="panel"><h2>'+ (window.HSKStudy.passed(scores)?'Đã đạt cấp':'Chưa đạt cấp')+'</h2><p>'+window.HSKStudy.summary(scores)+'</p><p>Mỗi kỹ năng cần đạt ít nhất 70/100.</p><button id="retry-final">Thi lại</button></section>';
    return '<section class="panel"><h2>'+skillNames[q.skill]+' · câu '+(q.skill==='noi'?index-29:index%10+1)+'/'+(q.skill==='noi'?2:10)+'</h2><p>'+escape(q.prompt)+'</p>'+
    (q.skill==='nghe'?api.sound('Nghe đề',q.source):'<p>'+escape(q.source)+'</p>')+
    (q.skill==='noi'?'<button id="record">Bắt đầu thu</button><p id="record-status" role="status"></p><audio id="playback" controls hidden></audio><p>Thu và nghe hết bản thu để mở phiếu chấm. Với mỗi tiêu chí, chọn 0 nếu chưa thể hiện, 5 nếu còn lỗi, 10 nếu thể hiện rõ.</p>':'')+
    '<form id="final-answer">'+(q.skill==='noi'?criteria.map((c,i)=>'<label>'+c+' <select name="r'+i+'" required><option value="">Chọn điểm</option><option>0</option><option>5</option><option>10</option></select></label>').join('<br>'):q.options?q.options.map((v,i)=>'<label class="option"><input type="radio" required name="a" value="'+i+'">'+escape(v)+'</label>').join(''):'<input required name="a" aria-label="Câu trả lời bằng chữ Hán">')+'<button '+(q.skill==='noi'?'disabled':'')+'>Nộp câu trả lời</button></form><p id="final-feedback" role="status"></p><button id="next-final" hidden>Tiếp tục</button></section>';
  }
  function bind(){
    const q=items[index];
    if(!q){document.getElementById('retry-final').onclick=api.restart;return;}
    const form=document.getElementById('final-answer'),next=document.getElementById('next-final');
    if(q.skill==='noi'){
      api.record();
      const playback=document.getElementById('playback');
      playback.onended=()=>{form.querySelector('button').disabled=false;};
      document.getElementById('record').addEventListener('click',()=>{form.querySelector('button').disabled=true;});
    }
    form.onsubmit=e=>{
      e.preventDefault(); if(done)return;
      const data=new FormData(form);
      let earned;
      if(q.skill==='noi'){
        if(form.querySelector('button').disabled)return;
        earned=criteria.reduce((sum,_,i)=>sum+Number(data.get('r'+i)),0);
      }else{
        const answer=q.options?q.options[Number(data.get('a'))]:api.normalize(data.get('a'));
        earned=answer===(q.options?q.answer:api.normalize(q.answer))?10:0;
        api.attempt?.(q,Boolean(earned));
      }
      done=true;scores[q.skill]+=earned;form.hidden=true;next.hidden=false;
      if(q.skill==='noi')document.getElementById('record').disabled=true;
      document.getElementById('final-feedback').textContent=q.skill==='noi'?'Điểm tự đánh giá: '+earned+'/50.':(earned?'Đúng! ':'Đáp án đúng: ')+q.answer;
    };
    next.onclick=()=>{if(!done)return;done=false;index++;if(index===items.length)api.finish({...scores});api.refresh();};
  }
  return {level:level.number,html,bind};
};
