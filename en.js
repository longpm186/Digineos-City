// ===================== BẢN DỊCH TIẾNG ANH CHO NỘI DUNG CÁC TRANG =====================
(function () {
  // Chữ tĩnh trên trang: [tiếng Việt, tiếng Anh] được ghép tự động (xem STATIC ở cuối file)
  const MCQ = [
    ["What is cyberspace?", "An environment made only of electronic devices.", "An environment connecting information systems and people through computer networks.", "A program used to access the Internet.", "A computer operating system."],
    ["What is a key advantage of communicating in cyberspace?", "Misunderstandings never happen.", "Information is always accurate.", "People can communicate across geographic distance.", "There is no need to care about the receiver."],
    ["When communicating online, which behavior is civilized?", "Using insulting words.", "Respecting different opinions and views.", "Sharing unverified information.", "Posting personal attacks."],
    ["What should you do with information from an unclear source?", "Share it with friends right away.", "Believe it if it has many likes.", "Check the source and verify its accuracy.", "Repost it to many groups."],
    ["Which behavior violates online privacy?", "Sharing study knowledge.", "Posting someone's personal photo without consent.", "Discussing homework with friends.", "Joining study forums."],
    ["Why should you use suitable language online?", "To avoid hurting others and misunderstandings.", "To get many likes.", "To gain many followers.", "To stand out."],
    ["What should you do when you see online bullying?", "Join in and mock.", "Share the bullying content to other groups.", "Don't cheer it on, support the victim and tell a responsible person.", "Make another account to take revenge."],
    ["What matters when using other people's information and images online?", "Anything found on the Internet can be used freely.", "Naming the uploader is always enough.", "Respect privacy and copyright.", "You may edit and repost without caring about the source."],
    ["Which is a sign of uncultured communication online?", "Exchanging ideas politely.", "Respecting differences.", "Using vulgar, insulting language.", "Sharing useful information."],
    ["What is the best way to handle a false post?", "Share it so everyone knows.", "Verify the facts and ask for a correction.", "Insult the poster.", "Create more false information to fight back."],
    ["A friend sends a strange link and asks for your account password. What do you do?", "Give the password to help.", "Open it and enter your details at once.", "Don't give the password, check whether the link is trustworthy.", "Share the link with many people."],
    ["Which action helps build a healthy online environment?", "Spreading unverified rumors.", "Respecting others and sharing positive information responsibly.", "Publishing others' personal information.", "Using social media to attack people who disagree."],
    ["How should you behave in an online discussion?", "Interrupt and reject every other opinion.", "Only accept opinions from people you know.", "Listen, discuss politely and give reasons.", "Use harsh words to defend your view."],
    ["Why shouldn't you share personal information carelessly?", "It can be used for scams or privacy violations.", "Personal information has no value.", "Every website is unsafe.", "Cyberspace doesn't allow sharing information."],
    ["What should you do when you have a conflict on social media?", "Publicly criticize that person.", "Stay calm, talk respectfully and find a solution.", "Call on everyone to attack them.", "Spread that person's private information."]
  ];
  const TF = [
    ["Communication in cyberspace has become an essential part of modern life. Online platforms support study, work and social connection effectively and offer many tools. However, cyberspace also has limits. Consider these statements:", "Online communication widens social networks and connects people with shared interests.", "Tools such as video conferencing save time and cost, especially at work.", "Online communication cannot completely replace face-to-face communication in every situation.", "Online communication always guarantees security and privacy is never violated."],
    ["An account called \"Straight Talk\" posts a screenshot of a private chat (phone number partly blurred, but avatar and full name kept) accusing a younger student of cheating in an online contest. It is shared thousands of times, and many fake accounts threaten and insult the student's family. When warned, the owner says: \"I only report the truth for fairness; the insults are other people's own doing.\"", "Blurring part of the phone number while keeping the name and avatar is completely enough to protect the person's privacy and dignity.", "The claim that insults are \"others' own doing\" shows the poster doesn't fully understand crowd effects and the responsibility for starting a wave of attacks.", "Because the post fights cheating, publishing the private chat does not break humane online conduct.", "Anonymity makes a whistleblower safer and automatically makes the information more reliable."],
    ["In online communication today:", "Fake accounts only affect network security and don't reduce trust in social communication.", "Today's many emojis have completely replaced non-verbal cues of face-to-face talk.", "With online tools, users' data and privacy can still be leaked, edited or spread beyond control.", "Missing non-verbal cues (face, eyes, gestures, tone) in online text raises the risk of misunderstanding the sender's attitude or intent."],
    ["An's aunt shares in the family chat a post from an unknown page: \"Drink leaf X for 3 days to cure stomach disease\". People praise it and ask how, and An wants to advise everyone to check it first.", "To avoid upsetting the aunt, An should stay silent or react with a heart even if it may be harmful.", "An should calmly and politely suggest asking a doctor or checking official medical sites before trying it.", "Verifying before believing and sharing is especially important for family health and safety.", "Even in a private family group, sharing unverified information is still irresponsible in cyberspace."]
  ];
  // Hồ sơ Hoạt động 4: theo tên kênh trong data.js (xếp đúng thứ tự)
  const INV = [
    ["📘 Facebook • Page \"Healthy Living Daily\"", "According to [[a foreign study (source not named)]], [[drinking leaf X for 3 days completely cures stomach disease]]. [[Doctors don't want you to know this secret]] for fear of losing patients! {{The post has a photo of some green leaves.}} [[Share with 10 relatives before it gets removed!]]", "Vague source, promise of a fast cure, blaming doctors and urging quick sharing are typical signs of fake health news. Don't share; ask a doctor or check official medical sites."],
    ["💬 SMS • 0987 xxx 123", "{{Dear customer,}} your bank account [[will be locked in 30 minutes]]. Please log in at [[vcb-xacthuc.top/login]] and [[provide the OTP just sent]] to confirm. {{Regards.}}", "Fake bank, time pressure, strange domain and asking for OTP. Real banks never ask for OTP by message. Don't click; call the hotline on your card."],
    ["💙 Zalo • \"Best friend\" (identical avatar)", "Hey, {{I'm free tonight.}} [[I switched to a new account, please add me again]]. I'm in a meeting so [[I can't take calls]], please [[urgently send 2 million to this number]], I'll pay back tonight!", "A scammer imitates a friend with a new account, avoids calls and asks for urgent money. Call directly or ask something only you two know before sending money."],
    ["🏫 Official school portal", "{{End-of-term exam schedule notice.}} The detailed schedule is on the school's official portal. {{Students check by class.}} The school does not ask students for passwords or OTP codes by message.", "Trustworthy: official source, specific content, no pressure and no request for sensitive data. Being careful doesn't mean doubting everything."],
    ["👥 Group chat • forwarded many times", "[[URGENT: Schools nationwide close for 1 week from tomorrow]] according to [[inside sources]], [[no document from the Ministry or school yet]]. {{Everyone take care of your health.}} [[Forward to 10 groups so everyone knows!]]", "Alarming news, unverifiable inside source, no official document and a call to spread it. Wait for an official notice from the school or authorities."]
  ];
  // Chữ tĩnh trong index.html, theo đúng thứ tự STATIC_VI
  const STATIC_EN = ["Digineos City — Grade 12 Informatics (Topic 3, Lesson 6)", "Dark", "Café", "AI music gallery", "AI Music by Our 6 Members", "Pick a song from the playlist on the right to listen, or open the original on Suno.", "Open on Suno ↗", "Up next", "6 songs • Group 3", "Library", "Topic 3: Ethics, law and culture in the digital environment", "Lesson 6: Communication and Conduct in Cyberspace", "Key points from the Grade 12 Informatics textbook (Connecting Knowledge).", "1. Communication in cyberspace", "Concept:", "An environment created by computer networks (the largest is the Internet), supporting communication through social networks, email, forums, video calls...", "Advantages:", "Convenient anytime and anywhere, saves time and money, widens social connections, many tools.", "Disadvantages:", "No non-verbal cues (face, tone) so misunderstandings are easy; risk of personal data leaks and fake accounts.", "2. Humane conduct in cyberspace", "Respect:", "Don't spread others' private information without permission; don't mock or insult different views.", "Politeness & care:", "Use proper language; verify information before sharing to avoid spreading fake news.", "Empathy & support:", "Put yourself in others' shoes, be ready to help and never join online bullying.", "Activity 1: Mini Game", "Activity 2: Quiz", "Activity 3: True / False", "Activity 4", "Review the theory", "Activity 1: Mini Game • Catch the News", "Tech Tower", "Activity 2: 15 Multiple-Choice Questions (Lesson 6)", "Quick picker (15 questions)", "Not done", "Done", "Viewing", "Submit & see score", "Shuffle questions", "↺ Try again", "Activity 3: True / False Situations (Lesson 6)", "Quick picker (4 questions)", "Fact-Check Newsroom", "Activity 4: Fake News & Scam Investigation Room", "Grade 12 Informatics Group Project • Topic 3 — Lesson 6: Communication and conduct in cyberspace", "Light", "Tiếng Việt"];
  const STATIC_VI = ["Digineos City — Góc Học Tập Tin Học 12 (Chủ Đề 3 & Bài 6)", "Tối", "Quán cà phê", "Phòng trưng bày âm nhạc", "Sản Phẩm Âm Nhạc AI Của 6 Thành Viên", "Chọn một ca khúc trong danh sách phát bên phải để nghe trực tiếp hoặc mở bản gốc trên Suno.", "Mở trên Suno ↗", "Tiếp theo", "6 bài hát • Nhóm 3", "Thư viện", "Chủ đề 3: Đạo đức, pháp luật và văn hóa trong môi trường số", "Bài 6: Giao Tiếp Và Ứng Xử Trong Không Gian Mạng", "Tóm tắt nội dung trọng tâm sách giáo khoa Tin học 12 (Kết nối tri thức).", "1. Giao tiếp trong không gian mạng", "Khái niệm:", "Là môi trường được tạo ra nhờ các mạng máy tính (lớn nhất là Internet), hỗ trợ giao tiếp qua mạng xã hội, thư điện tử, diễn đàn, gọi video...", "Ưu điểm:", "Thuận tiện mọi lúc mọi nơi, tiết kiệm thời gian và chi phí, mở rộng kết nối xã hội, đa dạng công cụ.", "Nhược điểm:", "Thiếu tín hiệu phi ngôn ngữ (nét mặt, giọng điệu) nên dễ hiểu lầm; tiềm ẩn rủi ro lộ thông tin cá nhân và tài khoản giả mạo.", "2. Ứng xử nhân văn trong không gian mạng", "Tôn trọng:", "Không phát tán thông tin riêng tư của người khác khi chưa được phép; không châm chọc, xúc phạm quan điểm khác biệt.", "Lịch sự & Cẩn trọng:", "Dùng ngôn từ đúng mực; kiểm chứng thông tin chính xác trước khi chia sẻ để tránh lan truyền tin giả.", "Thấu hiểu & Hỗ trợ:", "Đặt mình vào hoàn cảnh người khác, sẵn sàng giúp đỡ và không tiếp tay cho hành vi bắt nạt trực tuyến.", "Hoạt động 1: Mini Game", "Hoạt động 2: Trắc nghiệm", "Hoạt động 3: Đúng / Sai", "Hoạt động 4", "Xem lại Lý thuyết", "Hoạt động 1: Mini Game • Bắt tin rơi", "Tòa nhà công nghệ", "Hoạt động 2: Bộ 15 Câu Trắc Nghiệm Bài 6", "Bảng chọn nhanh (15 câu)", "Chưa làm", "Đã làm", "Đang xem", "Nộp bài & Xem điểm", "Đảo câu hỏi", "↺ Làm lại", "Hoạt động 3: Bài Tập Tình Huống Đúng / Sai (Bài 6)", "Bảng chọn nhanh (4 câu)", "Tòa soạn kiểm chứng", "Hoạt động 4: Phòng điều tra tin giả & lừa đảo", "Dự án Nhóm Tin Học 12 • Chủ đề 3 — Bài 6: Giao tiếp và ứng xử trong không gian mạng", "Sáng", "Tiếng Việt"];

  const map = new Map();
  const add = (vi, en) => { if (vi && en) map.set(vi.trim(), en.trim()); };
  STATIC_VI.forEach((v, i) => i !== 48 && add(v, STATIC_EN[i]));
  MCQ_DATA.forEach((d, i) => { add(d.q, MCQ[i][0]); d.o.forEach((o, k) => add(o, MCQ[i][k + 1])); });
  TF_DATA.forEach((d, i) => { add(d.stem, TF[i][0]); d.items.forEach((it, k) => add(it.s, TF[i][k + 1])); });
  const split = (s) => s.split(/\[\[|\]\]|\{\{|\}\}/);
  INV_DATA.forEach((c, i) => {
    add(c.channel, INV[i][0]); add(c.why, INV[i][2]);
    const vi = split(c.text), en = split(INV[i][1]);
    vi.forEach((p, k) => add(p, en[k]));
  });
  [["Xét các nhận định sau về giao tiếp trong không gian mạng:", "Consider these statements about communication in cyberspace:"], ["Đúng", "True"], ["Sai", "False"], ["✔ Chính xác!", "✔ Correct!"], ["✔ Chính xác", "✔ Correct"],
   ["Đáng tin", "Trustworthy"], ["Tin giả", "Fake news"], ["Lừa đảo", "Scam"], ["Xem kết quả", "See results"], ["Hồ sơ tiếp theo →", "Next case →"], ["↺ Điều tra lại", "↺ Investigate again"],
   ["Bước 1: đánh dấu chỗ đáng ngờ • Bước 2: kết luận", "Step 1: mark suspicious parts • Step 2: decide"], ["Chạm vào cụm từ bạn thấy đáng ngờ (chạm lần nữa để bỏ chọn). Hồ sơ nào cũng có thể không có dấu hiệu nào!", "Tap phrases that look suspicious (tap again to unmark). A case may have no red flag at all!"],
   ["Không phát được file offline. Hãy kiểm tra tên file trong thư mục music/ hoặc bấm \"Mở trên Suno ↗\".", "Can't play the offline file. Check the file name in music/ or press \"Open on Suno ↗\"."],
   ["Chưa tìm thấy file âm thanh trong thư mục music/. Bạn có thể nghe bản gốc bằng nút \"Mở trên Suno ↗\".", "Audio file not found in music/. Listen to the original with \"Open on Suno ↗\"."],
   ["Chưa tìm thấy file offline tương ứng trong thư mục music/. Bạn có thể bấm \"Mở trên Suno ↗\" để nghe bản gốc.", "Offline file not found in music/. Press \"Open on Suno ↗\" to hear the original."]].forEach(([v, e]) => add(v, e));
  ["cm1", "cm2", "cm3", "cm4", "cm5"].forEach((k) => add(I18N.vi[k], I18N.en[k]));
  const V = { "Đáng tin": "Trustworthy", "Tin giả": "Fake news", "Lừa đảo": "Scam", "Đúng": "True", "Sai": "False", "câu": "questions", "ý": "statements" };
  const RULES = [
    [/^Câu (\d+)$/, "Question $1"], [/^Đã làm: (\d+)\/(\d+) câu$/, "Answered: $1/$2"],
    [/^Bạn còn (\d+) câu chưa làm xong\..*$/, "$1 questions are unfinished. Press submit again to send anyway (blank = wrong)."],
    [/^✘ (?:Bạn chưa chọn\.|Chưa đúng\.) Đáp án đúng: (\w)$/, "✘ Wrong. Correct answer: $1"],
    [/^✘ (?:Chưa chọn\. )?Đáp án đúng: (Đúng|Sai)$/, (m, a) => "✘ Correct answer: " + V[a]],
    [/^Đúng (\d+)\/(\d+) ý$/, "$1/$2 correct"], [/^([\d.]+) \/ 10 điểm$/, "$1 / 10 points"], [/^Điểm: (.+)\/10$/, "Score: $1/10"],
    [/^Bạn làm đúng (\d+)\/(\d+) (câu|ý)$/, (m, a, b, u) => "You got " + a + "/" + b + " " + V[u] + " right"],
    [/^(🔎 )?Hồ sơ (\d+)\/(\d+)$/, "$1Case $2/$3"], [/^(✔ Kết luận chính xác|✘ Chưa đúng): đây là “(.+)”\.$/, (m, h, x) => (h[0] === "✔" ? "✔ Correct" : "✘ Not quite") + ": this is “" + (V[x] || x) + "”."],
    [/^Bạn tìm đúng (\d+)\/(\d+) dấu hiệu(?:, bấm nhầm (\d+) chỗ)?\.?$/, (m, a, b, w) => "You found " + a + "/" + b + " red flags" + (w ? ", " + w + " wrong taps" : "") + "."],
    [/^Kết luận đúng (\d+)\/(\d+) hồ sơ • Phát hiện đúng (\d+)\/(\d+) dấu hiệu$/, "Correct verdicts $1/$2 • Red flags found $3/$4"], [/^Tác giả: (.+)$/, "Author: $1"], [/^Thực hiện bởi Nhóm 3: (.+)$/, "Made by Group 3: $1"]
  ];
  function translate(s) {
    const k = s.trim(); if (!k) return null;
    const pre = (k.match(/^[a-d]\) /) || [""])[0], core = k.slice(pre.length);
    if (map.has(core)) return pre + map.get(core);
    for (const [re, to] of RULES) if (re.test(core)) return pre + core.replace(re, to);
    return null;
  }
  function node(n) {
    if (LANG !== "en") { if (n._en !== undefined && n.nodeValue === n._en) n.nodeValue = n._vi; return; }
    if (n.nodeValue === n._en) return;
    const out = translate(n.nodeValue);
    if (out !== null) { n._vi = n.nodeValue; n._en = n.nodeValue.replace(n.nodeValue.trim(), () => out); n.nodeValue = n._en; }
  }
  function walk(root) {
    if (root.nodeType === 3) return node(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: (n) => (/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT) });
    let n; while ((n = w.nextNode())) node(n);
  }
  new MutationObserver((list) => {
    if (LANG !== "en") return;
    list.forEach((m) => (m.type === "characterData" ? node(m.target) : m.addedNodes.forEach(walk)));
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  onLang(() => walk(document.body));
})();
