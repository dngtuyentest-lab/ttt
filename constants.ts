
import { CategorySuggestions } from './types';

export const OBJECT_TYPES: string[] = [
  'Bút máy', 'Cặp sách', 'Đồng hồ', 'Gấu bông', 'Thước kẻ', 
  'Hộp bút', 'Gôm tẩy', 'Sách giáo khoa', 'Đèn bàn', 'Xe đạp', 
  'Búp bê', 'Robot', 'Quả địa cầu', 'Bàn học', 'Bảng con', 'Lọ hoa'
];

export const SUGGESTIONS_BY_TYPE: Record<string, CategorySuggestions> = {
  'Bút máy': {
    objectNames: ['Anh bạn mực tím', 'Chàng lính chì dũng cảm', 'Chiếc đũa thần nhỏ', 'Người bạn cần mẫn', 'Kiếm sĩ nét chữ', 'Cỗ máy ghi chép', 'Chiếc gậy của phù thủy chữ', 'Bác bút máy thông thái', 'Cậu bé mỏ neo', 'Chiếc bút anh hùng'],
    appearance: [
      'Thon dài và xinh xắn như một chiếc đũa thần', 
      'Thân bút tròn lẳn, nhẵn bóng như bôi mỡ', 
      'Dáng vẻ nhỏ nhắn, nằm gọn trong hộp bút', 
      'Thanh mảnh như một cành liễu nhỏ',
      'Kiêu hãnh với chiếc nắp kim loại sáng loáng',
      'Thân bút thuôn dài, cầm rất vừa tay',
      'Trông oai vệ như một vị tướng tí hon',
      'Dáng vẻ thanh thoát và vô cùng sang trọng',
      'Nhỏ nhắn nhưng chứa đựng cả bầu trời kiến thức',
      'Xinh xẻo như một món đồ chơi quý giá'
    ],
    color: [
      'Màu xanh da trời dịu mát', 
      'Khoác áo đỏ tươi rực rỡ', 
      'Vàng chanh lung linh như nắng', 
      'Màu hồng phấn điệu đà',
      'Sắc đen huyền bí và bóng loáng',
      'Màu mực tím thủy chung hiện rõ qua vỏ',
      'Sự kết hợp giữa bạc và xanh đậm oai phong',
      'Màu vàng đồng lấp lánh như vàng thật',
      'Xanh lá mạ tươi tắn và tràn đầy sức sống',
      'Màu trắng tinh khôi như mây bồng bềnh'
    ],
    structure: [
      'Ngòi bút hình lá tre mạ vàng lấp lánh', 
      'Nắp bút có cài sắt oai vệ giúp em cài túi', 
      'Chiếc ruột gà hút mực chăm chỉ bên trong', 
      'Viên bi nhỏ xíu ở đầu ngòi giúp mực đều',
      'Thân nhựa cứng cáp bảo vệ ruột bút',
      'Những rãnh cầm tay giúp em không bị mỏi',
      'Tiếng nắp đóng mở nghe "tách" rất vui tai',
      'Dòng mực chảy đều đặn như dòng suối nhỏ',
      'Đầu bút nhọn hoắt nhưng viết rất êm',
      'Các hoa văn li ti trang trí dọc thân bút'
    ],
    usage: [
      'Viết nên những dòng chữ nắn nót, thẳng hàng', 
      'Đồng hành trong mỗi giờ Chính tả khó nhằn', 
      'Lướt trên giấy như đang khiêu vũ nghệ thuật', 
      'Ghi chép những bài học bổ ích cô giảng',
      'Giúp em vẽ những ước mơ vào trang giấy trắng',
      'Cần mẫn làm việc từ sáng đến tận tối mịt',
      'Luôn sẵn sàng mỗi khi em cần ghi chép',
      'Làm cho bài kiểm tra của em thêm sáng sủa',
      'Ghi lại những lời yêu thương tặng ba mẹ',
      'Giúp em rèn luyện tính cẩn thận và kiên trì'
    ],
    feeling: [
      'Coi bút như người bạn thân thiết nhất', 
      'Lau chùi bút cẩn thận sau mỗi giờ học', 
      'Hứa sẽ giữ gìn bút thật tốt, không làm rơi', 
      'Nâng niu món quà ý nghĩa mà mẹ đã tặng',
      'Cảm thấy tự tin hơn mỗi khi cầm bút trên tay',
      'Yêu quý bút vì nó giúp em học tốt hơn',
      'Mỗi nét chữ đều chứa đựng tình cảm của em',
      'Hứa sẽ không bao giờ để bạn bút bị đói mực',
      'Trân trọng người bạn thầm lặng này vô cùng',
      'Mong sao bút sẽ ở bên em thật là lâu'
    ]
  },
  'Cặp sách': {
    objectNames: ['Ngôi nhà tri thức', 'Anh bạn khổng lồ', 'Chiếc túi thần kỳ', 'Người vận chuyển chăm chỉ', 'Vệ sĩ sách vở', 'Chiếc balo bay bổng', 'Kho báu của em', 'Người bạn lưng dài', 'Chiếc kén nhỏ', 'Lâu đài sách'],
    appearance: ['Hình chữ nhật cứng cáp', 'Cặp to và rộng rãi', 'Thiết kế chống gù hiện đại', 'Dũng mãnh như một chú robot', 'Thon gọn và ôm sát vào lưng', 'Xinh xắn với nhiều ngăn nhỏ', 'Vững chãi như một người lính', 'Bồng bềnh như một đám mây', 'Chắc chắn với đường kim mũi chỉ', 'Trông thật oai phong giữa sân trường'],
    color: ['Xanh dương mạnh mẽ', 'In hình siêu nhân oai hùng', 'Màu hồng công chúa điệu đà', 'Rực rỡ như dải cầu vồng', 'Màu vàng nổi bật như ánh nắng', 'Tím mộng mơ và hiền dịu', 'Màu đen bóng bẩy và sạch sẽ', 'Xanh lá mạ tràn đầy sức sống', 'Màu cam năng động và cá tính', 'Phối màu tinh tế và hài hòa'],
    structure: ['Quai đeo to bản có đệm êm', 'Khóa kéo bền bỉ trơn tru', 'Ba ngăn xếp sách vở ngăn nắp', 'Túi lưới bên hông đựng bình nước', 'Đệm lưng thoáng khí mát mẻ', 'Nút bấm chắc chắn bảo vệ đồ', 'Đáy cặp có chân đế nhựa vững', 'Những dải phản quang an toàn', 'Móc treo trang trí ngộ nghĩnh', 'Ngăn bí mật đựng đồ chơi nhỏ'],
    usage: ['Mang sách vở đến trường gọn gàng', 'Bảo vệ sách không bị cong mép', 'Rèn luyện tính ngăn nắp cho em', 'Cùng em đi học dưới nắng sớm', 'Gánh vác cả bầu trời kiến thức', 'Sẵn sàng lên đường mỗi buổi sáng', 'Giúp em không quên đồ dùng học tập', 'Che nắng che mưa cho sách vở', 'Làm cho em trông thật chuyên nghiệp', 'Đồng hành trên mọi nẻo đường đến trường'],
    feeling: ['Yêu quý cặp như bạn đồng hành', 'Treo cặp lên giá ngay ngắn', 'Lau sạch bụi bẩn trên cặp', 'Tự hứa không quăng quật cặp', 'Biết ơn chiếc cặp đã chịu nặng thay em', 'Hứa sẽ giữ cặp luôn thơm tho sạch đẹp', 'Cảm thấy tự hào khi đeo cặp trên vai', 'Coi cặp là người bạn tri kỷ trung thành', 'Mỗi khi nhìn cặp em lại muốn đi học', 'Trân trọng phần thưởng học tập này']
  },
  'Đồng hồ': {
    objectNames: ['Bác thời gian tốt bụng', 'Cỗ máy tích tắc', 'Chiếc bánh quy thời gian', 'Sứ giả báo thức', 'Người bạn nhắc nhở', 'Chiếc vòng quay phép thuật', 'Trái tim của căn phòng', 'Người canh gác giờ giấc', 'Chiếc đĩa thần kỳ', 'Anh bạn chạy đua'],
    appearance: ['Tròn trịa như vầng trăng nhỏ', 'Hình vuông vức đặt trên bàn', 'Mặt kính sáng bóng lấp lánh', 'Hình Doraemon ngộ nghĩnh', 'Mỏng manh và vô cùng tinh tế', 'To lớn và oai vệ trên tường', 'Nhỏ xinh vừa vặn trong lòng bàn tay', 'Kiểu dáng cổ điển sang trọng', 'Vỏ nhựa mềm mại và nhiều màu', 'Trông như một tác phẩm nghệ thuật'],
    color: ['Vàng chanh rực rỡ', 'Đỏ đô ấm áp và nổi bật', 'Xanh lá mạ tươi mát', 'Tím nhạt dịu dàng', 'Màu trắng sữa sạch sẽ', 'Đen huyền bí đầy lôi cuốn', 'Sơn mài bóng loáng cực đẹp', 'Màu bạc sang trọng quý phái', 'Hồng cánh sen điệu đà', 'Màu xanh biển sâu thẳm'],
    structure: ['Ba chiếc kim chạy miệt mài', 'Các con số in rõ nét', 'Nút vặn báo thức phía sau', 'Tiếng tích tắc đều đặn', 'Hệ thống bánh răng phức tạp bên trong', 'Mặt kính chống xước chắc chắn', 'Khung viền bằng gỗ rất bền', 'Những vạch chia phút nhỏ xíu', 'Nơi lắp pin nằm kín đáo', 'Màn hình điện tử hiển thị rõ'],
    usage: ['Nhắc em thức dậy đúng giờ', 'Sắp xếp thời gian học và chơi', 'Báo cho em biết giờ ăn cơm', 'Giúp góc học tập thêm đẹp', 'Dạy em biết quý trọng thời gian', 'Giúp ba mẹ quản lý giờ giấc', 'Thông báo giờ vào lớp chính xác', 'Làm cho cuộc sống ngăn nắp hơn', 'Giúp em không bao giờ đi muộn', 'Là người bạn trung thành báo giờ'],
    feeling: ['Biết ơn bạn thời gian thầm lặng', 'Nhẹ tay khi lau chùi đồng hồ', 'Thích nghe tiếng tích tắc đêm khuya', 'Trân trọng món quà sinh nhật', 'Hứa sẽ sống có ích từng giây phút', 'Coi đồng hồ là người thầy nghiêm khắc', 'Yêu vẻ đẹp tỉ mỉ của từng chiếc kim', 'Luôn thay pin kịp lúc để bạn hoạt động', 'Cảm thấy bình yên khi nghe tiếng chuông', 'Hứa giữ gìn đồng hồ như vật báu']
  },
  'Gấu bông': {
    objectNames: ['Bé Na mập mạp', 'Chú gấu thông thái', 'Người bạn bông mềm', 'Đại sứ giấc ngủ', 'Anh bạn ấm áp', 'Cục bông biết cười', 'Người gác đêm hiền lành', 'Búp bê lông xù', 'Bạn gấu nhỏ dũng cảm', 'Trái tim ấm áp'],
    appearance: ['Mập mạp, tròn trịa đáng yêu', 'Nhỏ nhắn ôm gọn trong tay', 'Dáng ngồi ngộ nghĩnh', 'Mềm mại như đám mây', 'Khuôn mặt hiền lành phúc hậu', 'Đôi tai nhỏ vểnh lên nghe ngóng', 'Cái bụng căng tròn phúng phính', 'Đôi tay ngắn ngủn thật buồn cười', 'Bộ lông xù tơi như kẹo bông', 'Xinh xắn như một em bé'],
    color: ['Màu nâu hạt dẻ ấm áp', 'Trắng muốt như bông tuyết', 'Nơ đỏ thắm thắt ở cổ', 'Mắt đen láy như hạt nhãn', 'Màu vàng kem nhẹ nhàng', 'Hồng phấn trông thật tiểu thư', 'Xanh da trời rất là lạ mắt', 'Xám lông chuột trông thật sạch', 'Màu cà phê sữa ngọt ngào', 'Phối nhiều màu pastel dễ thương'],
    structure: ['Mắt nhựa trông rất có hồn', 'Nhồi đầy bông gòn trắng phao', 'Cái bụng căng tròn êm ái', 'Bộ lông xù mịn màng', 'Dưới chân có thêu hình trái tim', 'Những đường may vô cùng khéo léo', 'Cái mũi bằng nhựa hồng hào', 'Đuôi ngắn cũn cỡn xinh xinh', 'Bên trong có hộp nhạc nhỏ', 'Chất liệu vải nhung cao cấp'],
    usage: ['Cùng em chìm vào giấc ngủ', 'Ôm gấu khi đọc truyện cổ tích', 'Thủ thỉ tâm sự buồn vui', 'Giúp em bớt sợ khi ngủ một mình', 'Làm khán giả nghe em học bài', 'Trang trí cho chiếc giường ấm cúng', 'Thay em giữ gìn những bí mật', 'Làm gối ôm cực kỳ êm ái', 'Là nhân vật chính trong trò chơi đồ chơi', 'Luôn mỉm cười chào em đi học về'],
    feeling: ['Yêu gấu như em nhỏ trong nhà', 'Nhờ mẹ giặt sạch thơm tho', 'Đặt gấu ngay ngắn đầu giường', 'Bảo vệ gấu không bị bẩn', 'Cảm thấy ấm áp mỗi khi ôm gấu', 'Coi gấu là người bạn tốt nhất', 'Hứa sẽ không bao giờ bỏ rơi gấu', 'Trân trọng món quà ý nghĩa nhất', 'Yêu vẻ hiền lành của bạn gấu', 'Hứa giữ gấu luôn luôn mới tinh']
  },
  'Thước kẻ': {
    objectNames: ['Anh bạn thẳng tắp', 'Cây cầu số học', 'Người bạn chính xác', 'Thanh kiếm pha lê', 'Lính canh lề vở', 'Người hùng đường kẻ', 'Bác thước kẻ công tâm', 'Chiếc đũa dài phép thuật', 'Bạn thước nhựa dẻo', 'Thành viên hội bút thước'],
    appearance: ['Dẹt và dài thẳng tắp', 'Mỏng manh nhưng cứng cáp', 'Trong suốt như pha lê', 'Nhỏ gọn nằm trong hộp bút', 'Thon dài nhìn rất sang trọng', 'Mặt phẳng lì láng mịn', 'Uốn cong mềm mại rất thích', 'Dáng vẻ đơn giản mà ích lợi', 'Xinh xắn với các hình vẽ nhỏ', 'Chắc chắn với nhựa cứng'],
    color: ['Trong suốt hoàn toàn', 'Xanh lá cây tươi mát', 'In hình hoa tím dọc thân', 'Màu trắng đục trang nhã', 'Màu vàng tươi nổi bật', 'Màu đỏ rực rỡ nhiệt huyết', 'Xanh dương sâu thẳm', 'Hồng nhạt thơ ngây', 'Màu cam năng động', 'Họa tiết hoạt hình ngộ nghĩnh'],
    structure: ['Vạch chia độ đen nhánh đều đặn', 'Nhựa dẻo uốn cong không gãy', 'Số in rõ ràng sắc nét', 'Có lỗ nhỏ để treo lên', 'Hai cạnh được mài rất nhẵn', 'Độ dày vừa phải cầm rất chắc', 'Bề mặt phủ lớp chống trầy', 'Chất liệu nhựa cao cấp an toàn', 'In bảng cửu chương mặt sau', 'Vạch kẻ không bao giờ phai'],
    usage: ['Kẻ những đường thẳng tắp', 'Đo kích thước các hình vẽ', 'Kẻ lề vở ngay ngắn sạch đẹp', 'Gạch chân từ quan trọng', 'Giúp vẽ hình học thật chuẩn', 'Làm thước đo ước mơ nhỏ', 'Đồng hành trong mọi bài Toán', 'Giúp trang vở luôn sạch sẽ', 'Dùng kẻ khung cho các bức vẽ', 'Hỗ trợ em học tập mỗi ngày'],
    feeling: ['Giữ thước luôn sạch sẽ', 'Cất thước ngăn nắp vào hộp', 'Coi thước là bạn thầm lặng', 'Yêu môn Toán nhờ có thước', 'Hứa không làm gãy bạn thước', 'Trân trọng công lao của bạn', 'Luôn dùng thước một cách nhẹ nhàng', 'Cảm thấy tự hào vì đường kẻ đẹp', 'Yêu sự chính xác của thước', 'Giữ thước luôn sáng bóng mới tinh']
  },
  'Hộp bút': {
    objectNames: ['Ngôi nhà của những chiếc bút', 'Chiếc hòm bí mật', 'Bảo tàng đồ dùng học tập', 'Anh bạn nhiều ngăn', 'Thùng xe chở chữ', 'Chiếc kén của dụng cụ', 'Người bảo vệ bút thước', 'Kho báu mini', 'Căn phòng nhỏ xinh', 'Bến đỗ của những cây bút'],
    appearance: ['Hình trụ tròn xinh xắn', 'Nhiều ngăn tiện lợi', 'Lớp vải mềm mịn', 'Khóa kéo hình thú ngộ nghĩnh', 'Hình chữ nhật nhỏ gọn', 'Cứng cáp với vỏ kim loại', 'Mềm mại với chất liệu silicon', 'Xinh đẹp như một chiếc túi nhỏ', 'Thiết kế thông minh và hiện đại', 'Trông thật gọn gàng và ngăn nắp'],
    color: ['Màu xanh bạc hà', 'In hình vũ trụ bao la', 'Màu đen cá tính', 'Màu hồng dâu ngọt ngào', 'Tím mộng mơ dịu mắt', 'Vàng tươi rạng rỡ', 'Xanh biển mát lạnh', 'Đỏ thắm đầy năng lượng', 'Trắng tinh khôi sạch sẽ', 'Phối màu đa dạng và bắt mắt'],
    structure: ['Lớp lưới ngăn cách thông minh', 'Vỏ ngoài chống thấm nước', 'Đệm mút êm ái bên trong', 'Dây kéo nhựa chắc chắn', 'Nhiều ngăn chứa đồ riêng biệt', 'Có nơi cài bút riêng biệt', 'Nắp bật nam châm cực nhạy', 'Gương soi nhỏ xíu bên trong', 'Quai xách tay rất tiện lợi', 'Lớp lót chống va đập tốt'],
    usage: ['Giữ bút thước không bị thất lạc', 'Giúp cặp sách luôn gọn gàng', 'Bảo vệ đồ dùng học tập', 'Dễ dàng tìm thấy dụng cụ cần thiết', 'Làm cho góc học tập đẹp hơn', 'Sắp xếp đồ dùng khoa học hơn', 'Giảm tiếng ồn khi di chuyển đồ', 'Tránh làm bẩn sách vở xung quanh', 'Cất giữ những món quà kỷ niệm nhỏ', 'Đồng hành cùng em mỗi ngày lên lớp'],
    feeling: ['Luôn sắp xếp đồ vào hộp ngăn nắp', 'Giữ gìn hộp bút sạch sẽ', 'Coi là vật bất ly thân khi đi học', 'Tự hào về chiếc hộp bút xinh', 'Cảm thấy an tâm khi có hộp bút', 'Trân trọng người bạn đựng đồ này', 'Hứa sẽ không làm rách hay bẩn hộp', 'Yêu cái vẻ gọn gàng của bạn hộp', 'Mỗi khi mở hộp em lại thấy vui', 'Giữ cho hộp luôn thơm tho mới mẻ']
  },
  'Khác': {
    objectNames: ['Món quà đặc biệt', 'Người bạn bí ẩn', 'Siêu anh hùng của em', 'Niềm vui nhỏ mỗi ngày', 'Kho báu riêng của em', 'Chiếc gương thần kỳ', 'Anh bạn nhỏ dũng cảm', 'Báu vật thời thơ ấu', 'Người bạn phương xa', 'Kỷ niệm khó quên'],
    appearance: ['Dáng vẻ độc đáo phong cách', 'Nhỏ gọn tiện lợi mang đi', 'Thiết kế tinh tế mềm mại', 'Bắt mắt với kiểu dáng mới', 'Kiêu hãnh và vô cùng rực rỡ', 'Giản dị nhưng rất hữu ích', 'Lộng lẫy như trong truyện cổ', 'Thanh thoát và nhẹ nhàng', 'Chắc chắn và vô cùng bền bỉ', 'Xinh xắn lạ mắt vô cùng'],
    color: ['Hài hòa các gam màu', 'Tươi sáng đầy năng lượng', 'Họa tiết bắt mắt cá tính', 'Màu sắc trang nhã tinh tế', 'Sặc sỡ như bảy sắc cầu vồng', 'Dịu nhẹ như ánh trăng', 'Trầm ấm và vô cùng lịch sự', 'Nổi bật giữa đám đông', 'Phối trộn sáng tạo và mới lạ', 'Màu sắc không bao giờ lỗi mốt'],
    structure: ['Cấu tạo chắc chắn bền bỉ', 'Chất liệu thân thiện môi trường', 'Thiết kế thông minh dễ dùng', 'Chi tiết chăm chút công phu', 'Khung xương vững chãi vô cùng', 'Sử dụng công nghệ hiện đại', 'Lắp ráp tỉ mỉ từng chi tiết', 'Bền đẹp theo thời gian', 'Cầm nắm vô cùng thoải mái', 'An toàn tuyệt đối khi sử dụng'],
    usage: ['Giúp ích trong học tập đời sống', 'Phục vụ nhu cầu sáng tạo', 'Làm cuộc sống thêm thú vị', 'Trợ thủ đắc lực đi học', 'Mở ra thế giới mới cho em', 'Giải quyết công việc nhanh chóng', 'Đem lại niềm vui bất ngờ', 'Luôn sẵn sàng khi em cần đến', 'Làm đẹp thêm cuộc sống hằng ngày', 'Gắn kết những kỷ niệm đẹp'],
    feeling: ['Trân trọng và nâng niu đồ vật', 'Giữ gìn cẩn thận bền lâu', 'Mang lại cảm hứng sáng tạo', 'Hạnh phúc mỗi khi sử dụng', 'Coi như báu vật của riêng mình', 'Hứa sẽ bảo quản thật là tốt', 'Biết ơn người đã tặng món quà', 'Cảm thấy tự tin khi có nó bên cạnh', 'Yêu quý từng đường nét của đồ vật', 'Giữ gìn như người bạn thực thụ']
  }
};
