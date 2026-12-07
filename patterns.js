// Mỗi dòng là một thành phần câu. Dấu / phân cách các lựa chọn cùng vai trò.
// Mỗi lựa chọn gồm chữ Hán, pinyin và nghĩa; mẫu dịch giữ trật tự tự nhiên của tiếng Việt.
window.HSK_PATTERNS = [
`Chủ ngữ:我|wǒ|tôi/他|tā|anh ấy/我的朋友|wǒ de péngyou|bạn tôi
Động từ:叫|jiào|tên là
Tên riêng:小安|Xiǎo'ān|Tiểu An/小雨|Xiǎoyǔ|Tiểu Vũ`,
`Chủ ngữ:我家|wǒ jiā|nhà tôi/他家|tā jiā|nhà anh ấy/我朋友家|wǒ péngyou jiā|nhà bạn tôi
Động từ:有|yǒu|có
Số lượng:三|sān|ba/五|wǔ|năm
Lượng từ:口|kǒu|
Danh từ:人|rén|người`,
`Chủ ngữ:你|nǐ|bạn/她|tā|cô ấy/你的朋友|nǐ de péngyou|bạn của bạn
Động từ:喝|hē|uống
Tân ngữ:茶|chá|trà/咖啡|kāfēi|cà phê
Trợ từ nghi vấn:吗|ma|không?`,
`Chủ ngữ:我|wǒ|tôi/她|tā|cô ấy/我们|wǒmen|chúng tôi
Thời gian:今天|jīntiān|hôm nay/明天上午|míngtiān shàngwǔ|sáng mai
Hành động:去学校|qù xuéxiào|đến trường
@0 2 1`,
`Thứ tự đầu:先|xiān|trước tiên
Việc thứ nhất:坐车|zuò chē|đi xe/坐地铁|zuò dìtiě|đi tàu điện ngầm/坐公共汽车|zuò gōnggòng qìchē|đi xe buýt
Thứ tự sau:，再|zài|rồi
Việc kế tiếp:走路|zǒulù|đi bộ/给他打电话|gěi tā dǎ diànhuà|gọi cho anh ấy`,
`Đối tượng:这件衣服|zhè jiàn yīfu|chiếc áo này/那条裙子|nà tiáo qúnzi|chiếc váy kia/昨天买的外套|zuótiān mǎi de wàitào|chiếc áo khoác mua hôm qua
Dấu so sánh:比|bǐ|hơn
Mốc:这条裤子|zhè tiáo kùzi|chiếc quần này
Đặc điểm:贵|guì|đắt/便宜|piányi|rẻ
@0 3 1 2`,
`Chủ ngữ:我|wǒ|tôi/他|tā|anh ấy/我姐姐|wǒ jiějie|chị tôi
Động từ:去|qù|đến
Trợ từ trải nghiệm:过|guo|từng
Địa điểm:上海|Shànghǎi|Thượng Hải/北京|Běijīng|Bắc Kinh
@0 2 1 3`,
`Nguyên nhân:因为|yīnwèi|vì
Vế nguyên nhân:下雨|xiàyǔ|trời mưa/外面太冷|wàimian tài lěng|ngoài trời quá lạnh/公园关门了|gōngyuán guānmén le|công viên đóng cửa
Dẫn kết quả:，所以|suǒyǐ|nên
Vế kết quả:我在家休息|wǒ zài jiā xiūxi|tôi nghỉ ở nhà/我们改了计划|wǒmen gǎi le jìhuà|chúng tôi đổi kế hoạch`,
`Dẫn giả thiết:如果|rúguǒ|nếu
Điều kiện:发烧|fāshāo|bị sốt/不舒服|bù shūfu|thấy khó chịu/明天还头疼|míngtiān hái tóuténg|ngày mai vẫn đau đầu
Dẫn kết quả:，就|jiù|thì
Cách xử lý:去医院|qù yīyuàn|đến bệnh viện/给医生打电话|gěi yīshēng dǎ diànhuà|gọi cho bác sĩ`,
`Chủ ngữ:我|wǒ|tôi/他|tā|anh ấy/我的同事|wǒ de tóngshì|đồng nghiệp tôi
Dấu xử trí:把|bǎ|đem
Vật xác định:钥匙|yàoshi|chìa khóa/手机|shǒujī|điện thoại
Hành động và đích:放在桌上|fàng zài zhuō shang|đặt lên bàn`,
`Dẫn nhượng bộ:虽然|suīrán|tuy
Trở ngại:很累|hěn lèi|rất mệt/时间不多|shíjiān bù duō|ít thời gian/今天作业很多|jīntiān zuòyè hěn duō|hôm nay nhiều bài tập
Dẫn ý chính:，但是|dànshì|nhưng
Kết quả:我还在练习|wǒ hái zài liànxí|tôi vẫn đang luyện tập/我没有放弃|wǒ méiyǒu fàngqì|tôi chưa bỏ cuộc`,
`Hoàn cảnh:车走了|chē zǒu le|xe đã đi/会议延长了|huìyì yáncháng le|cuộc họp kéo dài/时间来不及了|shíjiān láibují le|đã hết thời gian
Chủ ngữ:，我|wǒ|tôi
Tình thái:只好|zhǐhǎo|đành
Hành động:改时间|gǎi shíjiān|đổi giờ/取消约会|qǔxiāo yuēhuì|hủy hẹn`,
`Chủ đề:网购|wǎnggòu|mua trên mạng/网上订票|wǎngshang dìngpiào|đặt vé trực tuyến/用手机付款|yòng shǒujī fùkuǎn|thanh toán bằng điện thoại
Dẫn ý đầu:不仅|bùjǐn|không chỉ
Ưu điểm:方便|fāngbiàn|tiện lợi
Dẫn ý thêm:，而且|érqiě|mà còn
Ưu điểm bổ sung:省时|shěngshí|tiết kiệm thời gian/操作简单|cāozuò jiǎndān|dễ thao tác`,
`Chủ đề:这份工作|zhè fèn gōngzuò|việc này/这个项目|zhège xiàngmù|dự án này/新的培训课程|xīn de péixùn kèchéng|khóa đào tạo mới
Dẫn đặc điểm:既|jì|vừa
Đặc điểm đầu:有趣|yǒuqù|thú vị
Nối đặc điểm:又|yòu|vừa
Đặc điểm sau:有挑战性|yǒu tiǎozhànxìng|có tính thử thách/适合新人|shìhé xīnrén|phù hợp với người mới`,
`Dẫn nhượng bộ:尽管|jǐnguǎn|mặc dù
Trở ngại:路远|lù yuǎn|đường xa/天气不好|tiānqì bù hǎo|thời tiết xấu/公交车不多|gōngjiāochē bù duō|ít xe buýt
Chủ ngữ:，我|wǒ|tôi
Quyết định duy trì:还是|háishi|vẫn
Hành động:去了|qù le|đã đi/按时到了|ànshí dào le|đã đến đúng giờ`,
`Đối tượng chịu tác động:会议|huìyì|cuộc họp/比赛|bǐsài|trận đấu/原定的活动|yuándìng de huódòng|hoạt động dự kiến
Dấu bị động:被|bèi|bị
Kết quả:取消了|qǔxiāo le|hủy/推迟了|tuīchí le|hoãn`,
`Dẫn phương án đầu:与其|yǔqí|thay vì
Phương án đầu:猜测|cāicè|phỏng đoán/急着转发|jízhe zhuǎnfā|vội chia sẻ/只看标题|zhǐ kàn biāotí|chỉ đọc tiêu đề
Dẫn lựa chọn:，不如|bùrú|tốt hơn nên
Phương án ưu tiên:核实来源|héshí láiyuán|xác minh nguồn/比较不同报道|bǐjiào bùtóng bàodào|so sánh các bản tin`,
`Chủ ngữ:我|wǒ|tôi/他|tā|anh ấy/整个小组|zhěnggè xiǎozǔ|cả nhóm
Dẫn hiện tượng:之所以|zhī suǒyǐ|sở dĩ
Hiện tượng:进步很快|jìnbù hěn kuài|tiến bộ nhanh
Dẫn lý do:，是因为|shì yīnwèi|là vì
Lý do:每天练习|měitiān liànxí|luyện tập mỗi ngày/及时总结经验|jíshí zǒngjié jīngyàn|kịp thời đúc kết kinh nghiệm`,
`Dẫn ngoại lệ:除非|chúfēi|trừ khi
Điều kiện:分工明确|fēngōng míngquè|phân công rõ ràng/信息畅通|xìnxī chàngtōng|thông tin thông suốt/大家提前协调|dàjiā tíqián xiétiáo|mọi người phối hợp trước
Dẫn hệ quả:，否则|fǒuzé|nếu không
Hệ quả:合作会受阻|hézuò huì shòuzǔ|việc hợp tác sẽ gặp trở ngại/进度很难保证|jìndù hěn nán bǎozhèng|khó bảo đảm tiến độ`,
`Dẫn yêu cầu đầu:既要|jì yào|vừa phải
Yêu cầu đầu:保护老街|bǎohù lǎojiē|bảo vệ phố cổ/尊重传统|zūnzhòng chuántǒng|tôn trọng truyền thống/留住当地特色|liúzhù dāngdì tèsè|giữ nét đặc trưng địa phương
Dẫn yêu cầu thêm:，也要|yě yào|vừa phải
Yêu cầu sau:改善生活|gǎishàn shēnghuó|cải thiện đời sống/听取居民意见|tīngqǔ jūmín yìjiàn|lắng nghe ý kiến cư dân`,
`Sự kiện:差距缩小|chājù suōxiǎo|khoảng cách thu hẹp/指标上升|zhǐbiāo shàngshēng|chỉ số tăng/样本数量增加|yàngběn shùliàng zēngjiā|số mẫu tăng
Giới hạn suy luận:并不意味着|bìng bù yìwèizhe|không đồng nghĩa với việc
Kết luận bị bác bỏ:结果可靠|jiéguǒ kěkào|kết quả đáng tin/偏差已经消失|piānchā yǐjīng xiāoshī|sai lệch đã biến mất`,
`Chủ đề:推荐系统|tuījiàn xìtǒng|hệ thống gợi ý/自动筛选|zìdòng shāixuǎn|việc sàng lọc tự động/个性化推送|gèxìnghuà tuīsòng|việc cung cấp nội dung cá nhân hóa
Góc nhìn đầu:表面上|biǎomiàn shang|bề ngoài
Biểu hiện:节省时间|jiéshěng shíjiān|tiết kiệm thời gian
Chuyển góc nhìn:，实际上|shíjì shang|thực tế
Phát hiện:限制了选择|xiànzhì le xuǎnzé|đã hạn chế lựa chọn/也影响了判断|yě yǐngxiǎng le pànduàn|còn tác động đến phán đoán`,
`Đối tượng:多数人的选择|duōshù rén de xuǎnzé|lựa chọn của đa số/眼前的收益|yǎnqián de shōuyì|lợi ích trước mắt/个体的最优方案|gètǐ de zuìyōu fāngàn|phương án tối ưu của cá nhân
Mức độ chắc chắn:未必|wèibì|chưa chắc
Nhận định:合理|hélǐ|hợp lý/符合长远利益|fúhé chángyuǎn lìyì|phù hợp với lợi ích lâu dài`,
`Dẫn điều kiện cần:只有|zhǐyǒu|chỉ khi
Điều kiện:核实证据|héshí zhèngjù|xác minh bằng chứng/排除干扰|páichú gānrǎo|loại bỏ yếu tố gây nhiễu/比较独立来源|bǐjiào dúlì láiyuán|so sánh các nguồn độc lập
Dẫn khả năng:，才能|cái néng|mới có thể
Kết quả:作出判断|zuòchū pànduàn|đưa ra phán đoán/提高结论的可信度|tígāo jiélùn de kěxìndù|tăng độ tin cậy của kết luận`
];
// Các mẫu bổ sung tái sử dụng thành phần khi có cùng chức năng.
{
const subject='Chủ ngữ:我|wǒ|tôi/她|tā|cô ấy/我的朋友|wǒ de péngyou|bạn tôi';
const pron='Định ngữ:我|wǒ|tôi/他|tā|anh ấy/老师|lǎoshī|giáo viên';
const more=[
[subject,'Động từ:是|shì|là','Danh từ chỉ người:学生|xuésheng|học sinh/老师|lǎoshī|giáo viên'],
['Chủ ngữ và động từ:这是|zhè shì|đây là',pron,'Trợ từ sở hữu:的|de|của','Danh từ trung tâm:书|shū|sách/手机|shǒujī|điện thoại','@0 3 2 1'],
[subject,'Động từ chỉ ý muốn:想|xiǎng|muốn','Hành động:喝茶|hē chá|uống trà/点一杯咖啡|diǎn yì bēi kāfēi|gọi một cốc cà phê'],
[subject,'Động từ vị trí:在|zài|ở','Địa điểm:学校|xuéxiào|trường/车站|chēzhàn|nhà ga'],
['Giới từ xuất phát:从|cóng|từ','Điểm đầu:家|jiā|nhà/学校|xuéxiào|trường/市中心|shì zhōngxīn|trung tâm thành phố','Đích đến:到车站|dào chēzhàn|đến nhà ga','Thời lượng:要十分钟|yào shí fēnzhōng|mất mười phút/要半个小时|yào bàn ge xiǎoshí|mất nửa giờ'],
['Chủ đề:这件衣服|zhè jiàn yīfu|chiếc áo này/那条裙子|nà tiáo qúnzi|chiếc váy kia/这件外套|zhè jiàn wàitào|chiếc áo khoác này','Mức độ:有点儿|yǒudiǎnr|hơi','Đặc điểm:贵|guì|đắt/大|dà|rộng'],
[subject,'Tiếp diễn:正在|zhèngzài|đang','Hành động:等车|děng chē|chờ xe/准备行李|zhǔnbèi xíngli|chuẩn bị hành lý'],
['Chủ ngữ:车|chē|xe/火车|huǒchē|tàu hỏa/最后一班车|zuìhòu yì bān chē|chuyến xe cuối','Dấu sắp xảy ra:要|yào|sắp','Sự kiện:开|kāi|khởi hành/到站|dào zhàn|đến trạm','Trợ từ cuối câu:了|le|rồi'],
[subject,'Dẫn hành động đầu:一边|yìbiān|vừa','Hành động đầu:走路|zǒulù|đi bộ','Dẫn hành động sau:，一边|yìbiān|vừa','Hành động sau:聊天|liáotiān|trò chuyện/听音乐|tīng yīnyuè|nghe nhạc'],
[subject,'Động từ:写|xiě|viết','Bổ ngữ kết quả:完|wán|xong','Tân ngữ:作业了|zuòyè le|bài tập rồi/报告了|bàogào le|báo cáo rồi'],
['Chủ đề:这个问题|zhège wèntí|vấn đề này/今天的练习|jīntiān de liànxí|bài tập hôm nay/后面的课程|hòumian de kèchéng|chương trình phía sau','Mức độ tăng dần:越来越|yuèláiyuè|ngày càng','Đặc điểm:难|nán|khó/复杂|fùzá|phức tạp'],
[subject,'Động từ:说|shuō|nói','Trợ từ nối bổ ngữ:得|de|','Bổ ngữ:很快|hěn kuài|rất nhanh/非常清楚|fēicháng qīngchu|rất rõ'],
['Dẫn giả định:即使|jíshǐ|ngay cả khi','Trở ngại:下雨|xiàyǔ|trời mưa/路远|lù yuǎn|đường xa/天气变冷|tiānqì biàn lěng|trời trở lạnh','Chủ ngữ:，我|wǒ|tôi','Nhấn mạnh:也|yě|vẫn','Quyết định:会去|huì qù|sẽ đi/不会取消订单|bú huì qǔxiāo dìngdān|sẽ giữ đơn hàng'],
['Dẫn tiền đề:既然|jìrán|vì','Tiền đề:决定了|juédìng le|đã quyết định/准备好了|zhǔnbèi hǎo le|đã chuẩn bị xong/大家都同意|dàjiā dōu tóngyì|mọi người đều đồng ý','Suy ra:，就|jiù|thì','Đề xuất:开始吧|kāishǐ ba|hãy bắt đầu/按计划行动吧|àn jìhuà xíngdòng ba|hãy làm theo kế hoạch'],
['Dẫn đối tượng:除了|chúle|ngoài','Phương tiện:地铁|dìtiě|tàu điện ngầm/公交车|gōngjiāochē|xe buýt/出租车|chūzūchē|taxi','Kết thúc phạm vi:以外|yǐwài|ra','Dẫn bổ sung:，还可以|hái kěyǐ|còn có thể','Phương án:骑车|qí chē|đi xe đạp/走路|zǒulù|đi bộ'],
[subject,'Thời gian:现在|xiànzài|bây giờ','Khả năng kịp:还来得及|hái láidejí|vẫn còn kịp','Việc cần làm:改签|gǎiqiān|đổi vé/赶上末班车|gǎnshàng mòbānchē|bắt chuyến xe cuối'],
['Dẫn điều kiện:一旦|yídàn|một khi','Điều kiện:证实消息|zhèngshí xiāoxi|xác nhận tin/查明来源|chámíng láiyuán|xác minh được nguồn/收到正式通知|shōudào zhèngshì tōngzhī|nhận thông báo chính thức','Dẫn hệ quả:，就可以|jiù kěyǐ|thì có thể','Hành động:发布报道|fābù bàodào|đăng tin/更新说明|gēngxīn shuōmíng|cập nhật giải thích'],
['Chủ ngữ:我们|wǒmen|chúng tôi/研究者|yánjiūzhě|nhà nghiên cứu/项目小组|xiàngmù xiǎozǔ|nhóm dự án','Dẫn đối tượng:以|yǐ|lấy','Đối tượng:事实|shìshí|sự thật/调查结果|diàochá jiéguǒ|kết quả khảo sát','Vai trò:为依据|wéi yījù|làm căn cứ'],
['Dẫn mọi trường hợp:无论|wúlùn|bất kể','Biến số:谁负责|shéi fùzé|ai phụ trách/如何分工|rúhé fēngōng|phân công thế nào/团队在哪里办公|tuánduì zài nǎlǐ bàngōng|nhóm làm việc ở đâu','Kết quả bất biến:，都需要|dōu xūyào|đều cần','Yêu cầu:沟通|gōutōng|trao đổi/定期汇报|dìngqī huìbào|báo cáo định kỳ'],
['Dẫn góc nhìn:从|cóng|xét từ','Cơ sở:数据|shùjù|số liệu/居民的反馈|jūmín de fǎnkuì|phản hồi của cư dân/长期调查结果|chángqī diàochá jiéguǒ|kết quả khảo sát dài hạn','Kết thúc góc nhìn:来看，|lái kàn|','Nhận định:需求增加了|xūqiú zēngjiā le|nhu cầu đã tăng/方案需要调整|fāngàn xūyào tiáozhěng|phương án cần điều chỉnh'],
['Dẫn cách hiểu đầu:与其说|yǔqí shuō|thay vì nói','Cách hiểu đầu:是失败|shì shībài|là thất bại/是意外|shì yìwài|là chuyện bất ngờ/是最终结论|shì zuìzhōng jiélùn|là kết luận cuối cùng','Điều chỉnh:，不如说|bùrú shuō|chi bằng nói','Cách hiểu sát hơn:是一次尝试|shì yí cì chángshì|là một lần thử/是新的起点|shì xīn de qǐdiǎn|là điểm khởi đầu mới'],
['Chủ ngữ:系统|xìtǒng|hệ thống/推荐机制|tuījiàn jīzhì|cơ chế gợi ý/筛选方案|shāixuǎn fāngàn|phương án sàng lọc','Dẫn hiện tượng:之所以|zhī suǒyǐ|sở dĩ','Hiện tượng:有效|yǒuxiào|hiệu quả','Dẫn căn nguyên:，在于|zàiyú|là nhờ','Căn nguyên:目标明确|mùbiāo míngquè|mục tiêu rõ ràng/反馈及时|fǎnkuì jíshí|phản hồi kịp thời'],
['Trường hợp làm mốc:专家|zhuānjiā|chuyên gia/管理者|guǎnlǐzhě|nhà quản lý/有经验的成员|yǒu jīngyàn de chéngyuán|thành viên có kinh nghiệm','Nhấn mạnh mốc:尚且|shàngqiě|còn','Phản ứng:犹豫|yóuyù|do dự','Suy ra mạnh hơn:，何况|hékuàng|huống hồ','Trường hợp sau:新手|xīnshǒu|người mới?/初次参与的居民|chūcì cānyù de jūmín|cư dân lần đầu tham gia?'],
['Dẫn điều kiện cần:唯有|wéiyǒu|chỉ khi','Điều kiện:深入调查|shēnrù diàochá|điều tra sâu/比较证据|bǐjiào zhèngjù|so sánh bằng chứng/独立验证假设|dúlì yànzhèng jiǎshè|kiểm chứng giả thuyết độc lập','Dẫn kết quả:，方能|fāng néng|mới có thể','Kết quả:了解实情|liǎojiě shíqíng|hiểu thực tình/作出可靠判断|zuòchū kěkào pànduàn|đưa ra phán đoán đáng tin']
]; HSK_PATTERNS.push(...more.map(lines=>lines.join('\n')));
}
// Cặp câu đối chiếu cho từng mục theo thứ tự của hai nhóm ngữ pháp.
window.HSK_ERRORS = `我安叫。|我叫安。|Tên riêng đứng sau động từ 叫.
我家有三人家口。|我家有三口人。|Kẹp 口 giữa số và danh từ 人.
你吗喝茶？|你喝茶吗？|Đặt 吗 sau toàn bộ mệnh đề.
我去今天学校。|我今天去学校。|Đưa thời gian ra trước cụm động từ.
我先地铁坐，再走路。|我先坐地铁，再走路。|Sau 先 dùng cụm động từ theo thứ tự động từ rồi tân ngữ.
这件比贵那件。|这件比那件贵。|Sau 比 là đối tượng làm mốc, sau đó mới nêu đặc điểm.
我过去北京。|我去过北京。|Đặt trợ từ trải nghiệm ngay sau động từ 去.
所以下雨，因为我在家。|因为下雨，所以我在家。|下雨 là nguyên nhân của việc ở nhà.
如果下雨，就我们回家。|如果下雨，我们就回家。|Chủ ngữ của vế kết quả đứng trước 就.
我把放钥匙在桌上。|我把钥匙放在桌上。|Vật được di chuyển đứng ngay sau 把.
虽然很累，所以我很开心。|虽然很累，但是我很开心。|Ý thứ hai trái với dự đoán nên dùng từ nối nhượng bộ.
车走了，我好只等。|车走了，我只好等。|只好 là cụm cố định đứng trước hành động bất đắc dĩ.
网购不仅方便，或者省时。|网购不仅方便，而且省时。|Hai ưu điểm cùng tồn tại nên nối bằng 而且.
这份工作既有趣，再稳定。|这份工作既有趣又稳定。|Hai đặc điểm song song được nối bằng 又.
尽管很远，还是我去了。|尽管很远，我还是去了。|Đặt 还是 sau chủ ngữ của vế chính.
会议取消被了。|会议被取消了。|被 đứng trước hành động tác động lên chủ thể.
与其猜测，不如了核实。|与其猜测，不如核实。|Sau 不如 đưa thẳng ra phương án ưu tiên.
他之所以进步，所以每天练习。|他之所以进步，是因为每天练习。|Vế thứ hai giải thích nguyên nhân.
除非分工明确，所以很难合作。|除非分工明确，否则很难合作。|否则 mở ra điều xảy ra khi thiếu điều kiện.
既要保护传统，或者要改善生活。|既要保护传统，也要改善生活。|Hai yêu cầu đều cần thực hiện nên dùng 也要.
相关并意味着不因果。|相关并不意味着因果。|Phủ định khả năng suy ra kết luận bằng cách đặt 不 trước 意味着.
表面上简单，实际很上复杂。|表面上简单，实际上很复杂。|实际上 là cụm chuyển góc nhìn, đứng trước nhận định sau.
选择未合理必。|选择未必合理。|未必 đứng trọn cụm trước nhận định.
只有核实证据，就能作出判断。|只有核实证据，才能作出判断。|Dùng 才 để đánh dấu điều kiện cần.
我是学生是。|我是学生。|Chỉ cần một 是 nối chủ ngữ và danh từ.
这是书我的。|这是我的书。|Đặt người sở hữu trước 的 và danh từ phía sau.
我喝想茶。|我想喝茶。|Động từ tình thái 想 đứng trước hành động 喝.
我学校在。|我在学校。|Địa điểm đi sau 在.
到家从学校要十分钟。|从家到学校要十分钟。|Muốn nói từ nhà tới trường, đặt nhà sau 从 và trường sau 到.
这件贵有点儿。|这件有点儿贵。|有点儿 đứng trước tính từ.
他等正在车。|他正在等车。|Đặt 正在 trước toàn bộ cụm đang diễn ra.
要了下雨。|要下雨了。|Đặt sự việc sắp xảy ra giữa 要 và 了.
她一边走路，再听歌。|她一边走路，一边听歌。|Trong tình huống vừa đi vừa nghe, dùng hai vế 一边.
我写作业完了。|我写完作业了。|Đặt 完 sát sau động từ 写.
天气越冷来越。|天气越来越冷。|越来越 là cụm chỉ mức độ, đứng trước tính từ.
她得说很清楚。|她说得很清楚。|得 nối động từ với phần miêu tả phía sau.
即使下雨，也我会去。|即使下雨，我也会去。|也 đứng sau chủ ngữ của mệnh đề chính.
既然准备好了，但是开始吧。|既然准备好了，就开始吧。|Vế sau là đề xuất suy từ tiền đề nên dùng 就.
除了汉语还以外，她会日语。|除了汉语以外，她还会日语。|还 thuộc vế bổ sung, đứng trước 会.
现在走还来及得。|现在走还来得及。|Trong bổ ngữ khả năng này, 得 nằm giữa 来 và 及.
一旦签字，合同才就生效。|一旦签字，合同就生效。|就 diễn tả hệ quả ngay khi điều kiện xảy ra.
我们为事实以依据。|我们以事实为依据。|Đặt căn cứ thực tế sau 以 và vai trò sau 为.
无论谁来，我们欢迎都。|无论谁来，我们都欢迎。|都 đứng trước động từ của vế kết quả.
从来看数据，需求增加了。|从数据来看，需求增加了。|Đặt cơ sở nhận định giữa 从 và 来看.
与其说是失败，说不如是尝试。|与其说是失败，不如说是尝试。|不如说 dẫn cách diễn đạt sát hơn.
方案之所以有效，于在目标明确。|方案之所以有效，在于目标明确。|在于 dẫn yếu tố cốt lõi của lời giải thích.
专家尚且犹豫，况何新手？|专家尚且犹豫，何况新手？|何况 là cụm cố định mở ra trường hợp thứ hai.
唯有深入调查，了解方能实情。|唯有深入调查，方能了解实情。|方能 phải đứng trước hành động đạt được nhờ điều kiện.`.split('\n').map(line=>line.split('|'));

