// Học liệu tự biên soạn. Mỗi mục tiếng Trung có chữ Hán, pinyin và nghĩa Việt.
// Trường thứ năm là ID dùng cho đường dẫn và tiến độ. Bài có thể kèm học liệu bổ sung sau ID.
window.HSK_COURSE = [
  { title: 'Bắt đầu giao tiếp', goal: 'Chào hỏi, giới thiệu bản thân và xử lý tình huống quen thuộc bằng câu ngắn.', grammar: 'Câu đơn, câu hỏi với 吗 và từ chỉ thời gian', lessons: [
    ['Chào hỏi', 'Dùng 我叫 để giới thiệu tên và dùng 你呢 để hỏi lại.',
      '你好|nǐ hǎo|xin chào;我|wǒ|tôi, mình;你|nǐ|bạn;叫|jiào|tên là;什么|shénme|gì;名字|míngzi|tên;呢|ne|còn … thì sao;再见|zàijiàn|tạm biệt;认识|rènshi|quen biết',
      [
        '你好！你叫什么名字？|Nǐ hǎo! Nǐ jiào shénme míngzi?|Chào bạn! Bạn tên gì?',
        '我叫小文。你呢？|Wǒ jiào Xiǎowén. Nǐ ne?|Tôi tên Tiểu Văn. Còn bạn?',
        '我叫林安。|Wǒ jiào Lín Ān.|Tôi tên Lâm An.',
        '小文，再见！|Xiǎowén, zàijiàn!|Tiểu Văn, tạm biệt!',
        '林安，再见！|Lín Ān, zàijiàn!|Lâm An, tạm biệt!',
        '你好！我叫安。你呢？|Nǐ hǎo! Wǒ jiào Ān. Nǐ ne?|Xin chào! Tôi tên An. Còn bạn?',
        '我叫小雨。很高兴认识你！|Wǒ jiào Xiǎoyǔ. Hěn gāoxìng rènshi nǐ!|Tôi tên Tiểu Vũ. Rất vui được làm quen với bạn!'
      ].join(';'), '1-1', {
        title: 'Làm quen và hỏi tên',
        goal: 'Chào, hỏi tên, tự giới thiệu và hỏi lại tên người đối thoại. Sau bài này, bạn có thể nhìn tên trên thẻ và tự giới thiệu bằng một câu.',
        warmup: 'Đọc 我, 你 và 你好. Tìm dấu thanh trên wǒ và nǐ.',
        recognition: '我、你、叫、名、字、再、见',
        writing: '我、你、叫、名、字',
        grammar: [
          ['Cách nói tên', 2, '我 là người nói. 叫 giới thiệu tên. 林安 là tên riêng đứng sau 叫.', 'Sửa 我林安叫。 thành 我叫林安。'],
          ['Hỏi tên', 0, 'Trong câu 你叫什么名字？, 什么名字 đứng ở vị trí của tên cần hỏi.', 'Bỏ 吗 khi đã dùng 什么 để hỏi tên.'],
          ['Hỏi lại', 1, 'Dùng 你呢？ khi muốn hỏi lại về cùng một thông tin.', 'Đặt 呢 ngay sau người được hỏi, như trong 你呢？']
        ],
        dialogues: [[0, 1, 2], [3, 4]],
        speakingReplies: [1, 2],
        review: [
          {prompt: 'Xếp lại để giới thiệu tên: 林安 / 我 / 叫', answers: ['我叫林安。'], why: 'Chủ ngữ đi trước, tên đứng sau 叫.'},
          {prompt: 'Điền từ hỏi: 你叫____名字？', answers: ['什么'], why: '什么 dùng để hỏi thông tin chưa biết.'},
          {prompt: 'Thẻ tên ghi 小文. Hãy đóng vai Tiểu Văn và tự giới thiệu.', answers: ['我叫小文。', '你好，我叫小文。'], why: 'Dùng 我叫 + tên. Bạn có thể thêm 你好 để chào.'}
        ]
      }],
    ['Gia đình', 'Đặt 口 giữa số và 人 khi đếm người trong gia đình. Dùng 是 để giới thiệu nghề của một người thân.',
      '家|jiā|nhà, gia đình;姐姐|jiějie|chị gái;爸爸|bàba|bố;妈妈|māma|mẹ;老师|lǎoshī|giáo viên;几|jǐ|mấy;口|kǒu|lượng từ đếm người trong gia đình;医生|yīshēng|bác sĩ',
      [
        '我家有四口人。|Wǒ jiā yǒu sì kǒu rén.|Nhà tôi có bốn người.',
        '我姐姐是医生。|Wǒ jiějie shì yīshēng.|Chị gái tôi là bác sĩ.',
        '你家有几口人？|Nǐ jiā yǒu jǐ kǒu rén?|Nhà bạn có mấy người?',
        '我家有四口人。你呢？|Wǒ jiā yǒu sì kǒu rén. Nǐ ne?|Nhà tôi có bốn người. Còn bạn?',
        '我家有三口人。|Wǒ jiā yǒu sān kǒu rén.|Nhà tôi có ba người.',
        '你姐姐做什么工作？|Nǐ jiějie zuò shénme gōngzuò?|Chị bạn làm nghề gì?',
        '我爸爸是老师。|Wǒ bàba shì lǎoshī.|Bố tôi là giáo viên.',
        '我妈妈是医生。|Wǒ māma shì yīshēng.|Mẹ tôi là bác sĩ.'
      ].join(';'), '1-2', {
        title: 'Hỏi và giới thiệu về gia đình',
        goal: 'Hỏi gia đình có mấy người, trả lời và giới thiệu nghề của một người thân.',
        warmup: 'Nhắc lại mẫu 我叫… để giới thiệu tên và 你呢？ để hỏi lại cùng một thông tin.',
        recognition: '家、爸、妈、姐、口、人',
        writing: '人、三、四',
        grammar: [
          ['Đếm người trong gia đình', 0, 'Mẫu là 我家有 + số + 口 + 人. 口 đứng giữa số và 人.', 'Khi nói nhà có hai người theo mẫu này, dùng 两口人.'],
          ['Hỏi có mấy người', 2, '几 đứng ở vị trí của con số cần hỏi. Giữ nguyên 口人 trong câu hỏi.', 'Khi hỏi bằng 几, không cần thêm 吗 ở cuối câu.'],
          ['Giới thiệu nghề', 1, 'Nói người trước, rồi dùng 是 và tên nghề. 我姐姐 là chị gái tôi.', 'Đặt 是 trước tên nghề: 我姐姐是医生。']
        ],
        dialogues: [[2, 3, 4], [5, 1]],
        speakingReplies: [3, 1],
        review: [
          {prompt: 'Điền lượng từ: 我家有三___人。', answers: ['口'], why: 'Dùng 口 để đếm người trong gia đình.'},
          {prompt: 'Xếp lại để giới thiệu nghề: 我姐姐 / 是 / 医生', answers: ['我姐姐是医生。'], why: 'Nói người trước, rồi dùng 是 và tên nghề.'}
        ],
        oralReview: 'Nói hai câu về gia đình bạn hoặc một gia đình giả định. Câu đầu cho biết nhà có mấy người. Câu sau giới thiệu nghề của một người thân.'
      }],
    ['Gọi đồ uống', 'Dùng 想喝 để nói muốn uống gì và 一杯 để gọi một cốc đồ uống.',
      '谢谢|xièxie|cảm ơn;不客气|bú kèqi|không có gì;水|shuǐ|nước;牛奶|niúnǎi|sữa;喝|hē|uống;想|xiǎng|muốn khi đứng trước hành động;要|yào|muốn, cần;茶|chá|trà',
      [
        '你想喝茶吗？|Nǐ xiǎng hē chá ma?|Bạn muốn uống trà không?',
        '我想要一杯茶，谢谢！|Wǒ xiǎng yào yì bēi chá, xièxie!|Tôi muốn một cốc trà, cảm ơn!',
        '不客气！|Bú kèqi!|Không có gì!',
        '你想喝什么？|Nǐ xiǎng hē shénme?|Bạn muốn uống gì?',
        '我想喝水。你呢？|Wǒ xiǎng hē shuǐ. Nǐ ne?|Tôi muốn uống nước. Còn bạn?',
        '我想喝牛奶。|Wǒ xiǎng hē niúnǎi.|Tôi muốn uống sữa.',
        '我想要一杯茶。|Wǒ xiǎng yào yì bēi chá.|Tôi muốn một cốc trà.',
        '好。|Hǎo.|Vâng.',
        '谢谢！|Xièxie!|Cảm ơn!'
      ].join(';'), '1-3', {
        title: 'Hỏi và gọi đồ uống',
        goal: 'Hỏi người khác muốn uống gì và gọi một cốc đồ uống. Biết nói và đáp lời cảm ơn.',
        warmup: 'Nhớ lại cách đặt 什么 vào chỗ thông tin cần hỏi và cách dùng 你呢？ để hỏi lại.',
        recognition: '想、要、喝、水、茶、牛、奶、杯、谢',
        writing: '茶、要、不',
        grammar: [
          ['Nói muốn uống gì', 5, 'Đặt 想 trước hành động 喝. Tên đồ uống đứng sau 喝.', 'Giữ đúng trật tự 想喝牛奶.'],
          ['Gọi một cốc', 6, '一 là số lượng, 杯 là lượng từ và 茶 là đồ uống.', 'Khi gọi một cốc trà, nói 一杯茶. 杯子 là danh từ chỉ cái cốc.'],
          ['Hỏi về một lựa chọn', 0, 'Thêm 吗 vào cuối câu để hỏi có muốn uống trà hay không.', 'Khi hỏi muốn uống gì bằng 什么, nói 你想喝什么？ và bỏ 吗.']
        ],
        dialogues: [[3, 4, 5], [6, 7, 8, 2]],
        speakingReplies: [4, 2],
        review: [
          {prompt: 'Điền lượng từ: 我想要一___茶。', answers: ['杯'], why: '杯 đếm cốc đồ uống và đứng giữa số với tên đồ uống.'},
          {prompt: 'Xếp lại để hỏi bạn muốn uống gì: 喝 / 什么 / 你 / 想', answers: ['你想喝什么？'], why: '什么 đứng sau 喝 để hỏi tên đồ uống.'}
        ],
        oralReview: 'Chọn trà, nước hoặc sữa. Hãy nói một câu gọi một cốc đồ uống rồi cảm ơn người phục vụ.'
      }],
    ['Hẹn giờ', 'Dùng 几点 để hỏi giờ và đặt thời điểm trước động từ khi hẹn gặp.',
      '今天|jīntiān|hôm nay;现在|xiànzài|bây giờ;上午|shàngwǔ|buổi sáng;下午|xiàwǔ|buổi chiều;点|diǎn|giờ trên đồng hồ;分|fēn|phút;半|bàn|nửa, rưỡi khi nói giờ;学校|xuéxiào|trường học',
      [
        '今天上午我去学校。|Jīntiān shàngwǔ wǒ qù xuéxiào.|Sáng nay tôi đến trường.',
        '现在八点，我们走吧。|Xiànzài bā diǎn, wǒmen zǒu ba.|Bây giờ tám giờ, chúng ta đi thôi.',
        '现在几点了？|Xiànzài jǐ diǎn le?|Bây giờ là mấy giờ rồi?',
        '八点二十分。|Bā diǎn èrshí fēn.|Tám giờ hai mươi phút.',
        '我们几点去学校？|Wǒmen jǐ diǎn qù xuéxiào?|Mấy giờ chúng ta đến trường?',
        '八点半去。|Bā diǎn bàn qù.|Tám giờ rưỡi thì đi.',
        '我们下午几点见？|Wǒmen xiàwǔ jǐ diǎn jiàn?|Chiều nay mấy giờ mình gặp nhau?',
        '下午两点半见，可以吗？|Xiàwǔ liǎng diǎn bàn jiàn, kěyǐ ma?|Gặp lúc hai giờ rưỡi chiều, được không?',
        '可以。下午见！|Kěyǐ. Xiàwǔ jiàn!|Được. Hẹn gặp chiều nay!'
      ].join(';'), '1-4', {
        title: 'Hỏi giờ và hẹn gặp',
        goal: 'Hỏi giờ hiện tại, đọc giờ và phút, rồi hẹn gặp vào một thời điểm trong ngày.',
        warmup: 'Ôn bài Số đếm. Đọc nhẩm 八, 二十 và 三十, rồi nhớ lại khi nào dùng 两 thay cho 二.',
        recognition: '今、天、上、下、点、分、半、两、见',
        writing: '上、下、分',
        grammar: [
          ['Hỏi mấy giờ', 2, 'Trong 几点, 几 đứng trước 点, ở chỗ con số cần hỏi. Dùng 现在 để hỏi thời điểm hiện tại.', 'Hỏi 现在几点了？ khi muốn biết bây giờ là mấy giờ.'],
          ['Đọc giờ và phút', 3, 'Nói số giờ trước 点 và số phút trước 分. Dùng 半 sau 点 để nói 30 phút.', 'Dùng 两点 khi nói hai giờ. Hai giờ rưỡi đọc là 两点半.'],
          ['Hẹn gặp vào một giờ cụ thể', 7, 'Nói buổi trong ngày trước, sau đó nói giờ rồi mới đến hành động. Cụm 下午两点半 đứng trước động từ 见.', 'Sửa 两点半下午见。 thành 下午两点半见。']
        ],
        dialogues: [[2, 3, 4, 5], [6, 7, 8]],
        speakingReplies: [3, 7],
        review: [
          {prompt: 'Chọn cách nói 08:20.', options: ['八点二十分', '八点半', '两点八分'], answers: ['八点二十分'], why: 'Đọc 八点 cho tám giờ, rồi thêm 二十分 cho hai mươi phút.'},
          {prompt: 'Điền chữ để hẹn lúc hai giờ rưỡi chiều: 下午两___半见。', answers: ['点'], why: 'Đặt 点 sau 两 và trước 半.'},
          {prompt: 'Xếp lại để hỏi bây giờ là mấy giờ: 了 / 点 / 现在 / 几', answers: ['现在几点了？'], why: '现在 đứng đầu, 几 đứng trước 点 và 了 ở cuối câu.'}
        ],
        oralReview: 'Nói hai câu. Câu đầu hỏi bây giờ là mấy giờ. Câu sau đề nghị gặp lúc hai giờ rưỡi chiều và hỏi người nghe có đồng ý không.'
      }],
  ]},
  { title: 'Sinh hoạt hằng ngày', goal: 'Diễn đạt kế hoạch, so sánh lựa chọn và trao đổi khi đi lại, mua sắm.', grammar: 'So sánh với 比, kinh nghiệm với 过, trình tự với 先 và 再', lessons: [
    ['Đi lại', 'Dùng 先…再… để nói thứ tự các việc.', '地铁|dìtiě|tàu điện ngầm;车站|chēzhàn|ga, trạm xe;然后|ránhòu|sau đó', '我们先坐地铁，然后走到车站。|Wǒmen xiān zuò dìtiě, ránhòu zǒu dào chēzhàn.|Chúng ta đi tàu điện ngầm trước, sau đó đi bộ đến trạm xe.;到了车站，我们再给他打电话。|Dào le chēzhàn, wǒmen zài gěi tā dǎ diànhuà.|Đến trạm xe rồi chúng ta sẽ gọi cho anh ấy.', '2-1'],
    ['Mua quần áo', 'Mẫu A 比 B + tính từ dùng để so sánh hai thứ.', '衣服|yīfu|quần áo;便宜|piányi|rẻ;颜色|yánsè|màu sắc', '这件衣服比那件便宜。|Zhè jiàn yīfu bǐ nà jiàn piányi.|Bộ quần áo này rẻ hơn bộ kia.;可是我更喜欢那件的颜色。|Kěshì wǒ gèng xǐhuan nà jiàn de yánsè.|Nhưng tôi thích màu của bộ kia hơn.', '2-2'],
    ['Một chuyến đi', 'Dùng động từ + 过 để nói về trải nghiệm đã có.', '旅行|lǚxíng|du lịch;地方|dìfang|địa điểm;次|cì|lần', '你去过哪些地方旅行？|Nǐ qùguo nǎxiē dìfang lǚxíng?|Bạn từng đi du lịch những nơi nào?;我去过北京一次，很想再去。|Wǒ qùguo Běijīng yí cì, hěn xiǎng zài qù.|Tôi từng đến Bắc Kinh một lần và rất muốn đi lại.', '2-3'],
    ['Cuối tuần', 'Dùng 因为…所以… để nối lý do với kết quả.', '周末|zhōumò|cuối tuần;天气|tiānqì|thời tiết;运动|yùndòng|vận động', '因为周末天气很好，所以我们去公园运动。|Yīnwèi zhōumò tiānqì hěn hǎo, suǒyǐ wǒmen qù gōngyuán yùndòng.|Vì thời tiết cuối tuần đẹp nên chúng tôi đến công viên vận động.;运动以后，我们一起吃午饭。|Yùndòng yǐhòu, wǒmen yìqǐ chī wǔfàn.|Sau khi tập, chúng tôi ăn trưa cùng nhau.', '2-4'],
  ]},
  { title: 'Xử lý tình huống', goal: 'Kể sự việc, hỏi cách giải quyết và trình bày lý do trong hội thoại dài hơn.', grammar: 'Điều kiện, nhượng bộ, kết quả và câu với 把', lessons: [
    ['Đi khám', 'Dùng 如果…就… để nêu điều kiện và cách xử lý.', '检查|jiǎnchá|kiểm tra, khám;发烧|fāshāo|bị sốt;休息|xiūxi|nghỉ ngơi', '医生给我做了检查，说我需要多休息。|Yīshēng gěi wǒ zuò le jiǎnchá, shuō wǒ xūyào duō xiūxi.|Bác sĩ khám cho tôi và nói tôi cần nghỉ ngơi nhiều hơn.;如果明天还发烧，就再来医院。|Rúguǒ míngtiān hái fāshāo, jiù zài lái yīyuàn.|Nếu ngày mai vẫn sốt thì hãy quay lại bệnh viện.', '3-1'],
    ['Tìm đồ thất lạc', 'Câu với 把 đưa vật bị tác động lên trước động từ, thường kèm kết quả.', '钥匙|yàoshi|chìa khóa;记得|jìde|nhớ;找到|zhǎodào|tìm thấy', '我不记得把钥匙放在哪儿了。|Wǒ bú jìde bǎ yàoshi fàng zài nǎr le.|Tôi không nhớ đã để chìa khóa ở đâu.;后来我在包里找到了钥匙。|Hòulái wǒ zài bāo lǐ zhǎodào le yàoshi.|Sau đó tôi tìm thấy chìa khóa trong túi.', '3-2'],
    ['Học cùng bạn', 'Dùng 虽然…但是… khi kết quả trái với điều dễ đoán.', '练习|liànxí|luyện tập;成绩|chéngjì|kết quả học tập;进步|jìnbù|tiến bộ', '虽然我的成绩还不太好，但是我每天都练习。|Suīrán wǒ de chéngjì hái bú tài hǎo, dànshì wǒ měitiān dōu liànxí.|Dù kết quả chưa tốt lắm, tôi vẫn luyện tập mỗi ngày.;最近我进步了，能听懂更多中文。|Zuìjìn wǒ jìnbù le, néng tīngdǒng gèng duō Zhōngwén.|Gần đây tôi tiến bộ và nghe hiểu được nhiều tiếng Trung hơn.', '3-3'],
    ['Đổi lịch hẹn', 'Dùng 只好 để diễn tả việc phải chọn một phương án vì hoàn cảnh.', '会议|huìyì|cuộc họp;安排|ānpái|sắp xếp;改|gǎi|đổi, sửa', '下午突然有一个会议，我只好改时间。|Xiàwǔ tūrán yǒu yí ge huìyì, wǒ zhǐhǎo gǎi shíjiān.|Buổi chiều đột nhiên có cuộc họp, tôi đành đổi giờ.;我们可以把见面安排在明天吗？|Wǒmen kěyǐ bǎ jiànmiàn ānpái zài míngtiān ma?|Chúng ta có thể hẹn gặp vào ngày mai không?', '3-4'],
  ]},
  { title: 'Trình bày quan điểm', goal: 'Nêu ưu nhược điểm, giải thích quyết định và tóm tắt ý chính của đoạn văn.', grammar: 'Nhượng bộ, tương phản, bổ sung và câu bị động', lessons: [
    ['Mua sắm trực tuyến', 'Dùng 不仅…而且… để bổ sung một ý theo cùng hướng.', '网购|wǎnggòu|mua hàng qua mạng;质量|zhìliàng|chất lượng;评价|píngjià|đánh giá', '网购不仅方便，而且可以比较很多商品的价格。|Wǎnggòu bùjǐn fāngbiàn, érqiě kěyǐ bǐjiào hěn duō shāngpǐn de jiàgé.|Mua hàng trực tuyến vừa tiện vừa có thể so sánh giá nhiều sản phẩm.;为了了解商品的质量，我通常会先看其他顾客的评价。|Wèile liǎojiě shāngpǐn de zhìliàng, wǒ tōngcháng huì xiān kàn qítā gùkè de píngjià.|Để hiểu chất lượng sản phẩm, tôi thường đọc đánh giá của những khách khác trước.', '4-1'],
    ['Tìm việc', 'Dùng 既…又… để kết hợp hai đặc điểm của cùng một đối tượng.', '面试|miànshì|phỏng vấn;经验|jīngyàn|kinh nghiệm;适合|shìhé|phù hợp', '这份工作既适合我的专业，又能让我积累经验。|Zhè fèn gōngzuò jì shìhé wǒ de zhuānyè, yòu néng ràng wǒ jīlěi jīngyàn.|Công việc này vừa phù hợp chuyên ngành, vừa giúp tôi tích lũy kinh nghiệm.;面试之前，我准备了两个例子来说明自己的能力。|Miànshì zhīqián, wǒ zhǔnbèi le liǎng ge lìzi lái shuōmíng zìjǐ de nénglì.|Trước phỏng vấn, tôi chuẩn bị hai ví dụ để minh họa năng lực của mình.', '4-2'],
    ['Giao thông xanh', 'Dùng 尽管…还是… để nhượng bộ và giữ ý chính.', '环境|huánjìng|môi trường;污染|wūrǎn|ô nhiễm;建议|jiànyì|đề xuất', '尽管坐公交有时比较慢，我还是建议大家试一试。|Jǐnguǎn zuò gōngjiāo yǒushí bǐjiào màn, wǒ háishi jiànyì dàjiā shì yi shì.|Dù đi xe buýt đôi khi hơi chậm, tôi vẫn khuyên mọi người thử.;如果少开车，就能减少污染，对环境也有好处。|Rúguǒ shǎo kāichē, jiù néng jiǎnshǎo wūrǎn, duì huánjìng yě yǒu hǎochu.|Nếu lái xe ít hơn, ta có thể giảm ô nhiễm và có lợi cho môi trường.', '4-3'],
    ['Chuyến tàu bị hủy', 'Dùng 被 để làm nổi bật đối tượng chịu tác động.', '取消|qǔxiāo|hủy;通知|tōngzhī|thông báo;耐心|nàixīn|kiên nhẫn', '因为大雪，下午的列车被取消了。|Yīnwèi dàxuě, xiàwǔ de lièchē bèi qǔxiāo le.|Do tuyết lớn, chuyến tàu buổi chiều đã bị hủy.;我们收到通知以后，耐心地在车站等候新的安排。|Wǒmen shōudào tōngzhī yǐhòu, nàixīn de zài chēzhàn děnghòu xīn de ānpái.|Sau khi nhận thông báo, chúng tôi kiên nhẫn đợi phương án mới tại ga.', '4-4'],
  ]},
  { title: 'Đọc và lập luận', goal: 'Theo dõi lập luận nhiều câu, phân biệt dữ kiện với ý kiến và diễn giải bằng lời của mình.', grammar: 'Liên kết diễn ngôn, điều kiện loại trừ và nguyên nhân hệ quả', lessons: [
    ['Cách đọc tin', 'Cặp 与其…不如… dùng để chọn cách làm tốt hơn.', '来源|láiyuán|nguồn;核实|héshí|xác minh;观点|guāndiǎn|quan điểm', '同一件事在不同媒体上的报道，往往会反映不同的观点。|Tóng yí jiàn shì zài bùtóng méitǐ shàng de bàodào, wǎngwǎng huì fǎnyìng bùtóng de guāndiǎn.|Các bản tin về cùng một sự việc trên những phương tiện khác nhau thường phản ánh các quan điểm khác nhau.;与其急着转发，不如先核实消息的来源。|Yǔqí jízhe zhuǎnfā, bùrú xiān héshí xiāoxi de láiyuán.|Thay vì vội chia sẻ, tốt hơn nên xác minh nguồn tin trước.;比较几篇报道，才能更全面地了解情况。|Bǐjiào jǐ piān bàodào, cái néng gèng quánmiàn de liǎojiě qíngkuàng.|So sánh vài bản tin thì mới hiểu tình hình đầy đủ hơn.', '5-1'],
    ['Thói quen học tập', 'Dùng 之所以…是因为… để giải thích lý do của một kết quả.', '效率|xiàolǜ|hiệu suất;注意力|zhùyìlì|sự tập trung;规律|guīlǜ|đều đặn, có quy luật', '我之所以把学习分成几个短时段，是因为注意力很难长时间集中。|Wǒ zhī suǒyǐ bǎ xuéxí fēnchéng jǐ ge duǎn shíduàn, shì yīnwèi zhùyìlì hěn nán cháng shíjiān jízhōng.|Tôi chia buổi học thành vài khoảng ngắn vì rất khó duy trì sự tập trung lâu.;规律地休息可以提高学习效率。|Guīlǜ de xiūxi kěyǐ tígāo xuéxí xiàolǜ.|Nghỉ đều đặn có thể nâng cao hiệu quả học.;不过，适合别人的办法未必适合自己。|Búguò, shìhé biérén de bànfǎ wèibì shìhé zìjǐ.|Tuy nhiên, cách hợp với người khác chưa chắc hợp với mình.', '5-2'],
    ['Làm việc từ xa', 'Dùng 除非…否则… để đặt một ngoại lệ cho kết luận.', '沟通|gōutōng|trao đổi;合作|hézuò|hợp tác;明确|míngquè|rõ ràng, xác định rõ', '远程工作给员工带来了更多自由，同时也改变了团队沟通的方式。|Yuǎnchéng gōngzuò gěi yuángōng dàilái le gèng duō zìyóu, tóngshí yě gǎibiàn le tuánduì gōutōng de fāngshì.|Làm từ xa cho nhân viên nhiều tự do hơn và thay đổi cách nhóm giao tiếp.;除非大家都明确分工，否则合作很容易遇到困难。|Chúfēi dàjiā dōu míngquè fēngōng, fǒuzé hézuò hěn róngyì yùdào kùnnan.|Trừ khi mọi người đều rõ việc được phân, quá trình hợp tác rất dễ gặp khó khăn.;因此，定期汇报进展很有必要。|Yīncǐ, dìngqī huìbào jìnzhǎn hěn yǒu bìyào.|Vì vậy, báo cáo tiến độ định kỳ là rất cần thiết.', '5-3'],
    ['Bảo tồn một khu phố', 'Dùng 既要…也要… để cân bằng hai yêu cầu.', '保留|bǎoliú|gìn giữ;传统|chuántǒng|truyền thống;居民|jūmín|cư dân', '改造老街既要保留当地的传统，也要考虑居民的实际需求。|Gǎizào lǎojiē jì yào bǎoliú dāngdì de chuántǒng, yě yào kǎolǜ jūmín de shíjì xūqiú.|Cải tạo phố cũ vừa phải gìn giữ truyền thống địa phương, vừa phải cân nhắc nhu cầu thực tế của cư dân.;如果只为了吸引游客，就可能忽视原来的生活方式。|Rúguǒ zhǐ wèile xīyǐn yóukè, jiù kěnéng hūshì yuánlái de shēnghuó fāngshì.|Nếu chỉ để thu hút khách du lịch, lối sống vốn có có thể bị xem nhẹ.;因此，设计方案之前应该先听取居民的意见。|Yīncǐ, shèjì fāng’àn zhīqián yīnggāi xiān tīngqǔ jūmín de yìjiàn.|Vì thế, trước khi lập phương án thiết kế nên lắng nghe ý kiến của người dân.', '5-4'],
  ]},
  { title: 'Tổng hợp và phản biện', goal: 'Đọc các đoạn trừu tượng, chỉ ra giới hạn của lập luận và viết quan điểm có dẫn chứng.', grammar: 'Sắc thái lập luận, suy luận và điều kiện giới hạn', lessons: [
    ['Đánh giá bằng số liệu', 'Dùng 并不意味着 để bác bỏ một suy luận quá nhanh.', '指标|zhǐbiāo|chỉ số;偏差|piānchā|sai lệch;忽视|hūshì|xem nhẹ, bỏ qua', '量化指标有助于比较不同方案，但数字本身并不意味着结论可靠。|Liànghuà zhǐbiāo yǒuzhùyú bǐjiào bùtóng fāng’àn, dàn shùzì běnshēn bìng bù yìwèizhe jiélùn kěkào.|Chỉ số định lượng giúp so sánh các phương án, nhưng con số tự nó không có nghĩa kết luận đáng tin.;如果忽视数据的收集条件，就可能把系统性偏差当成真实差异。|Rúguǒ hūshì shùjù de shōují tiáojiàn, jiù kěnéng bǎ xìtǒngxìng piānchā dàngchéng zhēnshí chāyì.|Nếu bỏ qua điều kiện thu thập dữ liệu, ta có thể nhầm sai lệch hệ thống với khác biệt thực.;因此，报告应同时说明计算方法和适用范围。|Yīncǐ, bàogào yīng tóngshí shuōmíng jìsuàn fāngfǎ hé shìyòng fànwéi.|Vì vậy, báo cáo nên nêu cả phương pháp tính và phạm vi áp dụng.', '6-1'],
    ['Công nghệ và sự chú ý', 'Dùng 表面上…实际上… để đối chiếu hiện tượng với bản chất.', '机制|jīzhì|cơ chế;依赖|yīlài|phụ thuộc;取舍|qǔshě|chọn và bỏ, cân nhắc đánh đổi', '推荐机制表面上减少了选择的成本，实际上也塑造了我们的选择。|Tuījiàn jīzhì biǎomiàn shang jiǎnshǎo le xuǎnzé de chéngběn, shíjì shang yě sùzào le wǒmen de xuǎnzé.|Bề ngoài cơ chế đề xuất làm giảm công sức lựa chọn, nhưng thực tế cũng định hình lựa chọn của ta.;一旦过度依赖推荐，接触不同观点的机会就可能减少。|Yídàn guòdù yīlài tuījiàn, jiēchù bùtóng guāndiǎn de jīhuì jiù kěnéng jiǎnshǎo.|Một khi quá phụ thuộc vào đề xuất, cơ hội tiếp xúc các quan điểm khác có thể giảm.;如何在便利与多样性之间取舍，值得认真讨论。|Rúhé zài biànlì yǔ duōyàngxìng zhījiān qǔshě, zhíde rènzhēn tǎolùn.|Cách cân nhắc giữa tiện lợi và đa dạng đáng được thảo luận nghiêm túc.', '6-2'],
    ['Tài nguyên dùng chung', 'Dùng 未必 để nói một hệ quả chưa chắc xảy ra.', '约束|yuēshù|ràng buộc;协调|xiétiáo|điều phối;长远|chángyuǎn|lâu dài', '缺乏明确约束时，个人的合理选择未必符合社区的长远利益。|Quēfá míngquè yuēshù shí, gèrén de hélǐ xuǎnzé wèibì fúhé shèqū de chángyuǎn lìyì.|Khi thiếu ràng buộc rõ ràng, lựa chọn hợp lý của cá nhân chưa chắc phù hợp lợi ích lâu dài của cộng đồng.;协调各方利益，需要透明的规则以及执行规则的能力。|Xiétiáo gèfāng lìyì, xūyào tòumíng de guīzé yǐjí zhíxíng guīzé de nénglì.|Điều phối lợi ích các bên cần quy tắc minh bạch và năng lực thực thi.;如果规则不能随着实际情况调整，初期的成效也很难维持。|Rúguǒ guīzé bù néng suízhe shíjì qíngkuàng tiáozhěng, chūqī de chéngxiào yě hěn nán wéichí.|Nếu quy tắc không thể điều chỉnh theo tình hình thực tế, hiệu quả ban đầu cũng khó duy trì.', '6-3'],
    ['Diễn giải nghiên cứu', 'Dùng 只有…才… để nhấn mạnh điều kiện cần.', '假设|jiǎshè|giả thuyết;证据|zhèngjù|bằng chứng;推断|tuīduàn|suy luận', '研究的价值不仅在于验证已有假设，也在于暴露假设的局限。|Yánjiū de jiàzhí bùjǐn zàiyú yànzhèng yǐyǒu jiǎshè, yě zàiyú bàolù jiǎshè de júxiàn.|Giá trị của nghiên cứu vừa ở việc kiểm chứng giả thuyết, vừa ở việc bộc lộ giới hạn của giả thuyết ấy.;只有证据来自相互独立的渠道，推断才更有说服力。|Zhǐyǒu zhèngjù láizì xiānghù dúlì de qúdào, tuīduàn cái gèng yǒu shuōfúlì.|Chỉ khi bằng chứng đến từ các nguồn độc lập với nhau, suy luận mới thuyết phục hơn.;即便如此，研究者仍应公开说明结论存在的不确定性。|Jíbiàn rúcǐ, yánjiūzhě réng yīng gōngkāi shuōmíng jiélùn cúnzài de bù quèdìngxìng.|Ngay cả vậy, nhà nghiên cứu vẫn nên công khai những điểm chưa chắc chắn trong kết luận.', '6-4'],
  ]},
];

window.HSK_REVIEW_CONTENT = {
  '1-7': {
    reading: [
      '请问，中文书在哪儿？|Qǐngwèn, Zhōngwén shū zài nǎr?|Xin hỏi, sách tiếng Trung ở đâu?',
      '在那边的桌子上。|Zài nàbiān de zhuōzi shàng.|Ở trên cái bàn đằng kia.',
      '谢谢。我要买两本中文书。|Xièxie. Wǒ yào mǎi liǎng běn Zhōngwén shū.|Cảm ơn. Tôi muốn mua hai quyển sách tiếng Trung.',
      '好的。|Hǎo de.|Được ạ.',
      '这本书多少钱？|Zhè běn shū duōshao qián?|Quyển sách này giá bao nhiêu?',
      '一本十八块。|Yì běn shíbā kuài.|Một quyển giá mười tám tệ.',
      '我买两本，给您三十六块。|Wǒ mǎi liǎng běn, gěi nín sānshíliù kuài.|Tôi mua hai quyển, gửi anh/chị ba mươi sáu tệ.',
      '谢谢！|Xièxie!|Cảm ơn!'
    ],
    plan: {
      title: 'Ôn tìm và mua sách',
      goal: 'Hỏi vị trí sách, nói muốn mua mấy quyển và hiểu giá người bán báo trong cùng một tình huống.',
      warmup: 'Nhắc lại 在哪儿？, 两本书 và 多少钱？. Đọc lại 十八 và 三十六 trong bài Số đếm.',
      recognition: '书、桌、上、本、两、钱、块',
      writing: '书、上、两、少',
      grammar: [
        ['Hỏi vị trí sách', 0, '中文书 đứng trước 在哪儿？. Dùng 请问 ở đầu câu để hỏi lịch sự.', 'Trong câu trả lời 在那边的桌子上, đặt 上 sau 桌子.'],
        ['Nói số lượng muốn mua', 2, 'Dùng 两 + 本 + 中文书 để nói muốn mua hai quyển sách tiếng Trung.', 'Khi sách đã được nhắc đến, có thể nói 我买两本。'],
        ['Hỏi giá và tính tổng', 5, '一本十八块 là mười tám tệ cho một quyển. Hai quyển cùng giá là 三十六块.', 'Dùng 多少钱？ để hỏi giá và đặt 块 sau số tiền khi trả lời.']
      ],
      dialogues: [[0, 1, 2, 3], [4, 5, 6, 7]],
      speakingReplies: [1, 5],
      review: [
        {prompt: 'Người bán nói 在那边的桌子上。 Sách ở đâu?', options: ['Trên bàn đằng kia', 'Dưới bàn đằng kia', 'Trong túi'], answers: ['Trên bàn đằng kia'], why: '桌子上 nghĩa là trên bàn. 那边 chỉ chỗ đằng kia.'},
        {prompt: 'Điền lượng từ vào 我要买两___中文书。', answers: ['本'], why: 'Dùng 本 khi đếm sách. Đặt 本 ngay sau 两.'},
        {prompt: 'Một quyển giá 十八块. Hai quyển cùng giá hết bao nhiêu?', options: ['三十六块', '二十八块', '三十八块'], answers: ['三十六块'], why: '18 × 2 bằng 36. 三十六块 là ba mươi sáu tệ.'},
        {prompt: 'Điền cụm hỏi giá vào 这本书___？', answers: ['多少钱', '多少块'], why: '多少钱 hỏi giá. Khi người bán báo giá bằng tệ, bạn cũng có thể hỏi 多少块.'}
      ],
      oralReview: 'Đóng vai người đi mua sách. Nói ba câu để hỏi sách ở đâu, cho biết bạn muốn mua hai quyển và hỏi giá một quyển.'
    }
  },
  '1-8': {
    reading: [
      '你好，我叫小雨。你呢？|Nǐ hǎo, wǒ jiào Xiǎoyǔ. Nǐ ne?|Chào bạn, tôi tên Tiểu Vũ. Còn bạn?',
      '我叫林安。你家有几口人？|Wǒ jiào Lín Ān. Nǐ jiā yǒu jǐ kǒu rén?|Tôi tên Lâm An. Nhà bạn có mấy người?',
      '我家有四口人。我姐姐是医生。|Wǒ jiā yǒu sì kǒu rén. Wǒ jiějie shì yīshēng.|Nhà tôi có bốn người. Chị gái tôi là bác sĩ.',
      '明天上午八点半，我们在学校见，可以吗？|Míngtiān shàngwǔ bā diǎn bàn, wǒmen zài xuéxiào jiàn, kěyǐ ma?|Tám giờ rưỡi sáng mai, mình gặp ở trường, được không?',
      '可以。你想喝什么？|Kěyǐ. Nǐ xiǎng hē shénme?|Được. Bạn muốn uống gì?',
      '我想喝茶，谢谢！|Wǒ xiǎng hē chá, xièxie!|Tôi muốn uống trà, cảm ơn!',
      '请问，中文书在哪儿？|Qǐngwèn, Zhōngwén shū zài nǎr?|Xin hỏi, sách tiếng Trung ở đâu?',
      '在桌子上。|Zài zhuōzi shàng.|Ở trên bàn.',
      '这本书多少钱？|Zhè běn shū duōshao qián?|Quyển sách này giá bao nhiêu?',
      '一本十二块。|Yì běn shí’èr kuài.|Một quyển giá mười hai tệ.',
      '我要买两本。|Wǒ yào mǎi liǎng běn.|Tôi muốn mua hai quyển.',
      '好的，两本二十四块。|Hǎo de, liǎng běn èrshísì kuài.|Được ạ, hai quyển giá hai mươi bốn tệ.'
    ],
    plan: {
      title: 'Ôn sáu chủ đề HSK 1',
      goal: 'Ôn chào hỏi, gia đình, đồ uống, hẹn giờ, vị trí đồ vật và mua sách qua hai tình huống.',
      warmup: 'Nhẩm lại cách đọc 八点半 và 二十四, rồi tự ghép một câu với 我叫… và một câu với 在哪儿？.',
      recognition: '叫、家、口、茶、点、半、书、本、块',
      writing: '我、天、书、上、两',
      grammar: [
        ['Làm quen và nói về gia đình', 2, 'Giới thiệu tên bằng 我叫 + tên. Để nói nhà có mấy người, dùng 我家有 + số + 口人.', 'Đặt 口 giữa số người và 人. Giới thiệu nghề bằng 是 + nghề.'],
        ['Hẹn gặp và hỏi đồ uống', 3, 'Nói ngày, buổi và giờ trước hành động. Dùng 想喝 + đồ uống để nói bạn muốn uống gì.', 'Hỏi muốn uống gì bằng 你想喝什么？. Dùng 可以吗？ khi đề nghị một thời điểm gặp.'],
        ['Hỏi vị trí, số lượng và giá', 8, 'Dùng 在哪儿？ để hỏi sách ở đâu, 两本 để nói hai quyển và 多少钱？ để hỏi giá.', 'Khi nói giá bằng 块, đặt số tiền trước 块, như 二十四块.']
      ],
      dialogues: [[0, 1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11]],
      speakingReplies: [1, 7],
      review: [
        {prompt: 'Điền từ để tự giới thiệu tên: 我___林安。', answers: ['叫'], why: 'Dùng 我叫 + tên để giới thiệu.'},
        {prompt: 'Trong hội thoại, nhà Tiểu Vũ có mấy người?', options: ['Bốn người', 'Ba người', 'Hai người'], answers: ['Bốn người'], why: '我家有四口人 nghĩa là nhà tôi có bốn người.'},
        {prompt: 'Lâm An muốn uống gì?', options: ['Trà', 'Nước', 'Sữa'], answers: ['Trà'], why: '我想喝茶 nghĩa là tôi muốn uống trà.'},
        {prompt: 'Hai người hẹn gặp lúc nào?', options: ['08:30 sáng mai', '08:00 sáng mai', '14:30 chiều nay'], answers: ['08:30 sáng mai'], why: '明天上午八点半 nghĩa là tám giờ rưỡi sáng mai.'},
        {prompt: 'Điền từ chỉ vị trí để nói sách ở trên bàn: 书在桌子___。', answers: ['上', '上面'], why: '上 hoặc 上面 đứng sau 桌子 và chỉ vị trí bên trên.'},
        {prompt: 'Một quyển giá 十二块. Hai quyển cùng giá hết bao nhiêu?', options: ['二十四块', '十二块', '二十块'], answers: ['二十四块'], why: '12 × 2 bằng 24. Hai quyển giá 二十四块.'}
      ],
      oralReview: 'Giới thiệu tên, nói nhà bạn có mấy người rồi đề nghị một giờ gặp. Sau đó đổi vai sang người mua sách và hỏi vị trí, số lượng hoặc giá.'
    }
  },
  '1-9': {
    reading: [
      '你好，你叫什么名字？|Nǐ hǎo, nǐ jiào shénme míngzi?|Chào bạn, bạn tên gì?',
      '我叫小文。你呢？|Wǒ jiào Xiǎowén. Nǐ ne?|Tôi tên Tiểu Văn. Còn bạn?',
      '我叫林安。你家有几口人？|Wǒ jiào Lín Ān. Nǐ jiā yǒu jǐ kǒu rén?|Tôi tên Lâm An. Nhà bạn có mấy người?',
      '我家有三口人。我爸爸是老师。|Wǒ jiā yǒu sān kǒu rén. Wǒ bàba shì lǎoshī.|Nhà tôi có ba người. Bố tôi là giáo viên.',
      '我们下午几点见？|Wǒmen xiàwǔ jǐ diǎn jiàn?|Chiều nay mấy giờ mình gặp nhau?',
      '下午三点二十分见，可以吗？|Xiàwǔ sān diǎn èrshí fēn jiàn, kěyǐ ma?|Gặp lúc ba giờ hai mươi chiều, được không?',
      '可以。你想喝什么？|Kěyǐ. Nǐ xiǎng hē shénme?|Được. Bạn muốn uống gì?',
      '我想要一杯水。你呢？|Wǒ xiǎng yào yì bēi shuǐ. Nǐ ne?|Tôi muốn một cốc nước. Còn bạn?',
      '我想喝茶。|Wǒ xiǎng hē chá.|Tôi muốn uống trà.',
      '好，下午见！|Hǎo, xiàwǔ jiàn!|Được, hẹn gặp chiều nay!'
    ],
    plan: {
      title: 'Ôn bốn chủ đề đầu HSK 1',
      goal: 'Tự giới thiệu, hỏi về gia đình, hẹn giờ gặp và chọn đồ uống trong hai hội thoại.',
      warmup: 'Đọc lại 三, 二十 và 一 trong bài Số đếm. Sau đó thử nói tên bạn bằng 我叫… và hỏi lại bằng 你呢？.',
      recognition: '名、字、口、爸、茶、杯、点、半',
      writing: '我、名、口、茶、分',
      grammar: [
        ['Hỏi và giới thiệu tên', 0, 'Dùng 什么名字 ở vị trí tên cần hỏi. Trả lời bằng 我叫 + tên.', 'Dùng 你呢？ để hỏi lại cùng một thông tin.'],
        ['Hỏi và nói về gia đình', 3, 'Dùng 几口人 để hỏi nhà có mấy người. Muốn nói nghề, đặt 是 giữa người và nghề.', 'Trong 三口人, đặt 口 sau 三 và trước 人.'],
        ['Hẹn giờ rồi chọn đồ uống', 5, 'Nói buổi trong ngày, giờ và phút trước động từ 见. Dùng 想喝 để nói muốn uống gì hoặc 想要一杯 để gọi một cốc.', '三点二十分 là 3 giờ 20 phút. 三点半 là 3 giờ 30 phút.']
      ],
      dialogues: [[0, 1, 2, 3], [4, 5, 6, 7, 8, 9]],
      speakingReplies: [1, 5],
      review: [
        {prompt: 'Điền từ còn thiếu để hỏi tên: 你叫___名字？', answers: ['什么'], why: '什么名字 hỏi tên là gì.'},
        {prompt: 'Điền lượng từ vào 我家有三___人。', answers: ['口'], why: 'Dùng 口 để đếm người trong gia đình.'},
        {prompt: 'Bố Tiểu Văn làm nghề gì?', options: ['Giáo viên', 'Bác sĩ', 'Nhân viên cửa hàng'], answers: ['Giáo viên'], why: '我爸爸是老师 nghĩa là bố tôi là giáo viên.'},
        {prompt: 'Hai người hẹn gặp vào lúc nào?', options: ['15:20 chiều nay', '15:30 chiều nay', '03:20 sáng mai'], answers: ['15:20 chiều nay'], why: '下午三点二十分 là ba giờ hai mươi chiều.'},
        {prompt: 'Điền lượng từ vào 我想要一___水。', answers: ['杯'], why: 'Dùng 一杯水 để nói một cốc nước.'},
        {prompt: 'Trong câu 我想喝茶。 người nói chọn gì?', options: ['Trà', 'Nước', 'Sữa'], answers: ['Trà'], why: '茶 là trà. 喝茶 là uống trà.'}
      ],
      oralReview: 'Giới thiệu tên và số người trong gia đình. Sau đó hẹn gặp lúc ba giờ hai mươi chiều rồi gọi một cốc đồ uống bạn thích.'
    }
  }
};

// Câu hỏi hiểu ý cho HSK 4–6, dùng được cho cả bài đọc và bài nghe.
window.HSK_COMPREHENSION = {
  '4-1': ['Người viết làm gì để tìm hiểu chất lượng hàng?', 'Đọc nhận xét của những khách đã mua.', 'Chọn món đắt nhất trong cửa hàng.', 'Chỉ so sánh số lượng sản phẩm.', 1],
  '4-2': ['Vì sao người nói quan tâm đến công việc này?', 'Vừa đúng chuyên ngành, vừa giúp tích lũy kinh nghiệm.', 'Vì cuộc phỏng vấn chỉ có hai câu hỏi.', 'Vì công việc không yêu cầu năng lực chuyên môn.', 0],
  '4-3': ['Tác giả khuyên đi xe buýt dù có bất tiện nào?', 'Đi xe buýt đôi lúc chậm hơn.', 'Xe buýt góp phần tăng ô nhiễm.', 'Xe buýt chỉ chạy khi thời tiết tốt.', 0],
  '4-4': ['Nhóm làm gì sau khi biết chuyến tàu bị hủy?', 'Chờ ở ga để biết phương án mới.', 'Đổi giờ hẹn sang ngày mai ngay.', 'Tiếp tục lên chuyến tàu buổi chiều.', 1],
  '5-1': ['Cách xử lý nào phản ánh quan điểm trong bài?', 'Xác minh nguồn và so sánh nhiều bản tin trước khi chia sẻ.', 'Chia sẻ ngay nếu tiêu đề có vẻ đáng tin.', 'Chỉ đọc một bản tin để tránh gặp các quan điểm khác nhau.', 1],
  '5-2': ['Tác giả đặt giới hạn nào cho phương pháp chia buổi học?', 'Cách phù hợp với người khác chưa chắc phù hợp với mình.', 'Nghỉ ngắn luôn làm mất tập trung.', 'Hiệu quả chỉ phụ thuộc số buổi học mỗi ngày.', 2],
  '5-3': ['Vì sao nhóm làm từ xa nên báo cáo định kỳ?', 'Để theo dõi công việc khi cách trao đổi và phân công thay đổi.', 'Để bỏ phân công và để từng người tự quyết việc làm.', 'Để giảm số người cần trao đổi trong nhóm xuống còn một.', 1],
  '5-4': ['Ý kiến của cư dân giúp bổ sung yếu tố nào khi cải tạo phố?', 'Nhu cầu sống thực tế có thể bị xem nhẹ nếu chỉ tập trung vào khách du lịch.', 'Những điểm nên bỏ qua để du khách mua sắm nhanh hơn.', 'Các quy định bắt buộc để cấm khách ghé khu phố.', 0],
  '6-1': ['Khi nào chênh lệch giữa hai chỉ số dễ bị diễn giải sai?', 'Khi điều kiện thu thập dữ liệu tạo ra sai lệch hệ thống.', 'Khi báo cáo công khai phương pháp tính và phạm vi áp dụng.', 'Khi số liệu được xem cùng bối cảnh thu thập.', 1],
  '6-2': ['Mâu thuẫn chính tác giả nêu là gì?', 'Đề xuất giúp chọn nhanh nhưng có thể thu hẹp các lựa chọn ta tiếp xúc.', 'Càng có nhiều đề xuất thì ứng dụng nhất thiết càng khó sử dụng.', 'Việc đề xuất chỉ thay đổi chi phí mà không tác động đến lựa chọn.', 1],
  '6-3': ['Theo bài đọc, yếu tố nào hỗ trợ duy trì hiệu quả của quy tắc?', 'Điều chỉnh quy tắc theo tình hình thực tế.', 'Giữ nguyên quy tắc dù hoàn cảnh thay đổi.', 'Để lựa chọn của từng cá nhân tự quyết lợi ích chung.', 2],
  '6-4': ['Ngay cả khi bằng chứng đến từ nguồn độc lập, tác giả vẫn yêu cầu gì?', 'Trình bày công khai phần chưa chắc chắn của kết luận.', 'Loại bỏ mọi giả thuyết đã dùng trước đó.', 'Coi kết luận như một điều chắc chắn.', 2]
};
