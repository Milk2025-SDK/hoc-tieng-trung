window.HSKRelease = (() => {
  'use strict';
  const { escape: esc } = HSKStudy;
  const day = 86_400_000;
  const ratings = {
    again: ['Quên', 600_000, '10 phút'], hard: ['Khó', day, '1 ngày'],
    known: ['Nhớ', 3 * day, '3 ngày'], easy: ['Dễ', 7 * day, '7 ngày']
  };
  const cleanTime = value => Number.isSafeInteger(value) && value > 0 && value < 8.64e15;
  const short = (value, size) => typeof value === 'string' ? value.slice(0, size) : '';
  const newest = (items, limit) => items.sort((a, b) => b.at - a.at).slice(0, limit);
  const date = value => new Date(value).toLocaleString('vi-VN');
  const ratingButtons = Object.entries(ratings).map(([key,[title,,period]], i) =>
    '<button type="button" '+(i ? 'class="secondary" ' : '')+'data-rating="'+key+'">'+title+' · '+period+'</button>').join('');

  function clean(raw, words) {
    const reviewLog = (Array.isArray(raw.reviewLog) ? raw.reviewLog : []).filter(row =>
      row && words.has(row.han) && Object.hasOwn(ratings,row.rating) && cleanTime(row.at) && cleanTime(row.due))
      .map(({han,rating,at,due}) => ({han,rating,at,due}));
    const mistakes = Object.entries(raw.mistakes || {}).flatMap(([key,row]) => {
      if (!/^q[0-9a-z]+$/.test(key) || !row || !cleanTime(row.at) || !Number.isSafeInteger(row.count) ||
          row.count < 1 || !Array.isArray(row.answers)) return [];
      const answers = row.answers.map(value => short(value, 280)).filter(Boolean).slice(0,8);
      const prompt = short(row.prompt, 420);
      if (!answers.length || !prompt) return [];
      return [{key,prompt,answers, audio: short(row.audio, 420), why: short(row.why,500),
        label: short(row.label, 120), at:row.at, count:row.count, mastered:row.mastered === true}];
    });
    const mockResults = (Array.isArray(raw.mockResults) ? raw.mockResults : []).filter(row =>
      row && cleanTime(row.at) && Number.isInteger(row.level) && row.level >= 1 && row.level <= 6 &&
      Number.isInteger(row.score) && row.score >= 0 && row.score <= 100)
      .map(({level,at,score,timeout}) => ({level,at,score,timeout:timeout === true}));
    return {reviewLog:newest(reviewLog,150), mistakes:Object.fromEntries(newest(mistakes,180).map(({key,...row}) => [key,row])),
      mockResults:newest(mockResults,30)};
  }

  function merge(state, imported, words) {
    const clocks = new Map();
    for (const event of [...state.reviewLog, ...imported.reviewLog]) {
      if (!clocks.has(event.han) || clocks.get(event.han).at < event.at) clocks.set(event.han,event);
    }
    for (const [han,time] of Object.entries(imported.reviews)) {
      state.reviews[han] = clocks.get(han)?.due ?? Math.max(time,state.reviews[han] ?? 0);
    }
    const reviewLog = [...new Map([...state.reviewLog,...imported.reviewLog].map(row => [JSON.stringify(row),row])).values()];
    const mockResults = [...new Map([...state.mockResults,...imported.mockResults].map(row => [JSON.stringify(row),row])).values()];
    const mistakes = {...state.mistakes};
    for (const [key,row] of Object.entries(imported.mistakes)) {
      const previous = mistakes[key];
      mistakes[key] = previous && previous.at >= row.at ? {...previous,count:Math.max(previous.count,row.count)}
        : {...row,count:Math.max(previous?.count ?? 0,row.count)};
    }
    Object.assign(state,clean({reviewLog,mockResults,mistakes},words));
  }

  function rate(state, han, rating) {
    const at = Date.now();
    const due = at + ratings[rating][1];
    state.reviews[han] = due;
    state.reviewLog = [{han,rating,at,due},...state.reviewLog].slice(0,150);
  }

  function record(state,label,item,correct) {
    const {prompt,answers,audio,why} = item;
    const identity = JSON.stringify([label,prompt,answers[0],audio]);
    let hash = 2166136261;
    for (const letter of identity) hash = Math.imul(hash ^ letter.codePointAt(0),16777619);
    const key = 'q'+(hash >>> 0).toString(36);
    const previous = state.mistakes[key];
    if (correct && !previous) return false;
    state.mistakes[key] = {prompt:short(prompt,420),answers:answers.slice(0,8).map(value=>short(value,280)),
      audio:short(audio,420),why:short(why,500),label:short(label,120),at:Date.now(),
      count:(previous?.count ?? 0)+Number(!correct),mastered:correct};
    const keys = Object.keys(state.mistakes);
    if (keys.length > 180) {
      keys.sort((a,b)=>state.mistakes[a].at-state.mistakes[b].at);
      delete state.mistakes[keys[0]];
    }
    return true;
  }

  function notebook(state, showMastered, sound) {
    const rows = Object.entries(state.mistakes).filter(([,row]) => row.mastered === showMastered)
      .sort(([,a],[,b]) => b.at-a.at);
    return '<div class="actions"><a class="button secondary" href="#so-loi">Cần ôn ('+
      Object.values(state.mistakes).filter(row=>!row.mastered).length+')</a><a class="button secondary" href="#so-loi/da-nho">Đã sửa</a></div>'+
      (rows.length ? rows.map(([key,row]) => '<section class="panel"><details><summary>'+esc(row.label)+' · '+esc(row.prompt)+'</summary>'+
        '<p>Sai '+row.count+' lần · '+esc(date(row.at))+'</p>'+
        (row.audio ? sound('Nghe câu hỏi',row.audio) : '')+
        '<form data-retry="'+key+'"><label>Nhập đáp án <input name="answer" required></label> <button>Kiểm tra lại</button><p role="status"></p></form>'+
        '<details><summary>Xem lời giải</summary><p>'+esc(row.answers.join(' / '))+'</p><p>'+esc(row.why)+'</p></details></details></section>').join('')
        : '<p>'+ (showMastered ? 'Chưa có câu đã sửa.' : 'Chưa có câu sai cần ôn.') +'</p>');
  }

  function bindNotebook(root,state,save) {
    for (const form of root.querySelectorAll('[data-retry]')) form.onsubmit = event => {
      event.preventDefault();
      const answer = HSKLessons.normalize(new FormData(form).get('answer') || '');
      const row = state.mistakes[form.dataset.retry];
      const correct = row.answers.some(value=>HSKLessons.normalize(value)===answer);
      row.mastered = correct;
      row.at = Date.now();
      if (!correct) row.count++;
      save();
      form.querySelector('[role="status"]').textContent = correct ? 'Đúng. Câu này đã chuyển vào mục Đã sửa.' : 'Chưa đúng. Hãy xem lời giải rồi thử lại.';
      if (correct) form.querySelector('button').disabled = true;
    };
  }

  function createMock(level, {sound,complete}) {
    const { mixed, skillNames } = HSKStudy;
    const lessons = mixed(level.lessons.filter(lesson=>!lesson.review)).slice(0,4);
    const passages = lessons.map(lesson=>lesson.reading.at(-1));
    const vocab = [...new Map(lessons.flatMap(lesson=>lesson.words).map(word=>[word.han,word])).values()];
    const choices = (row,pool,skill) => ({
      skill,prompt:skill==='nghe'?'Nghe rồi chọn nghĩa phù hợp.':'Đọc rồi chọn nghĩa phù hợp.',
      text:skill==='doc'?row.han:'',audio:skill==='nghe'?row.han:'',
      options:mixed([...new Set([row.vi,...mixed(pool.map(word=>word.vi)).filter(value=>value!==row.vi).slice(0,3)])]),
      answers:[row.vi],why:row.han+' · '+row.pinyin+' · '+row.vi
    });
    const items = [
      ...passages.map(row=>choices(row,passages,'nghe')),
      ...mixed(vocab).slice(0,4).map(row=>choices(row,vocab,'doc')),
      ...passages.map(row=>({skill:'viet',prompt:'Gõ câu bằng chữ Hán theo gợi ý.',text:row.pinyin+' · '+row.vi,
        answers:[row.han],why:row.han+' · '+row.vi}))
    ];
    const seconds = 8*60;
    let deadline, result, answers = [];
    function finish(form, timeout, refresh) {
      if (result) return;
      const data = new FormData(form);
      answers = items.map((_,index)=>data.get('q'+index) || '');
      const marks = items.map((item,index)=>item.answers.some(value=>
        HSKLessons.normalize(value)===HSKLessons.normalize(answers[index])));
      result = {marks,timeout,score:Math.round(100*marks.filter(Boolean).length/items.length)};
      complete(result,items);
      refresh();
    }
    function html() {
      if (result) return '<section class="panel"><h2>'+result.score+'/100'+(result.timeout?' · Hết giờ':'')+'</h2>'+
        '<p>'+Object.keys(skillNames).filter(skill=>items.some(item=>item.skill===skill)).map(skill=>
          skillNames[skill]+' '+items.filter((item,index)=>item.skill===skill&&result.marks[index]).length+'/4').join(' · ')+'</p>'+
        '<button type="button" id="start-mock">Làm đề khác</button></section>'+
        items.map((item,index)=>'<section class="panel"><h2>'+(index+1)+'. '+skillNames[item.skill]+'</h2><p>'+
          (result.marks[index]?'Đúng. ':answers[index]?'Cần ôn. ':'Chưa trả lời. ')+
          (answers[index]?'Bạn chọn hoặc nhập: '+esc(answers[index])+'. ':'')+'Đáp án: '+esc(item.answers[0])+'.</p>'+
          '<p>'+esc(item.why)+'</p>'+(item.audio?sound('Nghe lại',item.audio):'')+'</section>').join('');
      if (!deadline) return '<section class="panel"><p>12 câu trong 8 phút. Bài làm gồm Nghe, Đọc và Viết, có đáp án và lời giải sau khi nộp. Rời trang sẽ bỏ lượt đang làm.</p><button type="button" id="start-mock">Bắt đầu</button></section>';
      return '<section class="panel"><h2 id="mock-clock" aria-label="Thời gian còn lại"></h2><form id="mock-form">'+
        items.map((item,index)=>'<fieldset><legend>'+(index+1)+'. '+skillNames[item.skill]+' · '+esc(item.prompt)+'</legend>'+
        (item.audio?sound('Nghe câu hỏi',item.audio):'<p>'+esc(item.text)+'</p>')+
        (item.options?item.options.map(value=>'<label class="option"><input type="radio" name="q'+index+'" value="'+esc(value)+'">'+esc(value)+'</label>').join('')
          :'<input name="q'+index+'" maxlength="280" aria-label="Đáp án câu '+(index+1)+'">')+'</fieldset>').join('')+
        '<button>Nộp đề</button></form></section>';
    }
    function bind(refresh,restart) {
      const button = document.getElementById('start-mock');
      if (button) {
        button.onclick = result ? restart : () => { deadline=Date.now()+seconds*1000; refresh(); };
        return () => {};
      }
      const form = document.getElementById('mock-form');
      const clock = document.getElementById('mock-clock');
      form.onsubmit = event => { event.preventDefault(); finish(form,Date.now()>=deadline,refresh); };
      const tick = () => {
        const remaining = Math.max(0,Math.ceil((deadline-Date.now())/1000));
        clock.textContent = 'Còn '+Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');
        if (!remaining) finish(form,true,refresh);
      };
      const timer = setInterval(tick,500);
      tick();
      return () => clearInterval(timer);
    }
    return {level:level.number,html,bind};
  }

  const work = [
    ['cong-xuong','Công xưởng','Xác nhận ca làm và đồ bảo hộ trước khi vào xưởng.',
      ['车间|chējiān|phân xưởng','夜班|yèbān|ca đêm','安全帽|ānquánmào|mũ bảo hộ','入口|rùkǒu|lối vào'],
      ['你今天上什么班？|Nǐ jīntiān shàng shénme bān?|Hôm nay bạn làm ca nào？','我今天上夜班。|Wǒ jīntiān shàng yèbān.|Hôm nay tôi làm ca đêm.','进车间以前要戴安全帽吗？|Jìn chējiān yǐqián yào dài ānquánmào ma?|Trước khi vào xưởng có cần đội mũ bảo hộ không?','要戴。在入口旁边可以领。|Yào dài. Zài rùkǒu pángbiān kěyǐ lǐng.|Có. Có thể nhận mũ cạnh lối vào.'],
      'Hỏi đồng nghiệp làm ca nào rồi hỏi nơi nhận mũ bảo hộ.', '我上夜班。请问，在哪儿可以领安全帽？|Wǒ shàng yèbān. Qǐngwèn, zài nǎr kěyǐ lǐng ānquánmào?|Tôi làm ca đêm. Xin hỏi, nhận mũ bảo hộ ở đâu?'],
    ['qc','Kiểm soát chất lượng','Báo lỗi, số lượng và cách xử lý lô hàng.',
      ['样品|yàngpǐn|mẫu thử','划痕|huáhén|vết xước','缺陷|quēxiàn|khuyết tật','复检|fùjiǎn|kiểm tra lại'],
      ['样品检查完了吗？|Yàngpǐn jiǎnchá wán le ma?|Đã kiểm tra xong mẫu chưa?','检查完了，有两个样品有划痕。|Jiǎnchá wán le, yǒu liǎng ge yàngpǐn yǒu huáhén.|Đã xong, hai mẫu có vết xước.','这批货现在可以发吗？|Zhè pī huò xiànzài kěyǐ fā ma?|Bây giờ có thể gửi lô này không?','先别发，等复检结果出来再说。|Xiān bié fā, děng fùjiǎn jiéguǒ chūlái zài shuō.|Khoan gửi, chờ kết quả kiểm tra lại rồi tính.'],
      'Báo phát hiện hai mẫu bị xước và yêu cầu kiểm tra lại.', '有两个样品有划痕，请安排复检。|Yǒu liǎng ge yàngpǐn yǒu huáhén, qǐng ānpái fùjiǎn.|Hai mẫu có vết xước, vui lòng bố trí kiểm tra lại.'],
    ['san-xuat','Sản xuất','Báo tiến độ, lý do chậm và thời điểm cập nhật.',
      ['产量|chǎnliàng|sản lượng','零件|língjiàn|linh kiện','进度|jìndù|tiến độ','预计|yùjì|dự kiến'],
      ['今天的产量是多少？|Jīntiān de chǎnliàng shì duōshao?|Sản lượng hôm nay là bao nhiêu?','目前做了八十件。|Mùqián zuò le bāshí jiàn.|Hiện đã làm được 80 sản phẩm.','为什么比计划少？|Wèishénme bǐ jìhuà shǎo?|Vì sao ít hơn kế hoạch?','零件还没到，预计下午三点更新进度。|Língjiàn hái méi dào, yùjì xiàwǔ sān diǎn gēngxīn jìndù.|Linh kiện chưa tới, dự kiến cập nhật tiến độ lúc 3 giờ chiều.'],
      'Báo đã làm 80 sản phẩm và hẹn cập nhật lúc 3 giờ chiều.', '目前做了八十件，下午三点更新进度。|Mùqián zuò le bāshí jiàn, xiàwǔ sān diǎn gēngxīn jìndù.|Hiện đã làm 80 sản phẩm, 3 giờ chiều sẽ cập nhật tiến độ.'],
    ['kho-van','Kho vận','Đối chiếu số kiện và báo thiếu khi nhập kho.',
      ['仓库|cāngkù|kho hàng','入库|rùkù|nhập kho','箱|xiāng|thùng','送货单|sònghuòdān|phiếu giao hàng'],
      ['送货单上写了多少箱？|Sònghuòdān shang xiě le duōshao xiāng?|Trên phiếu ghi bao nhiêu thùng?','单上写了二十箱。|Dān shang xiě le èrshí xiāng.|Trên phiếu ghi 20 thùng.','仓库收到了多少箱？|Cāngkù shōudào le duōshao xiāng?|Kho nhận được bao nhiêu thùng?','只收到十九箱，少了一箱。|Zhǐ shōudào shíjiǔ xiāng, shǎo le yì xiāng.|Chỉ nhận được 19 thùng, thiếu một thùng.'],
      'Báo số lượng trên phiếu, số đã nhận và số còn thiếu.', '送货单上写了二十箱，我们只收到十九箱，少了一箱。|Sònghuòdān shang xiě le èrshí xiāng, wǒmen zhǐ shōudào shíjiǔ xiāng, shǎo le yì xiāng.|Phiếu ghi 20 thùng, chúng tôi chỉ nhận 19 thùng, thiếu một thùng.'],
    ['van-phong','Văn phòng','Đổi lịch họp và xác nhận việc gửi tài liệu.',
      ['会议|huìyì|cuộc họp','改期|gǎiqī|đổi lịch','议程|yìchéng|chương trình họp','附件|fùjiàn|tệp đính kèm'],
      ['明天的会议能改期吗？|Míngtiān de huìyì néng gǎiqī ma?|Cuộc họp ngày mai đổi lịch được không?','可以，改到周五上午十点吧。|Kěyǐ, gǎi dào zhōuwǔ shàngwǔ shí diǎn ba.|Được, đổi sang 10 giờ sáng thứ Sáu nhé.','议程也发给大家吗？|Yìchéng yě fā gěi dàjiā ma?|Cũng gửi chương trình họp cho mọi người chứ?','对，请把议程放在邮件附件里。|Duì, qǐng bǎ yìchéng fàng zài yóujiàn fùjiàn lǐ.|Đúng, vui lòng đính kèm chương trình họp vào email.'],
      'Xin đổi cuộc họp sang 10 giờ sáng thứ Sáu và nhắc gửi chương trình họp.', '会议可以改到周五上午十点吗？请把议程发给大家。|Huìyì kěyǐ gǎi dào zhōuwǔ shàngwǔ shí diǎn ma? Qǐng bǎ yìchéng fā gěi dàjiā.|Có thể đổi cuộc họp sang 10 giờ sáng thứ Sáu không? Vui lòng gửi chương trình họp cho mọi người.']
  ];

  const sceneGrammar = {
    'gioi-thieu-quoc-tich':['是 + tên nước + 人','Đặt 人 sau tên nước để chỉ người của nước đó.','Dùng 我是越南人 để nói quốc tịch. 我在越南 nói nơi đang ở.'],
    'truong-lop':['Chủ ngữ + 在 + nơi chốn','Trong 老师在教室里, 教室里 là nơi giáo viên đang có mặt.','Đặt 里 sau danh từ chỉ không gian, như 教室里.'],
    'goi-mon-an':['Số + lượng từ + món','Một bát mì là 一碗面条. Từ 碗 đứng giữa số và tên món.','Khi gọi một bát mì, dùng 一碗面条 thay cho 一个面条.'],
    'di-lai':['坐 + phương tiện + 去','Trong 我坐地铁去, người đi trước, phương tiện đứng trước 去.','Khi nói đi bộ, dùng 走路去.'],
    'thoi-quen':['Chủ ngữ + mốc giờ + hành động','Trong 我早上六点起床, 早上 nêu buổi và 六点 nêu giờ.','Đặt mốc giờ trước 起床 trong mẫu câu này.'],
    'so-thich':['也 + động từ','Trong 我也喜欢听音乐, 也 đứng trước 喜欢 và nối thêm một sở thích chung.','Đặt 也 ngay trước 喜欢.'],
    'mua-ao':['Chọn giữa A 还是 B','Trong 红色还是白色, 还是 nối hai phương án cần chọn.','Dùng 还是 để đặt câu hỏi lựa chọn. Khi trả lời hãy nêu màu đã chọn.'],
    'so-dien-thoai':['Đọc từng chữ số','二零八七 đọc thành bốn tiếng riêng, giữ cả số 零.','Khi đọc số điện thoại, đọc từng chữ số theo thứ tự.'],
    'o-nha':['Danh từ + từ chỉ vị trí','桌子上 là ở trên bàn. 门旁边 là ở cạnh cửa.','Đặt 上 và 旁边 sau tên đồ vật làm mốc.'],
    'hen-kham':['从 + mốc thời gian + 开始','从昨天开始咳嗽 nêu hôm qua là thời điểm bắt đầu ho.','Đặt mốc thời gian sau 从 và trước 开始.'],
    'doi-ve':['改到 + thời điểm','改到九点以前 nói đổi sang một mốc trước 9 giờ.','Dùng 以前 sau 九点 để nói trước 9 giờ.'],
    'bao-cao-su-co':['还能…，但…','还能用 cho biết một phần vẫn dùng được. 但 chuyển sang phần gặp lỗi.','Dùng 暂时 khi muốn nói tình trạng chỉ mang tính tạm thời.'],
    'can-nhac-phuong-an':['先…，再…','先小范围试行 đặt bước thử trước. 再根据结果决定 đặt quyết định sau.','Sắp xếp hai hành động đúng theo thứ tự thực hiện.'],
    'phan-tich-bang-chung':['由于…，目前只能…','由于 đưa nguyên nhân. 目前只能 giới hạn thời điểm và phạm vi kết luận.','Chỉ nêu kết luận trong phạm vi mà mẫu khảo sát hỗ trợ.'],
    'cong-xuong':['…以前 + 要…','进车间以前 nêu thời điểm. 要戴安全帽 nêu điều cần làm.','Đặt 以前 sau hành động làm mốc.'],
    'qc':['先别…，等…再说','先别发 yêu cầu tạm thời giữ hàng. 等复检结果出来 đặt điều kiện xem xét lại.','Nêu rõ việc cần tạm dừng và điều kiện để tiếp tục.'],
    'san-xuat':['预计 + thời gian + hành động','预计下午三点更新进度 báo một thời điểm dự kiến sẽ cập nhật.','Dùng 预计 khi thời điểm còn có thể thay đổi.'],
    'kho-van':['只…，少了…','只收到十九箱 cho biết số nhận thực tế. 少了一箱 báo lượng thiếu.','Khi báo thiếu một thùng, dùng 少了一箱.'],
    'van-phong':['把 + vật + 放在 + vị trí','请把议程放在邮件附件里 nói tài liệu nào cần đặt vào đâu.','Nêu rõ vật sau 把 và nơi đặt sau 放在.']
  };

  function sceneLesson(scene,sound) {
    const [id,title,goal,terms,dialogue,situation,model] = scene;
    const [structure,note,tip] = sceneGrammar[id];
    function line(source) {
      const [han,pinyin,vi] = source.split('|');
      return '<span lang="zh-CN" class="hanzi">'+esc(han)+'</span><br>'+esc(pinyin)+' · '+esc(vi)+' '+sound('Nghe mẫu',han);
    }
    const rows = dialogue.map(value=>value.split('|'));
    const items = [
      {prompt:'Đọc rồi chọn nghĩa: '+rows[1][0],options:HSKStudy.mixed(rows.map(row=>row[2])),answers:[rows[1][2]],why:rows[1][1]},
      {prompt:'Nghe rồi chọn nghĩa.',audio:rows[3][0],options:HSKStudy.mixed(rows.map(row=>row[2])),answers:[rows[3][2]],why:rows[3][0]+' · '+rows[3][1]},
      {prompt:'Gõ chữ Hán cho từ '+terms[0].split('|').slice(1).join(' · '),answers:[terms[0].split('|')[0]],why:'Đối chiếu với từ đầu trong danh sách.'}
    ];
    const html = '<section class="panel"><h2>Từ cần dùng</h2><ul class="words">'+terms.map(term=>'<li>'+line(term)+'</li>').join('')+
      '</ul></section><section class="panel"><h2>Hội thoại đổi vai</h2><ol>'+dialogue.map((turn,i)=>
        '<li><strong>Vai '+(i%2?'B':'A')+'</strong><br>'+line(turn)+'</li>').join('')+
      '</ol></section><section class="panel"><h2>Mẫu câu · '+esc(structure)+'</h2><p>'+esc(note)+'</p><p>'+esc(tip)+'</p></section>'+
      HSKLessons.quiz('work','Luyện Đọc, Nghe và Viết',items,sound)+
      '<section class="panel"><h2>Luyện nói</h2><p>'+esc(situation)+'</p><button id="record" type="button">Bắt đầu thu</button>'+
      '<p id="record-status" role="status"></p><audio id="playback" controls hidden></audio>'+
      '<p>Bạn có thể đọc thành tiếng nếu chưa cấp quyền mic.</p><details><summary>Xem và nghe câu mẫu</summary><p>'+line(model)+'</p></details>'+
      '<fieldset><legend>Tự đối chiếu sau khi nói</legend><label><input type="checkbox"> Tôi truyền đạt đủ thông tin.</label>'+
      '<label><input type="checkbox"> Tôi nói rõ âm đầu, vần và thanh điệu.</label>'+
      '<label><input type="checkbox"> Tôi dùng cách nói phù hợp với tình huống.</label></fieldset></section>';
    return {title,goal,html,items};
  }

  function matrix(levels,supplemental,level) {
    const catalogLink = '<a href="https://download.chinesetest.cn/newhsk-site/Syllabus/H_DG_1110.pdf" target="_blank" rel="noopener">Đề cương HSK công bố tháng 11/2025</a>';
    if (!level) return '<section class="panel"><p>'+catalogLink+'</p><p>Chọn cấp để xem đích giao tiếp, từ gắn trực tiếp vào bài, chữ luyện viết và ngữ pháp. Danh mục từ mở rộng được hiển thị riêng.</p></section>'+
      '<div class="grid">'+levels.map(item=>'<section class="panel"><h2>HSK '+item.number+'</h2><p>'+esc(item.goal)+'</p><p>'+
        item.lessons.filter(lesson=>!lesson.review).length+' bài dạy · '+item.lessons.filter(lesson=>lesson.review).length+
        ' bài ôn · '+HSKStudy.catalog(item.number).length+' mục từ ở cấp này</p><a class="button secondary" href="#ma-tran/'+item.number+'">Xem nội dung</a></section>').join('')+'</div>';
    const target = HSKStudy.catalog(level.number);
    const entries = new Set(target.map(word=>word.han));
    const bundled = new Set();
    const lessonRows = [...level.lessons,...supplemental.filter(lesson=>lesson.level===level.number&&!lesson.plan.draft)]
      .map(lesson=>{
        const exact = [...new Set(lesson.words.map(word=>word.han).filter(han=>entries.has(han)))];
        exact.forEach(han=>bundled.add(han));
        const route = level.lessons.includes(lesson)?'bai':'bo-sung';
        const syntax = [...new Set(HSKLessons.numbers(lesson))].map(HSKLessons.pointLink).join(', ');
        const drill = lesson.plan?.recognition || '';
        return '<details class="panel"><summary>'+esc(lesson.title)+(lesson.review?' · Ôn':route==='bo-sung'?' · Bổ sung':'')+'</summary>'+
          '<p>'+esc(lesson.plan?.goal || lesson.note)+'</p>'+
          '<p><strong>Từ trong bài</strong> · '+lesson.words.map(word=>'<span lang="zh-CN">'+esc(word.han)+'</span>').join('、')+'</p>'+
          (drill?'<p><strong>Chữ nhận diện</strong> · <span lang="zh-CN">'+esc(drill)+'</span></p>':'')+
          (lesson.plan?.writing?'<p><strong>Chữ luyện viết</strong> · <span lang="zh-CN">'+esc(lesson.plan.writing)+'</span></p>':
          '<p><strong>Chữ luyện viết</strong> · Chưa có danh sách biên soạn riêng cho bài này.</p>')+
          '<p><strong>Ngữ pháp</strong> · '+syntax+'</p><p><strong>Học liệu</strong> · Milk tự biên soạn</p>'+
          '<p><strong>Duyệt theo đề cương</strong> · Cần đối chiếu mục tiêu, từ, chữ và cấu trúc.</p>'+
          '<a href="#'+route+'/'+lesson.id+'/doc">Mở bài</a></details>';
      }).join('');
    const duplicates = target.reduce((counts,word)=>counts.set(word.han,(counts.get(word.han)??0)+1),new Map());
    const repeated = [...duplicates].filter(([,n])=>n>1).map(([han])=>han);
    return '<section class="panel"><h2>HSK '+level.number+' · '+esc(level.title)+'</h2><p>'+esc(level.goal)+'</p>'+
      '<p>'+bundled.size+' mặt chữ trùng khớp giữa từ gắn trực tiếp vào bài và danh mục cấp này. '+
      target.filter(word=>!bundled.has(word.han)).length+' mục danh mục chưa xuất hiện trong danh sách từ chính của bài. Đây là đối chiếu theo mặt chữ, còn nghĩa, từ loại và mức độ bao phủ cần soát riêng.</p>'+
      '<p>'+target.length+' mục trong danh mục · '+repeated.length+' mặt chữ có nhiều mục'+
      (repeated.length?' ('+esc(repeated.join('、'))+')':'')+'.</p><p>Tham chiếu '+catalogLink+'.</p>'+
      '<a href="#ma-tran">Chọn cấp khác</a></section>'+lessonRows+
      '<section class="panel"><h2>Thực hành theo tình huống</h2><ul>'+HSK_SCENES.filter(([number])=>number===level.number)
        .map(([,slug,title,goal,terms])=>'<li><a href="#tinh-huong/'+slug+'">'+esc(title)+'</a> · '+esc(goal)+' <span lang="zh-CN">'+
          esc(terms.map(term=>term.split('|')[0]).join('、'))+'</span></li>').join('')+'</ul></section>';
  }

  return {ratingButtons,rate,clean,merge,record,notebook,bindNotebook,date,ratings,createMock,work,sceneLesson,matrix};
})();
