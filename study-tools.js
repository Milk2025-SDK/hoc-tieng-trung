// Mỗi bài phụ trách một phần tư danh mục của cấp, chia tiếp thành các nhóm 15 mục.
window.HSKStudy = (() => {
  const entries = window.HSK_WORDS.map(([level, han, pinyin, vi, id]) => ({id, level, han, pinyin, vi}));
  const skillNames = {doc:'Đọc', nghe:'Nghe', viet:'Viết', noi:'Nói'};
  const escape = text => String(text).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  const mixed = array => {
    const result = [...array];
    for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
    return result;
  };
  const catalog = level => entries.filter(w => w.level === level);
  function unit(lesson) {
    const group = Number(lesson.id.split('-')[1])-1;
    const all = catalog(lesson.level);
    return all.slice(Math.floor(group*all.length/4),Math.floor((group+1)*all.length/4));
  }
  function grammar(lesson) {
    const index = (lesson.level-1)*4 + Number(lesson.id.split('-')[1])-1;
    return [window.HSK_GRAMMAR[index], window.HSK_MORE_GRAMMAR[index]];
  }
  function panel(lesson) {
    const rules = grammar(lesson);
    return rules.map((g,i)=>'<section class="panel"><h2>Ngữ pháp · '+escape(g[0])+'</h2><p>'+escape(g[1])+'</p><p class="notice">'+escape(g[2])+'</p><p lang="zh-CN" class="hanzi">'+escape(g[3])+'</p><p>'+escape(g[4])+' · '+escape(g[5])+'</p><form data-grammar="'+i+'"><label>Điền phần còn thiếu · '+escape(g[3].replace(g[6],' ____ '))+'<input required autocomplete="off"></label><button>Kiểm tra ngữ pháp</button><p role="status"></p></form></section>').join('')+
    '<section class="panel"><h2>Từ vựng mở rộng</h2><p>'+unit(lesson).length+' mục của cấp dành cho bài này. Mỗi nhóm tối đa 15 mục.</p><div class="actions"><button id="words-prev">Nhóm trước</button><strong id="words-page"></strong><button id="words-next">Nhóm sau</button></div><ul class="words" id="word-bank"></ul><button id="practice-set">Luyện nhóm đang xem</button><div id="practice-body" aria-live="polite"></div></section>';
  }
  function bindPanel(lesson, sayButton, attempt) {
    const rules=grammar(lesson), all=unit(lesson);
    document.querySelectorAll('form[data-grammar]').forEach(form=>{
    const g=rules[Number(form.dataset.grammar)];
    form.onsubmit=e=>{
      e.preventDefault();
      const correct = form.querySelector('input').value.trim() === g[6];
      form.querySelector('p').textContent=correct?'Đúng rồi!':'Đáp án: '+g[6]+'. '+g[1];
      attempt?.({prompt:'Điền phần còn thiếu · '+g[3].replace(g[6],' ____ '),answers:[g[6]],why:g[1]},correct);
    };
    });
    let page=0;
    const batch=()=>all.slice(page*15,page*15+15);
    const practice=document.getElementById('practice-body');
    function draw() {
      document.getElementById('words-page').textContent=(page+1)+' / '+Math.ceil(all.length/15);
      document.getElementById('words-prev').disabled=page===0;
      document.getElementById('words-next').disabled=(page+1)*15>=all.length;
      document.getElementById('word-bank').innerHTML=batch().map(w=>'<li data-word-id="'+escape(w.id)+'"><span class="hanzi" lang="zh-CN">'+escape(w.han)+'</span> · '+escape(w.pinyin)+' · '+escape(w.vi)+' '+sayButton('Nghe',w.han)+'</li>').join('');
      practice.replaceChildren();
    }
    document.getElementById('words-prev').onclick=()=>{page--;draw();};
    document.getElementById('words-next').onclick=()=>{page++;draw();};
    document.getElementById('practice-set').onclick=()=>{
      const items=mixed(batch());let index=0,score=0;
      function next() {
        if(index===items.length){practice.textContent='Kết quả: '+score+'/'+items.length+' câu đúng.';return;}
        const word=items[index], mode=index%3;
        const choices=mixed([word.vi,...mixed([...new Set(all.map(w=>w.vi))].filter(v=>v!==word.vi)).slice(0,3)]);
        practice.innerHTML='<h3>Câu '+(index+1)+'/'+items.length+'</h3><form><p>'+(mode===0?'Chọn nghĩa của '+escape(word.han):mode===1?'Nghe và chọn nghĩa. '+sayButton('Nghe câu hỏi',word.han):'Gõ chữ Hán cho '+escape(word.pinyin)+' · '+escape(word.vi))+'</p>'+
          (mode===2?'<input aria-label="Chữ Hán" required>':choices.map((c,i)=>'<label class="option"><input type="radio" name="choice" value="'+i+'" required>'+escape(c)+'</label>').join(''))+'<button>Trả lời</button></form><p role="status"></p>';
        practice.querySelector('form').onsubmit=e=>{
          e.preventDefault();
          const answer=mode===2?e.target.querySelector('input').value.trim():choices[new FormData(e.target).get('choice')];
          const expected=mode===2?word.han:word.vi;
          const right=answer===expected;
          const why=word.han+' · '+word.pinyin+' · '+word.vi;
          const prompt=mode===0?'Chọn nghĩa của '+word.han:mode===1?'Nghe và nêu nghĩa.':'Gõ chữ Hán cho '+word.pinyin+' · '+word.vi;
          attempt?.({prompt,answers:[expected],audio:mode===1?word.han:'',why},right);
          score+=Number(right);
          e.target.remove();
          practice.querySelector('[role=status]').textContent=(right?'Đúng! ':'Đáp án: ')+why;
          const button=document.createElement('button');
          button.textContent='Tiếp tục';
          button.onclick=()=>{index++;next();};
          practice.append(button);
        };
      }
      next();
    };
    draw();
  }
  function valid(result){return result && Object.keys(skillNames).every(k=>Number.isInteger(result[k])&&result[k]>=0&&result[k]<=100);}
  function passed(result){return Boolean(valid(result)&&Object.keys(skillNames).every(k=>result[k]>=70));}
  function summary(result){return valid(result)?Object.entries(skillNames).map(([k,n])=>n+' '+result[k]+'/100').join(' · '):'Chưa có kết quả thi bốn kỹ năng';}
  return {catalog, unit, panel, bindPanel, valid, passed, summary, mixed, escape, skillNames};
})();
