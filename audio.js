// ===================== ÂM THANH: nhạc nền thành phố + hiệu ứng tạo bằng code =====================
// Nhạc nền: "Urban Legend" của Umplix (OpenGameArt, giấy phép CC0)
Object.assign(I18N.vi, { s_music: "Nhạc nền:", s_sfx: "Hiệu ứng âm thanh:", s_on: "Bật", s_off: "Tắt", s_vol: "Âm lượng nhạc:" });
Object.assign(I18N.en, { s_music: "Music:", s_sfx: "Sound effects:", s_on: "On", s_off: "Off", s_vol: "Music volume:" });
(function () {
  const get = (k) => { try { return localStorage.getItem(k) !== "off"; } catch (e) { return true; } };
  const save = (k, on) => { try { localStorage.setItem(k, on ? "on" : "off"); } catch (e) { /* bỏ qua */ } };
  const opt = { music: get("snd-music"), sfx: get("snd-sfx") };
  const bgm = new Audio("assets/audio/city-theme.mp3");
  bgm.loop = true; bgm.preload = "none";
  let unlocked = false, ctx = null, vol = 40;
  try { const v = localStorage.getItem("snd-vol"); if (v !== null) vol = Math.max(0, Math.min(100, +v || 0)); } catch (e) { /* bỏ qua */ }

  // ---------- Nhạc nền: nhỏ hơn ở trang con, nhường chỗ cho nhạc AI, dừng khi ẩn tab ----------
  function update() {
    const page = document.body.dataset.view || "home";
    bgm.volume = (vol / 100) * (page === "home" ? 0.7 : page === "music" ? 0.4 : 0.3);
    const play = unlocked && opt.music && !document.hidden && ytmAudio.paused;
    if (play && bgm.paused) { const p = bgm.play(); if (p) p.catch(() => {}); }
    else if (!play && !bgm.paused) bgm.pause();
  }
  // Trình duyệt chỉ cho phát tiếng sau lần chạm hoặc bấm phím đầu tiên
  function unlock() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (C) ctx = new C(); }
    if (ctx && ctx.state === "suspended") ctx.resume();
    unlocked = true; update();
  }
  ["pointerdown", "keydown", "touchend"].forEach((ev) => document.addEventListener(ev, unlock, { capture: true }));
  ["play", "pause", "ended"].forEach((ev) => ytmAudio.addEventListener(ev, update));
  document.addEventListener("visibilitychange", update);

  // ---------- Hiệu ứng: mỗi nốt là [tần số, bắt đầu (giây), độ dài] ----------
  const SFX = {
    click: ["square", 0.05, [[660, 0, 0.05]]], step: ["triangle", 0.07, [[130, 0, 0.05]]],
    door: ["triangle", 0.12, [[300, 0, 0.09], [450, 0.08, 0.12]]], warp: ["sine", 0.12, [[500, 0, 0.08], [800, 0.06, 0.08], [1200, 0.12, 0.14]]],
    ding: ["sine", 0.2, [[988, 0, 0.5], [1319, 0.12, 0.6]]], good: ["square", 0.08, [[523, 0, 0.09], [784, 0.09, 0.14]]],
    bad: ["sawtooth", 0.08, [[220, 0, 0.14], [160, 0.13, 0.22]]], win: ["square", 0.08, [[523, 0, 0.12], [659, 0.12, 0.12], [784, 0.24, 0.12], [1047, 0.36, 0.35]]]
  };
  window.sfx = (name) => {
    if (!opt.sfx || !ctx || ctx.state !== "running") return;
    const [type, vol, notes] = SFX[name];
    notes.forEach(([f, at, len]) => {
      const o = ctx.createOscillator(), g = ctx.createGain(), s = ctx.currentTime + at;
      o.type = type; o.frequency.value = f;
      g.gain.setValueAtTime(vol, s); g.gain.exponentialRampToValueAtTime(0.001, s + len);
      o.connect(g); g.connect(ctx.destination); o.start(s); o.stop(s + len + 0.02);
    });
  };
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-walk]")) sfx("warp");
    else if (e.target.closest("button") && !e.target.closest("[data-pick], .inv-v, [data-to]")) sfx("click");
  }, true);
  let last = document.body.dataset.view || "home";
  new MutationObserver(() => {
    const now = document.body.dataset.view || "home";
    if (now !== last) { last = now; sfx("door"); }
    update();
  }).observe(document.body, { attributes: true, attributeFilter: ["data-view"] });

  // ---------- Công tắc trong bảng cài đặt ----------
  const pop = document.getElementById("setPop");
  const rows = [["music", "s_music"], ["sfx", "s_sfx"]].map(([key, label]) => {
    const row = document.createElement("div"); row.className = "set-row";
    row.innerHTML = '<span></span><button type="button" class="set-theme"></button>';
    const btn = row.lastChild;
    btn.addEventListener("click", () => { opt[key] = !opt[key]; save("snd-" + key, opt[key]); unlock(); draw(); });
    pop.appendChild(row);
    return () => { row.firstChild.textContent = t(label); btn.textContent = t(opt[key] ? "s_on" : "s_off"); btn.setAttribute("aria-pressed", opt[key]); };
  });
  const vrow = document.createElement("div"); vrow.className = "set-row";
  vrow.innerHTML = '<span></span><input type="range" class="set-vol" min="0" max="100" step="5">';
  const range = vrow.lastChild; range.value = vol; pop.appendChild(vrow);
  range.addEventListener("input", () => { vol = +range.value; try { localStorage.setItem("snd-vol", vol); } catch (e) { /* bỏ qua */ } unlock(); });
  rows.push(() => { vrow.firstChild.textContent = t("s_vol"); range.setAttribute("aria-label", t("s_vol")); });
  function draw() { rows.forEach((f) => f()); update(); }
  onLang(draw); draw();
})();
