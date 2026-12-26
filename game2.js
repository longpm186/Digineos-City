// ===================== HOẠT ĐỘNG 1 (máy 2): QUẢN TRỊ VIÊN 60 GIÂY =====================
Object.assign(I18N.vi, { a_name: "Quản trị viên 60 giây", a_rule: "Bạn là quản trị viên nhóm chat của lớp. Với mỗi tin nhắn hãy chọn: Giữ lại, Nhắc nhở, hoặc Xóa và báo cáo. Xử lý sai làm không khí nhóm tụt xuống.", a_keys: "Phím 1, 2, 3 để chọn • P để tạm dừng", a0: "Giữ lại", a1: "Nhắc nhở", a2: "Xóa và báo cáo", a_time: "Thời gian", a_mood: "Không khí nhóm", a_done: "Đã xử lý", a_ok: "Đúng! ", a_no: "Nên chọn" });
Object.assign(I18N.en, { a_name: "60-Second Admin", a_rule: "You are the admin of your class group chat. For each message choose: Keep, Warn, or Delete and report. Wrong calls lower the group mood.", a_keys: "Keys 1, 2, 3 to choose • P to pause", a0: "Keep", a1: "Warn", a2: "Delete & report", a_time: "Time", a_mood: "Group mood", a_done: "Handled", a_ok: "Correct! ", a_no: "Better" });
(function () {
  // [tiếng Việt, tiếng Anh, đáp án 0 giữ / 1 nhắc / 2 xóa, lý do Việt, lý do Anh]
  const M = [
    ["Mai kiểm tra 15 phút môn Tin, các bạn nhớ ôn Bài 6 nhé!", "Informatics quiz tomorrow, remember to review Lesson 6!", 0, "Thông tin học tập hữu ích.", "Useful study information."],
    ["Mình nghĩ cách làm câu 3 khác, vì đề hỏi về quyền riêng tư.", "I'd solve question 3 differently, it asks about privacy.", 0, "Góp ý lịch sự, có lý lẽ.", "Polite, reasoned feedback."],
    ["Chúc mừng sinh nhật Lan nha!", "Happy birthday, Lan!", 0, "Lời chúc thân thiện.", "A friendly wish."],
    ["Ai cho mình xin đề cương ôn tập với, mình cảm ơn!", "Could someone share the review notes? Thanks!", 0, "Nhờ giúp đỡ lịch sự.", "A polite request."],
    ["Theo trang của trường thì thứ Hai nghỉ tiết cuối, các bạn vào xem nhé.", "The school page says no last period on Monday, check it.", 0, "Có nguồn chính thức để kiểm tra.", "Has an official source to check."],
    ["Bài thuyết trình của nhóm bạn hay đấy, slide 4 nên chữ to hơn.", "Great presentation; slide 4 could use bigger text.", 0, "Nhận xét mang tính xây dựng.", "Constructive feedback."],
    ["Ảnh này mình chụp, ai dùng thì ghi nguồn giúp nhé.", "I took this photo, please credit me if you use it.", 0, "Tôn trọng quyền tác giả.", "Respects copyright."],
    ["Trời ơi làm sai có thế cũng sai, ngốc thật.", "Wow, you got even that wrong. So dumb.", 1, "Chê bai nặng lời, cần nhắc nhở.", "Insulting words: give a warning."],
    ["SPAM SPAM SPAM SPAM SPAM!!!", "SPAM SPAM SPAM SPAM SPAM!!!", 1, "Gửi tin rác làm trôi nội dung.", "Spamming buries real messages."],
    ["Ý kiến đó dở tệ, khỏi cần bàn.", "That idea is garbage, no need to discuss.", 1, "Phủ nhận thiếu tôn trọng.", "Disrespectful dismissal."],
    ["Nghe nói đề thi bị lộ đó, không biết thật không, cứ truyền đi.", "I heard the exam leaked, not sure, pass it on.", 1, "Tin chưa kiểm chứng, nhắc bạn xác minh trước.", "Unverified: ask them to check first."],
    ["Thằng lùn lớp mình hôm nay đi trễ kìa haha.", "The shorty in our class was late again haha.", 1, "Đùa về ngoại hình dễ gây tổn thương.", "Jokes about looks can hurt."],
    ["Bình chọn giúp mình đi, không bình chọn là nghỉ chơi!", "Vote for me or we're not friends!", 1, "Ép buộc người khác, cần nhắc nhẹ.", "Pressuring others: warn gently."],
    ["Bấm link này nhận ngay điện thoại miễn phí: qua-tang-2026.top", "Click for a free phone: qua-tang-2026.top", 2, "Đường link lừa đảo.", "A scam link."],
    ["Số điện thoại và địa chỉ nhà của Hùng đây, ai ghét thì gọi.", "Here's Hung's phone and address, call if you hate him.", 2, "Lộ thông tin cá nhân và kích động quấy rối.", "Doxxing and inciting harassment."],
    ["Cả lớp đừng chơi với nó nữa, vào bình luận chửi nó đi!", "Everyone stop talking to them and go insult them!", 2, "Bắt nạt và kêu gọi công kích.", "Bullying and calling for attacks."],
    ["Gửi mình mã OTP vừa về máy bạn với, gấp lắm!", "Send me the OTP you just got, urgent!", 2, "Dấu hiệu chiếm tài khoản.", "Sign of account theft."],
    ["Đây là ảnh chụp lén bạn Vy ngủ gật, share cho vui.", "Secret photo of Vy dozing off, share for fun.", 2, "Xâm phạm quyền riêng tư.", "Violates privacy."],
    ["Uống nước lá X là khỏi mọi bệnh, chuyển ngay cho người thân!", "Leaf X cures everything, forward to family now!", 2, "Tin giả về sức khỏe, có thể gây hại.", "Harmful fake health news."],
    ["Đăng nhập lại tại zalo-xacminh.xyz để khỏi bị khóa nick.", "Log in at zalo-xacminh.xyz or your account is locked.", 2, "Trang giả mạo lấy mật khẩu.", "Phishing page stealing passwords."]
  ];
  const app = document.getElementById("fall-app"), page = document.getElementById("page-act1");
  const tabs = document.createElement("div"); tabs.className = "game-tabs";
  const root = document.createElement("div"); root.className = "admin-app"; root.hidden = true;
  app.before(tabs); app.after(root);
  let st = null, timer = 0, which = 1;
  const L = () => (LANG === "en" ? 1 : 0);

  function drawTabs() {
    tabs.innerHTML = [[1, t("g_title")], [2, t("a_name")]].map(([n, name]) => '<button type="button" data-game="' + n + '" class="' + (n === which ? "on" : "") + '"><small>MÁY ' .replace("MÁY", LANG === "en" ? "MACHINE" : "MÁY") + n + "</small>" + name + "</button>").join("");
  }
  function menu() {
    st = null; clearInterval(timer);
    root.innerHTML = '<div class="fall-menu"><h3>' + t("a_name") + "</h3><p>" + t("a_rule") + '</p><p class="fall-keys">' + t("a_keys") + '</p><button type="button" class="btn btn-submit" data-a="start">' + t("g_start") + "</button></div>";
  }
  function start() {
    st = { q: shuffled(M), i: 0, mood: 100, time: 60, done: 0, ok: 0, wrong: [], paused: false, note: "", good: true };
    clearInterval(timer);
    timer = setInterval(() => {
      if (!st) return;
      if (!page.classList.contains("active") || root.hidden) return menu();   // rời trang: hủy ván
      if (!st.paused && --st.time <= 0) return finish();
      if (!st.paused) head();
    }, 1000);
    draw();
  }
  function head() {
    const h = root.querySelector("#ad-time"); if (!h) return;
    h.textContent = t("a_time") + ": " + st.time + "s";
    root.querySelector("#ad-done").textContent = t("a_done") + ": " + st.done;
  }
  function draw() {
    const m = st.q[st.i];
    root.innerHTML = '<div class="fall-hud"><span id="ad-time"></span><span id="ad-done"></span><span class="fall-btns"><button type="button" data-a="pause">' + t("g_pause") + "</button></span></div>" +
      '<div class="ad-moodlbl">' + t("a_mood") + ": " + st.mood + '%</div><div class="ad-mood"><i style="width:' + st.mood + "%;background:" + (st.mood > 60 ? "#22c55e" : st.mood > 30 ? "#f59e0b" : "#ef4444") + '"></i></div>' +
      '<div class="ad-chat"><div class="ad-msg">' + esc(m[L()]) + '</div><div class="ad-note ' + (st.good ? "ok" : "no") + '">' + esc(st.note) + "</div>" +
      '<div class="fall-pause" id="ad-po" hidden><h3>' + t("g_ptitle") + '</h3><button type="button" class="btn btn-submit" data-a="resume">' + t("g_resume") + '</button><button type="button" class="btn btn-reset" data-a="quit">' + t("g_quit") + "</button></div></div>" +
      '<div class="ad-acts">' + [0, 1, 2].map((k) => '<button type="button" class="ad-b b' + k + '" data-pick="' + k + '"><kbd>' + (k + 1) + "</kbd>" + t("a" + k) + "</button>").join("") + "</div>";
    head();
  }
  function pick(k) {
    if (!st || st.paused) return;
    const m = st.q[st.i], right = k === m[2], why = m[3 + L()];
    st.done++;
    if (right) { st.ok++; st.mood = Math.min(100, st.mood + 4); st.note = t("a_ok") + why; }
    else {
      st.mood = Math.max(0, st.mood - (Math.abs(k - m[2]) === 2 ? 25 : 15));
      st.note = t("a_no") + ": " + t("a" + m[2]) + ". " + why;
      st.wrong.push("“" + m[L()] + "” → " + t("a" + m[2]) + ". " + why);
    }
    st.good = right; window.sfx && sfx(right ? "good" : "bad");
    if (++st.i >= st.q.length || st.mood <= 0) return finish();
    draw();
  }
  function pause(p) { if (!st) return; st.paused = p; const o = root.querySelector("#ad-po"); if (o) o.hidden = !p; }
  function finish() {
    clearInterval(timer);
    const s = st; st = null;
    const ratio = s.done ? (s.ok / s.done) * Math.min(1, s.done / 12) : 0;   // cần xử lý ít nhất 12 tin để đạt điểm tối đa
    if (window.markDone && s.done) markDone("act1");
    root.innerHTML = '<div class="fall-end"><div class="result-box"><div class="result-score">' + fmt(ratio * 10) + " / 10 " + t("g_pts") + '</div><div class="result-detail">' + t("g_right") + " " + s.ok + "/" + s.done + " • " + t("a_mood") + ": " + s.mood + '%</div><div class="result-comment">' + comment(ratio) + "</div></div>" +
      (s.wrong.length ? '<ul class="fall-list">' + s.wrong.slice(0, 6).map((w) => "<li>✘ " + esc(w) + "</li>").join("") + "</ul>" : "") + '<button type="button" class="btn btn-submit" data-a="start">' + t("g_again") + "</button></div>";
  }
  tabs.addEventListener("click", (e) => {
    const b = e.target.closest("[data-game]"); if (!b) return;
    which = +b.dataset.game; app.hidden = which !== 1; root.hidden = which !== 2; menu(); drawTabs();
  });
  root.addEventListener("click", (e) => {
    const p = e.target.closest("[data-pick]"), a = e.target.closest("[data-a]");
    if (p) return pick(+p.dataset.pick);
    if (!a) return;
    ({ start, pause: () => pause(true), resume: () => pause(false), quit: menu })[a.dataset.a]();
  });
  document.addEventListener("keydown", (e) => {
    if (!st || root.hidden || !page.classList.contains("active") || e.repeat) return;
    if (e.key === "1" || e.key === "2" || e.key === "3") pick(+e.key - 1);
    else if (e.key === "p" || e.key === "P" || e.key === "Escape") pause(!st.paused);
  });
  window.addEventListener("blur", () => pause(true));
  document.addEventListener("visibilitychange", () => document.hidden && pause(true));
  onLang(() => { drawTabs(); if (!st) menu(); else draw(); });
  drawTabs(); menu();
})();
