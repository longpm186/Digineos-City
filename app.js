// ===================== ĐIỀU HƯỚNG SPA & GIAO DIỆN SÁNG/TỐI =====================
const mobileDrawer = document.getElementById("mobileDrawer");
const menuToggle = document.getElementById("menuToggle");
let currentPageId = "home";

function setMobileMenu(open) {
  mobileDrawer.classList.toggle("open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "✕" : "☰";
}

menuToggle.addEventListener("click", () => {
  setMobileMenu(!mobileDrawer.classList.contains("open"));
});

// Kho lưu trữ an toàn: nếu trình duyệt chặn localStorage/sessionStorage thì bỏ qua, web vẫn chạy bình thường
const safeStore = {
  get(kind, key) { try { return window[kind].getItem(key); } catch (e) { return null; } },
  set(kind, key, value) { try { window[kind].setItem(key, value); } catch (e) { /* bỏ qua */ } }
};

const PAGE_IDS = Array.from(document.querySelectorAll(".page")).map((p) => p.id.replace("page-", ""));
const isTouchDevice = () => !!(window.matchMedia && window.matchMedia("(hover: none)").matches);

function showPage(pageId, fromHistory) {
  if (!PAGE_IDS.includes(pageId)) pageId = "home";
  const changed = pageId !== currentPageId;
  currentPageId = pageId;
  document.body.dataset.view = pageId;
  document.querySelectorAll(".page").forEach((p) => p.classList.remove("active"));
  const target = document.getElementById("page-" + pageId);
  if (target) target.classList.add("active");

  const inLessonGroup = ["lesson", "act1", "act2", "act3", "act4"].includes(pageId);
  document.querySelectorAll(".nav-btn").forEach((b) => {
    const p = b.dataset.page;
    b.classList.toggle("active", p === pageId || (p === "lesson" && inLessonGroup));
  });
  mobileDrawer.querySelectorAll("button[data-page]").forEach((b) => {
    b.classList.toggle("active", b.dataset.page === pageId);
  });
  document.querySelectorAll(".segmented-hub.open").forEach((h) => h.classList.remove("open"));

  // Ghi vào lịch sử trình duyệt (URL giữ nguyên) để nút Back/Forward hoạt động
  if (!fromHistory && changed) {
    try { history.pushState({ page: pageId }, "", location.href); } catch (e) { /* bỏ qua */ }
  }
  safeStore.set("sessionStorage", "last-page", pageId);

  if (typeof syncMiniBar === "function") syncMiniBar();
  setMobileMenu(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.addEventListener("click", (e) => {
  // Màn hình cảm ứng không có "di chuột": chạm nút chính chỉ mở/đóng danh sách
  const lead = e.target.closest(".hub-lead");
  if (lead && isTouchDevice()) {
    lead.closest(".segmented-hub").classList.toggle("open");
    lead.blur();
    return;
  }
  if (!e.target.closest(".segmented-hub")) {
    document.querySelectorAll(".segmented-hub.open").forEach((h) => h.classList.remove("open"));
  }
  const btn = e.target.closest("[data-page]");
  if (btn) showPage(btn.dataset.page);
});

// Nút Back / Forward của trình duyệt
window.addEventListener("popstate", (e) => {
  showPage((e.state && e.state.page) || "home", true);
});

const themeToggle = document.getElementById("themeToggle");
function applyTheme(mode) {
  const isDark = mode === "dark";
  document.body.classList.toggle("dark", isDark);
  themeToggle.textContent = isDark ? "Sáng" : "Tối";
  safeStore.set("localStorage", "theme-mode", mode);
}
applyTheme(safeStore.get("localStorage", "theme-mode") || "light");
themeToggle.addEventListener("click", () => {
  applyTheme(document.body.classList.contains("dark") ? "light" : "dark");
});

// ===================== TRÌNH PHÁT NHẠC AI (SPOTIFY MINI × YOUTUBE MUSIC) =====================
const ytmPlayer = document.getElementById("ytmPlayer");
const ytmAudio = document.getElementById("ytmAudio");
const ytmArtCode = document.getElementById("ytmArtCode");
const ytmBadge = document.getElementById("ytmBadge");
const ytmTitle = document.getElementById("ytmTitle");
const ytmArtist = document.getElementById("ytmArtist");
const ytmSeek = document.getElementById("ytmSeek");
const ytmCurrent = document.getElementById("ytmCurrent");
const ytmDuration = document.getElementById("ytmDuration");
const ytmPlay = document.getElementById("ytmPlay");
const ytmPrev = document.getElementById("ytmPrev");
const ytmNext = document.getElementById("ytmNext");
const ICO = (p) => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
const ICON_VOL = ICO('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>');
const ICON_MUTED = ICO('<path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="m22 9-6 6M16 9l6 6"/>');
const ICON_PLAY = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/></svg>';
const ICON_PAUSE = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor" stroke="none"/></svg>';
const ytmShuffle = document.getElementById("ytmShuffle");
const ytmRepeat = document.getElementById("ytmRepeat");
const ytmMute = document.getElementById("ytmMute");
const ytmVol = document.getElementById("ytmVol");
const ytmSunoLink = document.getElementById("ytmSunoLink");
const ytmStatus = document.getElementById("ytmStatus");
const ytmList = document.getElementById("ytmList");

const miniBar = document.getElementById("miniBar");
const miniOpenMusic = document.getElementById("miniOpenMusic");
const miniDot = document.getElementById("miniDot");
const miniTitle = document.getElementById("miniTitle");
const miniArtist = document.getElementById("miniArtist");
const miniPrev = document.getElementById("miniPrev");
const miniPlay = document.getElementById("miniPlay");
const miniNext = document.getElementById("miniNext");

let trackIdx = 0;
let isShuffle = false;
let isRepeat = false;

function fmtTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
}

function renderPlaylist() {
  ytmList.innerHTML = TRACKS.map((t, i) => `
    <button type="button" class="ytm-row ${i === trackIdx ? "active" : ""}" data-idx="${i}" role="listitem">
      <span class="ytm-row-thumb" style="background: linear-gradient(135deg, ${t.c1}, ${t.c2});">
        <span class="ytm-row-num">0${i + 1}</span>
        <span class="eq-bars"><i></i><i></i><i></i></span>
      </span>
      <span class="ytm-row-meta">
        <span class="ytm-row-title">${esc(t.title)}</span>
        <span class="ytm-row-artist">${esc(t.artist)}</span>
      </span>
      <span class="ytm-row-right">
        <a class="ytm-row-suno" href="${t.sunoUrl}" target="_blank" rel="noopener noreferrer" title="Mở trên Suno">↗</a>
      </span>
    </button>
  `).join("");
}

function loadTrack(idx, autoPlay) {
  trackIdx = (idx + TRACKS.length) % TRACKS.length;
  const t = TRACKS[trackIdx];

  ytmPlayer.style.setProperty("--track-c1", t.c1);
  ytmPlayer.style.setProperty("--track-c2", t.c2);
  ytmArtCode.textContent = "";
  ytmArtCode.style.setProperty("--ring", t.c1);
  ytmArtCode.style.setProperty("--ring2", t.c2);
  ytmBadge.textContent = `Track 0${trackIdx + 1} / 0${TRACKS.length}`;
  ytmTitle.textContent = t.title;
  ytmArtist.textContent = `Tác giả: ${t.artist}`;
  ytmSunoLink.href = t.sunoUrl;
  ytmSeek.value = 0;
  ytmCurrent.textContent = "0:00";
  ytmDuration.textContent = "0:00";
  ytmStatus.hidden = true;
  ytmStatus.textContent = "";

  miniDot.style.background = `linear-gradient(135deg, ${t.c1}, ${t.c2})`;
  miniTitle.textContent = t.title;
  miniArtist.textContent = t.artist;

  ytmAudio.src = t.file;
  ytmAudio.load();
  updatePlaylistHighlight();

  if (autoPlay) {
    ytmAudio.play().catch(() => {
      ytmStatus.textContent = 'Không phát được file offline. Hãy kiểm tra tên file trong thư mục music/ hoặc bấm "Mở trên Suno ↗".';
      ytmStatus.hidden = false;
    });
  }
}

function updatePlaylistHighlight() {
  const playing = !ytmAudio.paused && !ytmAudio.ended;
  ytmPlayer.classList.toggle("is-playing", playing);
  ytmPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  miniPlay.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;

  ytmList.querySelectorAll(".ytm-row").forEach((row) => {
    const active = Number(row.dataset.idx) === trackIdx;
    row.classList.toggle("active", active);
    row.classList.toggle("playing", active && playing);
  });
  syncMiniBar();
}

function syncMiniBar() {
  const hasPlayed = !ytmAudio.paused || ytmAudio.currentTime > 0;
  const show = hasPlayed && currentPageId !== "music";
  miniBar.hidden = !show;
  document.body.classList.toggle("has-mini-bar", show);
}

function togglePlay() {
  if (ytmAudio.paused) {
    ytmAudio.play().catch(() => {
      ytmStatus.textContent = 'Chưa tìm thấy file âm thanh trong thư mục music/. Bạn có thể nghe bản gốc bằng nút "Mở trên Suno ↗".';
      ytmStatus.hidden = false;
    });
  } else {
    ytmAudio.pause();
  }
}

function nextTrack() {
  if (isShuffle && TRACKS.length > 1) {
    let n = trackIdx;
    while (n === trackIdx) n = Math.floor(Math.random() * TRACKS.length);
    loadTrack(n, true);
  } else {
    loadTrack(trackIdx + 1, true);
  }
}

function prevTrack() {
  if (ytmAudio.currentTime > 3) {
    ytmAudio.currentTime = 0;
  } else {
    loadTrack(trackIdx - 1, true);
  }
}

ytmList.addEventListener("click", (e) => {
  if (e.target.closest(".ytm-row-suno")) return;
  const row = e.target.closest(".ytm-row");
  if (!row) return;
  const idx = Number(row.dataset.idx);
  if (idx === trackIdx) togglePlay();
  else loadTrack(idx, true);
});

ytmPlay.addEventListener("click", togglePlay);
ytmPrev.addEventListener("click", prevTrack);
ytmNext.addEventListener("click", nextTrack);
miniPlay.addEventListener("click", togglePlay);
miniPrev.addEventListener("click", prevTrack);
miniNext.addEventListener("click", nextTrack);
miniOpenMusic.addEventListener("click", () => showPage("music"));

ytmShuffle.addEventListener("click", () => {
  isShuffle = !isShuffle;
  ytmShuffle.classList.toggle("active", isShuffle);
});

ytmRepeat.addEventListener("click", () => {
  isRepeat = !isRepeat;
  ytmRepeat.classList.toggle("active", isRepeat);
});

ytmSeek.addEventListener("input", () => {
  if (Number.isFinite(ytmAudio.duration) && ytmAudio.duration > 0) {
    ytmAudio.currentTime = (Number(ytmSeek.value) / 100) * ytmAudio.duration;
  }
});

ytmVol.addEventListener("input", () => {
  ytmAudio.volume = Number(ytmVol.value);
  ytmAudio.muted = ytmAudio.volume === 0;
  ytmMute.innerHTML = ytmAudio.muted ? ICON_MUTED : ICON_VOL;
});

ytmMute.addEventListener("click", () => {
  ytmAudio.muted = !ytmAudio.muted;
  ytmMute.innerHTML = ytmAudio.muted ? ICON_MUTED : ICON_VOL;
});

ytmAudio.addEventListener("loadedmetadata", () => {
  ytmDuration.textContent = fmtTime(ytmAudio.duration);
});

ytmAudio.addEventListener("timeupdate", () => {
  if (Number.isFinite(ytmAudio.duration) && ytmAudio.duration > 0) {
    ytmSeek.value = String((ytmAudio.currentTime / ytmAudio.duration) * 100);
    ytmCurrent.textContent = fmtTime(ytmAudio.currentTime);
  }
});

ytmAudio.addEventListener("play", updatePlaylistHighlight);
ytmAudio.addEventListener("pause", updatePlaylistHighlight);
ytmAudio.addEventListener("ended", () => {
  if (isRepeat) {
    ytmAudio.currentTime = 0;
    ytmAudio.play();
  } else {
    nextTrack();
  }
});
ytmAudio.addEventListener("error", () => {
  ytmStatus.textContent = 'Chưa tìm thấy file offline tương ứng trong thư mục music/. Bạn có thể bấm "Mở trên Suno ↗" để nghe bản gốc.';
  ytmStatus.hidden = false;
  updatePlaylistHighlight();
});

// ===================== HỆ THỐNG QUIZ =====================
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const LETTERS = ["A", "B", "C", "D"];
const fmt = (n) => n.toFixed(2).replace(/\.?0+$/, "");

function shuffled(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function comment(ratio) {
  return t(ratio === 1 ? "cm5" : ratio >= 0.8 ? "cm4" : ratio >= 0.6 ? "cm3" : ratio >= 0.4 ? "cm2" : "cm1");
}

function createQuiz(rootId, type) {
  const root = document.getElementById(rootId);
  const main = root.querySelector(".quiz-main");
  const grid = root.querySelector(".num-grid");
  const progress = root.querySelector(".side-progress");
  const msg = root.querySelector(".side-msg");
  const sideScore = root.querySelector(".side-score");
  const btnSubmit = root.querySelector(".btn-submit");
  const btnShuffle = root.querySelector(".btn-shuffle");
  const btnReset = root.querySelector(".btn-reset");
  const DATA = type === "mcq" ? MCQ_DATA : TF_DATA;
  const cards = () => main.querySelectorAll(".q-card");

  let order = [], answers = [], submitted = false, warned = false, current = 0;

  function freshAnswers() { answers = DATA.map((d) => (type === "mcq" ? null : d.items.map(() => null))); }
  function buildOrder(doShuffle) {
    let idx = DATA.map((_, i) => i);
    if (doShuffle) idx = shuffled(idx);
    order = idx.map((q) => ({ q, opts: type === "mcq" ? (doShuffle ? shuffled([0, 1, 2, 3]) : [0, 1, 2, 3]) : null }));
  }
  function isDone(q) { return type === "mcq" ? answers[q] !== null : answers[q].every((v) => v !== null); }
  function isPartial(q) { return type === "tf" && !isDone(q) && answers[q].some((v) => v !== null); }
  function questionResult(q) {
    if (type === "mcq") return { ok: answers[q] === DATA[q].a ? 1 : 0, total: 1 };
    const ok = DATA[q].items.reduce((s, it, i) => s + (answers[q][i] === it.a ? 1 : 0), 0);
    return { ok, total: DATA[q].items.length };
  }

  function render() {
    let html = "";
    order.forEach((o, pos) => {
      const d = DATA[o.q];
      html += `<div class="q-card" data-pos="${pos}">`;
      if (type === "mcq") {
        html += `<div class="q-title"><span class="q-num">Câu ${pos + 1}</span>${esc(d.q)}</div>`;
        o.opts.forEach((oi, k) => {
          html += `<label class="opt" data-oi="${oi}"><input type="radio" name="${rootId}-q${pos}" value="${oi}"><span class="opt-letter">${LETTERS[k]}.</span><span>${esc(d.o[oi])}</span></label>`;
        });
      } else {
        html += `<div class="q-title"><span class="q-num">Câu ${pos + 1}</span>${d.stem ? "" : "Xét các nhận định sau về giao tiếp trong không gian mạng:"}</div>`;
        if (d.stem) html += `<div class="tf-stem">${esc(d.stem)}</div>`;
        d.items.forEach((it, i) => {
          html += `<div class="tf-row" data-i="${i}"><div>${"abcd"[i]}) ${esc(it.s)}<span class="tf-note"></span></div>` +
            `<div class="tf-choices"><label><input type="radio" name="${rootId}-q${pos}-${i}" value="1"><span>Đúng</span></label>` +
            `<label><input type="radio" name="${rootId}-q${pos}-${i}" value="0"><span>Sai</span></label></div></div>`;
        });
      }
      html += `<div class="q-feedback"></div></div>`;
    });
    main.innerHTML = html;

    grid.innerHTML = order.map((_, pos) => `<button type="button" class="num-btn" data-pos="${pos}">${pos + 1}</button>`).join("");
    grid.style.gridTemplateColumns = order.length <= 5 ? `repeat(${order.length}, 1fr)` : "repeat(5, 1fr)";

    order.forEach((o, pos) => {
      const card = cards()[pos];
      if (type === "mcq") {
        if (answers[o.q] !== null) {
          const inp = card.querySelector(`input[value="${answers[o.q]}"]`);
          if (inp) inp.checked = true;
        }
      } else {
        answers[o.q].forEach((v, i) => {
          if (v === null) return;
          const inp = card.querySelector(`.tf-row[data-i="${i}"] input[value="${v ? 1 : 0}"]`);
          if (inp) inp.checked = true;
        });
      }
    });
    refresh();
  }

  function refresh() {
    let done = 0;
    order.forEach((o, pos) => {
      const btn = grid.children[pos];
      const card = cards()[pos];
      btn.className = "num-btn";
      if (isDone(o.q)) { btn.classList.add("answered"); done++; }
      else if (isPartial(o.q)) btn.classList.add("partial");
      if (pos === current) btn.classList.add("current");
      card.querySelectorAll(".opt").forEach((l) => l.classList.toggle("selected", l.querySelector("input").checked && !submitted));
      if (submitted) {
        const r = questionResult(o.q);
        btn.classList.remove("answered", "partial");
        btn.classList.add(r.ok === r.total ? "correct" : "wrong");
      }
    });
    progress.textContent = submitted ? "" : `Đã làm: ${done}/${order.length} câu`;
  }

  function updateCurrent() {
    const top = main.scrollTop + 30;
    let c = 0;
    cards().forEach((el) => { if (el.offsetTop <= top) c = Number(el.dataset.pos); });
    if (main.scrollTop + main.clientHeight >= main.scrollHeight - 4) c = order.length - 1;
    if (c !== current) { current = c; refresh(); }
  }

  function goTo(pos) {
    const card = main.querySelector(`.q-card[data-pos="${pos}"]`);
    if (!card) return;
    main.scrollTo({ top: card.offsetTop - 10, behavior: "smooth" });
    current = pos;
    refresh();
  }

  function showMsg(text) { msg.textContent = text; msg.style.display = text ? "block" : "none"; }

  function submit() {
    if (submitted) return;
    const left = order.filter((o) => !isDone(o.q)).length;
    if (left > 0 && !warned) {
      warned = true;
      const first = order.findIndex((o) => !isDone(o.q));
      showMsg(`Bạn còn ${left} câu chưa làm xong. Bấm "Nộp bài" lần nữa nếu muốn nộp luôn (câu bỏ trống tính là sai).`);
      goTo(first);
      return;
    }
    submitted = true;
    if (window.markDone) markDone(type === "mcq" ? "act2" : "act3");
    saveQ();
    showMsg("");
    main.classList.add("locked");
    main.querySelectorAll("input").forEach((i) => (i.disabled = true));

    let ok = 0, total = 0;
    order.forEach((o, pos) => {
      const d = DATA[o.q], card = cards()[pos], fb = card.querySelector(".q-feedback"), r = questionResult(o.q);
      ok += r.ok; total += r.total;
      const good = r.ok === r.total;
      card.classList.add(good ? "is-correct" : "is-wrong");

      if (type === "mcq") {
        card.querySelectorAll(".opt").forEach((l) => {
          const oi = Number(l.dataset.oi);
          l.classList.remove("selected");
          if (oi === d.a) l.classList.add("right");
          else if (oi === answers[o.q]) l.classList.add("bad");
        });
        fb.innerHTML = good ? `<span class="fb-ok">✔ Chính xác!</span>` : `<span class="fb-no">✘ ${answers[o.q] === null ? "Bạn chưa chọn." : "Chưa đúng."} Đáp án đúng: ${LETTERS[o.opts.indexOf(d.a)]}</span>`;
      } else {
        card.querySelectorAll(".tf-row").forEach((row) => {
          const i = Number(row.dataset.i), it = d.items[i], ans = answers[o.q][i], rightOne = ans === it.a;
          row.classList.add(rightOne ? "right" : "bad");
          const note = row.querySelector(".tf-note");
          note.className = "tf-note " + (rightOne ? "fb-ok" : "fb-no");
          note.textContent = rightOne ? "✔ Chính xác" : `✘ ${ans === null ? "Chưa chọn. " : ""}Đáp án đúng: ${it.a ? "Đúng" : "Sai"}`;
        });
        fb.innerHTML = `<span class="${good ? "fb-ok" : "fb-no"}">Đúng ${r.ok}/${r.total} ý</span>`;
      }
    });

    const ratio = ok / total, score = ratio * 10, unit = type === "mcq" ? "câu" : "ý";
    const box = document.createElement("div");
    box.className = "result-box";
    box.innerHTML = `<div class="result-score">${fmt(score)} / 10 điểm</div><div class="result-detail">Bạn làm đúng ${ok}/${total} ${unit}</div><div class="result-comment">${comment(ratio)}</div>`;
    main.insertBefore(box, main.firstChild);

    sideScore.style.display = "block";
    sideScore.textContent = `Điểm: ${fmt(score)}/10`;
    btnSubmit.disabled = true;
    refresh();
    main.scrollTo({ top: 0, behavior: "smooth" });
  }

  const SK = "quiz-" + type;
  const saveQ = () => safeStore.set("localStorage", SK, JSON.stringify({ n: DATA.length, v: JSON.stringify(DATA).length, order, answers, submitted }));
  function resetState(doShuffle, keepOrder) {
    submitted = false; warned = false; current = 0;
    main.classList.remove("locked"); sideScore.style.display = "none"; btnSubmit.disabled = false;
    showMsg(""); freshAnswers();
    if (!keepOrder) buildOrder(doShuffle);
    render();
    main.scrollTo({ top: 0, behavior: "auto" });
    saveQ();
  }

  main.addEventListener("change", (e) => {
    if (submitted) return;
    const inp = e.target, card = inp.closest(".q-card");
    if (!card) return;
    const pos = Number(card.dataset.pos), q = order[pos].q;
    if (type === "mcq") answers[q] = Number(inp.value);
    else answers[q][Number(inp.closest(".tf-row").dataset.i)] = inp.value === "1";
    current = pos; warned = false; showMsg(""); refresh(); saveQ();
  });
  main.addEventListener("scroll", updateCurrent, { passive: true });
  grid.addEventListener("click", (e) => { const b = e.target.closest(".num-btn"); if (b) goTo(Number(b.dataset.pos)); });
  btnSubmit.addEventListener("click", submit);
  btnShuffle.addEventListener("click", () => resetState(true, false));
  btnReset.addEventListener("click", () => resetState(false, true));
  (function () {
    let s = null; try { s = JSON.parse(safeStore.get("localStorage", SK)); } catch (e) { /* bỏ qua */ }
    resetState(false, false);
    if (s && s.n === DATA.length && s.v === JSON.stringify(DATA).length && Array.isArray(s.order) && s.order.length === DATA.length && Array.isArray(s.answers)) {
      order = s.order; answers = s.answers; render();
      if (s.submitted) { warned = true; submit(); } else saveQ();
    }
  })();
}

// Khởi chạy
renderPlaylist();
loadTrack(0, false);
createQuiz("quiz-mcq", "mcq");
createQuiz("quiz-tf", "tf");

// ===================== HOẠT ĐỘNG 4: PHÒNG ĐIỀU TRA TIN GIẢ & LỪA ĐẢO =====================
function createInvestigation(rootId) {
  const root = document.getElementById(rootId);
  const VERDICTS = [["real", "Đáng tin"], ["fake", "Tin giả"], ["scam", "Lừa đảo"]];
  const VNAME = { real: "Đáng tin", fake: "Tin giả", scam: "Lừa đảo" };
  let cases, idx, taps, answered, results;

  function parse(text) {
    return text.split(/(\[\[.*?\]\]|\{\{.*?\}\})/g).filter(Boolean).map((s) => {
      const flag = s.startsWith("[["), decoy = s.startsWith("{{");
      return flag || decoy ? { t: s.slice(2, -2), flag, tap: true } : { t: s, tap: false };
    });
  }

  function start() {
    cases = shuffled(INV_DATA).map((c) => ({ ...c, parts: parse(c.text) }));
    idx = 0; results = [];
    openCase();
  }

  function openCase() { taps = new Set(); answered = false; renderCase(); }

  function renderCase() {
    const c = cases[idx];
    let k = -1;
    const spans = c.parts.map((p) => {
      if (!p.tap) return esc(p.t);
      k++;
      return `<button type="button" class="inv-span" data-k="${k}" data-flag="${p.flag ? 1 : 0}">${esc(p.t)}</button>`;
    }).join("");
    root.innerHTML = `
      <div class="inv-top"><span>Hồ sơ ${idx + 1}/${cases.length}</span><span>Bước 1: đánh dấu chỗ đáng ngờ • Bước 2: kết luận</span></div>
      <div class="inv-bar"><i style="width:${(idx / cases.length) * 100}%"></i></div>
      <div class="inv-msg"><div class="inv-channel">${esc(c.channel)}</div><div class="inv-text" id="inv-text">${spans}</div></div>
      <div class="inv-hint">Chạm vào cụm từ bạn thấy đáng ngờ (chạm lần nữa để bỏ chọn). Hồ sơ nào cũng có thể không có dấu hiệu nào!</div>
      <div class="inv-verdicts">${VERDICTS.map(([v, l]) => `<button type="button" class="inv-v" data-v="${v}">${l}</button>`).join("")}</div>
      <div id="inv-out"></div>`;
  }

  function judge(v) {
    const c = cases[idx];
    answered = true;
    const flags = c.parts.filter((p) => p.flag).length;
    let found = 0, wrong = 0, k = -1;
    root.querySelector("#inv-text").classList.add("inv-lock");
    root.querySelectorAll(".inv-span").forEach((el) => {
      const isFlag = el.dataset.flag === "1", on = taps.has(el.dataset.k);
      el.classList.remove("on");
      if (isFlag && on) { found++; el.classList.add("hit"); }
      else if (isFlag) el.classList.add("miss");
      else if (on) { wrong++; el.classList.add("bad"); }
    });
    const base = flags ? found / flags : (wrong === 0 ? 1 : 0);
    const pts = (v === c.verdict ? 2 : 0) + Math.max(0, base - 0.25 * wrong);
    results.push({ pts, ok: v === c.verdict, found, flags });
    window.sfx && sfx(v === c.verdict ? "good" : "bad");
    root.querySelectorAll(".inv-v").forEach((b) => {
      b.disabled = true;
      if (b.dataset.v === c.verdict) b.classList.add("right");
      else if (b.dataset.v === v) b.classList.add("wrong");
    });
    const last = idx === cases.length - 1;
    root.querySelector("#inv-out").innerHTML = `
      <div class="inv-fb"><b>${v === c.verdict ? "✔ Kết luận chính xác" : "✘ Chưa đúng"}: đây là “${VNAME[c.verdict]}”.</b>
        Bạn tìm đúng ${found}/${flags} dấu hiệu${wrong ? `, bấm nhầm ${wrong} chỗ` : ""}.<br>${esc(c.why)}</div>
      <div class="inv-actions"><button type="button" class="btn btn-submit" id="inv-next">${last ? "Xem kết quả" : "Hồ sơ tiếp theo →"}</button></div>`;
  }

  function finish() {
    if (window.markDone) markDone("act4");
    const total = results.reduce((s, r) => s + r.pts, 0), max = cases.length * 3;
    const score = (total / max) * 10;
    const okN = results.filter((r) => r.ok).length;
    const foundN = results.reduce((s, r) => s + r.found, 0), flagN = results.reduce((s, r) => s + r.flags, 0);
    root.innerHTML = `
      <div class="result-box">
        <div class="result-score">${fmt(score)} / 10 điểm</div>
        <div class="result-detail">Kết luận đúng ${okN}/${cases.length} hồ sơ • Phát hiện đúng ${foundN}/${flagN} dấu hiệu</div>
        <div class="result-comment">${comment(score / 10)}</div>
      </div>
      <div class="inv-actions"><button type="button" class="btn btn-reset" id="inv-again">↺ Điều tra lại</button></div>`;
  }

  root.addEventListener("click", (e) => {
    const sp = e.target.closest(".inv-span");
    if (sp && !answered) { const k = sp.dataset.k; taps.has(k) ? taps.delete(k) : taps.add(k); sp.classList.toggle("on"); return; }
    const v = e.target.closest(".inv-v");
    if (v && !answered) { judge(v.dataset.v); return; }
    if (e.target.closest("#inv-next")) { idx++; idx < cases.length ? openCase() : finish(); return; }
    if (e.target.closest("#inv-again")) start();
  });

  start();
}
createInvestigation("inv-app");

// Mở lại đúng trang đang xem trước khi tải lại (F5)
{
  const saved = safeStore.get("sessionStorage", "last-page");
  const first = PAGE_IDS.includes(saved) ? saved : "home";
  try { history.replaceState({ page: first }, "", location.href); } catch (e) { /* bỏ qua */ }
  if (first !== "home") showPage(first, true);
}

// Thẻ nhạc nhỏ ở góc: thu nhỏ / mở lại / tắt nhạc
(function () {
  const bar = document.getElementById("miniBar");
  document.getElementById("miniMin").addEventListener("click", (e) => { e.stopPropagation(); bar.classList.add("collapsed"); });
  document.getElementById("miniStop").addEventListener("click", (e) => { e.stopPropagation(); ytmAudio.pause(); ytmAudio.currentTime = 0; bar.classList.remove("collapsed"); syncMiniBar(); });
  document.getElementById("miniDot").addEventListener("click", (e) => { if (bar.classList.contains("collapsed")) { e.stopPropagation(); bar.classList.remove("collapsed"); } });
})();
document.body.dataset.view = currentPageId;
