(() => {
  'use strict';

  const root = document.getElementById('noi-dung');
  const bloggerEdition = location.href.startsWith('about:srcdoc');
  const startPage = document.querySelector('meta[name="hsk-start-page"]')?.content;
  const progressVersion = 2;
  const storageKey = 'hoc-tieng-trung:hsk:v' + progressVersion;
  const levels = window.HSK_COURSE.map((level, index) => ({
    ...level, number: index + 1,
    lessons: HSKLessons.extension(index+1,level.lessons.map(([title, note, words, reading, id, plan]) => ({
      id, level: index + 1, title, note, plan,
      words: parseEntries(words), reading: parseEntries(reading)
    })))
  }));
  const lessons = levels.flatMap(level => level.lessons);
  const supplementalLessons = HSKLessons.supplementalLessons();
  const words = new Map(lessons.flatMap(lesson => lesson.words.map(word => [word.han, word])));
  const skills = { doc: 'Đọc', nghe: 'Nghe', viet: 'Viết', noi: 'Nói' };
  const legacyWords = { '名字': 'mingzi', '谢谢': 'xiexie', '不客气': 'bukeqi' };
  let storageOk = true;
  let state = readState();
  let exam;
  let finalExam;
  let mockExam;
  let stopMock = () => {};
  const unlocked = number => levels.slice(0,number-1).every(level => HSKStudy.passed(state.finals[level.number]));
  let stopMedia = () => {};
  let strokeScript;
  let pinyinRecordingsRequest;

  function parseEntries(source) {
    return source.split(';').map(entry => {
      const [han, pinyin, vi] = entry.split('|');
      return { han, pinyin, vi };
    });
  }

  function safe(text) {
    return String(text).replace(/[&<>"']/g, char => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[char]);
  }

  function cleanState(raw = {}) {
    const restored = { checks: {}, finals: {}, completed: {}, visited: {}, reviews: {}, scores: {}, drafts: {}, last: '' };
    for (const lesson of lessons) {
      const pair={};
      for(const key of ['current','review']){
        const score=raw.checks?.[lesson.id]?.[key];
        if(Number.isInteger(score)&&score>=0&&score<=100)pair[key]=score;
      }
      restored.checks[lesson.id]=pair;
      if (raw.completed?.[lesson.id] === true) restored.completed[lesson.id] = true;
      if (typeof raw.drafts?.[lesson.id] === 'string') restored.drafts[lesson.id] = raw.drafts[lesson.id].slice(0, 4000);
      if (raw.visited?.[lesson.id] === true) restored.visited[lesson.id] = true;
      if (raw.last === lesson.id) {
        restored.last = lesson.id;
        restored.visited[lesson.id] = true;
      }
    }
    for (const word of words.keys()) {
      const time = raw.reviews?.[word];
      if (Number.isFinite(time) && time > 0 && time < 8.64e15) restored.reviews[word] = time;
    }
    for (const { number } of levels) {
      if (HSKStudy.valid(raw.finals?.[number])) restored.finals[number] = Object.fromEntries(Object.keys(skills).map(key=>[key,raw.finals[number][key]]));
      const score = raw.scores?.[number];
      if (Number.isInteger(score) && score >= 0 && score <= 8) restored.scores[number] = score;
    }
    return Object.assign(restored, HSKRelease.clean(raw,words));
  }

  function readState() {
    try {
      const saved = localStorage.getItem(storageKey) ?? localStorage.getItem('hoc-tieng-trung:hsk:v1');
      const restored = cleanState(saved ? JSON.parse(saved) : {});
      if (!saved) {
        if (localStorage.getItem('hoc-tieng-trung:bai-chao-hoi:hoan-thanh') === 'true') {
          restored.completed['1-1'] = true;
        }
        for (const [han, oldKey] of Object.entries(legacyWords)) {
          const time = Number(localStorage.getItem('hoc-tieng-trung:lich-on:' + oldKey));
          if (Number.isFinite(time) && time > 0 && time < 8.64e15) restored.reviews[han] = time;
        }
      }
      return restored;
    } catch {
      storageOk = false;
      return cleanState();
    }
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state));
      storageOk = true;
    } catch {
      storageOk = false;
    }
    const warning = document.getElementById('storage-warning');
    if (warning) warning.textContent = storageOk ? '' : 'Trình duyệt đang chặn lưu tiến độ. Bạn có thể tải bản sao trong mục Tiến độ.';
    updateDue();
  }

  function dueWords() {
    const now = Date.now();
    return Array.from(words.values()).filter(word => !state.reviews[word.han] || state.reviews[word.han] <= now);
  }

  function reviewQueue() {
    const eligible = new Set(lessons.filter(lesson =>
      state.visited[lesson.id] || state.completed[lesson.id] || (!state.last && lesson.id === '1-1')
    ).flatMap(lesson => lesson.words.map(word => word.han)));
    const due = dueWords().filter(word => state.reviews[word.han] || eligible.has(word.han));
    return due.sort((a, b) =>
      Number(Boolean(state.reviews[b.han])) - Number(Boolean(state.reviews[a.han])) ||
      (state.reviews[a.han] || 0) - (state.reviews[b.han] || 0));
  }

  function updateDue() {
    const badge = document.getElementById('nav-due');
    const count = reviewQueue().length;
    badge.hidden = count === 0;
    badge.textContent = count;
  }

  function progress(level) {
    return level.lessons.filter(lesson => state.completed[lesson.id]).length;
  }

  function studyButton(label, hash, secondary = false) {
    return '<a class="button' + (secondary ? ' secondary' : '') + '" href="#' + hash + '">' + label + '</a>';
  }

  function heading(title, description, back, backLabel) {
    return '<div class="heading">' + (back ? '<a href="#' + back + '">' + backLabel + '</a>' : '') +
      '<h1>' + safe(title) + '</h1>' + (description ? '<p class="muted">' + safe(description) + '</p>' : '') + '</div>';
  }

  function mastered(lesson){
    const marks=state.checks[lesson.id] || {};
    return marks.current>=80 && (lesson.id==='1-1' || marks.review>=80);
  }

  function blocker(lesson){
    const previous=lessons.slice(0,lessons.indexOf(lesson));
    const hasHistory=!lesson.points && (state.visited[lesson.id] || Object.keys(state.checks[lesson.id]||{}).length);
    return previous.find(item=>!(hasHistory && item.points) && !mastered(item));
  }

  function home() {
    const next = lessons.find(lesson => lesson.id === state.last && !mastered(lesson) && !blocker(lesson) && unlocked(lesson.level)) ||
      lessons.find(lesson => unlocked(lesson.level) && !blocker(lesson) && !mastered(lesson)) || lessons[0];
    return '<section class="hero"><div><h1>Học tiếng Trung</h1><p>Luyện nghe, nói, đọc, viết theo lộ trình HSK 1–6. Chọn một cấp độ hoặc tiếp tục bài đang học.</p>' +
      studyButton('Học tiếp · ' + safe(next.title), 'bai/' + next.id + '/doc') +
      '</div><span class="hero-glyph" lang="zh-CN" aria-hidden="true">汉</span></section>' + beginnerLessons() +
      '<h2>Lộ trình HSK 1–6</h2><div class="grid">' + levels.map(level =>
        '<article class="panel level-card"><span class="eyebrow">HSK ' + level.number + '</span><h3>' + safe(level.title) +
        '</h3><p>' + safe(level.goal) + '</p><p class="muted">' + progress(level) + '/' + level.lessons.length +
        ' bài hoàn thành</p>' + studyButton((unlocked(level.number) ? 'Mở HSK ' : 'Đang khóa · HSK ') + level.number, 'hsk/' + level.number, true) + '</article>'
      ).join('') + '</div><section class="panel"><h2>Thực hành thêm</h2><div class="actions">'+
      studyButton('Tiếng Trung công việc','cong-viec')+studyButton('Luyện đề có giờ','luyen-de',true)+
      studyButton('Mục tiêu và nội dung từng cấp','ma-tran',true)+
      '</div></section><p class="muted">Các bài tự biên soạn tham chiếu đề cương HSK 2025. <a href="nen-tang.html">Bắt đầu với pinyin và bốn thanh điệu</a>.</p>';
  }

  function beginnerLessons() {
    return '<section class="panel"><h2>Bắt đầu từ nền tảng</h2><p>Học cách đọc Pinyin trước, rồi luyện đọc số.</p><div class="actions">' +
      studyButton('Bảng Pinyin', 'bang-pinyin') + studyButton('Số đếm', 'so-dem', true) + '</div></section>';
  }

  function showLevel(level) {
    const extra = supplementalLessons.filter(lesson => lesson.level === level.number && !lesson.plan.draft);
    const extraPanel = extra.length ? '<section class="panel"><h2>Bài bổ sung</h2><div class="actions">' +
      extra.map(lesson=>studyButton(safe(lesson.title),'bo-sung/'+lesson.id+'/doc',true)).join('') + '</div></section>' : '';
    return heading('HSK ' + level.number + ' · ' + level.title, level.goal, 'lo-trinh', 'Lộ trình') +
      (level.number === 1 ? beginnerLessons() : '') + '<section class="panel"><h2>Bài học</h2><p>' + safe(level.grammar) + '</p><ul class="lesson-list">' +
      level.lessons.map(lesson => '<li><div><strong>' + safe(lesson.title) + '</strong><br><span class="muted">' +
        (state.completed[lesson.id] ? 'Đã hoàn thành · ' : '')+(lesson.review ? 'Bài ôn' : 'Bài mới') + '</span></div>' +
        studyButton(blocker(lesson)?'Đang khóa':'Mở bài', 'bai/' + lesson.id + '/doc', true) + '</li>').join('') +
      '</ul></section>' + extraPanel + '<section class="panel"><h2>Thực hành theo tình huống</h2><div class="actions">'+
      HSK_SCENES.filter(([number])=>number===level.number).map(([,slug,title])=>studyButton(safe(title),'tinh-huong/'+slug,true)).join('')+
      '</div></section><section class="panel"><h2>Kiểm tra cấp độ</h2><p>8 câu luyện từ vựng, đọc và nghe dựa trên các bài trong cấp độ.</p>' +
      '<div class="actions">'+studyButton('Luyện đề ngắn', 'kiem-tra/' + level.number) +
      studyButton('Luyện đề có giờ','luyen-de/'+level.number,true)+'</div></section><section class="panel"><h2>Thi hết cấp</h2><p>Đọc, nghe, viết mỗi phần 10 câu. Nói gồm hai bản thu, tự chấm theo năm tiêu chí. Mỗi kỹ năng cần 70/100 trong cùng lần thi. Rời đề thi sẽ bắt đầu lại.</p><p>' + HSKStudy.summary(state.finals[level.number]) + '</p>' + studyButton('Thi hết cấp HSK '+level.number,'thi/'+level.number) + '</section>';
  }

  function soundButton(label, han, rate = 0.9) {
    return '<button class="secondary" type="button" data-say="' + safe(han) + '" data-rate="' + rate + '">' + safe(label) + '</button>';
  }

  function gloss(word) {
    return '<span lang="zh-CN" class="hanzi">' + safe(word.han) + '</span> <span class="pinyin">· ' + safe(word.pinyin) + ' · ' + safe(word.vi) + '</span>';
  }

  function pronunciationRows(source, usePinyinRecordings = false) {
    return '<ul class="words">' + parseEntries(source).map(row =>
      '<li class="word-row"><span>' + gloss(row) + '</span>' +
      (usePinyinRecordings ? pinyinExampleButton(row.pinyin) : soundButton('Nghe ' + row.pinyin, row.han, .82)) + '</li>'
    ).join('') + '</ul>';
  }

  const pinyinQuiz = [
    {prompt: 'Trong mā, đâu là thanh mẫu (âm đầu)?', options: ['m', 'a', 'ā'], answers: ['m'], why: 'm là âm đầu, a là vận mẫu và dấu ngang biểu thị thanh 1.'},
    {prompt: 'Cách viết nào mang thanh 3?', options: ['mǎ', 'mà', 'má'], answers: ['mǎ'], why: 'Dấu ˇ trên chữ a biểu thị thanh 3.'},
    {prompt: 'Khi ü đứng một mình thành âm tiết, Pinyin viết thế nào?', options: ['yu', 'wu', 'yi'], answers: ['yu'], why: 'Âm ü đứng riêng được viết thành yu.'},
    {prompt: 'Khi đọc bā rồi pā, âm đầu nào bật hơi mạnh hơn?', options: ['b', 'p'], answers: ['p'], why: 'Cả hai âm đều bắt đầu bằng cách khép hai môi. Khi mở môi, p có luồng hơi bật mạnh hơn.'},
    {prompt: 'Để chuyển từ i sang ü, bạn nên làm gì?', options: ['Giữ lưỡi như khi đọc i và tròn môi', 'Lùi lưỡi ra sau và mở rộng môi'], answers: ['Giữ lưỡi như khi đọc i và tròn môi'], why: 'Âm ü kết hợp vị trí lưỡi của i với môi tròn.'},
    {prompt: 'Trong ān và āng, tiếng nào kết thúc khi phần sau lưỡi nâng lên chạm vòm mềm?', options: ['ān', 'āng'], answers: ['āng'], why: 'Ở cuối -n, đầu lưỡi chạm lợi trên. Ở cuối -ng, phần sau lưỡi chạm vòm mềm.'}
  ];

  const initialGroups = [
    [
      ['b', '八', 'bā', 'Khép hai môi, mở nhanh rồi nối ngay với phần vần. Khi mở môi, hơi thoát nhẹ.'],
      ['p', '趴', 'pā', 'Khép hai môi như b. Khi mở môi, bật một luồng hơi rõ rồi nối với phần vần.'],
      ['m', '妈', 'mā', 'Khép hai môi và để âm vang qua mũi. Sau đó mở môi để đọc phần vần.'],
      ['f', '飞', 'fēi', 'Chạm nhẹ răng trên vào môi dưới rồi thổi hơi qua khe nhỏ.']
    ],
    [
      ['d', '搭', 'dā', 'Đặt đầu lưỡi lên lợi ngay sau răng trên, rồi hạ nhanh để nhả âm với ít hơi.'],
      ['t', '他', 'tā', 'Đặt lưỡi như d, rồi bật hơi rõ khi hạ đầu lưỡi.'],
      ['n', '拿', 'ná', 'Đặt đầu lưỡi lên lợi sau răng trên và để âm vang qua mũi.'],
      ['l', '拉', 'lā', 'Chạm đầu lưỡi lên lợi sau răng trên và để hơi đi qua hai bên lưỡi.']
    ],
    [
      ['g', '高', 'gāo', 'Nâng phần sau lưỡi chạm vòm mềm, rồi hạ nhanh để nhả âm với ít hơi.'],
      ['k', '开', 'kāi', 'Đặt lưỡi như g, rồi bật hơi rõ khi hạ lưỡi.'],
      ['h', '好', 'hǎo', 'Nâng phần sau lưỡi gần vòm mềm, để hơi đi qua khe tạo tiếng xát nhẹ.']
    ],
    [
      ['j', '鸡', 'jī', 'Đặt đầu lưỡi sau răng dưới, nâng phần trước lưỡi chạm vòm cứng rồi nhả nhanh với ít hơi.'],
      ['q', '七', 'qī', 'Đặt lưỡi như j, rồi bật hơi rõ khi nhả âm.'],
      ['x', '西', 'xī', 'Giữ đầu lưỡi sau răng dưới. Đưa phần trước lưỡi gần vòm cứng và để hơi đi qua khe.']
    ],
    [
      ['zh', '知', 'zhī', 'Nâng và hơi cong đầu lưỡi về phía sau lợi trên. Chạm rồi nhả nhanh với ít hơi.'],
      ['ch', '吃', 'chī', 'Đặt lưỡi như zh, rồi bật hơi rõ khi nhả âm.'],
      ['sh', '书', 'shū', 'Hơi cong đầu lưỡi về phía sau lợi trên và chừa khe để hơi tạo tiếng xát.'],
      ['r', '人', 'rén', 'Nâng đầu lưỡi về phía sau lợi trên. Giữ một khe nhỏ để hơi đi qua trong khi dây thanh rung.']
    ],
    [
      ['z', '早', 'zǎo', 'Đưa đầu lưỡi sát sau răng trên, chặn hơi một thoáng rồi nhả qua khe với ít hơi.'],
      ['c', '草', 'cǎo', 'Đặt lưỡi như z, rồi bật hơi rõ khi nhả âm.'],
      ['s', '三', 'sān', 'Đưa đầu lưỡi sát sau răng trên và để hơi đi qua khe liên tục.']
    ]
  ];

  const finalGroups = [
    [
      ['a', '啊', 'ā', 'Mở miệng rộng, thả lỏng hàm và giữ lưỡi thấp.'],
      ['o', '波', 'bō', 'Tròn môi. Trong bō, bạn sẽ nghe môi lướt nhẹ qua một âm gần u trước khi đến o.'],
      ['e', '饿', 'è', 'Mở miệng vừa phải, giữ môi thả lỏng và nâng phần sau lưỡi lên một chút.'],
      ['i', '衣', 'yī', 'Nâng phần trước lưỡi lên cao và hơi kéo hai khóe môi sang hai bên.'],
      ['u', '屋', 'wū', 'Tròn và hơi đưa môi ra trước. Nâng phần sau lưỡi.'],
      ['ü', '女', 'nǚ', 'Giữ lưỡi ở vị trí của i rồi tròn môi như u.']
    ],
    [
      ['ai', '爱', 'ài', 'Mở miệng ở a rồi nâng phần trước lưỡi về phía i.'],
      ['ei', '杯', 'bēi', 'Bắt đầu với lưỡi ở phía trước và miệng mở vừa. Khép dần về i.'],
      ['ao', '猫', 'māo', 'Mở miệng ở a rồi khép dần và tròn môi về cuối âm.'],
      ['ou', '口', 'kǒu', 'Bắt đầu với môi tròn, rồi khép môi thêm để lướt về u.'],
      ['ia', '家', 'jiā', 'Lướt nhanh qua i rồi mở miệng đến a.'],
      ['ie', '谢', 'xiè', 'Lướt qua i rồi mở hàm nhẹ, giữ lưỡi ở phía trước.'],
      ['iao', '小', 'xiǎo', 'Lướt từ i đến a, rồi khép dần và tròn môi ở cuối.'],
      ['iu', '六', 'liù', 'Đây là dạng viết gọn của iou. Lướt từ i qua o rồi khép về u.'],
      ['ua', '花', 'huā', 'Bắt đầu với môi tròn như u rồi mở nhanh đến a.'],
      ['uo', '多', 'duō', 'Bắt đầu với môi tròn và hẹp như u. Mở hàm thêm một chút, vẫn giữ môi tròn.'],
      ['uai', '快', 'kuài', 'Lướt từ u qua a rồi nâng phần trước lưỡi về phía i.'],
      ['ui', '水', 'shuǐ', 'Đây là dạng viết gọn của uei. Bắt đầu với môi tròn rồi lướt qua âm gần ê và khép về i.'],
      ['üe', '月', 'yuè', 'Bắt đầu với lưỡi như i và môi tròn. Mở hàm nhẹ và thả lỏng môi ở cuối.']
    ],
    [
      ['an', '三', 'sān', 'Bắt đầu với miệng mở. Kết thúc bằng cách chạm đầu lưỡi vào lợi sau răng trên.'],
      ['en', '门', 'mén', 'Giữ miệng mở nhẹ và môi thả lỏng, rồi chạm đầu lưỡi vào lợi trên.'],
      ['ang', '桑', 'sāng', 'Bắt đầu với miệng mở, rồi nâng phần sau lưỡi chạm vòm mềm để kết thúc bằng ng.'],
      ['eng', '灯', 'dēng', 'Bắt đầu với miệng mở nhẹ, rồi nâng phần sau lưỡi chạm vòm mềm.'],
      ['ong', '中', 'zhōng', 'Tròn môi và giữ lưỡi về phía sau. Kết thúc bằng ng.'],
      ['ian', '天', 'tiān', 'Lướt qua i, mở hàm vừa phải rồi kết thúc bằng n. Phần giữa mở ít hơn a.'],
      ['in', '新', 'xīn', 'Giữ lưỡi trước như khi đọc i rồi chạm đầu lưỡi vào lợi trên.'],
      ['iang', '想', 'xiǎng', 'Lướt từ i đến a, rồi nâng phần sau lưỡi để kết thúc bằng ng.'],
      ['ing', '听', 'tīng', 'Bắt đầu ở i, rồi nâng phần sau lưỡi để kết thúc bằng ng.'],
      ['iong', '用', 'yòng', 'Tròn môi khi lướt qua âm đầu của vần rồi kết thúc bằng ng.'],
      ['uan', '关', 'guān', 'Lướt từ u đến a rồi chạm đầu lưỡi vào lợi trên để kết thúc bằng n.'],
      ['un', '春', 'chūn', 'Đây là dạng viết gọn của uen. Lướt từ u qua âm giữa rồi kết thúc bằng n.'],
      ['uang', '黄', 'huáng', 'Lướt từ u đến a, rồi nâng phần sau lưỡi để kết thúc bằng ng.'],
      ['ueng', '翁', 'wēng', 'Viết là weng khi đứng riêng. Lướt nhanh từ u rồi nhả môi, kết thúc bằng ng.'],
      ['üan', '圆', 'yuán', 'Bắt đầu ở ü, mở hàm nhẹ và kết thúc bằng n. Phần giữa mở ít hơn a.'],
      ['ün', '云', 'yún', 'Giữ lưỡi như i và môi tròn rồi chạm đầu lưỡi vào lợi trên để kết thúc bằng n.']
    ],
    [
      ['er', '二', 'èr', 'Mở miệng vừa phải rồi nâng và hơi cong đầu lưỡi về phía sau, để đầu lưỡi cách vòm miệng.']
    ]
  ];

  // Combinations cross-checked against https://pinyin.info/rules/initials_finals.html.
  // The first column holds the standard spelling when there is no initial.
  const syllableRows = [
    ['a', 'a', 'b p m f d t n l g k h z c s zh ch sh'],
    ['o', 'o', 'b p m f'],
    ['e', 'e', 'm d t n l g k h z c s zh ch sh r'],
    ['i', 'yi', 'b p m d t n l j q x z c s zh ch sh r'],
    ['u', 'wu', 'b p m f d t n l g k h z c s zh ch sh r'],
    ['ü', 'yu', 'n l j q x'],
    ['ai', 'ai', 'b p m d t n l g k h z c s zh ch sh'],
    ['ei', 'ei', 'b p m f d t n l g k h z zh sh'],
    ['ao', 'ao', 'b p m d t n l g k h z c s zh ch sh r'],
    ['ou', 'ou', 'p m f d t n l g k h z c s zh ch sh r'],
    ['ia', 'ya', 'd l j q x'],
    ['ie', 'ye', 'b p m d t n l j q x'],
    ['iao', 'yao', 'b p m d t n l j q x'],
    ['iu', 'you', 'm d n l j q x'],
    ['ua', 'wa', 'g k h zh ch sh r'],
    ['uo', 'wo', 'd t n l g k h z c s zh ch sh r'],
    ['uai', 'wai', 'g k h zh ch sh'],
    ['ui', 'wei', 'd t g k h z c s zh ch sh r'],
    ['üe', 'yue', 'n l j q x'],
    ['an', 'an', 'b p m f d t n l g k h z c s zh ch sh r'],
    ['en', 'en', 'b p m f d n g k h z c s zh ch sh r'],
    ['ang', 'ang', 'b p m f d t n l g k h z c s zh ch sh r'],
    ['eng', 'eng', 'b p m f d t n l g k h z c s zh ch sh r'],
    ['ong', '', 'd t n l g k h z c s zh ch r'],
    ['ian', 'yan', 'b p m d t n l j q x'],
    ['in', 'yin', 'b p m n l j q x'],
    ['iang', 'yang', 'n l j q x'],
    ['ing', 'ying', 'b p m d t n l j q x'],
    ['iong', 'yong', 'j q x'],
    ['uan', 'wan', 'd t n l g k h z c s zh ch sh r'],
    ['un', 'wen', 'd t n l g k h z c s zh ch sh r'],
    ['uang', 'wang', 'g k h zh ch sh'],
    ['ueng', 'weng', ''],
    ['üan', 'yuan', 'j q x'],
    ['ün', 'yun', 'j q x'],
    ['er', 'er', ''],
    ['ê', 'ê', '']
  ];

  const toneMarks = ['\u0304', '\u0301', '\u030c', '\u0300'];
  const toneNames = ['Thanh 1', 'Thanh 2', 'Thanh 3', 'Thanh 4', 'Thanh nhẹ'];
  const finalAliases = { iu: 'iou', ui: 'uei', un: 'uen' };
  const syllableExamples = [
    ['妈', 'mā'], ['麻', 'má'], ['马', 'mǎ'], ['骂', 'mà'], ['吗', 'ma'],
    ['八', 'bā'], ['拔', 'bá'], ['靶', 'bǎ'], ['爸', 'bà'], ['吧', 'ba'],
    ['趴', 'pā'], ['批', 'pī'], ['波', 'bō'], ['泼', 'pō'], ['婆', 'pó'], ['破', 'pò'],
    ['水', 'shuǐ'], ['睡', 'shuì'], ['国', 'guó'], ['果', 'guǒ'], ['过', 'guò'],
    ['女', 'nǚ'], ['绿', 'lǜ'], ['二', 'èr'], ['欸', 'ê'],
    ['摁', 'èn'], ['哼', 'hēng'], ['诶', 'ēi'], ['昂', 'áng'], ['噢', 'ō'],
    ['嗲', 'diǎ'], ['嘚', 'dē'], ['忒', 'tēi'], ['剋', 'kēi'],
    ['裒', 'póu'], ['耨', 'nòu'], ['这', 'zhèi'], ['恁', 'nèn'],
    ['喏', 'nuò'], ['馕', 'náng'], ['俩', 'liǎ'], ['特', 'tè'],
    ['得', 'děi'], ['扽', 'dèn'], ['黁', 'nún'], ['挼', 'ruá'],
    ['谁', 'shéi'], ['贼', 'zéi'], ['嗖', 'sōu'], ['怂', 'sǒng'], ['欻', 'chuā'],
    ['嘎', 'gā'], ['佛', 'fó'], ['么', 'me'], ['色', 'sè'],
    ['怒', 'nù'], ['苏', 'sū'], ['奶', 'nǎi'], ['熬', 'áo'], ['欧', 'ōu'],
    ['否', 'fǒu'], ['凑', 'còu'], ['恰', 'qià'], ['瞥', 'piē'], ['谬', 'miù'],
    ['阔', 'kuò'], ['戳', 'chuō'], ['拽', 'zhuài'], ['踹', 'chuài'], ['瑞', 'ruì'],
    ['虐', 'nüè'], ['略', 'lüè'], ['绝', 'jué'], ['餐', 'cān'], ['怎', 'zěn'], ['岑', 'cén'],
    ['森', 'sēn'], ['康', 'kāng'], ['桑', 'sāng'], ['鞥', 'ēng'], ['崩', 'bēng'],
    ['坑', 'kēng'], ['僧', 'sēng'], ['容', 'róng'], ['宾', 'bīn'], ['民', 'mín'], ['娘', 'niáng'],
    ['宁', 'níng'], ['窘', 'jiǒng'], ['栓', 'shuān'], ['窜', 'cuàn'], ['润', 'rùn'],
    ['尊', 'zūn'], ['孙', 'sūn'], ['筐', 'kuāng'], ['翁', 'wēng'], ['军', 'jūn'], ['训', 'xùn'],
    ['捏', 'niē'], ['赞', 'zàn']
  ];

  function syllableKey(text) {
    return text.trim().toLowerCase().replace(/u:|v/g, 'ü').normalize('NFD')
      .replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC');
  }

  function syllableTone(pinyin) {
    const index = toneMarks.findIndex(mark => pinyin.normalize('NFD').includes(mark));
    return index < 0 ? 4 : index;
  }

  function pinyinExampleButton(pinyin, key = pinyin === 'māma' ? 'ma5' : syllableKey(pinyin) + (syllableTone(pinyin) + 1)) {
    return '<button type="button" class="secondary" data-pinyin-recording="' + safe(key) + '">Nghe ' + safe(pinyin) + '</button>';
  }

  function loadPinyinRecordings() {
    if (window.HSK_PINYIN_RECORDINGS) return Promise.resolve(window.HSK_PINYIN_RECORDINGS);
    pinyinRecordingsRequest ||= new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = 'pinyin-recordings.js';
      script.onload = () => window.HSK_PINYIN_RECORDINGS ? resolve(window.HSK_PINYIN_RECORDINGS) : reject(new Error('Pinyin recordings'));
      script.onerror = () => {
        script.remove();
        reject(new Error('Pinyin recordings'));
      };
      document.head.append(script);
    }).catch(error => {
      pinyinRecordingsRequest = undefined;
      throw error;
    });
    return pinyinRecordingsRequest;
  }

  function bloggerPinyinRecording(key) {
    if (key === 'ju4') {
      return 'https://raw.githubusercontent.com/davinfifield/mp3-chinese-pinyin-sound/aa25ecce7b7fb02757b2c2b8e3c01aa975812edc/mp3/ju4.mp3';
    }
    const directory = 'https://raw.githubusercontent.com/hugolpz/audio-cmn/f759a0f18f27690742957619e1248ed91e9b3f2c/18k-abr/';
    return directory + (key === 'ma5' ? 'hsk/cmn-' + encodeURIComponent('妈妈')
      : 'syllabs/cmn-' + key.replace('ü', 'v')) + '.mp3';
  }

  function markSyllable(syllable, tone) {
    if (tone === 4) return syllable;
    const vowel = syllable.match(/a|e|o(?=u)/)?.[0];
    const position = vowel ? syllable.indexOf(vowel) : syllable.search(/[aeêiouü][^aeêiouü]*$/u);
    return (syllable.slice(0, position + 1) + toneMarks[tone] + syllable.slice(position + 1)).normalize('NFC');
  }

  function buildSyllableChart() {
    const initials = initialGroups.flat();
    const finals = finalGroups.flat();
    const columns = ['', ...initials.map(([symbol]) => symbol)];
    const rows = syllableRows.map(([final, bare, allowed]) => {
      const endings = allowed.split(' ');
      const cells = columns.slice(1).map(initial => endings.includes(initial)
        ? initial + (/^[jqx]$/.test(initial) ? final.replace('ü', 'u') : final)
        : '');
      return { final, cells: [bare, ...cells] };
    });
    const bySyllable = new Map(rows.flatMap(({ final, cells }) => cells.flatMap((key, index) => key
      ? [[key, { key, final, initial: columns[index], examples: new Map() }]]
      : [])));
    const guides = new Map([...initials, ...finals].map(([symbol, han, pinyin, guide]) => [symbol, guide]));
    guides.set('ê', 'Mở hàm vừa phải, giữ môi thả lỏng và phần trước lưỡi hướng về phía vòm cứng. Âm này hiếm khi đứng riêng.');
    const addExample = (han, pinyin) => {
      const item = bySyllable.get(syllableKey(pinyin));
      if (!item) return;
      const tone = syllableTone(pinyin);
      if (!item.examples.has(tone)) item.examples.set(tone, han);
    };
    syllableExamples.forEach(([han, pinyin]) => addExample(han, pinyin));
    HSK_WORDS.forEach(([, han, pinyin]) => {
      if (/^\p{Script=Han}$/u.test(han)) addExample(han, pinyin);
    });
    return { columns, rows, bySyllable, guides };
  }

  function showSyllableChart() {
    return '<section class="panel"><h2>Tra âm tiết Pinyin</h2>' +
      '<label for="pinyin-search">Tìm theo âm tiết, thanh mẫu hoặc vận mẫu</label>' +
      '<div class="actions"><input id="pinyin-search" type="search" autocomplete="off" spellcheck="false" placeholder="Ví dụ ma, shui, iao, nǚ">' +
      '<button id="pinyin-clear" class="secondary" type="button">Xóa</button></div>' +
      '<p id="pinyin-search-status" class="muted" role="status"></p><div id="pinyin-search-results" class="actions"></div>' +
      '<details id="pinyin-matrix"><summary>Bảng ghép thanh mẫu và vận mẫu</summary>' +
      '<p>Chạm vào một ô để nghe âm mẫu. Vuốt ngang để xem thêm thanh mẫu. Ký hiệu ∅ là ô không có âm đầu và dấu · chỉ tổ hợp không dùng trong bảng.</p>' +
      '<div class="pinyin-table-scroll" role="region" aria-label="Bảng ghép âm tiết Pinyin" tabindex="0"></div></details>' +
      '<p id="pinyin-playback" class="feedback" role="status"></p><div id="pinyin-selected"></div></section>';
  }

  function bindSyllableChart() {
    const { columns, rows, bySyllable, guides } = buildSyllableChart();
    const search = document.getElementById('pinyin-search');
    const status = document.getElementById('pinyin-search-status');
    const results = document.getElementById('pinyin-search-results');
    const selected = document.getElementById('pinyin-selected');
    const matrix = document.getElementById('pinyin-matrix');
    const playback = document.getElementById('pinyin-playback');
    const lesson = document.getElementById('pinyin-lesson');
    const audio = new Audio();
    let playbackRequest = 0;
    stopMedia = () => {
      playbackRequest++;
      audio.pause();
    };
    if (!bloggerEdition) {
      loadPinyinRecordings().catch(() => {
        if (playback.isConnected && !playback.textContent) playback.textContent = 'Chưa tải được tệp âm mẫu Pinyin.';
      });
    }
    let selectedKey = '';
    const syllableButton = key => '<button type="button" class="secondary" data-pinyin-syllable="' + key +
      '" aria-pressed="' + (key === selectedKey) + '">' + key + '</button>';

    function select(item) {
      if (selectedKey) {
        for (const button of root.querySelectorAll('[data-pinyin-syllable="' + selectedKey + '"]')) button.setAttribute('aria-pressed', 'false');
      }
      selectedKey = item?.key ?? '';
      if (!item) {
        selected.replaceChildren();
        return;
      }
      const { key, final, initial, examples } = item;
      for (const button of root.querySelectorAll('[data-pinyin-syllable="' + key + '"]')) button.setAttribute('aria-pressed', 'true');
      const specialI = final === 'i' && /^(z|c|s|zh|ch|sh|r)$/.test(initial);
      const finalGuide = specialI
        ? 'Giữ vị trí lưỡi gần như lúc bật âm đầu và ngân tiếp. Chữ i ở đây có âm khác i trong yī.'
        : guides.get(final);
      selected.innerHTML = '<h3>' + key + '</h3>' +
        '<p><strong>Cách phát âm</strong></p><ul>' +
        (initial ? '<li><strong>' + initial + '</strong> · ' + guides.get(initial) + '</li>' : '<li>Bắt đầu ngay ở phần vần.</li>') +
        '<li><strong>' + final + '</strong> · ' + finalGuide + '</li></ul>' +
        '<p class="muted">Bản ghi âm minh họa cách đọc từng thanh. Một số cách ghép thanh hiếm gặp và chưa có chữ Hán mẫu trong bài.</p>' +
        '<ul class="words">' + toneNames.map((name, tone) => {
          const pinyin = markSyllable(key, tone);
          const example = examples.get(tone);
          const maNeutral = key === 'ma' && tone === 4;
          if (!example && tone === 4 && !maNeutral) return '';
          const listen = maNeutral ? pinyinExampleButton('māma', 'ma5')
            : key !== 'ê' && tone < 4 ? pinyinExampleButton(pinyin, key + (tone + 1)) : '';
          return '<li class="word-row"><span>' + name + ' · <strong lang="zh-Latn-pinyin">' + pinyin + '</strong> · ' +
            (maNeutral ? '<span lang="zh-CN">妈妈</span> (tiếng thứ hai đọc nhẹ)' :
              example ? '<span lang="zh-CN">' + safe(example) + '</span>' : '<span class="muted">Chưa có chữ mẫu</span>') +
            '</span>' + listen + '</li>';
        }).join('') + '</ul>';
    }

    function updateResults() {
      const query = syllableKey(search.value);
      const matches = query ? [...bySyllable.values()].filter(({ key, final, initial }) =>
        key.startsWith(query) || final === query || initial === query || finalAliases[final] === query
      ).sort((a, b) => Number(b.key === query) - Number(a.key === query)) : [];
      status.textContent = query ? (matches.length ? matches.length + ' âm tiết tìm thấy.' : 'Không tìm thấy âm tiết phù hợp.')
        : 'Chọn một âm tiết để nghe mẫu và xem các dấu thanh.';
      playback.textContent = '';
      results.innerHTML = (query ? matches.map(item => item.key) : ['ma', 'shui', 'nü']).map(syllableButton).join('');
      select(query ? matches[0] : bySyllable.get('ma'));
    }

    search.addEventListener('input', updateResults);
    document.getElementById('pinyin-clear').onclick = () => {
      search.value = '';
      updateResults();
      search.focus();
    };
    async function playRecording(key, pinyin, status) {
      const request = ++playbackRequest;
      audio.pause();
      window.speechSynthesis?.cancel();
      try {
        const recordings = bloggerEdition ? null : window.HSK_PINYIN_RECORDINGS || await loadPinyinRecordings();
        if (request !== playbackRequest) return;
        if (recordings && !Object.hasOwn(recordings, key)) {
          status.textContent = 'Chưa có bản ghi âm cho ' + pinyin + '.';
          return;
        }
        audio.src = bloggerEdition ? bloggerPinyinRecording(key) : 'data:audio/mpeg;base64,' + recordings[key];
        await audio.play();
        if (request === playbackRequest) status.textContent = 'Âm mẫu · ' + pinyin;
      } catch {
        if (request === playbackRequest) status.textContent = 'Chưa phát được âm mẫu. Hãy bấm nghe lại.';
      }
    }

    function playSyllable(event) {
      const button = event.target.closest('[data-pinyin-syllable]');
      if (!button) return;
      const item = bySyllable.get(button.dataset.pinyinSyllable);
      select(item);
      const availableExample = [0, 1, 2, 3].find(tone => item.examples.has(tone));
      const tone = availableExample ?? 0;
      if (item.key === 'ê') {
        stopMedia();
        playback.textContent = 'Chưa có bản ghi âm riêng cho ê.';
      } else playRecording(item.key + (tone + 1), markSyllable(item.key, tone), playback);
    }

    results.addEventListener('click', playSyllable);
    matrix.addEventListener('click', playSyllable);
    lesson.addEventListener('click', event => {
      const button = event.target.closest('[data-pinyin-recording]');
      if (button) {
        const status = button.closest('#pinyin-selected') ? playback : document.getElementById('audio-status');
        playRecording(button.dataset.pinyinRecording, button.textContent.slice(5), status);
      }
    });
    matrix.addEventListener('toggle', () => {
      const table = matrix.querySelector('.pinyin-table-scroll');
      if (matrix.open && !table.firstElementChild) table.innerHTML =
        '<table><thead><tr><th scope="col">Vần</th>' + columns.map(initial => '<th scope="col">' + (initial || '∅') + '</th>').join('') +
        '</tr></thead><tbody>' + rows.map(({ final, cells }) => '<tr><th scope="row">' + final + '</th>' +
          cells.map(key => '<td>' + (key ? syllableButton(key) : '·') + '</td>').join('') + '</tr>').join('') + '</tbody></table>';
    });
    updateResults();
  }

  function pronunciationGroups(groups, titles = []) {
    return groups.map((group, index) =>
      '<details' + (index === 0 ? ' open' : '') + '><summary' + (titles[index] ? '' : ' lang="zh-Latn-pinyin"') + '>' +
      (titles[index] || group.map(([symbol]) => symbol).join(' · ')) + '</summary><ul class="words">' +
      group.map(([symbol, han, pinyin, guide]) => '<li class="word-row"><span><strong lang="zh-Latn-pinyin">' +
        symbol + '</strong> · <span lang="zh-CN">' + han + '</span> · <span lang="zh-Latn-pinyin">' + pinyin + '</span><br>' +
        guide + '</span>' + pinyinExampleButton(pinyin) + '</li>').join('') + '</ul></details>'
    ).join('');
  }

  function showPinyin() {
    return '<div id="pinyin-lesson">' + heading('Bảng Pinyin', 'HSK 1 · Cách đọc chữ Hán bằng chữ cái Latin', 'hsk/1', 'Trở về HSK 1') +
      '<section class="panel"><h2>Đọc một âm tiết</h2>' +
      '<p>Ví dụ, 妈 (mā, mẹ) có âm đầu m, phần vần a và thanh 1. Một số âm tiết chỉ có phần vần và thanh, như 爱 (ài, yêu).</p></section>' +
      showSyllableChart() +
      '<section class="panel"><h2>Thanh mẫu (âm đầu)</h2><h3>Cách phát âm</h3>' +
      '<p>Cầm một mẩu giấy mỏng trước miệng. Đọc bā rồi pā với cùng âm lượng. Khi đọc pā, luồng hơi thường làm giấy lay mạnh hơn.</p>' +
      pronunciationGroups(initialGroups) + '</section>' +
      '<section class="panel"><h2>Vận mẫu (phần vần)</h2>' +
      '<h3>Cách phát âm vận mẫu</h3>' +
      '<p>Nghe mẫu rồi đọc theo. Khi đọc vần ghép, lướt liền giữa các âm. Để phân biệt -n và -ng, nghe sān rồi sāng và để ý phần lưỡi chạm lợi hay vòm miệng khi kết thúc.</p>' +
      pronunciationGroups(finalGroups, ['Vần đơn', 'Vần ghép', 'Vần mũi (-n và -ng)', 'Vần er']) +
      '<p>Khi i, u hoặc ü tự tạo thành âm tiết, viết tương ứng là yi, wu và yu. Trong ju, qu, xu, chữ u ghi âm ü. Sau n hoặc l, hai chấm được giữ lại, như nǚ và lǜ.</p>' +
      pronunciationRows('衣|yī|áo;屋|wū|nhà;鱼|yú|cá;女|nǚ|nữ', true) + '</section>' +
      '<section class="panel"><h2>Bốn thanh và thanh nhẹ</h2>' +
      '<p>Thanh 1 cao và ngang. Thanh 2 đi lên. Thanh 3 hạ thấp rồi lên khi đọc riêng. Thanh 4 đi xuống nhanh. Thanh nhẹ thường đọc ngắn và viết không dấu, như tiếng thứ hai trong māma.</p>' +
      pronunciationRows('妈|mā|mẹ;麻|má|cây gai;马|mǎ|ngựa;骂|mà|mắng;妈妈|māma|mẹ', true) + '</section>' +
      HSKLessons.quiz('pinyin', 'Luyện nhanh', pinyinQuiz) +
      '<p class="muted">Bản ghi âm của Chen Wang và Yue Tan thuộc <a href="https://github.com/hugolpz/audio-cmn">Audio-cmn</a> (CC BY-SA). Một bản ghi từ bộ <a href="https://github.com/davinfifield/mp3-chinese-pinyin-sound">Pinyin của David Fifield</a> (Unlicense).</p>' +
      '<div class="actions">' + studyButton('Học tiếp Số đếm', 'so-dem') + '</div></div>';
  }

  const countingQuiz = [
    {prompt: 'Chọn cách viết số 17.', options: ['十七', '七十', '十一'], answers: ['十七'], why: '十 là 10. Thêm 七 ở sau để được 17.'},
    {prompt: 'Gõ chữ Hán cho số 42.', answers: ['四十二'], why: '四十 là 40. Thêm 二 ở sau để được 42.'},
    {prompt: 'Cách nói nào thường dùng khi gọi hai cốc trà?', options: ['两杯茶', '两茶', '杯两茶'], answers: ['两杯茶'], why: 'Đặt 两 trước lượng từ 杯, rồi đến tên đồ uống.'},
    {prompt: 'Gõ chữ Hán cho số 105.', answers: ['一百零五'], why: 'Hàng chục trống, nhưng còn 5 ở hàng đơn vị, nên đọc 零 một lần.'},
    {prompt: 'Chọn cách viết số 1.005.', options: ['一千零五', '一千五百', '一千零五十'], answers: ['一千零五'], why: 'Hàng trăm và hàng chục đều trống. Dùng một chữ 零 cho cả hai vị trí liên tiếp.'},
    {prompt: 'Gõ chữ Hán cho số 2.300.', answers: ['两千三百', '二千三百'], why: '2.300 là 2 nghìn cộng 3 trăm. Trước 千, cả 两 và 二 đều dùng được.'},
    {prompt: 'Chọn cách viết số 1.000.000.', options: ['一万', '十万', '一百万'], answers: ['一百万'], why: 'Một triệu bằng 100 × 10.000, nên đọc 一百 rồi thêm 万.'},
    {prompt: 'Gõ chữ Hán cho số 1.250.000.', answers: ['一百二十五万'], why: '1.250.000 bằng 125 × 10.000, nên đọc 一百二十五 rồi thêm 万.'}
  ];

  function showCounting() {
    const digits = '零|líng|0;一|yī|1;二|èr|2;三|sān|3;四|sì|4;五|wǔ|5;六|liù|6;七|qī|7;八|bā|8;九|jiǔ|9;十|shí|10';
    const examples = '十一|shíyī|11;二十|èrshí|20;二十五|èrshíwǔ|25;九十九|jiǔshíjiǔ|99';
    const quantities = '二十二|èrshí’èr|22;两口人|liǎng kǒu rén|hai người trong gia đình;两杯茶|liǎng bēi chá|hai cốc trà';
    const hundredsAndThousands = [
      '一百|yì bǎi|100',
      '一百一十|yì bǎi yì shí|110',
      '三百四十二|sān bǎi sìshí’èr|342',
      '一千|yì qiān|1.000',
      '五千六百七十八|wǔ qiān liù bǎi qīshíbā|5.678'
    ].join(';');
    const numbersWithZero = [
      '一百零五|yì bǎi líng wǔ|105',
      '一千零五|yì qiān líng wǔ|1.005',
      '三千零五十|sān qiān líng wǔshí|3.050'
    ].join(';');
    const numbersWithWan = [
      '一万|yí wàn|10.000',
      '十万|shí wàn|100.000',
      '一百万|yì bǎi wàn|1.000.000',
      '一百万零五|yì bǎi wàn líng wǔ|1.000.005',
      '一百二十五万|yì bǎi èrshíwǔ wàn|1.250.000',
      '一百二十三万四千五百六十七|yì bǎi èrshísān wàn sì qiān wǔ bǎi liùshíqī|1.234.567'
    ].join(';');
    return heading('Số đếm', 'HSK 1 · Từ số 0 đến hàng triệu', 'hsk/1', 'Trở về HSK 1') +
      '<section class="panel"><h2>Từ 0 đến 10</h2>' + pronunciationRows(digits) + '</section>' +
      '<section class="panel"><h2>Từ 11 đến 99</h2>' +
      '<p>Với số từ 11 đến 19, đọc 十 rồi thêm chữ số hàng đơn vị. Từ 20 trở lên, đọc số hàng chục trước 十, rồi thêm hàng đơn vị nếu có.</p>' + pronunciationRows(examples) + '</section>' +
      '<section class="panel"><h2>Hàng trăm và hàng nghìn</h2>' +
      '<p>百 (bǎi) là trăm và 千 (qiān) là nghìn. Đọc từ hàng lớn đến hàng nhỏ, đặt chữ số trước tên hàng. Sau hàng trăm hoặc hàng nghìn, đọc đủ 一十 nếu hàng chục có chữ số 1, như 一百一十 (110).</p>' +
      pronunciationRows(hundredsAndThousands) + '</section>' +
      '<section class="panel"><h2>Khi nào đọc 零?</h2>' +
      '<p>Đọc 零 một lần cho một hoặc nhiều số 0 liên tiếp nằm giữa các chữ số khác 0. Bỏ qua số 0 ở cuối. Trong 3.050, đọc 零 cho hàng trăm trống rồi đọc 五十.</p>' +
      pronunciationRows(numbersWithZero) + '</section>' +
      '<section class="panel"><h2>Từ mười nghìn đến hàng triệu</h2>' +
      '<p>万 (wàn) bằng 10.000. Để đọc số lớn, tách bốn chữ số từ bên phải. Đọc phần bên trái rồi thêm 万. Sau đó đọc phần còn lại nếu lớn hơn 0.</p>' +
      '<p>Ví dụ, 1.234.567 tách thành <strong>123 | 4567</strong>. Phần đầu là 一百二十三万 (123 × 10.000), phần sau là 四千五百六十七 (4.567). Với 1.000.005, thêm 零 trước 五 để nối qua ba hàng trống ở đầu nhóm bên phải.</p>' +
      pronunciationRows(numbersWithWan) + '</section>' +
      '<section class="panel"><h2>Khi nào dùng 二 và 两?</h2>' +
      '<p>Dùng 二 khi đọc số 2 và trong các số như 22. Khi nói số lượng là hai, thường dùng 两 trước lượng từ như 口 hoặc 杯. Ở đầu số, bạn cũng sẽ nghe 两 trước 百, 千 và 万, như 两千 (2.000). Trong bài này, cả 二千 và 两千 đều được chấp nhận.</p>' + pronunciationRows(quantities) + '</section>' +
      HSKLessons.quiz('counting', 'Luyện nhanh', countingQuiz);
  }

  function linkedSentence(text, vocabulary) {
    const terms = [...vocabulary].sort((a, b) => b.han.length - a.han.length);
    const byWord = new Map(terms.map(word => [word.han, word]));
    const pattern = new RegExp('(' + terms.map(word => word.han).join('|') + ')', 'gu');
    return text.split(pattern).map(chunk => byWord.has(chunk)
      ? '<button class="inline" lang="zh-CN" type="button" data-word="' + safe(chunk) + '">' + safe(chunk) + '</button>'
      : safe(chunk)).join('');
  }

  function readLesson(lesson, lessonRoute = 'bai') {
    const intro = lesson.plan ? HSKLessons.lessonIntro(lesson) : '';
    const review = lesson.plan ? HSKLessons.quiz('lesson-review', 'Bài ôn', lesson.plan.review) : '';
    const oralReview = lesson.plan?.oralReview
      ? '<section class="panel"><h2>Ôn nói</h2><p>' + safe(lesson.plan.oralReview) + '</p>' +
        studyButton('Mở phần Nói', lessonRoute + '/' + lesson.id + '/noi', true) + '</section>'
      : '';
    return intro + '<section class="panel"><h2>Bài đọc</h2><p class="muted">Chạm vào từ có gạch chân để tra nghĩa.</p>' +
      '<p id="gloss" class="notice" role="status"></p>' + lesson.reading.map(line =>
        '<div class="sentence"><p class="hanzi" lang="zh-CN">' + linkedSentence(line.han, lesson.words) +
        '</p><details' + (lesson.level <= 2 ? ' open' : '') + '><summary>Pinyin và nghĩa</summary><p class="pinyin">' + safe(line.pinyin) + '</p><p>' +
        safe(line.vi) + '</p></details>' + soundButton('Nghe câu', line.han) + '</div>'
      ).join('') + '</section><section class="panel"><h2>Từ cần nhớ</h2><ul class="words">' +
      lesson.words.map(word => '<li class="word-row"><span>' + gloss(word) + '</span>' + soundButton('Nghe từ', word.han, .82) + '</li>').join('') +
      '</ul><h3>Mẫu câu</h3><p>' + safe(lesson.note) + '</p></section>' + review + oralReview;
  }

  function normalizeHan(value) {
    return value.normalize('NFKC').replace(/[\p{P}\p{Z}\s]/gu, '');
  }

  function normalizePinyin(value) {
    return value.normalize('NFD').toLowerCase().replace(/u\u0308/gu, 'v')
      .replace(/u:/gu, 'v').replace(/[\p{M}\p{P}\p{Z}\s]/gu, '');
  }

  function listeningEntry(lesson) {
    return lesson.level <= 2 ? lesson.words.at(-1) : lesson.reading.at(-1);
  }

  function listenLesson(lesson) {
    const sample = listeningEntry(lesson);
    const pinyin = lesson.level <= 2;
    return '<section class="panel"><h2>Nghe và chép lại</h2><p>' +
      (pinyin ? 'Nghe từ rồi nhập pinyin. Có thể gõ không dấu thanh.' : 'Nghe câu rồi gõ lại bằng chữ Hán. Có thể bỏ dấu câu.') + '</p>' +
      soundButton('Nghe', sample.han, .94) + ' ' + soundButton('Nghe chậm', sample.han, .72) +
      '<form id="listening-form"><label for="listen-answer">Câu trả lời</label><input id="listen-answer" autocomplete="off" autocapitalize="off" required>' +
      '<div class="actions"><button>Kiểm tra</button><button class="secondary" type="button" id="show-listen-answer">Xem đáp án</button></div></form>' +
      '<div id="listen-result" class="feedback" role="status"></div></section>';
  }

  function writingPrompt(lesson) {
    if (lesson.level === 1) return 'Viết một câu ngắn theo mẫu. Bạn có thể đổi tên hoặc chi tiết trong bài.';
    if (lesson.level === 2) return 'Viết hai câu về một tình huống tương tự. Dùng mẫu câu của bài ít nhất một lần.';
    if (lesson.level === 3) return 'Viết 2–3 câu kể một tình huống tương tự, có nguyên nhân và cách xử lý.';
    if (lesson.level === 4) return 'Viết 3–4 câu nêu ý kiến về chủ đề. Dùng mẫu câu của bài để liên kết hai ý.';
    if (lesson.level === 5) return 'Viết một đoạn ngắn tóm tắt ý chính rồi nêu quan điểm riêng và một lý do.';
    return 'Viết một đoạn nêu lập trường, dẫn chứng và một điều kiện giới hạn kết luận.';
  }

  function writeLesson(lesson) {
    const word = lesson.words[0];
    const extraCharacters = lesson.plan ? '<p>Tự viết thêm <span lang="zh-CN">' + safe(lesson.plan.writing) + '</span>.</p>' : '';
    return '<section class="panel"><h2>Gõ chữ Hán</h2><p>Dùng bàn phím Pinyin để chọn chữ cho từ <strong>' +
      safe(word.pinyin) + ' · ' + safe(word.vi) + '</strong>.</p>' +
      '<form id="writing-form"><label for="writing-answer">Chữ Hán</label><input id="writing-answer" lang="zh-CN" autocomplete="off" required>' +
      '<button>Kiểm tra</button></form><div id="writing-result" class="feedback" role="status"></div></section>' +
      '<section class="panel"><h2>Luyện nét</h2><p>' + gloss(word) + ' · tập chữ đầu tiên</p><div class="stroke" id="stroke-box"></div>' +
      '<div class="actions"><button type="button" class="secondary" id="stroke-show">Xem nét</button><button type="button" class="secondary" id="stroke-quiz">Tập tô</button></div>' +
      '<p id="stroke-status" class="feedback" role="status"></p>' + extraCharacters + '</section>' +
      '<section class="panel"><h2>Viết theo chủ đề</h2><p>' + writingPrompt(lesson) + '</p><p class="notice">' + safe(lesson.note) + '</p>' +
      '<label for="draft">Bài viết của bạn</label><textarea id="draft" rows="4" maxlength="4000" lang="zh-CN">' + safe(state.drafts[lesson.id] || '') +
      '</textarea><button id="save-draft" type="button">Lưu bài viết</button><p id="draft-status" class="feedback" role="status"></p>' +
      '<details><summary>Xem mẫu trong bài</summary><p lang="zh-CN">' + safe(lesson.reading[0].han) +
      '</p><p class="pinyin">' + safe(lesson.reading[0].pinyin) + ' · ' + safe(lesson.reading[0].vi) + '</p></details></section>';
  }

  function speakLesson(lesson) {
    const sample = lesson.reading[0];
    const prompt = lesson.plan?.oralReview ?? (lesson.level >= 5 ? 'Nghe mẫu, rồi tóm tắt ý chính và nêu quan điểm của bạn.' :
      lesson.level >= 3 ? 'Đọc theo mẫu, rồi thử nói thêm một câu của riêng bạn.' : 'Nghe mẫu rồi đọc lại câu bên dưới.');
    return '<section class="panel"><h2>Thu âm và đối chiếu</h2><p>' + prompt + '</p><p>' + gloss(sample) + '</p>' +
      '<div class="actions">' + soundButton('Nghe mẫu', sample.han, .86) +
      '<button type="button" id="record">Bắt đầu thu</button></div><p class="muted">Mỗi lần thu tối đa 30 giây. Bản thu phát trong phiên hiện tại.</p>' +
      '<p id="record-status" class="feedback" role="status"></p><audio id="playback" controls hidden aria-label="Nghe lại bản thu"></audio>' +
      '<h3>Tự nhận xét</h3><ul><li>Nghe lại các âm và thanh điệu bạn thấy khó.</li><li>So sánh chỗ ngắt hơi với mẫu.</li>' +
      (lesson.level >= 5 ? '<li>Kiểm tra đã nêu rõ ý chính và lý do của mình.</li>' : '<li>Thu lại một lần và tập trung sửa một chỗ.</li>') +
      '</ul></section>';
  }

  function showLesson(lesson, skill, practice, lessonRoute) {
    const content = skill === 'doc' ? readLesson(lesson, lessonRoute)
      : { nghe: listenLesson, viet: writeLesson, noi: speakLesson }[skill](lesson);
    const draftNotice = lessonRoute === 'xem-truoc' ? '<p class="notice">Bạn đang xem trước bài học. Tiến độ học được giữ nguyên.</p>'
      : lessonRoute === 'bo-sung' ? '<p class="notice">Bài bổ sung mở tự do. Điểm luyện tập không tính vào tiến độ của cấp.</p>'
        : lesson.plan?.draft ? '<p class="notice">Bản nháp HSK 1 đang chờ duyệt nội dung.</p>' : '';
    const assessments = lessonRoute !== 'bai' ? '' : '<div class="actions">' +
      studyButton('Bài tập về nhà','bai/'+lesson.id+'/bai-tap') + studyButton('Kiểm tra cuối bài','bai/'+lesson.id+'/cuoi-bai',true) + '</div>';
    return heading(lesson.title, 'HSK ' + lesson.level, 'hsk/' + lesson.level, 'Trở về HSK ' + lesson.level) +
      draftNotice + '<div class="tabs" role="group" aria-label="Kỹ năng">' + Object.entries(skills).map(([id, label]) =>
        '<button type="button" data-skill="' + id + '" aria-pressed="' + (id === skill) + '">' + label + '</button>'
      ).join('') + '</div>' + content + (skill==='noi'?HSKLessons.speaking(lesson,soundButton):'') + practice.html +
      '<section class="panel"><h2>Ngữ pháp trong bài</h2><ul>'+HSKLessons.numbers(lesson).map(i=>'<li>'+HSKLessons.pointLink(i)+'</li>').join('')+'</ul>'+assessments+'</section>';
  }

  function showReview(showAll = false) {
    const queue = reviewQueue();
    const scheduled = Array.from(words.values()).filter(word => state.reviews[word.han] && !queue.includes(word)).sort(
      (a, b) => state.reviews[a.han] - state.reviews[b.han]);
    const word = showAll ? null : queue[0];
    return heading('Ôn từ', 'Thẻ được xếp theo lịch. Mở đáp án, sau đó chọn mức độ ghi nhớ.') +
      '<section class="panel"><h2>' + queue.length + ' thẻ cần ôn</h2>' +
      (showAll ? (scheduled.length ? '<ul class="words">' + scheduled.map(card =>
        '<li>' + gloss(card) + '<br><span class="muted">Ôn lại ' + safe(new Date(state.reviews[card.han]).toLocaleString('vi-VN')) + '</span></li>').join('') +
        '</ul>' : '<p>Chưa có thẻ đã lên lịch.</p>') + studyButton('Quay lại ôn từ', 'on-tu', true)
        : word ? '<p class="hanzi" lang="zh-CN">' + safe(word.han) + '</p><details data-review-card="' + safe(word.han) + '"><summary>Xem pinyin và nghĩa</summary><p>' +
          safe(word.pinyin) + ' · ' + safe(word.vi) + '</p>' + soundButton('Nghe từ', word.han) +
          '<div class="actions">'+HSKRelease.ratingButtons+'</div></details>'
          : '<p>Bạn đã ôn hết thẻ đến hạn. Mở bài khác để thêm từ mới.</p>' + studyButton('Mở lộ trình', 'lo-trinh')) +
      '</section>' + (showAll ? '<section class="panel"><h2>Lịch sử ôn gần đây</h2>'+
        (state.reviewLog.length ? '<ul>'+state.reviewLog.map(row=>'<li><span lang="zh-CN">'+safe(row.han)+'</span> · '+
          HSKRelease.ratings[row.rating][0]+' · '+safe(HSKRelease.date(row.at))+'</li>').join('')+'</ul>' : '<p>Chưa đánh giá thẻ nào.</p>')+
        '</section>' : studyButton('Xem lịch và lịch sử ôn', 'on-tu/lich', true));
  }

  function shuffle(items) {
    const copy = [...items];
    for (let index = copy.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [copy[index], copy[other]] = [copy[other], copy[index]];
    }
    return copy;
  }

  function examQuestions(level) {
    return shuffle(level.lessons.filter(lesson=>!lesson.points).flatMap((lesson, index) => {
      const word = lesson.words[0];
      const otherWords = level.lessons.filter(item => !item.points && item !== lesson).map(item => item.words[0].vi);
      const line = lesson.reading[lesson.reading.length - 1];
      const otherLines = level.lessons.filter(item => item !== lesson).map(item => item.reading.at(-1).vi);
      const comprehension = window.HSK_COMPREHENSION[lesson.id];
      const listen = index % 2 === 0;
      const passage = comprehension ? lesson.reading.map(sentence => sentence.han).join('') : line.han;
      const meaning = comprehension ? comprehension[1] : line.vi;
      const task = listen ? 'Nghe rồi trả lời.' : 'Đọc rồi trả lời.';
      return [
        { prompt: 'Từ này có nghĩa gì?', text: word.han, answer: word.vi, options: shuffle([word.vi, ...otherWords]), entry: word },
        {
          prompt: comprehension ? task + ' ' + comprehension[0] : (listen ? 'Nghe rồi chọn nghĩa đúng.' : 'Đọc rồi chọn nghĩa đúng.'),
          audio: listen ? passage : '', text: listen ? '' : passage,
          answer: meaning, options: shuffle(comprehension ? comprehension.slice(1, 4) : [line.vi, ...otherLines]),
          entry: comprehension ? lesson.reading[comprehension[4]] : line, comprehension: Boolean(comprehension)
        }
      ];
    }));
  }

  function showExam(level) {
    if (!exam || exam.level !== level.number) {
      exam = { level: level.number, questions: examQuestions(level), index: 0, score: 0, answered: false };
    }
    const item = exam.questions[exam.index];
    if (!item) {
      return heading('Kết quả HSK ' + level.number, '', 'hsk/' + level.number, 'Trở về cấp độ') +
        '<section class="panel"><h2>' + exam.score + '/' + exam.questions.length + ' câu đúng</h2><p>Điểm cao nhất: ' +
        state.scores[level.number] + '/8.</p><div class="actions"><button type="button" id="restart-exam">Làm lại</button>' +
        studyButton('Xem tiến độ', 'tien-do', true) + '</div></section>';
    }
    return heading('Kiểm tra HSK ' + level.number, 'Câu ' + (exam.index + 1) + '/' + exam.questions.length,
      'hsk/' + level.number, 'Trở về cấp độ') +
      '<section class="panel"><h2>' + safe(item.prompt) + '</h2>' +
      (item.text ? '<p class="hanzi" lang="zh-CN">' + safe(item.text) + '</p>' : soundButton('Phát câu nghe', item.audio, .93)) +
      '<form id="exam-form"><fieldset class="stack"><legend>Chọn một đáp án</legend>' +
      item.options.map((option, index) => '<label class="option"><input type="radio" name="answer" value="' + index +
        '" required><span>' + safe(option) + '</span></label>').join('') +
      '</fieldset><button>Kiểm tra</button></form><p id="exam-result" class="feedback" role="status"></p>' +
      '<button type="button" id="next-exam" hidden>Câu tiếp theo</button></section>';
  }

  function showProgress() {
    const next = lessons.find(lesson => unlocked(lesson.level) && !blocker(lesson) && !mastered(lesson));
    const currentLevel = levels.find(level => unlocked(level.number) && !HSKStudy.passed(state.finals[level.number]));
    const pending = Object.values(state.mistakes).filter(row=>!row.mastered).length;
    return heading('Tiến độ', Object.keys(state.completed).length + '/' + lessons.length + ' bài hoàn thành') +
      '<section class="panel"><h2>Học hôm nay</h2><div class="actions">'+
      studyButton('Ôn từ ('+reviewQueue().length+')', 'on-tu', true)+studyButton('Sổ lỗi ('+pending+')','so-loi',true)+
      (next ? studyButton('Học tiếp · '+safe(next.title),'bai/'+next.id+'/doc')
        : currentLevel ? studyButton('Thi hết cấp HSK '+currentLevel.number,'thi/'+currentLevel.number) : '')+
      '</div></section>'+
      '<section class="panel"><h2>Lịch sử luyện đề</h2>'+
      (state.mockResults.length ? '<ul>'+state.mockResults.map(row=>'<li>HSK '+row.level+' · '+row.score+'/100 · '+
        safe(HSKRelease.date(row.at))+(row.timeout?' · Hết giờ':'')+'</li>').join('')+'</ul>' : '<p>Chưa nộp đề luyện có giờ.</p>')+
      studyButton('Mở luyện đề','luyen-de',true)+'</section>'+
      '<div class="grid">' + levels.map(level => '<section class="panel"><h2>HSK ' + level.number + '</h2><p>' +
        progress(level) + '/' + level.lessons.length + ' bài hoàn thành</p><progress aria-label="Tiến độ HSK ' + level.number +
        '" max="' + level.lessons.length + '" value="' + progress(level) + '"></progress><p>Điểm kiểm tra cao nhất: ' +
        (state.scores[level.number] === undefined ? 'Chưa làm' : state.scores[level.number] + '/8') +
        '</p><p>Thi hết cấp · '+HSKStudy.summary(state.finals[level.number])+'</p>' + studyButton('Mở cấp độ', 'hsk/' + level.number, true) + '</section>').join('') + '</div>' +
      '<section class="panel" style="margin-top: 1rem"><h2>Sao lưu tiến độ</h2><p>Tiến độ nằm trong trình duyệt. Dùng tệp sao lưu để mang tiến độ sang thiết bị khác.</p>' +
      '<button type="button" id="export-progress">Tải bản sao</button><label for="import-progress">Gộp từ bản sao đã tải</label>' +
      '<input id="import-progress" type="file" accept="application/json,.json"><button type="button" id="merge-progress" hidden>Gộp tiến độ</button><p id="backup-status" class="feedback" role="status"></p></section>';
  }

  function say(text, rate) {
    const status = document.getElementById('audio-status');
    if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      status.textContent = 'Trình duyệt này chưa hỗ trợ giọng đọc.';
      return;
    }
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = 'zh-CN';
    speech.rate = rate;
    const voice = speechSynthesis.getVoices().find(candidate => candidate.lang.replace(/_/g, '-').toLowerCase() === 'zh-cn');
    if (voice) speech.voice = voice;
    speech.onerror = ({ error }) => {
      if (status.isConnected && !['canceled', 'interrupted'].includes(error)) {
        status.textContent = 'Chưa phát được mẫu tiếng Trung. Hãy kiểm tra âm lượng và giọng đọc của thiết bị.';
      }
    };
    status.textContent = '';
    document.getElementById('playback')?.pause();
    speechSynthesis.cancel();
    speechSynthesis.speak(speech);
  }

  function feedback(id, message, kind = '') {
    const target = document.getElementById(id);
    target.textContent = message;
    target.dataset.kind = kind;
  }

  function showAnswer(id, entry, prefix) {
    document.getElementById(id).innerHTML = safe(prefix) + ' ' + gloss(entry);
  }

  function bindLesson(lesson, skill, lessonRoute) {
    for (const button of root.querySelectorAll('[data-skill]')) {
      button.onclick = () => { location.hash = lessonRoute + '/' + lesson.id + '/' + button.dataset.skill; };
    }
    if (skill === 'doc') {
      root.querySelectorAll('[data-word]').forEach(button => {
        button.onclick = () => {
          const entry = words.get(button.dataset.word) || lesson.words.find(word => word.han === button.dataset.word);
          document.getElementById('gloss').innerHTML = gloss(entry);
          button.closest('.sentence').before(document.getElementById('gloss'));
        };
      });
    }
    if (skill === 'nghe') {
      const entry = listeningEntry(lesson);
      document.getElementById('show-listen-answer').onclick = () => {
        feedback('listen-result', '');
        showAnswer('listen-result', entry, 'Đáp án:');
      };
      document.getElementById('listening-form').onsubmit = (event) => {
        event.preventDefault();
        const answer = document.getElementById('listen-answer').value;
        const matched = lesson.level <= 2
          ? normalizePinyin(answer) === normalizePinyin(entry.pinyin)
          : normalizeHan(answer) === normalizeHan(entry.han);
        if (matched) {
          feedback('listen-result', '', 'success');
          showAnswer('listen-result', entry, 'Đúng rồi!');
        } else feedback('listen-result', 'Chưa đúng. Thử nghe chậm hoặc xem đáp án.', 'error');
      };
    }
    if (skill === 'viet') bindWriting(lesson, lessonRoute !== 'bai');
    if (skill === 'noi') bindRecording();
  }

  function loadHanziWriter() {
    if (window.HanziWriter) return Promise.resolve(window.HanziWriter);
    if (!strokeScript) {
      strokeScript = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://cdn.jsdelivr.net/npm/hanzi-writer@3.5/dist/hanzi-writer.min.js';
        script.onload = () => window.HanziWriter ? resolve(window.HanziWriter) : reject(new Error('Hanzi Writer'));
        script.onerror = reject;
        document.head.append(script);
      }).catch(error => {
        strokeScript = null;
        throw error;
      });
    }
    return strokeScript;
  }

  function bindWriting(lesson, preview) {
    const word = lesson.words[0];
    document.getElementById('writing-form').onsubmit = (event) => {
      event.preventDefault();
      if (normalizeHan(document.getElementById('writing-answer').value) === word.han) {
        feedback('writing-result', '', 'success');
        showAnswer('writing-result', word, 'Đúng rồi!');
      } else feedback('writing-result', 'Chưa đúng. Thử chọn lại chữ từ gợi ý của bàn phím Pinyin.', 'error');
    };
    const saveDraft = document.getElementById('save-draft');
    if (preview) saveDraft.remove();
    else saveDraft.onclick = () => {
      const text = document.getElementById('draft').value;
      if (text.trim()) state.drafts[lesson.id] = text;
      else delete state.drafts[lesson.id];
      save();
      feedback('draft-status', storageOk ? 'Đã lưu bài viết.' : 'Bài viết còn trong phiên hiện tại. Hãy tải bản sao trong mục Tiến độ.');
    };
    const box = document.getElementById('stroke-box');
    const status = document.getElementById('stroke-status');
    let writer;
    const run = async (quiz) => {
      try {
        const HanziWriter = await loadHanziWriter();
        if (!box.isConnected) return;
        const size = Math.max(85, Math.round(box.getBoundingClientRect().width - 2));
        writer ||= HanziWriter.create(box, Array.from(word.han)[0], {
          width: size, height: size, padding: 12, showCharacter: false,
          onLoadCharDataError() {
            writer = null;
            box.replaceChildren();
            status.textContent = 'Chưa tải được nét chữ. Hãy kiểm tra kết nối rồi thử lại.';
          }
        });
        if (quiz) {
          status.textContent = 'Tô từng nét bằng chuột hoặc ngón tay.';
          writer.quiz({ showHintAfterMisses: 2, onComplete() { status.textContent = 'Bạn đã tô xong chữ.'; } });
        } else {
          writer.cancelQuiz();
          status.textContent = 'Quan sát thứ tự các nét.';
          writer.animateCharacter();
        }
      } catch {
        if (box.isConnected) status.textContent = 'Chưa tải được công cụ luyện nét. Hãy thử lại.';
      }
    };
    document.getElementById('stroke-show').onclick = () => run(false);
    document.getElementById('stroke-quiz').onclick = () => run(true);
  }

  function bindRecording() {
    const button = document.getElementById('record');
    const audio = document.getElementById('playback');
    const sampleButtons = [...root.querySelectorAll('[data-say]')];
    let recorder;
    let stream;
    let timer;
    let url;
    let disposed = false;
    audio.onerror = () => {
      if (disposed || !audio.getAttribute('src')) return;
      audio.hidden = true;
      feedback('record-status', 'Chưa phát được bản thu. Hãy thu lại và nói một câu trước khi dừng.', 'error');
    };
    function releaseMic() {
      clearTimeout(timer);
      stream?.getTracks().forEach(track => track.stop());
      sampleButtons.forEach(sample => { sample.disabled = false; });
    }
    stopMedia = () => {
      disposed = true;
      if (recorder && recorder.state !== 'inactive') recorder.stop();
      releaseMic();
      if (url) URL.revokeObjectURL(url);
    };
    button.onclick = async () => {
      if (recorder?.state === 'recording') {
        button.disabled = true;
        recorder.stop();
        return;
      }
      if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
        feedback('record-status', 'Hãy mở trang bằng HTTPS hoặc địa chỉ chạy thử localhost để thu âm.', 'error');
        return;
      }
      button.disabled = true;
      audio.pause();
      window.speechSynthesis?.cancel();
      sampleButtons.forEach(sample => { sample.disabled = true; });
      feedback('record-status', 'Đang mở mic…');
      try {
        stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        if (disposed) {
          releaseMic();
          return;
        }
        recorder = new MediaRecorder(stream);
        const chunks = [];
        const started = performance.now();
        let failed = false;
        recorder.ondataavailable = ({ data }) => { if (data.size) chunks.push(data); };
        recorder.onerror = () => {
          failed = true;
          releaseMic();
          if (!disposed) feedback('record-status', 'Thu âm bị gián đoạn. Hãy thử lại.', 'error');
        };
        recorder.onstop = () => {
          releaseMic();
          if (disposed) return;
          button.disabled = false;
          button.textContent = 'Thu lại';
          if (failed) return;
          if (performance.now()-started < 250) {
            feedback('record-status', 'Bản thu quá ngắn. Hãy nói một câu trước khi dừng.', 'error');
            return;
          }
          if (!chunks.length) {
            feedback('record-status', 'Chưa có dữ liệu âm thanh. Hãy thử lại.', 'error');
            return;
          }
          if (url) URL.revokeObjectURL(url);
          url = URL.createObjectURL(new Blob(chunks, { type: recorder.mimeType || chunks[0].type }));
          audio.src = url;
          audio.hidden = false;
          feedback('record-status', 'Đã thu xong. Bấm phát để nghe lại.', 'success');
        };
        recorder.start();
        audio.hidden = true;
        button.disabled = false;
        button.textContent = 'Dừng thu';
        feedback('record-status', 'Đang thu. Bạn có thể bắt đầu nói.');
        timer = setTimeout(() => { if (recorder.state === 'recording') recorder.stop(); }, 30_000);
      } catch (error) {
        releaseMic();
        if (!disposed) {
          button.disabled = false;
          feedback('record-status', 'Chưa mở được mic (' + error.name + '). Kiểm tra quyền mic của trang.', 'error');
        }
      }
    };
  }

  function bindExam() {
    const item = exam.questions[exam.index];
    if (!item) {
      document.getElementById('restart-exam').onclick = () => { exam = undefined; render(true); };
      return;
    }
    const form = document.getElementById('exam-form');
    const next = document.getElementById('next-exam');
    form.onsubmit = event => {
      event.preventDefault();
      if (exam.answered) return;
      const index = new FormData(form).get('answer');
      if (index === null) return;
      const correct = item.options[Number(index)] === item.answer;
      HSKRelease.record(state,'Kiểm tra HSK '+exam.level,
        {prompt:item.prompt+' '+item.text,answers:[item.answer],audio:item.audio,why:item.entry.pinyin+' · '+item.entry.vi},correct);
      save();
      exam.answered = true;
      if (correct) exam.score++;
      form.querySelectorAll('button, input').forEach(control => { control.disabled = true; });
      feedback('exam-result', '', correct ? 'success' : 'error');
      if (item.comprehension) {
        document.getElementById('exam-result').innerHTML = safe((correct ? 'Đúng! ' : 'Đáp án đúng: ') + item.answer) +
          '<br>' + gloss(item.entry);
      } else showAnswer('exam-result', item.entry, correct ? 'Đúng!' : 'Đáp án đúng:');
      next.hidden = false;
      if (exam.index === exam.questions.length - 1) next.textContent = 'Xem kết quả';
      next.focus();
    };
    next.onclick = () => {
      exam.index++;
      exam.answered = false;
      if (exam.index === exam.questions.length) {
        state.scores[exam.level] = Math.max(state.scores[exam.level] ?? 0, exam.score);
        save();
      }
      render(true);
    };
  }

  function bindBackup() {
    const mergeButton = document.getElementById('merge-progress');
    let pending;
    let selection = 0;
    document.getElementById('export-progress').onclick = () => {
      const blob = new Blob([JSON.stringify({ version: progressVersion, state }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'tien-do-hsk.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    };
    document.getElementById('import-progress').onchange = async (event) => {
      const input = event.currentTarget;
      const file = input.files[0];
      const attempt = ++selection;
      pending = undefined;
      mergeButton.hidden = true;
      if (!file) return;
      try {
        if (file.size > 1_500_000) throw new Error('Size');
        const data = JSON.parse(await file.text());
        if (!input.isConnected || attempt !== selection) return;
        const dictionary = value => value && typeof value === 'object' && !Array.isArray(value);
        const sections = ['checks','finals','completed','visited','reviews','scores','drafts','mistakes'];
        if (!data || ![1,progressVersion].includes(data.version) || !dictionary(data.state) ||
            !sections.every(key=>!Object.hasOwn(data.state,key)||dictionary(data.state[key])) ||
            !['reviewLog','mockResults'].every(key=>!Object.hasOwn(data.state,key)||Array.isArray(data.state[key]))) throw new Error('Format');
        pending = cleanState(data.state);
        mergeButton.hidden = false;
        feedback('backup-status', 'Đã đọc bản sao phiên bản '+data.version+'. Bấm Gộp tiến độ để áp dụng.');
      } catch {
        if (input.isConnected && attempt === selection) feedback('backup-status', 'Tệp sao lưu không hợp lệ.', 'error');
      } finally {
        if (attempt === selection) input.value = '';
      }
    };
    mergeButton.onclick = () => {
        if (!pending) return;
        const imported = pending;
        pending = undefined;
        for(const [key,result] of Object.entries(imported.finals)) {
          if(!state.finals[key] || (!HSKStudy.passed(state.finals[key]) && HSKStudy.passed(result))) state.finals[key]=result;
        }
        for(const lesson of lessons){
          const pair=state.checks[lesson.id] ||= {};
          for(const [key,score] of Object.entries(imported.checks[lesson.id]))pair[key]=Math.max(pair[key]??0,score);
        }
        state.completed = { ...imported.completed, ...state.completed };
        state.visited = { ...imported.visited, ...state.visited };
        state.drafts = { ...imported.drafts, ...state.drafts };
        state.last ||= imported.last;
        HSKRelease.merge(state,imported,words);
        for (const [key, score] of Object.entries(imported.scores)) state.scores[key] = Math.max(score, state.scores[key] ?? 0);
        save();
        render(false);
        feedback('backup-status', storageOk ? 'Đã gộp tiến độ.' : 'Đã gộp trong phiên này. Hãy tải bản sao để lưu tiến độ.', storageOk ? 'success' : 'error');
    };
  }

  function trackQuiz(label,items,marks) {
    return items.map((item,index)=>HSKRelease.record(state,label,item,marks[index])).some(Boolean);
  }

  function bindTracked(form,items,label) {
    HSKLessons.bind(form,items,(_score,_status,marks)=>{
      if (trackQuiz(label,items,marks)) save();
    });
  }

  function render(focus) {
    stopMock();
    stopMock = () => {};
    stopMedia();
    stopMedia = () => {};
    window.speechSynthesis?.cancel();
    const [page, id, part] = (location.hash.slice(1) || startPage || '').split('/');
    const level = levels.find(item => String(item.number) === id);
    const supplemental = (page === 'bo-sung' || (page === 'xem-truoc' && !bloggerEdition))
      ? supplementalLessons.find(item => item.id === id && (!item.plan.draft || page === 'xem-truoc')) : undefined;
    const lesson = supplemental || lessons.find(item => item.id === id);
    const preview = page === 'xem-truoc' && lesson?.plan
      && (lesson.plan.draft === true || location.protocol === 'file:');
    const lessonRoute = supplemental && !supplemental.plan.draft ? 'bo-sung' : preview ? 'xem-truoc' : 'bai';
    let active = 'lo-trinh';
    let documentTitle = 'Học tiếng Trung · HSK 1–6';
    let content;
    let bind = () => {};
    if (page !== 'kiem-tra') exam = undefined;
    if (page !== 'thi') finalExam = undefined;
    if (page !== 'luyen-de' || !level) mockExam = undefined;
    const requiredLevel = page === 'bai' || preview || supplemental ? lesson?.level : ['hsk','thi','kiem-tra'].includes(page) ? level?.number : 0;
    if (requiredLevel && !unlocked(requiredLevel)) {
      const first = levels.find(item => !HSKStudy.passed(state.finals[item.number]));
      content = heading('HSK ' + requiredLevel + ' đang khóa','Đạt ít nhất 70/100 ở từng kỹ năng của các cấp trước để học tiếp.','lo-trinh','Lộ trình') + studyButton('Vào HSK ' + first.number,'hsk/'+first.number);
    } else if(page==='bang-pinyin'){
      content = showPinyin();
      documentTitle = 'Bảng Pinyin · HSK 1';
      bind = () => {
        bindSyllableChart();
        bindTracked(root.querySelector('[data-quiz="pinyin"]'), pinyinQuiz,'Bảng Pinyin');
      };
    } else if(page==='so-dem'){
      content = showCounting();
      documentTitle = 'Số đếm · HSK 1';
      bind = () => bindTracked(root.querySelector('[data-quiz="counting"]'), countingQuiz,'Số đếm');
    } else if(page==='ngu-phap'){
      active='ngu-phap';
      const n=Number(id), p=Number(part)-1;
      const point=Number.isInteger(p)&&p>=0&&HSKLessons.pointLevel(p)===n?p:undefined;
      content=HSKLessons.grammarPage(level?.number,point,lessons,soundButton);
      if(point!==undefined)bind=()=>bindTracked(root.querySelector('[data-quiz]'),HSKLessons.grammarQuestions(point),'Ngữ pháp HSK '+n);
    } else if(page==='bai' && lesson && blocker(lesson)){
      const previous=blocker(lesson);
      content=heading('Bài đang khóa','Hãy đạt 80% từng phần ở bài '+previous.title+' để tiếp tục.','hsk/'+lesson.level,'Danh sách bài')+studyButton('Vào bài cần ôn','bai/'+previous.id+'/doc');
      if (lesson.plan?.draft) content += ' ' + studyButton('Xem trước bản nháp','xem-truoc/'+lesson.id+'/doc',true);
    } else if(page==='bai' && lesson && ['bai-tap','cuoi-bai'].includes(part)){
      const homework=part==='bai-tap', idx=lessons.indexOf(lesson);
      const batches={current:HSKLessons.questions(lesson,homework?0:1)};
      if(!homework && idx>0){
        const recent=lessons.slice(Math.max(0,idx-5),idx);
        batches.review=Array.from({length:5},(_,j)=>{
          const source=recent[j%recent.length], q=HSKLessons.questions(source,2)[j];
          return {...q,why:'Ôn bài '+source.title+'. '+q.why};
        });
      }
      const next=lessons[idx+1];
      const forward=next && unlocked(next.level)
        ? studyButton('Bài tiếp theo','bai/'+next.id+'/doc')
        : studyButton('Thi hết cấp','thi/'+lesson.level);
      const marks=state.checks[lesson.id] ||= {};
      content=heading(homework?'Bài tập về nhà':'Kiểm tra cuối bài',lesson.title,'bai/'+lesson.id+'/doc','Về bài học');
      for(const [key,items] of Object.entries(batches)){
        const title=homework?'Ôn từ và cấu trúc':key==='current'?'Kiến thức bài này':'Ôn các bài trước';
        if(!homework && marks[key]>=80)content+='<section class="panel"><h2>'+title+'</h2><p>Đã đạt '+marks[key]+'%.</p></section>';
        else content+=(!homework && marks[key]!==undefined?'<p>Lần trước: '+marks[key]+'%. Hãy ôn lại '+(key==='current'?safe(lesson.title):lessons.slice(Math.max(0,idx-5),idx).map(l=>safe(l.title)).join(', '))+'.</p>':'')+HSKLessons.quiz(key,title,items,soundButton);
      }
      if(!homework)content+='<div id="forward">'+(mastered(lesson)?forward:'Mỗi phần cần đạt ít nhất 80%.')+'</div>';
      bind=()=>{
        for(const [key,items] of Object.entries(batches)){
          const form=root.querySelector('[data-quiz="'+key+'"]');
          HSKLessons.bind(form,items,(score,status,results)=>{
            const changed=trackQuiz(lesson.title+(homework?' · Bài tập':key==='current'?' · Cuối bài':' · Ôn bài cũ'),items,results);
            if(homework){ if(changed) save(); return; }
            marks[key]=score;
            if(score>=80){form.querySelectorAll('button,input').forEach(el=>el.disabled=true);status.textContent+=' Đã lưu phần đạt.';}
            else status.textContent+=' Xem lời giải ở từng câu rồi bấm Làm lại.';
            if(mastered(lesson)){state.completed[lesson.id]=true;document.getElementById('forward').innerHTML=forward;}
            save();
          });
        }
      };
    } else if (page === 'thi' && level) {
      if (!finalExam || finalExam.level !== level.number) finalExam = createFinalExam(level,{
        questions:examQuestions, sound:soundButton, normalize:normalizeHan, record:bindRecording,
        refresh:()=>render(true), restart:()=>{ finalExam=undefined; render(true); },
        attempt:(question,correct)=>{
          HSKRelease.record(state,'Thi hết cấp HSK '+level.number,{prompt:question.prompt+' '+(question.skill==='nghe'?'':question.source),
            answers:[question.answer],audio:question.skill==='nghe'?question.source:'',why:'Đáp án: '+question.answer},correct);
          save();
        },
        finish:result=>{ if(!HSKStudy.passed(state.finals[level.number]) || HSKStudy.passed(result)) state.finals[level.number]=result; save(); }
      });
      content = heading('Thi hết cấp HSK '+level.number,'Mỗi kỹ năng cần 70/100.','hsk/'+level.number,'Trở về cấp độ') + finalExam.html();
      bind = finalExam.bind;
    } else if (page === 'hsk' && level) {
      content = showLevel(level);
      documentTitle = 'HSK ' + level.number + ' · Học tiếng Trung';
    } else if ((page === 'bai' && lesson) || preview || supplemental) {
      const skill = Object.hasOwn(skills, part) ? part : 'doc';
      if (lessonRoute === 'bai') {
        state.last = lesson.id;
        state.visited[lesson.id] = true;
        save();
      }
      const practice=HSKLessons.skillPractice(lesson,skill,soundButton);
      const showStudyPanel = lessonRoute === 'bai' && skill === 'doc' && !lesson.points;
      content = showLesson(lesson, skill, practice, lessonRoute) + (showStudyPanel ? HSKStudy.panel(lesson) : '');
      bind = () => {
        bindLesson(lesson,skill,lessonRoute);
        if(showStudyPanel) HSKStudy.bindPanel(lesson,soundButton,(item,correct)=>{
          HSKRelease.record(state,lesson.title+' · Luyện thêm',item,correct);
          save();
        });
        const bindQuiz = preview ? (form,items) => HSKLessons.bind(form,items) : bindTracked;
        if(skill==='doc' && lesson.plan) bindQuiz(root.querySelector('[data-quiz="lesson-review"]'),lesson.plan.review,lesson.title+' · Ôn nhanh');
        if(practice.items)bindQuiz(root.querySelector('[data-quiz="skill"]'),practice.items,lesson.title+' · '+skills[skill]);
        const jump=document.getElementById('practice-record');
        if(jump)jump.onclick=()=>document.getElementById('record').focus();
      };
      documentTitle = lesson.title + ' · HSK ' + lesson.level;
    } else if (page === 'on-tu') {
      active = 'on-tu';
      content = showReview(id === 'lich');
      bind = () => root.querySelectorAll('[data-rating]').forEach(button => {
        button.onclick = () => {
          const han = button.closest('[data-review-card]').dataset.reviewCard;
          HSKRelease.rate(state,han,button.dataset.rating);
          save();
          render(true);
        };
      });
    } else if (page === 'luyen-de') {
      if (!level) content = heading('Luyện đề có giờ','Đề luyện của Milk theo nội dung từng cấp.','lo-trinh','Lộ trình')+
        '<div class="actions">'+levels.map(item=>studyButton('HSK '+item.number,'luyen-de/'+item.number,true)).join('')+'</div>';
      else {
        if (!mockExam || mockExam.level !== level.number) mockExam = HSKRelease.createMock(level,{sound:soundButton,
          complete:(result,items)=>{
            state.mockResults = [{level:level.number,at:Date.now(),score:result.score,timeout:result.timeout},...state.mockResults].slice(0,30);
            trackQuiz('Luyện đề có giờ · HSK '+level.number,items.map(item=>({...item,prompt:item.prompt+' '+item.text})),result.marks);
            save();
          }});
        content = heading('Luyện đề có giờ · HSK '+level.number,'Đề luyện nội bộ. Điểm được lưu riêng trong mục Tiến độ.','luyen-de','Chọn cấp')+mockExam.html();
        bind = () => { stopMock = mockExam.bind(()=>render(true),()=>{ mockExam=undefined; render(true); }); };
      }
    } else if (page === 'cong-viec' || page === 'tinh-huong') {
      const workTrack = page === 'cong-viec';
      const scenes = workTrack ? HSKRelease.work : HSK_SCENES.map(([number,...row])=>row);
      const scene = scenes.find(row=>row[0]===id);
      const sceneLevel = HSK_SCENES.find(([,slug])=>slug===id)?.[0];
      const label = workTrack ? 'Tiếng Trung công việc' : 'Thực hành theo tình huống';
      if (scene) {
        const practice = HSKRelease.sceneLesson(scene,soundButton);
        content = heading(practice.title,practice.goal,workTrack?'cong-viec':'ma-tran/'+sceneLevel,workTrack?label:'Mục tiêu HSK '+sceneLevel)+practice.html;
        bind = () => {
          bindRecording();
          bindTracked(root.querySelector('[data-quiz="work"]'),practice.items,label+' · '+practice.title);
        };
      } else {
        content = heading(label,'','lo-trinh','Lộ trình')+
          '<div class="grid">'+scenes.map(([slug,title,goal])=>'<section class="panel"><h2>'+safe(title)+'</h2><p>'+
            safe(goal)+'</p>'+studyButton('Mở bài',page+'/'+slug,true)+'</section>').join('')+'</div>';
      }
    } else if (page === 'ma-tran') {
      content = heading('Mục tiêu và nội dung từng cấp','','lo-trinh','Lộ trình')+
        HSKRelease.matrix(levels,supplementalLessons,level);
    } else if (page === 'so-loi') {
      active = 'tien-do';
      content = heading('Sổ lỗi','Luyện lại câu sai đã lưu.','tien-do','Tiến độ') + HSKRelease.notebook(state,id==='da-nho',soundButton);
      bind = () => HSKRelease.bindNotebook(root,state,save);
    } else if (page === 'tien-do') {
      active = 'tien-do';
      content = showProgress();
      bind = bindBackup;
    } else if (page === 'kiem-tra' && level) {
      content = showExam(level);
      bind = bindExam;
    } else content = home();

    document.title = documentTitle;
    root.innerHTML = '<p id="storage-warning" class="notice" role="status">' +
      (storageOk ? '' : 'Trình duyệt đang chặn lưu tiến độ. Bạn có thể tải bản sao trong mục Tiến độ.') +
      '</p><p id="audio-status" class="notice" role="status"></p>' + content;
    document.querySelectorAll('[data-nav]').forEach(link => {
      if (link.dataset.nav === active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
    bind();
    updateDue();
    if (focus) {
      window.scrollTo(0, 0);
      root.focus({ preventScroll: true });
    }
  }

  root.addEventListener('click', (event) => {
    const button = event.target.closest('[data-say]');
    if (button && !button.disabled) say(button.dataset.say, Number(button.dataset.rate));
  });
  document.querySelector('.skip').onclick = event => {
    event.preventDefault();
    root.focus();
  };
  window.addEventListener('hashchange', () => render(true));
  window.addEventListener('pagehide', () => { stopMedia(); stopMock(); });
  window.addEventListener('pageshow', event => { if (event.persisted) render(false); });
  setInterval(updateDue, 60_000);
  render(false);
})();
