// Các trang dùng chung dữ liệu đã phân tích để câu hỏi, đáp án và lời giải khớp nhau.
window.HSKLessons = (() => {
  const esc = HSKStudy.escape;
  const additions = HSK_EXPANSION.map(([level, title, group, formula, use, key, wrong, right, prior, pattern, id, lesson], offset) =>
    ({id, level, title, group, formula, use, key, wrong, right, prior, pattern, lesson, point: 48 + offset}));
  const rules = [...HSK_GRAMMAR,...HSK_MORE_GRAMMAR,
    ...additions.map(item=>[item.formula,item.use,'Đọc câu ví dụ và chú ý vị trí của '+item.key+'.','','','',item.key])];
  const pointLevel = point => point<48 ? 1+Math.floor((point%24)/4) : additions[point-48]?.level;
  const indexOf = lesson => (lesson.level-1)*4+Number(lesson.id.split('-')[1])-1;
  const numbers = lesson => lesson.points || [indexOf(lesson),indexOf(lesson)+24];
  const cap = s => s.charAt(0).toUpperCase()+s.slice(1);
  const clean = s => s.normalize('NFC').toLowerCase().replace(/[\p{P}\p{Z}\s]/gu,'');
  const link = (url,label) => '<a href="#'+url+'">'+esc(label)+'</a>';
  const box = (title,body) => '<section class="panel"><h2>'+esc(title)+'</h2>'+body+'</section>';
  const pointLink = i => link('ngu-phap/'+pointLevel(i)+'/'+(i+1),rules[i][0]);
  function examples(i) {
    const lines=(i<48?HSK_PATTERNS[i]:additions[i-48].pattern).split('\n'), order=lines.find(s=>s.startsWith('@'));
    let rows=[[]];
    for(const line of lines.filter(s=>!s.startsWith('@'))){
      const at=line.indexOf(':'), role=line.slice(0,at);
      const options=line.slice(at+1).split('/').map(s=>{
        const [han,pinyin,vi]=s.split('|'); return {role,han,pinyin,vi};
      });
      rows=rows.flatMap(row=>options.map(part=>[...row,part]));
    }
    return rows.map(parts=>{
      const viParts=order?order.slice(1).split(' ').map(n=>parts[n]):parts;
      const vi=cap(viParts.map(p=>p.vi).filter(Boolean).join(' '));
      const end=vi.endsWith('?')?'？':'。';
      return {parts,han:parts.map(p=>p.han).join('')+end,pinyin:cap(parts.map(p=>p.pinyin).join(' '))+(end==='？'?'?':'.'),vi:vi.endsWith('?')?vi:vi+'.'};
    }).sort((a,b)=>a.han.length-b.han.length);
  }
  const sets=rules.map((_,i)=>examples(i));
  function phrase(row,sound){
    return '<p lang="zh-CN" class="hanzi">'+esc(row.han)+'</p><p>'+esc(row.pinyin)+' · '+esc(row.vi)+'</p>'+sound('Nghe mẫu',row.han);
  }
  function withLessonContent(lesson, content) {
    if (!content) return lesson;
    const parseRow = line => {
      const [han, pinyin, vi] = line.split('|');
      return {han, pinyin, vi};
    };
    return {...lesson, plan: content.plan, reading: content.reading.map(parseRow),
      words: content.words ? content.words.map(parseRow) : lesson.words};
  }
  function expansionLesson(item, source) {
    const rows=sets[item.point];
    const words=rows[0].parts.filter(p=>p.vi).map(p=>({...p,han:p.han.replace(/[，。？]/g,'')}));
    const lesson = {id:item.id,level:item.level,title:item.title,note:item.use,points:[item.point],
      words:[...words,...(source?.words ?? [])].slice(0,4),reading:[rows[0],rows[3],rows[5]],speakRows:rows,source};
    return withLessonContent(lesson, item.lesson);
  }
  function supplementalLessons() {
    return additions.filter(item=>item.lesson?.supplemental).map(item=>expansionLesson(item));
  }
  function extension(level, base){
    const newLessons=additions.filter(item=>item.level===level&&!item.lesson?.supplemental)
      .map((item,j)=>expansionLesson(item,base[j+Math.floor(level/3)%2]));
    function review(id,title,parts){
      const lesson = {id:level+'-'+id,level,title,note:'Vận dụng các cấu trúc đã học trong những tình huống của cấp này.',
        points:[...new Set(parts.flatMap(numbers))],review:true,words:parts.flatMap(l=>l.words),reading:parts.map(l=>l.reading[0]),source:parts.at(-1)};
      return withLessonContent(lesson, window.HSK_REVIEW_CONTENT?.[lesson.id]);
    }
    const cluster=review(7,'Ôn cụm · '+newLessons.map(l=>l.title.toLowerCase()).join(' và '),newLessons);
    return [...base,review(9,'Ôn cụm · '+base[0].title.toLowerCase()+' đến '+base[3].title.toLowerCase(),base),...newLessons,cluster,
      review(8,'Tổng ôn HSK '+level,[...base,...newLessons])];
  }
  function speaking(lesson,sound){
    if(lesson.source && !lesson.plan){
      const topic=lesson.review?lesson.source:lesson;
      const rows=topic.speakRows || topic.reading;
      const source=topic.source||topic;
      const support=HSK_TALKS[indexOf(source)].map(s=>{const [han,pinyin,vi]=s.split('|');return {han,pinyin,vi};});
      const point=topic.points?.[0];
      const authored=HSK_EXPANSION_TURNS[point-48]?.map(s=>{
        const [han,pinyin,vi]=s.split('|');
        return {han,pinyin,vi};
      });
      const pool=[...rows,...(authored||[]),...support,...source.reading,...lesson.reading,...lesson.points.flatMap(i=>sets[i])];
      const unique=[...new Map(pool.map(row=>[row.han,row])).values()];
      const list=unique.slice(0,12).sort((a,b)=>a.han.length-b.han.length);
      const prompts=authored || (lesson.review?support:[
        {han:'请举个例子。',pinyin:'Qǐng jǔ ge lìzi.',vi:'Hãy lấy một ví dụ.'},
        {han:'还能怎么说？',pinyin:'Hái néng zěnme shuō?',vi:'Còn có thể nói thế nào?'}
      ]);
      return box('Mẫu câu giao tiếp','<ol>'+list.map(row=>'<li>'+phrase(row,sound)+'</li>').join('')+'</ol>')+
        box('Hội thoại đổi vai',prompts.map((row,k)=>'<h3>Hội thoại '+(k+1)+'</h3><strong>A</strong>'+phrase(row,sound)+'<strong>B</strong>'+phrase((authored ? rows[k ? rows.length-1 : 0] : lesson.review ? source.reading[k] : rows[k]),sound)).join(''));
    }
    const i=indexOf(lesson);
    const qs=lesson.points ? lesson.plan.dialogues.map(([cue])=>lesson.reading[cue])
      : HSK_TALKS[i].map(s=>{const [han,pinyin,vi]=s.split('|');return {han,pinyin,vi};});
    const replies = speakingReplies(lesson).slice(0,2);
    const examplesByPoint=numbers(lesson).flatMap(n=>[sets[n][0],sets[n][3],sets[n][5],{han:rules[n][3],pinyin:rules[n][4],vi:rules[n][5]}]);
    const pool=lesson.review ? [...lesson.reading,...examplesByPoint] : [...qs,...replies,...examplesByPoint,...lesson.reading];
    const unique=[...new Map(pool.filter(s=>s.han).map(s=>[s.han,s])).values()];
    const examples=(lesson.plan ? unique.slice(0,15) : unique).sort((a,b)=>a.han.length-b.han.length);
    const dialogues=lesson.plan
      ? lesson.plan.dialogues.map(rows=>rows.map(row=>lesson.reading[row]))
      : qs.map((q,k)=>[q,replies[k]]);
    return box('Mẫu câu giao tiếp','<ol>'+examples.map(s=>'<li>'+phrase(s,sound)+'</li>').join('')+'</ol>')+
      box('Hội thoại đổi vai','<p>Đọc vai A và nghe mẫu vai B. Sau đó đổi vai và thu lại bằng nút thu âm của bài.</p>'+
        dialogues.map((rows,k)=>'<h3>Hội thoại '+(k+1)+'</h3>'+rows.map((row,turn)=>
          '<strong>'+ (turn%2===0?'A':'B') +'</strong>'+phrase(row,sound)).join('')).join(''));
  }
  function speakingReplies(lesson){
    if(lesson.plan)return lesson.plan.speakingReplies.map(row=>lesson.reading[row]);
    return indexOf(lesson)===2 ? lesson.reading.slice(1) : lesson.reading;
  }
  function lessonIntro(lesson){
    const plan=lesson.plan;
    return box(plan.title, '<h3>Mục tiêu</h3><p>'+esc(plan.goal)+'</p><h3>Ôn trước khi học</h3><p>'+esc(plan.warmup)+'</p>'+
      '<p>Chữ nhận đọc <span lang="zh-CN">'+esc(plan.recognition)+'</span></p>')+
      box('Cấu trúc trong bài',plan.grammar.map(([title,index,analysis,mistake])=>{
        const example=lesson.reading[index];
        return '<h3>'+esc(title)+'</h3><p lang="zh-CN" class="hanzi">'+esc(example.han)+'</p>'+
          '<p>'+esc(example.pinyin)+' · '+esc(example.vi)+'</p><p>'+esc(analysis)+'</p><p>'+esc(mistake)+'</p>';
      }).join(''));
  }
  const explanation=row=>row.parts.map(p=>p.han.replace(/[，。？]/g,'')+' ('+p.role.toLowerCase()+')').join(' + ');
  // Các nhóm còn thiếu học liệu theo phần ngữ pháp của đề cương.
  const outstanding = [
    'Tiền tố 小、 第 và hậu tố 们、边; từ chỉ phương hướng; động từ ly hợp; động từ tình thái 会、能、可以; lượng từ thời gian; phạm vi 都; phó từ phủ định 不、没、不要; các cách dùng 了、吧、呢; câu tồn hiện, liên động và hai tân ngữ; bổ ngữ số lần.',
    'Bổ ngữ kết quả 错、懂、好、会; hướng đi 来、出来; trạng thái với 得; bổ ngữ thời lượng; tồn hiện với 着; các dạng so sánh có mức chênh; nhấn mạnh nơi, cách và người bằng 是…的; câu kiêm ngữ; 一…就….',
    'Các mẫu kết quả 到、住、走、上; hướng đi mang nghĩa kết quả; các dạng bổ ngữ mức độ và thời gian; phản vấn 不是…吗; câu tồn hiện chỉ xuất hiện và biến mất; lặp động từ để dẫn bổ ngữ; lựa chọn 或者…或者; mục đích 为了 và các mẫu câu điều kiện.',
    'Bổ ngữ khả năng 得了、不了 và mức độ với 厉害; câu 把 với lượng hoặc thời lượng; kiêm ngữ mở rộng; so sánh mở rộng; phủ định kép; vế mục đích dùng 好 và các biến thể câu phức nhượng bộ, tăng tiến, nối tiếp.',
    'Bổ ngữ 得/不得 và 得不得了; nghĩa trạng thái của 下来、下去、起来、过来、过去; các dạng bổ ngữ trạng thái; 有着 và động từ + 有; các dạng 把 và 被 có 给; so sánh chênh lệch không dùng 比; 或是…或是, 万一, 可见, 为的是 và các mẫu câu rút gọn.',
    'Các tiền tố 超、多、反、无、亚、准 và hậu tố 化、式、型、性; phó từ, giới từ, trợ từ 所、啦、嘛、也好 theo đề cương; các cụm cố định; bổ ngữ 透了; 把 với chủ ngữ vô sinh hoặc tân ngữ là tác thể; 一时…一时, 凡是…都, 除非…才 và 就算…也.'
  ];
  function grammarPage(level,point,lessons,sound){
    if(!level)return box('Ngữ pháp HSK','<p>Tra cứu các điểm ngữ pháp trong lộ trình HSK 1–6 của ứng dụng.</p>'+
      '<ul class="grammar-level-list">'+Array.from({length:6},(_,k)=>'<li>'+link('ngu-phap/'+(k+1),'HSK '+(k+1))+'</li>').join('')+'</ul>');
    const topic=lessons.filter(l=>l.level===level);
    if(point===undefined){
      const regular=topic.filter(l=>!l.review);
      const reference = [
        [15, '1 tập'], [15, '1 tập'], [20, '1 tập'],
        [20, 'Thượng 10 bài, Hạ 10 bài'], [36, 'Thượng 18 bài, Hạ 18 bài'],
        [40, 'Thượng 20 bài, Hạ 20 bài']
      ][level-1];
      const referenceNote = '<p>Ứng dụng hiện có '+regular.length+' bài dạy và '+(topic.length-regular.length)+' bài ôn ở cấp này. '+
        'HSK Standard Course có '+reference[0]+' bài ('+reference[1]+'), dùng làm mốc tham khảo khi chia bài. '+
        'Các điểm ngữ pháp mới được đối chiếu theo đề cương HSK 2025.</p>';
      const entries=regular.flatMap(lesson=>numbers(lesson).map(i=>{
        const lessonLinks=topic.filter(l=>l.review&&numbers(l).includes(i)).map(l=>link('bai/'+l.id+'/bai-tap',l.title)).join('<br>');
        const group=additions[i-48]?.group||(i%24<4?'Câu cơ bản':'Mẫu theo chủ đề');
        return '<tr><td>'+esc(group)+'</td><td>'+pointLink(i)+'</td><td>'+link('bai/'+lesson.id+'/doc',lesson.title)+'</td><td>'+lessonLinks+'</td><td>'+link('bai/'+lesson.id+'/cuoi-bai','Cuối bài '+lesson.title)+'</td></tr>';
      })).join('');
      return link('ngu-phap','Tất cả cấp độ')+box('Ngữ pháp HSK '+level,referenceNote+
        '<p>Bản đồ các điểm đã có học liệu. Những mẫu theo chủ đề giữ cấp của giáo trình hiện tại.</p><p><a href="https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf#page=385">Đề cương HSK 2025 · phần ngữ pháp</a></p><div class="grammar-map"><table><thead><tr><th>Nhóm</th><th>Điểm ngữ pháp</th><th>Dạy lần đầu</th><th>Luyện lại</th><th>Kiểm tra</th></tr></thead><tbody>'+entries+'</tbody></table></div><h3>Nội dung chính thức cần bổ sung học liệu</h3><p>'+esc(outstanding[level-1])+'</p>');
    }
    const g=rules[point], rows=sets[point];
    const related={4:3,5:24,8:7,10:7,12:10,14:10,15:9,16:5,17:7,18:8,19:13,20:46,21:10,22:14,23:8,33:30,34:5,35:33,36:10,37:7,38:12,39:3,40:8,41:9,42:8,43:3,44:16,45:17,46:10,47:23};
    const back=additions[point-48]?.prior ?? related[point];
    const item=additions[point-48];
    const error=item?[item.wrong,item.right,item.use]:HSK_ERRORS[point];
    const forms={
      0:'Khẳng định: 我叫安。 Phủ định: 我不叫安。 Hỏi tên: 你叫什么名字？',
      2:'Khẳng định: 我喝茶。 Phủ định: 我不喝茶。 Hỏi có hoặc không: 你喝茶吗？',
      6:'Trải nghiệm: 我去过北京。 Chưa từng: 我没去过北京。 Hỏi: 你去过北京吗？',
      24:'Khẳng định: 她是老师。 Phủ định: 她不是老师。 Nghi vấn: 她是老师吗？',
      26:'Muốn: 我想喝茶。 Phủ định: 我不想喝茶。 Nghi vấn: 你想喝茶吗？',
      27:'Có mặt: 他在学校。 Vắng mặt: 他不在学校。 Hỏi địa điểm: 他在哪儿？',
      33:'Hoàn tất: 我写完了。 Chưa xong: 我还没写完。 Hỏi: 你写完了吗？',
      39:'Còn kịp: 还来得及。 Quá muộn: 来不及了。 Hỏi: 还来得及吗？'
    };
    return link('ngu-phap/'+level,'Ngữ pháp HSK '+level)+box(g[0],'<p>'+esc(g[1])+'</p><p>'+esc(g[2])+'</p>'+
      (back!==undefined?'<p>Ôn cấu trúc liên quan · '+pointLink(back)+'</p>':'')+
      (forms[point]?'<h3>Các dạng câu</h3><p>'+esc(forms[point])+'</p>':'')+'<h3>Ví dụ và cấu trúc</h3><ol>'+rows.map(r=>'<li>'+phrase(r,sound)+'<p><strong>Phân tích</strong> · '+esc(explanation(r))+'</p></li>').join('')+'</ol>'+
      '<h3>Lỗi thường gặp</h3><p>Sai · '+esc(error[0])+'</p><p>Đúng · '+esc(error[1])+'</p><p>'+esc(error[2])+'</p>')+
      quiz('quick','Luyện nhanh',grammarQuestions(point));
  }
  function gap(i,j){
    const g=rules[i],row=sets[i][j],part=row.parts.find(p=>p.han.includes(g[6]))||row.parts[Math.floor(row.parts.length/2)];
    const target=(part.han.includes(g[6])?g[6]:part.han).replace(/[，。？]/g,'');
    return {prompt:'Điền cụm còn thiếu: '+row.han.replace(target,' ____ ')+' · '+row.vi,answers:[target],why:g[1]+' '+explanation(row)};
  }
  function arrange(i,j){
    const row=sets[i][j], bits=row.parts.map(p=>p.han.replace(/[，。？]/g,''));
    return {prompt:'Sắp xếp rồi gõ lại câu: '+bits.reverse().join(' / ')+' · '+row.vi,answers:[row.han],why:explanation(row)};
  }
  function grammarQuestions(i){
    const r=sets[i][4];
    return [gap(i,0),arrange(i,2),{prompt:'Trong câu '+r.han+' cụm nào làm nhiệm vụ “'+r.parts.at(-1).role.toLowerCase()+'”?',answers:[r.parts.at(-1).han],why:explanation(r)}];
  }
  function questions(lesson,variant=0){
    const points=numbers(lesson),[a,b=a]=points,w=lesson.words[variant%lesson.words.length], row=sets[a][(1+variant)%6];
    // Thu hẹp yêu cầu dịch theo mẫu và chấp nhận các biến thể của đáp án.
    const answers=[row.han];
    if(row.han.includes('但是'))answers.push(row.han.replace('但是','可是'));
    if(row.han.includes('，所以'))answers.push(row.han.replace('，所以','，'));
    if(row.han.includes('今天')||row.han.includes('明天上午')){
      const [subject,time,...rest]=row.parts;
      if(time.role==='Thời gian')answers.push(time.han+subject.han+rest.map(p=>p.han).join(''));
    }
    const lexical=[[ '哪儿','哪里'],['我们','咱们'],['那件','那一件'],['这件','这一件'],['咖啡','咖啡'],['可是','但是'],['因为','由于'],['如果','要是'],['而且','并且'],['实际上','事实上'],['未必','不一定'],['仍然','还是'],['只好','只能'],['猜测','猜想'],['核实','查证'],['合理','合乎情理'],['因此','所以'],['不仅','不但'],['我的朋友','我朋友']];
    for(const [x,y] of lexical)for(const v of [...answers])if(v.includes(x)&&x!==y)answers.push(v.replace(x,y));
    return [{prompt:'Chọn nghĩa của '+w.han,options:HSKStudy.mixed(lesson.words.map(x=>x.vi)),answers:[w.vi],why:w.han+' · '+w.pinyin+' · '+w.vi},gap(a,(2+variant)%6),arrange(b,(3+variant)%6),
      {prompt:'Dịch sang tiếng Trung theo mẫu '+rules[a][0]+': '+row.vi,answers,why:explanation(row)},gap(b,(4+variant)%6),...points.slice(2).map(i=>gap(i,variant))];
  }
  function skillPractice(lesson, skill, sound) {
    const [point, other=point]=numbers(lesson);
    const rows=sets[point];
    const lines=[...lesson.reading,...rows];
    const unique=[...new Map(lines.map(row=>[row.han,row])).values()];
    const words=lesson.words;
    const meanings=(row, pool)=>HSKStudy.mixed([row.vi,...[...new Set(pool.map(item=>item.vi))].filter(vi=>vi!==row.vi).slice(0,3)]);
    const why=row=>row.han+' · '+row.pinyin+' · '+row.vi;
    if(skill==='noi'){
      const topic=lesson.review && !lesson.plan ? lesson.source : lesson;
      const dialogue=topic.points ? HSK_EXPANSION_TURNS[topic.points[0]-48] : HSK_TALKS[indexOf(topic)];
      const authoredExpansion = topic.points && topic.plan;
      const prompts=authoredExpansion ? topic.plan.dialogues.map(([cue])=>topic.reading[cue])
        : dialogue.map(raw=>{const [han,pinyin,vi]=raw.split('|');return {han,pinyin,vi};});
      const replies=topic.points && !authoredExpansion ? topic.speakRows : speakingReplies(topic);
      const tasks=[
        ['Trả lời người đối thoại',prompts[0],replies[0]],
        ['Chủ động đặt câu hỏi',replies[1],prompts[1]],
        ['Phản hồi khi nghe câu thứ hai',prompts[1],replies[1]],
        ['Đổi thông tin để nói về tình huống của bạn',null,rows[5]]
      ];
      return {html:box('Thực hành giao tiếp · '+lesson.title,
        '<p>Nghe hoặc đọc tình huống, nói câu của bạn rồi mở câu mẫu để đối chiếu. Dùng nút thu âm để nghe lại lượt nói của mình.</p>'+
        '<button id="practice-record" type="button" class="secondary">Đến phần thu âm</button>'+
        '<ol>'+tasks.map(([title,cue,model],i)=>'<li><h3>'+esc(title)+'</h3>'+
          (cue?'<p>'+esc(i===1?'Bạn muốn nhận được câu trả lời sau.':'Bạn nghe người đối thoại nói:')+'</p>'+phrase(cue,sound):'<p>Giữ cấu trúc '+esc(rules[point][0])+'. Thay ít nhất một thông tin trong câu mẫu.</p>')+
          '<details><summary>Mở câu mẫu</summary>'+phrase(model,sound)+'</details></li>').join('')+'</ol>')};
    }
    let items, title;
    if(skill==='doc'){
      title='Bài tập đọc hiểu';
      const comprehension=window.HSK_COMPREHENSION[lesson.id];
      items=unique.slice(0,4).map(row=>({prompt:'Câu này có nghĩa gì? '+row.han,options:meanings(row,unique),answers:[row.vi],why:why(row)}));
      if(comprehension){
        items[0]={prompt:lesson.reading.map(r=>r.han).join(' ')+' '+comprehension[0],options:HSKStudy.mixed(comprehension.slice(1,4)),answers:[comprehension[1]],why:why(lesson.reading[comprehension[4]])};
      }
    }else if(skill==='nghe'){
      title='Bài tập nghe';
      items=unique.slice(0,4).map((row,i)=>({
        prompt:i<3?'Nghe rồi chọn nghĩa phù hợp.':'Nghe và gõ lại câu bằng chữ Hán.',
        audio:row.han,options:i<3?meanings(row,unique):undefined,answers:[i<3?row.vi:row.han],why:why(row)
      }));
    }else{
      title='Bài tập viết';
      const word=words[0], translation=questions(lesson,2)[3];
      items=[{prompt:'Gõ chữ Hán cho từ '+word.pinyin+' · '+word.vi,answers:[word.han],why:why(word)},
        gap(point,1),arrange(other,4),translation];
    }
    return {items,html:quiz('skill',title,items,sound)};
  }
  function quiz(key,title,items,sound){
    return box(title,'<form data-quiz="'+key+'">'+items.map((q,j)=>'<fieldset><legend>'+(j+1)+'. '+esc(q.prompt)+'</legend>'+
      (q.audio?sound('Nghe câu hỏi',q.audio):'')+(q.options?q.options.map(v=>'<label class="option"><input type="radio" required name="q'+j+'" value="'+esc(v)+'">'+esc(v)+'</label>').join(''):'<input required name="q'+j+'" aria-label="Đáp án câu '+(j+1)+'">')+
      '<p data-result></p></fieldset>').join('')+'<button>Nộp bài</button> <button type="reset" class="secondary">Làm lại</button><p role="status"></p></form>');
  }
  function bind(form,items,onScore){
    if(!form)return;
    const results=[...form.querySelectorAll('[data-result]')],status=form.querySelector('[role=status]');
    form.onreset=()=>{results.forEach(p=>p.textContent='');status.textContent='';};
    form.onsubmit=e=>{
      e.preventDefault();
      const values=new FormData(form);let count=0;
      const marks=items.map((q,j)=>{
        const ok=q.answers.some(a=>clean(a)===clean(values.get('q'+j)||''));
        count+=Number(ok);
        results[j].textContent=(ok?'✓ Đúng. ':'✗ Cần ôn. Đáp án: '+q.answers[0]+'. ')+q.why;
        return ok;
      });
      const score=Math.round(100*count/items.length);
      status.textContent='Đúng '+count+'/'+items.length+' câu · '+score+'%.';
      if(onScore)onScore(score,status,marks);
    };
  }
  return {skillPractice,extension,supplementalLessons,pointLevel,numbers,pointLink,speaking,lessonIntro,grammarPage,grammarQuestions,questions,quiz,bind,sets,normalize:clean};
})();

