// Dữ liệu 6 bản nhạc AI của Nhóm 3 (đặt file mp3 tương ứng trong thư mục music/)
const TRACKS = [
  {
    code: "AI #01",
    title: "Nụ Cười Cô Hà",
    artist: "Trần Duy Long",
    file: "music/nu-cuoi-co-ha.mp3",
    sunoUrl: "https://suno.com/s/aPXxUhRqNaCHy2Fr",
    c1: "#2563eb",
    c2: "#7c3aed"
  },
  {
    code: "AI #02",
    title: "Cãi Nhau Rồi Lại Thương",
    artist: "Nguyễn Minh Phúc",
    file: "music/cai-nhau-roi-lai-thuong.mp3",
    sunoUrl: "https://suno.com/s/9YEYxAk6vZLFrkkk",
    c1: "#db2777",
    c2: "#f97316"
  },
  {
    code: "AI #03",
    title: "Cơn Mưa Cũ",
    artist: "Lê Thị Thu Thảo",
    file: "music/con-mua-cu.mp3",
    sunoUrl: "https://suno.com/s/Vo6jkFWcQpdJUroJ",
    c1: "#0284c7",
    c2: "#0d9488"
  },
  {
    code: "AI #04",
    title: "Những ngày cuối cấp",
    artist: "Trương Thị Thu Hảo",
    file: "music/nhung-ngay-cuoi-cap.mp3",
    sunoUrl: "https://suno.com/s/cQJrlYBaX2rFW3AM",
    c1: "#7c3aed",
    c2: "#ec4899"
  },
  {
    code: "AI #05",
    title: "Thanh Xuân Bùng Nổ",
    artist: "Đào Duy Phúc",
    file: "music/thanh-xuan-bung-no.mp3",
    sunoUrl: "https://suno.com/s/a0b4HNsKi79SZsHv",
    c1: "#ea580c",
    c2: "#eab308"
  },
  {
    code: "AI #06",
    title: "NHỮNG NGÀY NẮNG LÊN",
    artist: "Huỳnh Dương Minh Khôi",
    file: "music/nhung-ngay-nang-len.mp3",
    sunoUrl: "https://suno.com/s/lYNkSF2N5nBLl4sz",
    c1: "#059669",
    c2: "#3b82f6"
  }
];

// Dữ liệu Hoạt động 2: 15 câu trắc nghiệm Bài 6
const MCQ_DATA = [
  { q: "Không gian mạng là gì?", o: ["Môi trường chỉ gồm các thiết bị điện tử.", "Môi trường kết nối các hệ thống thông tin và con người thông qua mạng máy tính.", "Một phần mềm dùng để truy cập Internet.", "Một hệ điều hành trên máy tính."], a: 1 },
  { q: "Ưu điểm nổi bật của giao tiếp trong không gian mạng là gì?", o: ["Không bao giờ xảy ra hiểu lầm.", "Luôn đảm bảo thông tin chính xác.", "Có thể giao tiếp vượt qua khoảng cách địa lí.", "Không cần quan tâm đến người tiếp nhận."], a: 2 },
  { q: "Khi giao tiếp trên mạng, hành vi nào sau đây thể hiện sự văn minh?", o: ["Sử dụng lời lẽ xúc phạm người khác.", "Tôn trọng ý kiến và quan điểm khác biệt.", "Chia sẻ thông tin chưa được kiểm chứng.", "Bình luận mang tính công kích cá nhân."], a: 1 },
  { q: "Khi nhận được một thông tin chưa rõ nguồn gốc, em nên làm gì?", o: ["Chia sẻ ngay cho bạn bè.", "Tin tưởng nếu có nhiều lượt thích.", "Kiểm tra nguồn và xác minh tính chính xác.", "Đăng lại lên nhiều nhóm khác nhau."], a: 2 },
  { q: "Hành vi nào sau đây vi phạm quyền riêng tư trên mạng?", o: ["Chia sẻ kiến thức học tập.", "Tự ý đăng hình ảnh cá nhân của người khác khi chưa được đồng ý.", "Trao đổi bài tập với bạn bè.", "Tham gia các diễn đàn học tập."], a: 1 },
  { q: "Vì sao cần sử dụng ngôn từ phù hợp khi giao tiếp trên mạng?", o: ["Để tránh gây tổn thương và hiểu lầm.", "Để thu hút nhiều lượt thích.", "Để được nhiều người theo dõi.", "Để thể hiện bản thân nổi bật hơn."], a: 0 },
  { q: "Khi chứng kiến hành vi bắt nạt trên mạng, em nên làm gì?", o: ["Tham gia bình luận chế giễu.", "Chia sẻ nội dung bắt nạt sang nhóm khác.", "Không cổ vũ, hỗ trợ nạn nhân và báo người có trách nhiệm.", "Tạo tài khoản khác để trả đũa."], a: 2 },
  { q: "Việc sử dụng thông tin và hình ảnh của người khác trên mạng cần chú ý điều gì?", o: ["Có thể sử dụng tùy ý nếu tìm thấy trên Internet.", "Chỉ cần ghi tên người đăng tải là đủ trong mọi trường hợp.", "Tôn trọng quyền riêng tư và quyền tác giả.", "Có thể chỉnh sửa rồi đăng lại mà không cần quan tâm đến nguồn."], a: 2 },
  { q: "Đâu là biểu hiện của giao tiếp thiếu văn hóa trên không gian mạng?", o: ["Trao đổi ý kiến lịch sự.", "Tôn trọng sự khác biệt.", "Sử dụng ngôn từ thô tục, xúc phạm người khác.", "Chia sẻ thông tin hữu ích."], a: 2 },
  { q: "Khi phát hiện một bài viết có nội dung sai sự thật, cách xử lý phù hợp nhất là gì?", o: ["Chia sẻ bài viết để mọi người cùng biết.", "Kiểm chứng thông tin và đề nghị đính chính.", "Bình luận xúc phạm người đăng.", "Tạo thêm thông tin sai lệch để phản bác."], a: 1 },
  { q: "Một người bạn gửi cho em đường liên kết lạ và yêu cầu cung cấp mật khẩu tài khoản. Em nên làm gì?", o: ["Cung cấp mật khẩu để giúp bạn.", "Truy cập và nhập thông tin ngay.", "Không cung cấp mật khẩu, kiểm tra độ tin cậy của liên kết.", "Chia sẻ đường liên kết cho nhiều người."], a: 2 },
  { q: "Hành động nào sau đây góp phần xây dựng môi trường mạng lành mạnh?", o: ["Lan truyền tin đồn chưa được xác minh.", "Tôn trọng người khác, chia sẻ thông tin tích cực và có trách nhiệm.", "Công khai thông tin cá nhân của người khác.", "Sử dụng mạng xã hội để công kích người bất đồng quan điểm."], a: 1 },
  { q: "Khi tham gia thảo luận trực tuyến, cách ứng xử nào là phù hợp?", o: ["Ngắt lời và phủ nhận mọi ý kiến khác.", "Chỉ tiếp nhận ý kiến của người quen.", "Lắng nghe, trao đổi lịch sự và có lập luận.", "Sử dụng lời lẽ gay gắt để bảo vệ quan điểm."], a: 2 },
  { q: "Vì sao không nên tùy tiện chia sẻ thông tin cá nhân trên mạng?", o: ["Vì có thể bị lợi dụng để lừa đảo hoặc xâm phạm quyền riêng tư.", "Vì thông tin cá nhân không có giá trị.", "Vì mọi trang web đều không an toàn.", "Vì không gian mạng không cho phép chia sẻ thông tin."], a: 0 },
  { q: "Khi xảy ra mâu thuẫn với người khác trên mạng xã hội, em nên làm gì?", o: ["Đăng bài công khai để chỉ trích người đó.", "Bình tĩnh trao đổi, tôn trọng đối phương và tìm cách giải quyết.", "Kêu gọi mọi người tham gia công kích.", "Phát tán thông tin riêng tư của người đó."], a: 1 }
];

// Dữ liệu Hoạt động 3: 4 câu Đúng / Sai Bài 6
const TF_DATA = [
  {
    stem: "Giao tiếp trong không gian mạng đã trở thành một phần không thể thiếu trong cuộc sống hiện đại. Các nền tảng trực tuyến hỗ trợ học tập, làm việc và kết nối xã hội một cách hiệu quả, đồng thời mang đến những công cụ đa dạng để người dùng lựa chọn. Tuy nhiên, không gian mạng cũng có những hạn chế nhất định. Dưới đây là các nhận định về giao tiếp trong không gian mạng:",
    items: [
      { s: "Giao tiếp trong không gian mạng giúp mở rộng mạng lưới quan hệ xã hội, kết nối với nhiều người có cùng sở thích.", a: true },
      { s: "Các công cụ trực tuyến như hội nghị truyền hình giúp tiết kiệm thời gian và chi phí, đặc biệt trong môi trường công việc.", a: true },
      { s: "Giao tiếp trực tuyến không thể thay thế hoàn toàn giao tiếp trực tiếp trong mọi tình huống.", a: true },
      { s: "Giao tiếp trực tuyến luôn đảm bảo tính bảo mật và không bao giờ bị xâm phạm quyền riêng tư.", a: false }
    ]
  },
  {
    stem: "Một tài khoản có tên \"Góc nhìn thẳng thắn\" đăng bài kèm ảnh chụp màn hình đoạn chat riêng (đã làm mờ một phần số điện thoại nhưng giữ nguyên ảnh đại diện và họ tên) tố cáo một học sinh khóa dưới gian lận trong cuộc thi trực tuyến. Bài viết thu hút hàng nghìn lượt chia sẻ; nhiều người dùng tài khoản phụ vào đe dọa, sỉ nhục gia đình học sinh đó. Khi bị nhắc nhở, chủ tài khoản lập luận: \"Tôi chỉ phản ánh sự thật vì công bằng chung, còn chuyện người khác chửi bới là do họ tự phát.\"",
    items: [
      { s: "Việc che một phần số điện thoại nhưng giữ nguyên họ tên và ảnh đại diện là đã hoàn toàn đủ để bảo vệ quyền riêng tư và danh dự cá nhân của người bị nhắc tới.", a: false },
      { s: "Lập luận \"người khác chửi bới là do họ tự phát\" cho thấy người đăng chưa nhận thức đầy đủ về hiệu ứng đám đông và trách nhiệm khơi mào làn sóng công kích trong môi trường số.", a: true },
      { s: "Vì mục đích của bài viết là đấu tranh chống gian lận nên hành vi đăng công khai đoạn chat riêng tư không vi phạm chuẩn mực ứng xử nhân văn trên không gian mạng.", a: false },
      { s: "Tính ẩn danh hoặc nửa ẩn danh giúp tăng mức độ an toàn cho người tố giác, đồng thời tự động làm tăng độ tin cậy của thông tin được đăng tải.", a: false }
    ]
  },
  {
    stem: "Trong giao tiếp trực tuyến hiện nay:",
    items: [
      { s: "Tính dễ giấu mặt và khả năng tạo tài khoản giả mạo trong không gian mạng chỉ ảnh hưởng đến vấn đề an ninh mạng, không làm suy giảm sự tin cậy trong giao tiếp xã hội.", a: false },
      { s: "Sự phong phú của các biểu tượng cảm xúc (emoji) hiện nay đã thay thế hoàn toàn vai trò của tín hiệu phi ngôn ngữ trong giao tiếp mặt đối mặt.", a: false },
      { s: "Khi giao tiếp qua các công cụ trực tuyến, dữ liệu và quyền riêng tư của người dùng vẫn có nguy cơ bị lộ lọt, cắt ghép hoặc phát tán ngoài tầm kiểm soát.", a: true },
      { s: "Việc thiếu vắng các tín hiệu phi ngôn ngữ (nét mặt, ánh mắt, cử chỉ, giọng điệu) trong văn bản trực tuyến là nguyên nhân khách quan làm gia tăng nguy cơ hiểu lầm về thái độ hoặc ý định của người gửi.", a: true }
    ]
  },
  {
    stem: "Bác của An chia sẻ vào nhóm chat gia đình một bài viết từ trang cá nhân không rõ nguồn gốc với tiêu đề \"Uống nước lá X liên tục 3 ngày khỏi hẳn bệnh dạ dày\". Thấy mọi người bắt đầu khen hay và hỏi cách làm, An lo lắng muốn lên tiếng khuyên mọi người nên kiểm chứng lại thông tin.",
    items: [
      { s: "Để bác không tự ái và giữ không khí hòa thuận trong gia đình, An nên im lặng hoặc thả tim đồng tình dù biết thông tin đó có thể gây hại.", a: false },
      { s: "An nên bình tĩnh phản hồi bằng ngôn từ lịch sự, lễ phép và gợi ý mọi người tham khảo ý kiến bác sĩ hoặc các trang y tế chính thống trước khi áp dụng.", a: true },
      { s: "Việc kiểm chứng thông tin trước khi tin theo và chia sẻ là đặc biệt quan trọng đối với các chủ đề liên quan trực tiếp đến sức khỏe, an toàn của người thân.", a: true },
      { s: "Dù đây là nhóm chat kín chỉ có người trong gia đình nhưng việc chia sẻ thông tin chưa xác thực vẫn được xem là thiếu trách nhiệm trong không gian mạng.", a: true }
    ]
  }
];

// Dữ liệu Hoạt động 4: Phòng điều tra tin giả & lừa đảo
// [[...]] = dấu hiệu đáng ngờ thật   {{...}} = chi tiết bình thường (bấm vào là bấm nhầm)
// verdict: "real" = đáng tin, "fake" = tin giả, "scam" = lừa đảo
const INV_DATA = [
  { channel: "📘 Facebook • Trang \"Sống Khỏe Mỗi Ngày\"", verdict: "fake",
    text: "Theo [[một nghiên cứu nước ngoài (không nêu nguồn)]], [[uống nước lá X liên tục 3 ngày là khỏi hẳn bệnh dạ dày]]. [[Bác sĩ không muốn bạn biết bí quyết này]] vì sợ mất khách! {{Bài đăng có kèm ảnh một nắm lá xanh.}} [[Chia sẻ ngay cho 10 người thân trước khi bài bị gỡ!]]",
    why: "Nguồn mơ hồ, hứa hẹn chữa khỏi nhanh, đổ lỗi cho bác sĩ và giục chia sẻ gấp là các dấu hiệu quen thuộc của tin giả về sức khỏe. Cách xử lý: không chia sẻ, hỏi bác sĩ hoặc tra cứu trang y tế chính thống." },
  { channel: "💬 Tin nhắn SMS • 0987 xxx 123", verdict: "scam",
    text: "{{Kính gửi quý khách,}} tài khoản ngân hàng của bạn [[sẽ bị khóa sau 30 phút]]. Vui lòng đăng nhập tại [[vcb-xacthuc.top/login]] và [[cung cấp mã OTP vừa gửi]] để xác nhận. {{Trân trọng.}}",
    why: "Giả danh ngân hàng, tạo áp lực thời gian, đường link tên miền lạ và đòi mã OTP. Ngân hàng thật không bao giờ hỏi OTP qua tin nhắn. Không bấm link, gọi hotline in trên thẻ để kiểm tra." },
  { channel: "💙 Zalo • \"Bạn thân\" (ảnh đại diện giống hệt)", verdict: "scam",
    text: "Ê, {{tối nay mình rảnh nè.}} [[Mình đổi tài khoản mới, bạn kết bạn lại giúp mình nhé]]. Mình đang họp nên [[không gọi được]], bạn [[chuyển gấp 2 triệu vào số này]] giúp mình, tối trả!",
    why: "Kẻ lừa đảo giả mạo người quen bằng tài khoản mới, né việc gọi điện để khỏi lộ giọng và nhờ chuyển tiền gấp. Cách xử lý: gọi trực tiếp hoặc hỏi một câu chỉ hai người biết trước khi chuyển tiền." },
  { channel: "🏫 Cổng thông tin chính thức của nhà trường", verdict: "real",
    text: "{{Thông báo lịch kiểm tra cuối kỳ I.}} Lịch chi tiết được đăng tại cổng thông tin chính thức của trường. {{Học sinh xem theo lớp của mình.}} Nhà trường không yêu cầu học sinh cung cấp mật khẩu hay mã OTP qua tin nhắn.",
    why: "Thông tin này đáng tin: có nguồn chính thức, nội dung cụ thể, không giục giã và không đòi thông tin nhạy cảm. Cẩn thận không có nghĩa là nghi ngờ mọi thứ." },
  { channel: "👥 Nhóm chat • tin được chuyển tiếp nhiều lần", verdict: "fake",
    text: "[[KHẨN: Từ mai cả nước nghỉ học 1 tuần]] theo [[nguồn tin nội bộ]], [[chưa có văn bản của Bộ hay nhà trường]]. {{Mọi người nhớ giữ gìn sức khỏe.}} [[Chuyển tiếp cho 10 nhóm để mọi người cùng biết!]]",
    why: "Tin gây hoang mang, dẫn nguồn nội bộ không kiểm chứng được, không có văn bản chính thức và kêu gọi lan truyền. Cách xử lý: chờ thông báo của nhà trường hoặc cơ quan chức năng." }
];

// Tên thành phố (đổi ở đây là cập nhật toàn trang)
const CITY_NAME = "Digineos City";
const CITY_SUB = "Thành phố công dân số";

// Bảng thông báo bến xe: điền ngày sinh (dob) và sở thích (hobby) vào từng người, để trống thì không hiện
const MEMBERS = TRACKS.map((t) => ({ name: t.artist, dob: "", hobby: "" }));

// Thông tin cơ bản hiện ở bến xe buýt (điền thông tin thật vào đây)
const BUS_INFO = [
  "Lớp: ...",
  "Môn: Tin học 12 • Chủ đề 3, Bài 6",
  "Giáo viên hướng dẫn: ..."
];

// Dữ liệu Hoạt động 1 "Bắt tin rơi": ok = true là hành vi NÊN làm (bắt), false là KHÔNG nên làm (né)
// Mỗi ván lấy ngẫu nhiên 10 thẻ nên làm và 10 thẻ không nên làm. Thêm thẻ mới cứ thêm một dòng.
const FALL_DATA = [
  { t: "Kiểm tra nguồn tin trước khi chia sẻ", ok: true, why: "Tin chưa rõ nguồn cần kiểm chứng rồi mới chia sẻ." },
  { t: "Xin phép trước khi đăng ảnh của bạn", ok: true, why: "Ảnh cá nhân thuộc quyền riêng tư của người trong ảnh." },
  { t: "Không bấm vào đường link lạ", ok: true, why: "Link lạ có thể là bẫy lừa đảo hoặc chứa mã độc." },
  { t: "Bình luận lịch sự, tôn trọng người khác", ok: true, why: "Ngôn từ phù hợp tránh gây tổn thương và hiểu lầm." },
  { t: "Báo cáo bài đăng có nội dung bắt nạt", ok: true, why: "Báo cho người có trách nhiệm giúp ngăn bắt nạt lan rộng." },
  { t: "Ghi nguồn khi dùng ảnh của người khác", ok: true, why: "Tôn trọng quyền tác giả là hành vi văn minh trên mạng." },
  { t: "Bật xác thực hai lớp cho tài khoản", ok: true, why: "Thêm một lớp bảo vệ khi mật khẩu bị lộ." },
  { t: "Gọi điện hỏi lại trước khi chuyển tiền", ok: true, why: "Kẻ lừa đảo thường giả danh người quen để xin tiền." },
  { t: "Góp ý nhẹ nhàng, có lập luận", ok: true, why: "Tranh luận văn minh là lắng nghe và nêu lý lẽ." },
  { t: "Hỗ trợ bạn bị bắt nạt trên mạng", ok: true, why: "Không cổ vũ kẻ bắt nạt, hỗ trợ nạn nhân và báo người lớn." },
  { t: "Đặt mật khẩu mạnh, không dùng chung", ok: true, why: "Mật khẩu mạnh và riêng giúp tài khoản an toàn hơn." },
  { t: "Đọc kỹ điều khoản trước khi đồng ý", ok: true, why: "Biết mình chia sẻ dữ liệu gì giúp bảo vệ thông tin cá nhân." },
  { t: "Chia sẻ ngay tin \"KHẨN\" chưa rõ nguồn", ok: false, why: "Tin giật gân chưa kiểm chứng dễ là tin giả." },
  { t: "Đăng ảnh bạn khi chưa hỏi ý kiến", ok: false, why: "Đăng ảnh người khác không xin phép là xâm phạm quyền riêng tư." },
  { t: "Cho bạn mượn mật khẩu tài khoản", ok: false, why: "Mật khẩu là thông tin riêng, không nên chia sẻ với ai." },
  { t: "Chửi lại người bình luận trái ý", ok: false, why: "Công kích cá nhân làm mâu thuẫn tăng thêm." },
  { t: "Chia sẻ clip bắt nạt cho nhiều nhóm", ok: false, why: "Lan truyền nội dung bắt nạt làm nạn nhân tổn thương hơn." },
  { t: "Lấy ảnh trên mạng về dùng, không ghi nguồn", ok: false, why: "Cần tôn trọng quyền tác giả của người tạo ra ảnh." },
  { t: "Bấm vào link \"trúng thưởng\" lạ", ok: false, why: "Link trúng thưởng lạ thường là chiêu lừa đảo." },
  { t: "Gửi mã OTP cho người xưng là ngân hàng", ok: false, why: "Ngân hàng thật không bao giờ hỏi mã OTP qua tin nhắn." },
  { t: "Tạo nick giả để trả đũa người khác", ok: false, why: "Giả mạo danh tính để công kích là hành vi thiếu văn hóa." },
  { t: "Đăng công khai số điện thoại của người khác", ok: false, why: "Công khai thông tin cá nhân của người khác là vi phạm quyền riêng tư." },
  { t: "Tin vì bài đăng có nhiều lượt thích", ok: false, why: "Nhiều lượt thích không có nghĩa là thông tin đúng." },
  { t: "Chuyển tiền vì nick \"bạn thân\" mới nhắn", ok: false, why: "Tài khoản mới nhờ chuyển tiền gấp rất đáng ngờ." }
];
