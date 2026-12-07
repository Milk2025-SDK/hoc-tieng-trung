// Các điểm mới theo phần ngữ pháp của đề cương HSK 2025, trang in 383–399.
// Mỗi dòng dưới công thức ghi vai trò và lựa chọn theo chủ đề của bài.
// ID bài nằm sau mẫu câu và dùng cho đường dẫn, tiến độ. Học liệu biên soạn có thể đặt sau ID.
window.HSK_EXPANSION = [
[1,'Hỏi đồ ở đâu','Câu hỏi','Danh từ + 在 + 哪儿','Dùng 哪儿 ở đúng vị trí mà câu trả lời sẽ đặt địa điểm. Có thể thay bằng 哪里.','哪儿','哪儿你的书在？','你的书在哪儿？',27,
`Chủ ngữ:你的书|nǐ de shū|sách của bạn/你的手机|nǐ de shǒujī|điện thoại bạn/你买的东西|nǐ mǎi de dōngxi|đồ bạn mua
Động từ:在|zài|ở
Địa điểm cần hỏi:哪儿|nǎr|đâu?/哪里|nǎlǐ|nơi nào?`, '1-5', {
  words: [
    '你的书|nǐ de shū|sách của bạn',
    '在|zài|ở',
    '哪儿|nǎr|ở đâu',
    '书|shū|sách',
    '手机|shǒujī|điện thoại',
    '桌子|zhuōzi|cái bàn',
    '上|shàng|bên trên',
    '下|xià|bên dưới',
    '里|lǐ|bên trong',
    '你好|nǐ hǎo|xin chào'
  ],
  reading: [
    '你的书在哪儿？|Nǐ de shū zài nǎr?|Sách của bạn ở đâu?',
    '我的书在桌子上。|Wǒ de shū zài zhuōzi shàng.|Sách của tôi ở trên bàn.',
    '谢谢！|Xièxie!|Cảm ơn!',
    '不客气。|Bú kèqi.|Không có gì.',
    '你在找什么？|Nǐ zài zhǎo shénme?|Bạn đang tìm gì?',
    '我在找我的手机。|Wǒ zài zhǎo wǒ de shǒujī.|Tôi đang tìm điện thoại của mình.',
    '你的手机在桌子下。|Nǐ de shǒujī zài zhuōzi xià.|Điện thoại của bạn ở dưới bàn.',
    '哦，在这儿。谢谢！|Ò, zài zhèr. Xièxie!|Ồ, ở đây. Cảm ơn!',
    '我在学校里。|Wǒ zài xuéxiào lǐ.|Tôi ở trong trường.'
  ],
  plan: {
    title: 'Hỏi và nói đồ vật ở đâu',
    goal: 'Hỏi vị trí của đồ vật và trả lời bằng cách nói đồ vật ở trên, dưới hoặc trong một nơi.',
    warmup: 'Nhắc lại 你想喝什么？ từ bài Gọi đồ uống. 什么 hỏi tên đồ uống. Bài này dùng 哪儿 để hỏi vị trí.',
    recognition: '在、哪、儿、书、桌、上、下、里',
    writing: '在、书、上、下',
    grammar: [
      ['Hỏi ở đâu', 0, 'Nói đồ vật trước, rồi dùng 在哪儿？ để hỏi địa điểm. Bạn có thể dùng 哪里 thay cho 哪儿.', 'Sửa 你的书哪儿在？ thành 你的书在哪儿？'],
      ['Đặt từ chỉ vị trí sau mốc', 1, '桌子 là mốc. 上 đứng sau 桌子 để tạo cụm 桌子上 (trên bàn). 下 và 里 đứng sau mốc theo cùng cách.', 'Nói 在桌子上 để chỉ trên bàn và 在桌子下 để chỉ dưới bàn.'],
      ['Nói ai hoặc cái gì ở một nơi', 8, 'Câu trả lời theo mẫu Người hoặc đồ vật + 在 + vị trí. Trong ví dụ, 学校里 nghĩa là bên trong trường.', 'Khi người nghe đã biết bạn đang nói về ai hoặc vật gì, có thể trả lời ngắn bằng 在 + vị trí.']
    ],
    dialogues: [[0, 1, 2, 3], [4, 5, 6, 7]],
    speakingReplies: [1, 5],
    review: [
      {prompt: 'Xếp lại để hỏi sách của bạn ở đâu: 哪儿 / 你的书 / 在', answers: ['你的书在哪儿？', '你的书在哪里？'], why: 'Đặt 在 trước 哪儿 hoặc 哪里 để hỏi vị trí.'},
      {prompt: 'Điền từ chỉ vị trí để nói điện thoại ở dưới bàn: 手机在桌子___。', answers: ['下', '下面'], why: '下 hoặc 下面 đứng sau 桌子 để chỉ vị trí bên dưới bàn.'},
      {prompt: 'Chọn câu có nghĩa “Tôi ở trong trường”.', options: ['我在学校里。', '我在学校外。', '我的书在哪儿？'], answers: ['我在学校里。'], why: '学校里 là bên trong trường. 学校外 là bên ngoài trường.'}
    ],
    oralReview: 'Hỏi quyển sách ở đâu. Sau đó chọn một đồ vật gần bạn và nói đồ vật đó ở trên, dưới hoặc trong một nơi.'
  }
}],
[1,'Đếm đồ trong cửa hàng','Số và lượng từ','Số + 本 + danh từ','Đặt số trước lượng từ. 本 đếm sách hoặc vở. Trước lượng từ thường nói 两 khi đếm hai.','本','两书本。','两本书。',1,
`Số:两|liǎng|hai/三|sān|ba/五|wǔ|năm
Lượng từ và danh từ:本书|běn shū|quyển sách/本中文书|běn Zhōngwén shū|quyển sách tiếng Trung`, '1-6', {
  words: [
    '两|liǎng|hai',
    '本书|běn shū|quyển sách',
    '家|jiā|nhà, gia đình',
    '本|běn|lượng từ đếm sách hoặc vở',
    '书|shū|sách',
    '买|mǎi|mua',
    '多少|duōshao|bao nhiêu',
    '钱|qián|tiền',
    '块|kuài|tệ khi nói giá tiền',
    '姐姐|jiějie|chị gái'
  ],
  reading: [
    '你想买几本书？|Nǐ xiǎng mǎi jǐ běn shū?|Bạn muốn mua mấy quyển sách?',
    '我想买两本书。|Wǒ xiǎng mǎi liǎng běn shū.|Tôi muốn mua hai quyển sách.',
    '你要哪两本？|Nǐ yào nǎ liǎng běn?|Bạn muốn lấy hai quyển nào?',
    '这两本。|Zhè liǎng běn.|Hai quyển này.',
    '这本书多少钱？|Zhè běn shū duōshao qián?|Quyển sách này giá bao nhiêu?',
    '一本十五块。|Yì běn shíwǔ kuài.|Một quyển giá mười lăm tệ.',
    '两本多少钱？|Liǎng běn duōshao qián?|Hai quyển giá bao nhiêu?',
    '两本三十块。|Liǎng běn sānshí kuài.|Hai quyển giá ba mươi tệ.'
  ],
  plan: {
    title: 'Hỏi số lượng và giá sách',
    goal: 'Đếm sách bằng 本, hỏi muốn mua mấy quyển và hỏi giá bằng 多少钱.',
    warmup: 'Ôn cách đọc 十五 và 三十 trong bài Số đếm. Nhớ lại 一杯茶 từ bài Gọi đồ uống. Khi đếm sách, dùng 本.',
    recognition: '两、本、书、买、多、少、钱、块',
    writing: '两、书、少',
    grammar: [
      ['Đếm số quyển sách', 1, 'Nói số trước 本, rồi nói danh từ 书. Để đếm hai quyển sách, thường dùng 两本书.', 'Sửa 两书本 thành 两本书.'],
      ['Hỏi muốn mua mấy quyển', 0, 'Trong 几本书, 几 đứng ở chỗ của con số cần hỏi. Khi người nghe đã biết đồ vật là sách, có thể nói ngắn 几本.', 'Đặt 几 trước 本. Có thể hỏi 你想买几本？ khi đã biết đang nói về sách.'],
      ['Hỏi và nói giá', 4, 'Nêu món hàng rồi hỏi 多少钱？. Khi nói giá bằng nhân dân tệ trong hội thoại, đặt số tiền trước 块.', 'Trong câu 一本十五块, 一本 là số quyển và 十五块 là giá.']
    ],
    dialogues: [[0, 1, 2, 3], [4, 5, 6, 7]],
    speakingReplies: [1, 5],
    review: [
      {prompt: 'Điền lượng từ để nói hai quyển sách: 两___书。', answers: ['本'], why: 'Đặt 两 trước lượng từ 本, rồi đến danh từ 书.'},
      {prompt: 'Điền cụm từ hỏi giá: 这本书___？', answers: ['多少钱', '多少块'], why: '多少钱 hỏi giá. Trong ngữ cảnh mua bán, 多少块 cũng có thể dùng để hỏi giá bằng tệ.'},
      {prompt: 'Người bán nói 一本十五块。 Nếu mua hai quyển cùng giá, câu nào cho biết đúng số tiền?', options: ['两本三十块。', '两本十五块。', '两本五十块。'], answers: ['两本三十块。'], why: 'Mỗi quyển 15 tệ. Hai quyển giá 30 tệ, tức 三十块.'}
    ],
    oralReview: 'Đóng vai người mua và hỏi giá một quyển sách. Sau đó đóng vai người bán và trả lời rằng một quyển giá mười lăm tệ.'
  }
}],
[2,'Chọn món khi đi ăn','Câu hỏi','A 还是 B？','Dùng 还是 nối các phương án trong câu hỏi lựa chọn. Có thể rút gọn phần lặp lại ở phương án sau.','还是','你喝茶或者喝水？','你喝茶还是喝水？',2,
`Chủ ngữ:你|nǐ|bạn
Phương án A:喝茶|hē chá|uống trà/喝咖啡|hē kāfēi|uống cà phê/喝一杯热牛奶|hē yì bēi rè niúnǎi|uống một cốc sữa nóng
Từ nối:还是|háishi|hay
Phương án B:喝水|hē shuǐ|uống nước?/喝果汁|hē guǒzhī|uống nước ép?`, '2-5'],
[2,'Kể lại chuyến đi','Nhấn mạnh','是 + thời gian + động từ + 的','Khi sự việc đã xảy ra, đặt 是 trước thời gian để làm nổi bật thời điểm. 的 khép cụm được nhấn mạnh.','是','我是来的昨天。','我是昨天来的。',3,
`Chủ ngữ:我|wǒ|tôi/她|tā|cô ấy
Dấu nhấn mạnh:是|shì|chính
Thời gian:昨天|zuótiān|hôm qua/上星期|shàng xīngqī|tuần trước/去年夏天|qùnián xiàtiān|mùa hè năm ngoái
Hành động:来|lái|đến
Trợ từ:的|de|
@0 4 1 3 2`, '2-6'],
[3,'Hỏi khả năng hoàn thành','Bổ ngữ khả năng','Động từ + 得 / 不 + kết quả','Đặt 得 hoặc 不 giữa động từ và kết quả để nói có hoặc không có khả năng đạt kết quả.','懂','我听不中文懂。','我听不懂中文。',33,
`Chủ ngữ:我|wǒ|tôi/他|tā|anh ấy
Động từ:听|tīng|nghe
Khả năng:得|de|có thể/不|bu|không
Kết quả:懂|dǒng|hiểu
Tân ngữ:中文|Zhōngwén|tiếng Trung/这段录音|zhè duàn lùyīn|đoạn ghi âm này/老师的说明|lǎoshī de shuōmíng|lời giải thích của giáo viên
@0 2 1 3 4`, '3-5'],
[3,'Vừa mang đồ vừa di chuyển','Câu liên động','Động từ 1 + 着 + tân ngữ + động từ 2','Việc đầu mô tả trạng thái đi kèm. Việc thứ hai là hành động chính; 着 đứng ngay sau động từ đầu.','着','他拿书着进来。','他拿着书进来。',32,
`Chủ ngữ:他|tā|anh ấy/她|tā|cô ấy/新来的同学|xīn lái de tóngxué|bạn học mới
Trạng thái:拿着|názhe|cầm
Tân ngữ:书|shū|sách/两本中文书|liǎng běn Zhōngwén shū|hai quyển sách tiếng Trung
Hành động chính:进来|jìnlái|đi vào
@0 3 1 2`, '3-6'],
[4,'Lên lịch với đồng nghiệp','Câu phức lựa chọn','不是 A，就是 B','Dùng khi người nói giới hạn tình huống vào hai khả năng. Đặt 不是 đầu vế A và 就是 đầu vế B.','就是','不是今天，就是。','不是今天，就是明天。',50,
`Dẫn lựa chọn đầu:不是|bú shì|hoặc là
Lựa chọn đầu:今天开会|jīntiān kāihuì|họp hôm nay/今天面试|jīntiān miànshì|phỏng vấn hôm nay/今天提交报告|jīntiān tíjiāo bàogào|nộp báo cáo hôm nay
Dẫn lựa chọn sau:，就是|jiù shì|hoặc là
Lựa chọn sau:等到明天|děngdào míngtiān|đợi tới mai/推到下星期|tuīdào xià xīngqī|dời sang tuần tới`, '4-5'],
[4,'Giải thích tại phòng chờ','Bổ ngữ mức độ','Tính từ + 死了','Trong khẩu ngữ, 死了 sau tính từ nhấn mạnh mức độ rất cao. Chỉ dùng khi sắc thái cường điệu phù hợp.','死了','我死了累。','我累死了。',34,
`Chủ ngữ:我|wǒ|tôi/那个孩子|nàge háizi|đứa trẻ ấy/等在门口的同事|děng zài ménkǒu de tóngshì|đồng nghiệp đợi ở cửa
Trạng thái:累|lèi|mệt/急|jí|sốt ruột
Mức độ:死了|sǐ le|vô cùng`, '4-6'],
[5,'Duy trì tiến độ dự án','Câu phức nhượng bộ','哪怕 A，也 B','Đưa tình huống rất khó ở A rồi khẳng định quyết định B vẫn giữ. Chủ ngữ vế B đứng trước 也.','哪怕','哪怕很累，所以继续。','哪怕很累，也要继续。',36,
`Dẫn nhượng bộ:哪怕|nǎpà|cho dù
Trở ngại:很累|hěn lèi|rất mệt/任务很难|rènwu hěn nán|nhiệm vụ rất khó/时间比预期紧|shíjiān bǐ yùqī jǐn|thời gian gấp hơn dự kiến
Chủ ngữ:，我们|wǒmen|chúng ta
Dấu duy trì:也要|yě yào|vẫn phải
Cam kết:继续|jìxù|tiếp tục/按时提交报告|ànshí tíjiāo bàogào|nộp báo cáo đúng hạn`, '5-5'],
[5,'Tóm tắt nguyên nhân trong báo cáo','Câu phức nhân quả','A，因而 B','Trình bày nguyên nhân ở vế A. 因而 đứng đầu phần nêu hệ quả, thường gặp trong báo cáo và văn viết.','因而','因而分工不清。','分工不清，因而合作受阻。',7,
`Nguyên nhân:分工不清|fēngōng bù qīng|phân công thiếu rõ ràng/沟通不畅|gōutōng bú chàng|trao đổi thiếu thông suốt/关键信息未能及时共享|guānjiàn xìnxī wèi néng jíshí gòngxiǎng|thông tin quan trọng chưa được chia sẻ kịp
Dẫn hệ quả:，因而|yīn'ér|do đó
Hệ quả:合作受阻|hézuò shòuzǔ|phối hợp gặp trở ngại/进度受到影响|jìndù shòudào yǐngxiǎng|tiến độ bị ảnh hưởng`, '5-6'],
[6,'Bàn về hai phương án chính sách','Câu phức lựa chọn','要么 A，要么 B','Dùng hai 要么 để trình bày các phương án loại trừ nhau trong tình huống cần quyết định.','要么','要么调整，因而维持现状。','要么调整，要么维持现状。',54,
`Dẫn phương án đầu:要么|yàome|hoặc
Phương án đầu:调整规则|tiáozhěng guīzé|điều chỉnh quy định/重新分配资源|chóngxīn fēnpèi zīyuán|phân bổ lại nguồn lực/根据反馈重新设计流程|gēnjù fǎnkuì chóngxīn shèjì liúchéng|thiết kế lại quy trình dựa trên phản hồi
Dẫn phương án sau:，要么|yàome|hoặc
Phương án sau:维持现状|wéichí xiànzhuàng|giữ nguyên hiện trạng/暂停实施|zàntíng shíshī|tạm dừng thực hiện`, '6-5'],
[6,'Trình bày phương pháp nghiên cứu','Câu phức mục đích','Hành động，以便 + mục đích','Vế trước nêu việc chủ động làm. 以便 dẫn mục đích hoặc điều mà việc đó tạo thuận lợi.','以便','以便公开数据，供同行核实。','公开数据，以便同行核实。',43,
`Việc thực hiện:公开数据|gōngkāi shùjù|công khai dữ liệu/保留原始记录|bǎoliú yuánshǐ jìlù|lưu giữ bản ghi gốc/详细说明样本的筛选条件|xiángxì shuōmíng yàngběn de shāixuǎn tiáojiàn|giải thích chi tiết tiêu chí chọn mẫu
Dẫn mục đích:，以便|yǐbiàn|để
Người thực hiện:同行|tóngháng|đồng nghiệp cùng lĩnh vực
Mục đích:核实|héshí|xác minh/复核结论|fùhé jiélùn|kiểm tra lại kết luận`, '6-6'],
[1,'Thời tiết','Miêu tả','Thời tiết + 很 + tính từ','Đặt 很 trước tính từ để miêu tả thời tiết bằng một câu đơn.','很','今天天气是很冷。','今天天气很冷。',3,
`Chủ ngữ:今天天气|jīntiān tiānqì|thời tiết hôm nay/明天天气|míngtiān tiānqì|thời tiết ngày mai/现在的天气|xiànzài de tiānqì|thời tiết bây giờ
Phó từ:很|hěn|khá
Tính từ:冷|lěng|lạnh/热|rè|nóng/好|hǎo|tốt`, '1-10', {
  supplemental: true,
  words: [
    '天气|tiānqì|thời tiết',
    '怎么样|zěnmeyàng|thế nào',
    '很|hěn|khá, rất tùy ngữ cảnh',
    '冷|lěng|lạnh',
    '热|rè|nóng',
    '下雨|xià yǔ|trời mưa',
    '雪|xuě|tuyết',
    '喜欢|xǐhuan|thích'
  ],
  reading: [
    '今天天气怎么样？|Jīntiān tiānqì zěnmeyàng?|Thời tiết hôm nay thế nào?',
    '今天天气很热。|Jīntiān tiānqì hěn rè.|Hôm nay trời nóng.',
    '明天呢？|Míngtiān ne?|Còn ngày mai thì sao?',
    '明天很冷。|Míngtiān hěn lěng.|Ngày mai trời lạnh.',
    '今天下雨吗？|Jīntiān xià yǔ ma?|Hôm nay trời có mưa không?',
    '今天下雨。|Jīntiān xià yǔ.|Hôm nay trời mưa.',
    '你喜欢雪吗？|Nǐ xǐhuan xuě ma?|Bạn có thích tuyết không?',
    '我喜欢雪。|Wǒ xǐhuan xuě.|Tôi thích tuyết.',
    '今天下午下雨，明天上午很冷。|Jīntiān xiàwǔ xià yǔ, míngtiān shàngwǔ hěn lěng.|Chiều nay trời mưa, sáng mai trời lạnh.'
  ],
  plan: {
    title: 'Hỏi và nói về thời tiết',
    goal: 'Hỏi thời tiết ra sao, mô tả nóng hoặc lạnh và hiểu một bản tin ngắn có mưa.',
    warmup: 'Nhắc lại cách đặt 今天, 明天, 上午 và 下午 khi nêu thời gian.',
    recognition: '天、气、很、冷、热、雨、雪',
    writing: '天、下、好',
    grammar: [
      ['Hỏi thời tiết thế nào', 0, 'Đặt 怎么样 sau 天气 để hỏi mô tả thời tiết.', 'Nói 今天天气怎么样？ khi muốn biết thời tiết hôm nay ra sao.'],
      ['Miêu tả nóng hay lạnh', 1, 'Đặt 很 trước tính từ 冷 hoặc 热. Trong một câu miêu tả thông thường, 很 có thể nghe nhẹ và không nhất thiết mang nghĩa “rất”.', 'Sửa 今天天气是很冷。 thành 今天天气很冷。'],
      ['Hỏi trời có mưa không', 4, 'Thêm 吗 vào cuối câu 今天下雨 để hỏi có mưa hay không.', 'Hỏi 今天下雨吗？ khi cần câu trả lời có hoặc không.']
    ],
    dialogues: [[0, 1, 2, 3], [4, 5, 6, 7]],
    speakingReplies: [1, 5],
    review: [
      {prompt: 'Điền cụm từ hỏi thời tiết: 今天天气___？', answers: ['怎么样'], why: '怎么样 dùng để hỏi thời tiết thế nào.'},
      {prompt: 'Chọn câu có nghĩa “Hôm nay trời nóng”.', options: ['今天天气很热。', '今天天气很冷。', '今天下雨。'], answers: ['今天天气很热。'], why: '热 nghĩa là nóng.'},
      {prompt: 'Đọc 今天下午下雨，明天上午很冷。 Khi nào trời mưa?', options: ['Chiều nay', 'Sáng mai', 'Chiều mai'], answers: ['Chiều nay'], why: '今天下午 là chiều nay. 下雨 là trời mưa.'},
      {prompt: 'Theo cùng bản tin, sáng mai trời thế nào?', options: ['Lạnh', 'Nóng', 'Có tuyết'], answers: ['Lạnh'], why: '明天上午很冷 nghĩa là sáng mai trời lạnh.'}
    ],
    oralReview: 'Hỏi thời tiết hôm nay ra sao. Sau đó đọc bản tin cuối bài rồi nói lại khi nào trời mưa và khi nào trời lạnh.'
  }
}],
[1,'Ngày tháng và lịch hẹn','Thời gian','Ngày tháng + buổi + giờ + hành động','Nêu thời gian theo thứ tự từ lớn đến nhỏ rồi nói hành động.','月','我们八号十二月下午见。','我们十二月八号下午见。',3,
`Chủ ngữ:我们|wǒmen|chúng ta
Ngày:十二月八号|shí’èr yuè bā hào|ngày 8 tháng 12/十二月十二号|shí’èr yuè shí’èr hào|ngày 12 tháng 12/十二月十三号|shí’èr yuè shísān hào|ngày 13 tháng 12
Giờ:上午九点|shàngwǔ jiǔ diǎn|9 giờ sáng/下午三点|xiàwǔ sān diǎn|3 giờ chiều
Hành động:见|jiàn|gặp nhau
@0 3 1 2`, '1-11', {
  supplemental: true,
  words: [
    '年|nián|năm',
    '月|yuè|tháng',
    '号|hào|ngày trong tháng, thường dùng khi nói',
    '日|rì|ngày trong tháng, thường gặp trong văn bản',
    '星期|xīngqī|tuần hoặc thứ trong tuần',
    '星期天|xīngqītiān|Chủ nhật',
    '时间|shíjiān|thời gian',
    '见|jiàn|gặp'
  ],
  reading: [
    '今天几月几号？|Jīntiān jǐ yuè jǐ hào?|Hôm nay là ngày mấy, tháng mấy?',
    '今天十二月八号。|Jīntiān shí’èr yuè bā hào.|Hôm nay là ngày 8 tháng 12.',
    '今天星期几？|Jīntiān xīngqī jǐ?|Hôm nay là thứ mấy?',
    '今天星期二。|Jīntiān xīngqī’èr.|Hôm nay là thứ Ba.',
    '我们十二月十二号见，可以吗？|Wǒmen shí’èr yuè shí’èr hào jiàn, kěyǐ ma?|Mình gặp ngày 12 tháng 12, được không?',
    '可以。几点见？|Kěyǐ. Jǐ diǎn jiàn?|Được. Mấy giờ gặp?',
    '上午九点在学校见。|Shàngwǔ jiǔ diǎn zài xuéxiào jiàn.|Gặp ở trường lúc 9 giờ sáng.',
    '好，星期六见！|Hǎo, xīngqīliù jiàn!|Được, hẹn gặp thứ Bảy!',
    '时间：二〇二六年十二月十二日上午九点。|Shíjiān: èr líng èr liù nián shí’èr yuè shí’èr rì shàngwǔ jiǔ diǎn.|Thời gian là 9 giờ sáng ngày 12 tháng 12 năm 2026.',
    '我们在学校见。|Wǒmen zài xuéxiào jiàn.|Chúng ta gặp nhau ở trường.'
  ],
  plan: {
    title: 'Đọc ngày tháng và hẹn gặp',
    goal: 'Hỏi ngày và thứ, đọc ngày trên thông báo và xác định giờ cùng nơi hẹn.',
    warmup: 'Nhớ lại cách đọc 上午九点 và 下午三点 trong bài Hẹn giờ.',
    recognition: '年、月、号、日、星、期、见',
    writing: '年、月、日、上、下',
    grammar: [
      ['Hỏi ngày trong tháng', 0, '几月 hỏi tháng mấy và 几号 hỏi ngày mấy. Khi trả lời, nói tháng trước ngày.', 'Dùng 号 khi nói. Trên thông báo, bạn thường gặp 日.'],
      ['Hỏi thứ trong tuần', 2, 'Dùng 星期几？ để hỏi thứ mấy. 星期一 là thứ Hai, 星期二 là thứ Ba và 星期六 là thứ Bảy.', 'Chủ nhật là 星期天 hoặc 星期日.'],
      ['Đọc thông báo có lịch hẹn', 8, 'Đọc từng chữ số của năm, rồi đọc tháng, ngày, buổi và giờ. 二〇二六年 là năm 2026.', 'Trong 十二月十二日, đọc tháng trước ngày. 十二日 và 十二号 cùng chỉ ngày 12.']
    ],
    dialogues: [[0, 1, 2, 3], [4, 5, 6, 7]],
    speakingReplies: [1, 5],
    review: [
      {prompt: 'Điền chữ để hỏi ngày mấy: 今天几月几___？', answers: ['号', '日'], why: '号 thường dùng khi nói ngày trong tháng. 日 thường gặp trong văn bản.'},
      {prompt: '星期二 là thứ mấy?', options: ['Thứ Ba', 'Thứ Hai', 'Thứ Tư'], answers: ['Thứ Ba'], why: '星期一 là thứ Hai, nên 星期二 là thứ Ba.'},
      {prompt: 'Theo thông báo, lịch hẹn vào lúc nào?', options: ['9 giờ sáng ngày 12 tháng 12', '9 giờ tối ngày 12 tháng 12', '8 giờ sáng ngày 12 tháng 12'], answers: ['9 giờ sáng ngày 12 tháng 12'], why: '十二月十二日 là ngày 12 tháng 12 và 上午九点 là 9 giờ sáng.'},
      {prompt: 'Hai người hẹn gặp ở đâu?', options: ['Ở trường', 'Ở nhà', 'Ở cửa hàng'], answers: ['Ở trường'], why: '在学校见 nghĩa là gặp nhau ở trường.'}
    ],
    oralReview: 'Hỏi hôm nay ngày mấy, tháng mấy. Sau đó nói bạn muốn gặp ở trường vào 9 giờ sáng ngày 12 tháng 12.'
  }
}]
];

// Lượt hỏi trong hai hội thoại của từng bài mới.
window.HSK_EXPANSION_TURNS = [
['你在找什么？|Nǐ zài zhǎo shénme?|Bạn đang tìm gì?','你还想问什么？|Nǐ hái xiǎng wèn shénme?|Bạn còn muốn hỏi gì?'],
['你买了什么？|Nǐ mǎi le shénme?|Bạn mua gì?','你想买多少？|Nǐ xiǎng mǎi duōshao?|Bạn muốn mua bao nhiêu?'],
['你点什么了？|Nǐ diǎn shénme le?|Bạn gọi món gì rồi?','那他喝什么？|Nà tā hē shénme?|Vậy anh ấy uống gì?'],
['你什么时候到的？|Nǐ shénme shíhou dào de?|Bạn đến khi nào?','她是哪天来的？|Tā shì nǎ tiān lái de?|Cô ấy đến hôm nào?'],
['你听得懂吗？|Nǐ tīngdedǒng ma?|Bạn nghe hiểu được không?','他听得懂解释吗？|Tā tīngdedǒng jiěshì ma?|Anh ấy nghe hiểu lời giải thích không?'],
['他怎么进来的？|Tā zěnme jìnlái de?|Anh ấy vào thế nào?','谁把书带进来了？|Shéi bǎ shū dài jìnlái le?|Ai mang sách vào?'],
['什么时候开会？|Shénme shíhou kāihuì?|Khi nào họp?','提交报告的日期定了吗？|Tíjiāo bàogào de rìqī dìng le ma?|Ngày nộp báo cáo chốt chưa?'],
['你等得怎么样？|Nǐ děng de zěnmeyàng?|Bạn chờ thế nào rồi?','门口的同事还好吗？|Ménkǒu de tóngshì hái hǎo ma?|Đồng nghiệp ở cửa vẫn ổn chứ?'],
['任务太难的话，还继续吗？|Rènwu tài nán de huà, hái jìxù ma?|Nếu nhiệm vụ quá khó thì vẫn làm tiếp chứ?','工期缩短了怎么办？|Gōngqī suōduǎn le zěnme bàn?|Nếu thời hạn bị rút ngắn thì sao?'],
['合作为什么没成功？|Hézuò wèishénme méi chénggōng?|Vì sao hợp tác chưa thành công?','进度受影响的原因是什么？|Jìndù shòu yǐngxiǎng de yuányīn shì shénme?|Vì sao tiến độ bị ảnh hưởng?'],
['目前有哪些可行的选择？|Mùqián yǒu nǎxiē kěxíng de xuǎnzé?|Hiện có những lựa chọn khả thi nào?','如果反馈不理想，该怎么办？|Rúguǒ fǎnkuì bù lǐxiǎng, gāi zěnme bàn?|Nếu phản hồi không tốt thì nên làm gì?'],
['如何让其他研究者核实数据？|Rúhé ràng qítā yánjiūzhě héshí shùjù?|Làm sao để nhà nghiên cứu khác xác minh dữ liệu?','为什么要说明筛选标准？|Wèishénme yào shuōmíng shāixuǎn biāozhǔn?|Vì sao phải giải thích tiêu chí sàng lọc?']
];

// Bài thực hành tự chọn, độc lập với các mốc mở khóa của lộ trình chính.
window.HSK_SCENES = [
  [1,'gioi-thieu-quoc-tich','Quê quán và ngôn ngữ','Hỏi quê quán và nói ngôn ngữ mình đang học.',
    ['越南|Yuènán|Việt Nam','中国|Zhōngguó|Trung Quốc','汉语|Hànyǔ|tiếng Trung','哪国|nǎ guó|nước nào'],
    ['你是哪国人？|Nǐ shì nǎ guó rén?|Bạn là người nước nào?','我是越南人。|Wǒ shì Yuènán rén.|Tôi là người Việt Nam.','你在学什么？|Nǐ zài xué shénme?|Bạn đang học gì?','我在学汉语。|Wǒ zài xué Hànyǔ.|Tôi đang học tiếng Trung.'],
    'Trả lời bạn là người nước nào và đang học ngôn ngữ nào.', '我是越南人，我在学汉语。|Wǒ shì Yuènán rén, wǒ zài xué Hànyǔ.|Tôi là người Việt Nam, tôi đang học tiếng Trung.'],
  [1,'truong-lop','Ở trường','Hỏi giáo viên ở đâu và nói nơi học.',
    ['学校|xuéxiào|trường học','教室|jiàoshì|phòng học','学生|xuésheng|học sinh','老师|lǎoshī|giáo viên'],
    ['老师在哪儿？|Lǎoshī zài nǎr?|Thầy cô ở đâu?','老师在教室里。|Lǎoshī zài jiàoshì lǐ.|Thầy cô ở trong phòng học.','你也在这儿上课吗？|Nǐ yě zài zhèr shàngkè ma?|Bạn cũng học ở đây à?','对，我在这儿上课。|Duì, wǒ zài zhèr shàngkè.|Đúng, tôi học ở đây.'],
    'Hỏi giáo viên ở đâu rồi trả lời giáo viên ở trong phòng học.', '老师在哪儿？老师在教室里。|Lǎoshī zài nǎr? Lǎoshī zài jiàoshì lǐ.|Thầy cô ở đâu? Thầy cô ở trong phòng học.'],
  [1,'goi-mon-an','Gọi món ăn','Gọi món và nói muốn hoặc không muốn ăn gì.',
    ['米饭|mǐfàn|cơm','面条|miàntiáo|mì sợi','碗|wǎn|bát','吃|chī|ăn'],
    ['你想吃什么？|Nǐ xiǎng chī shénme?|Bạn muốn ăn gì?','我想吃面条。|Wǒ xiǎng chī miàntiáo.|Tôi muốn ăn mì.','你要米饭吗？|Nǐ yào mǐfàn ma?|Bạn có muốn cơm không?','不用了，我要一碗面条。|Bú yòng le, wǒ yào yì wǎn miàntiáo.|Thôi, tôi lấy một bát mì.'],
    'Gọi một bát mì và nói bạn không lấy cơm.', '我要一碗面条，不要米饭。|Wǒ yào yì wǎn miàntiáo, bú yào mǐfàn.|Tôi muốn một bát mì, không lấy cơm.'],
  [1,'di-lai','Đi lại trong thành phố','Hỏi người khác đi đâu và đi bằng phương tiện gì.',
    ['车站|chēzhàn|bến xe; nhà ga','地铁|dìtiě|tàu điện ngầm','坐|zuò|đi bằng (xe, tàu)','走路|zǒulù|đi bộ'],
    ['你去哪儿？|Nǐ qù nǎr?|Bạn đi đâu?','我去学校。|Wǒ qù xuéxiào.|Tôi đi đến trường.','你怎么去学校？|Nǐ zěnme qù xuéxiào?|Bạn đến trường bằng cách nào?','我坐地铁去。|Wǒ zuò dìtiě qù.|Tôi đi bằng tàu điện ngầm.'],
    'Hỏi bạn cùng lớp đến trường bằng cách nào rồi trả lời bằng phương tiện mình dùng.', '我走路去学校。|Wǒ zǒulù qù xuéxiào.|Tôi đi bộ đến trường.'],
  [1,'thoi-quen','Một ngày thường','Kể hai việc hằng ngày, mỗi việc kèm một mốc giờ.',
    ['起床|qǐchuáng|thức dậy','早上|zǎoshang|buổi sáng','睡觉|shuìjiào|đi ngủ','每天|měitiān|mỗi ngày'],
    ['你每天几点起床？|Nǐ měitiān jǐ diǎn qǐchuáng?|Bạn thức dậy lúc mấy giờ mỗi ngày?','我每天六点起床。|Wǒ měitiān liù diǎn qǐchuáng.|Tôi thức dậy lúc 6 giờ mỗi ngày.','你晚上几点睡觉？|Nǐ wǎnshang jǐ diǎn shuìjiào?|Buổi tối bạn ngủ lúc mấy giờ?','我晚上十点睡觉。|Wǒ wǎnshang shí diǎn shuìjiào.|Buổi tối tôi ngủ lúc 10 giờ.'],
    'Nói giờ thức dậy và giờ đi ngủ của bạn.', '我早上六点起床，晚上十点睡觉。|Wǒ zǎoshang liù diǎn qǐchuáng, wǎnshang shí diǎn shuìjiào.|Tôi thức dậy lúc 6 giờ sáng và ngủ lúc 10 giờ tối.'],
  [1,'so-thich','Sở thích','Hỏi người khác thích làm gì và kể sở thích của mình.',
    ['喜欢|xǐhuan|thích','看书|kàn shū|đọc sách','听音乐|tīng yīnyuè|nghe nhạc','也|yě|cũng'],
    ['你喜欢做什么？|Nǐ xǐhuan zuò shénme?|Bạn thích làm gì?','我喜欢看书。|Wǒ xǐhuan kàn shū.|Tôi thích đọc sách.','你喜欢听音乐吗？|Nǐ xǐhuan tīng yīnyuè ma?|Bạn có thích nghe nhạc không?','喜欢，我也喜欢听音乐。|Xǐhuan, wǒ yě xǐhuan tīng yīnyuè.|Có, tôi cũng thích nghe nhạc.'],
    'Hỏi sở thích của bạn rồi kể hai việc bạn thích làm.', '我喜欢看书，也喜欢听音乐。|Wǒ xǐhuan kàn shū, yě xǐhuan tīng yīnyuè.|Tôi thích đọc sách, cũng thích nghe nhạc.'],
  [1,'mua-ao','Chọn quần áo','Nói màu mình muốn, hỏi giá và xác nhận món sẽ lấy.',
    ['衣服|yīfu|quần áo','红色|hóngsè|màu đỏ','白色|báisè|màu trắng','多少钱|duōshao qián|bao nhiêu tiền'],
    ['你喜欢红色还是白色？|Nǐ xǐhuan hóngsè háishi báisè?|Bạn thích màu đỏ hay màu trắng?','我喜欢白色。这件多少钱？|Wǒ xǐhuan báisè. Zhè jiàn duōshao qián?|Tôi thích màu trắng. Cái này bao nhiêu tiền?','这件五十块。|Zhè jiàn wǔshí kuài.|Cái này 50 tệ.','好，我要这件白色的。|Hǎo, wǒ yào zhè jiàn báisè de.|Vâng, tôi lấy cái màu trắng này.'],
    'Chọn một màu và hỏi giá chiếc áo.', '我喜欢红色。这件多少钱？|Wǒ xǐhuan hóngsè. Zhè jiàn duōshao qián?|Tôi thích màu đỏ. Cái này bao nhiêu tiền?'],
  [1,'so-dien-thoai','Số điện thoại','Hỏi và đọc số điện thoại theo từng chữ số.',
    ['电话|diànhuà|điện thoại','号码|hàomǎ|số','零|líng|số không','慢|màn|chậm'],
    ['你的电话号码是多少？|Nǐ de diànhuà hàomǎ shì duōshao?|Số điện thoại của bạn là bao nhiêu?','后四位是二零八七。|Hòu sì wèi shì èr líng bā qī.|Bốn số cuối là 2087.','请说慢一点儿。|Qǐng shuō màn yìdiǎnr.|Vui lòng nói chậm hơn một chút.','二、零、八、七。|Èr, líng, bā, qī.|Hai, không, tám, bảy.'],
    'Hỏi số điện thoại rồi đọc bốn số cuối giả định là 3059.', '后四位是三零五九。|Hòu sì wèi shì sān líng wǔ jiǔ.|Bốn số cuối là 3059.'],
  [1,'o-nha','Đồ vật trong nhà','Hỏi đồ vật ở đâu và mô tả vị trí bằng câu ngắn.',
    ['桌子|zhuōzi|cái bàn','椅子|yǐzi|cái ghế','门|mén|cửa','旁边|pángbiān|bên cạnh'],
    ['我的书在哪儿？|Wǒ de shū zài nǎr?|Sách của tôi ở đâu?','你的书在桌子上。|Nǐ de shū zài zhuōzi shang.|Sách của bạn ở trên bàn.','椅子在哪儿？|Yǐzi zài nǎr?|Ghế ở đâu?','椅子在门旁边。|Yǐzi zài mén pángbiān.|Ghế ở cạnh cửa.'],
    'Mô tả vị trí của cuốn sách và cái ghế.', '书在桌子上，椅子在门旁边。|Shū zài zhuōzi shang, yǐzi zài mén pángbiān.|Sách ở trên bàn, ghế ở cạnh cửa.'],
  [2,'hen-kham','Hẹn giờ khám','Mô tả triệu chứng đơn giản và xác nhận thời gian khám.',
    ['发烧|fāshāo|bị sốt','咳嗽|késou|ho','医院|yīyuàn|bệnh viện','预约|yùyuē|đặt lịch'],
    ['你哪儿不舒服？|Nǐ nǎr bù shūfu?|Bạn khó chịu ở đâu?','我从昨天开始咳嗽，还有点儿发烧。|Wǒ cóng zuótiān kāishǐ késou, hái yǒudiǎnr fāshāo.|Tôi ho từ hôm qua và hơi sốt.','你可以预约明天下午三点。|Nǐ kěyǐ yùyuē míngtiān xiàwǔ sān diǎn.|Bạn có thể đặt lịch 3 giờ chiều mai.','好，我明天下午三点到医院。|Hǎo, wǒ míngtiān xiàwǔ sān diǎn dào yīyuàn.|Vâng, tôi đến bệnh viện lúc 3 giờ chiều mai.'],
    'Nói bạn ho từ hôm qua và xác nhận lịch hẹn 3 giờ chiều mai.', '我从昨天开始咳嗽，明天下午三点来。|Wǒ cóng zuótiān kāishǐ késou, míngtiān xiàwǔ sān diǎn lái.|Tôi ho từ hôm qua và sẽ đến lúc 3 giờ chiều mai.'],
  [3,'doi-ve','Đổi vé tàu','Giải thích lý do đổi vé rồi xác nhận giờ và khoản chênh lệch.',
    ['改签|gǎiqiān|đổi chuyến trên vé','列车|lièchē|tàu hỏa','提前|tíqián|sớm hơn','差价|chājià|tiền chênh lệch'],
    ['请问，这张票能改签吗？|Qǐngwèn, zhè zhāng piào néng gǎiqiān ma?|Xin hỏi vé này đổi chuyến được không?','可以，您想提前还是推迟？|Kěyǐ, nín xiǎng tíqián háishi tuīchí?|Được, quý khách muốn đi sớm hay muộn hơn?','我有个会，想改到九点以前。|Wǒ yǒu ge huì, xiǎng gǎi dào jiǔ diǎn yǐqián.|Tôi có cuộc họp nên muốn đổi sang trước 9 giờ.','八点的列车还有座位，需要补二十元差价。|Bā diǎn de lièchē hái yǒu zuòwèi, xūyào bǔ èrshí yuán chājià.|Chuyến 8 giờ còn ghế, cần trả thêm 20 tệ.'],
    'Xin đổi sang chuyến 8 giờ và hỏi phải trả thêm bao nhiêu.', '我想改签到八点，请问要补多少差价？|Wǒ xiǎng gǎiqiān dào bā diǎn, qǐngwèn yào bǔ duōshao chājià?|Tôi muốn đổi sang 8 giờ, xin hỏi cần trả thêm bao nhiêu?'],
  [4,'bao-cao-su-co','Báo cáo sự cố dịch vụ','Mô tả sự cố, thời điểm phát sinh và đề nghị xử lý.',
    ['故障|gùzhàng|sự cố','维修|wéixiū|sửa chữa','影响|yǐngxiǎng|ảnh hưởng','恢复|huīfù|khôi phục'],
    ['设备是什么时候出故障的？|Shèbèi shì shénme shíhou chū gùzhàng de?|Thiết bị gặp sự cố khi nào?','上午十点左右，系统突然停了。|Shàngwǔ shí diǎn zuǒyòu, xìtǒng tūrán tíng le.|Khoảng 10 giờ sáng, hệ thống đột ngột dừng.','影响了哪些服务？|Yǐngxiǎng le nǎxiē fúwù?|Những dịch vụ nào bị ảnh hưởng?','查询还能用，但付款暂时不能用。|Cháxún hái néng yòng, dàn fùkuǎn zànshí bù néng yòng.|Vẫn tra cứu được, nhưng tạm thời chưa thanh toán được.'],
    'Báo lỗi thanh toán và yêu cầu cho biết khi nào khôi phục.', '付款服务出故障了，请问什么时候能恢复？|Fùkuǎn fúwù chū gùzhàng le, qǐngwèn shénme shíhou néng huīfù?|Dịch vụ thanh toán gặp sự cố, xin hỏi khi nào có thể khôi phục?'],
  [5,'can-nhac-phuong-an','Cân nhắc phương án','So sánh chi phí, hiệu quả và điều kiện để quyết định.',
    ['成本|chéngběn|chi phí','效益|xiàoyì|hiệu quả; lợi ích','权衡|quánhéng|cân nhắc','试行|shìxíng|thực hiện thử'],
    ['两个方案的主要区别是什么？|Liǎng ge fāng’àn de zhǔyào qūbié shì shénme?|Hai phương án khác nhau chủ yếu ở đâu?','甲方案成本较低，乙方案的长期效益更明显。|Jiǎ fāng’àn chéngběn jiào dī, yǐ fāng’àn de chángqī xiàoyì gèng míngxiǎn.|Phương án A ít tốn kém hơn, phương án B có lợi ích dài hạn rõ hơn.','如果预算还没有确定，怎么办？|Rúguǒ yùsuàn hái méiyǒu quèdìng, zěnme bàn?|Nếu chưa chốt ngân sách thì làm thế nào?','可以先小范围试行，再根据结果决定。|Kěyǐ xiān xiǎo fànwéi shìxíng, zài gēnjù jiéguǒ juédìng.|Có thể thử trong phạm vi nhỏ rồi quyết định theo kết quả.'],
    'Đề xuất thử một phương án và nêu tiêu chí để quyết định mở rộng.', '我建议先小范围试行，再根据成本和实际效益决定是否扩大。|Wǒ jiànyì xiān xiǎo fànwéi shìxíng, zài gēnjù chéngběn hé shíjì xiàoyì juédìng shìfǒu kuòdà.|Tôi đề nghị thử trên phạm vi nhỏ rồi quyết định có mở rộng hay không dựa trên chi phí và lợi ích thực tế.'],
  [6,'phan-tich-bang-chung','Phân tích bằng chứng','Nhận diện giới hạn của dữ liệu và diễn đạt kết luận có điều kiện.',
    ['样本|yàngběn|mẫu khảo sát','代表性|dàibiǎoxìng|tính đại diện','偏差|piānchā|độ lệch','推断|tuīduàn|suy luận'],
    ['这项调查的结论能推广到整个行业吗？|Zhè xiàng diàochá de jiélùn néng tuīguǎng dào zhěnggè hángyè ma?|Có thể khái quát kết luận khảo sát này cho cả ngành không?','样本主要来自同一地区，代表性有限。|Yàngběn zhǔyào láizì tóngyī dìqū, dàibiǎoxìng yǒuxiàn.|Mẫu chủ yếu đến từ cùng một khu vực nên tính đại diện hạn chế.','怎样才能减少这种偏差？|Zěnyàng cáinéng jiǎnshǎo zhè zhǒng piānchā?|Làm sao giảm kiểu sai lệch này?','要扩大调查范围，并说明抽样方式。|Yào kuòdà diàochá fànwéi, bìng shuōmíng chōuyàng fāngshì.|Cần mở rộng phạm vi khảo sát và giải thích phương pháp lấy mẫu.'],
    'Nêu một giới hạn của mẫu và nói kết luận hiện dùng được trong phạm vi nào.', '由于样本主要来自同一地区，目前只能对该地区作出初步判断。|Yóuyú yàngběn zhǔyào láizì tóngyī dìqū, mùqián zhǐ néng duì gāi dìqū zuòchū chūbù pànduàn.|Do mẫu chủ yếu đến từ cùng một vùng, hiện chỉ có thể đưa ra nhận định sơ bộ cho vùng đó.']
];
