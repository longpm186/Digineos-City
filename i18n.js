// ===================== NGÔN NGỮ (Tiếng Việt / English) =====================
const I18N = {
  vi: {
    city_sub: "Thành phố công dân số", places: "Địa điểm đi ▾", settings: "Cài đặt", theme: "Giao diện:", light: "Sáng", dark: "Tối", lang: "Ngôn ngữ:", close: "Đóng",
    back_long: "← Quay lại thành phố", back_short: "← Thành phố", key: "↑ hoặc Enter", hint: "← → hoặc bấm vào phố để đi • đến một nơi, nút sẽ sáng lên",
    p_bus: "Bến xe buýt", p_cafe: "Quán cà phê", p_lib: "Thư viện", p_play: "Game Center", p_tech: "Tòa nhà công nghệ", p_news: "Tòa soạn kiểm chứng", m_bus: "Bảng thông báo",
    b_bus: "Xem bảng thông báo", b_cafe: "Vào quán cà phê", b_lib: "Vào Thư viện", b_play: "Vào Game Center", b_tech: "Vào tòa nhà", b_news: "Vào tòa soạn",
    c_act2: "Trắc nghiệm", c_act3: "Đúng / Sai", choose: "Chọn một cửa để vào",
    days: ["Chủ nhật", "Thứ hai", "Thứ ba", "Thứ tư", "Thứ năm", "Thứ sáu", "Thứ bảy"],
    n_head: "THÔNG BÁO", n_title: "{n} công dân số vừa đăng ký cư trú tại {c}", n_lede: "Ủy ban Thành phố trân trọng giới thiệu các công dân mới của Nhóm 3. Mời bà con nhớ mặt, nhớ tên:",
    n_citizen: "Công dân số", n_born: "Sinh ngày", n_hobby: "Sở thích", n_bus: "Lịch xe buýt", n_route: "Tuyến", n_next: "chuyến kế tiếp: {m} phút nữa", n_every: "10 phút một chuyến",
    n_tip: "Nhắn nhủ hôm nay", n_foot: "Ban Quản lý {c} • Thông báo có giá trị đến khi có thông báo mới",
    g_title: "Bắt tin rơi", g_rule: "Các thẻ hành vi rơi từ trên xuống. Bắt thẻ nên làm, né thẻ không nên làm. Bắt nhầm thẻ không nên làm sẽ mất 1 mạng (bạn có 3 mạng).",
    g_keys: "← → hoặc A D để di chuyển • P hoặc Esc để tạm dừng • trên điện thoại: kéo ngón tay", g_start: "Bắt đầu", g_pause: "Tạm dừng", g_resume: "Tiếp tục", g_quit: "Thoát", g_full: "Toàn màn hình", g_exitfull: "Thu nhỏ",
    g_score: "Điểm", g_card: "Thẻ", g_ptitle: "Đã tạm dừng", g_pts: "điểm", g_right: "Quyết định đúng", g_game: "Điểm game", g_best: "Combo cao nhất", g_dead: "Hết mạng rồi! ", g_again: "Chơi lại",
    g_missed: "Bạn bỏ lỡ", g_wrong: "Bạn bắt nhầm", g_toast_miss: "Bỏ lỡ một hành vi tốt: ",
    cm5: "Tuyệt đối! Đúng hết luôn — bạn xứng đáng là công dân số gương mẫu của không gian mạng!", cm4: "Quá đỉnh! Chỉ lệch vài chút xíu thôi, xem lại mấy câu đỏ là max điểm liền.",
    cm3: "Khá ổn rồi đó! Xem lại các câu sai rồi thử lại, điểm sẽ bay lên nhanh thôi.", cm2: "Hơi chênh vênh một chút! Đọc lại lý thuyết Bài 6 rồi bấm Làm lại nhé.", cm1: "Đừng buồn nha, ai cũng có lần đầu! Ôn lại Bài 6 rồi quay lại chinh phục nhé."
  },
  en: {
    city_sub: "The digital citizen city", places: "Places ▾", settings: "Settings", theme: "Theme:", light: "Light", dark: "Dark", lang: "Language:", close: "Close",
    back_long: "← Back to the city", back_short: "← City", key: "↑ or Enter", hint: "← → or tap the street to walk • reach a place and its button lights up",
    p_bus: "Bus Stop", p_cafe: "Café", p_lib: "Library", p_play: "Game Center", p_tech: "Tech Tower", p_news: "Fact-Check Newsroom", m_bus: "Notice board",
    b_bus: "Read the notice board", b_cafe: "Enter the café", b_lib: "Enter the library", b_play: "Enter Game Center", b_tech: "Enter the tower", b_news: "Enter the newsroom",
    c_act2: "Quiz", c_act3: "True / False", choose: "Choose a door",
    days: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    n_head: "NOTICE", n_title: "{n} new digital citizens have registered in {c}", n_lede: "The City Council is pleased to introduce the new citizens of Group 3. Please remember their faces and names:",
    n_citizen: "Citizen no.", n_born: "Born", n_hobby: "Hobby", n_bus: "Bus timetable", n_route: "Route", n_next: "next bus in {m} min", n_every: "every 10 minutes",
    n_tip: "Today's message", n_foot: "{c} City Office • Valid until a new notice is posted",
    g_title: "Catch the News", g_rule: "Behavior cards fall from the sky. Catch the good habits and dodge the bad ones. Catching a bad habit costs 1 life (you have 3).",
    g_keys: "← → or A D to move • P or Esc to pause • on phones: drag your finger", g_start: "Start", g_pause: "Pause", g_resume: "Resume", g_quit: "Quit", g_full: "Fullscreen", g_exitfull: "Exit fullscreen",
    g_score: "Score", g_card: "Card", g_ptitle: "Paused", g_pts: "points", g_right: "Correct choices", g_game: "Game score", g_best: "Best combo", g_dead: "Out of lives! ", g_again: "Play again",
    g_missed: "You missed", g_wrong: "You caught the wrong one", g_toast_miss: "Missed a good habit: ",
    cm5: "Perfect! You are a model digital citizen of cyberspace!", cm4: "Awesome! Just a tiny slip. Review the red ones for a perfect score.",
    cm3: "Pretty good! Check the wrong answers and try again, your score will jump.", cm2: "A bit shaky! Re-read Lesson 6 and press Try again.", cm1: "Don't be sad, everyone starts somewhere! Review Lesson 6 and come back stronger."
  }
};
// Bản dịch tiếng Anh của các thẻ minigame (cùng thứ tự với FALL_DATA trong data.js): [nội dung, lý do]
const FALL_EN = [
  ["Check the source before sharing", "Unverified news must be checked before you share it."], ["Ask permission before posting a friend's photo", "A personal photo belongs to the person in it."],
  ["Don't click strange links", "Strange links may be scams or carry malware."], ["Comment politely and respectfully", "Suitable words avoid hurt and misunderstanding."],
  ["Report posts that bully others", "Telling a responsible person helps stop bullying."], ["Credit the source when using someone's photo", "Respecting copyright is civilized online behavior."],
  ["Turn on two-step verification", "It adds a layer of protection if a password leaks."], ["Call back before sending money", "Scammers often pretend to be people you know."],
  ["Give gentle, reasoned feedback", "Civil debate means listening and giving reasons."], ["Support a friend who is being bullied online", "Don't cheer on bullies: support the victim and tell an adult."],
  ["Use a strong, unique password", "A strong, separate password keeps accounts safe."], ["Read the terms before you agree", "Knowing what data you share protects your privacy."],
  ["Share an \"URGENT\" post with no source", "Sensational unverified posts are often fake."], ["Post a friend's photo without asking", "Posting others' photos without permission breaks their privacy."],
  ["Lend a friend your password", "A password is private, don't share it with anyone."], ["Shout back at someone who disagrees", "Personal attacks only make conflicts worse."],
  ["Forward a bullying video to many groups", "Spreading bullying content hurts the victim even more."], ["Use an online photo without crediting it", "You must respect the creator's copyright."],
  ["Click a strange \"you won a prize\" link", "Strange prize links are usually scams."], ["Send an OTP code to a fake bank caller", "Real banks never ask for an OTP by message."],
  ["Create a fake account to get revenge", "Faking an identity to attack someone is uncivilized."], ["Post someone's phone number publicly", "Making others' personal data public violates their privacy."],
  ["Trust a post because it has many likes", "Many likes do not mean the information is true."], ["Send money because a new \"best friend\" account asked", "A new account asking for urgent money is suspicious."]
];
const ft = (d) => (LANG === "en" && FALL_EN[FALL_DATA.indexOf(d)]) || [d.t, d.why];

let LANG = "vi";
try { LANG = localStorage.getItem("lang") === "en" ? "en" : "vi"; } catch (e) { /* bỏ qua */ }
const t = (k, v) => { let s = (I18N[LANG] && I18N[LANG][k]) || I18N.vi[k] || k; if (v && typeof s === "string") for (const x in v) s = s.replace("{" + x + "}", v[x]); return s; };
const LANG_HOOKS = [];
const onLang = (f) => LANG_HOOKS.push(f);
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = t(n.dataset.i18n)));
  LANG_HOOKS.forEach((f) => f());
}
function setLang(l) { LANG = l === "en" ? "en" : "vi"; try { localStorage.setItem("lang", LANG); } catch (e) { /* bỏ qua */ } applyLang(); }
Object.assign(I18N.vi, { l_title: "THANG MÁY • Tòa công nghệ", l_2: "Phòng phân tích tình huống", l_2s: "Đúng / Sai • 4 tình huống", l_1: "Phòng khảo thí", l_1s: "Trắc nghiệm • 15 câu", l_g: "Sảnh • bạn đang ở đây", l_exit: "Sảnh • ra thành phố", l_here: "bạn đang ở đây", l_btn: "Thang máy", l_out: "Rời tòa nhà", l_pick: "Chọn tầng (hoặc bấm phím 1, 2, G)" });
Object.assign(I18N.en, { l_title: "ELEVATOR • Tech Tower", l_2: "Case Analysis Room", l_2s: "True / False • 4 cases", l_1: "Exam Room", l_1s: "Quiz • 15 questions", l_g: "Lobby • you are here", l_exit: "Lobby • exit to the city", l_here: "you are here", l_btn: "Elevator", l_out: "Leave the building", l_pick: "Choose a floor (or press 1, 2, G)" });
