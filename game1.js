// ===================== HOẠT ĐỘNG 1: BẮT TIN RƠI =====================
(function () {
  const root = document.getElementById("fall-app"), page = document.getElementById("page-act1");
  const TOTAL = 20;
  let st = null;

  function menu() {
    st = null;
    root.innerHTML = '<div class="fall-menu"><h3>🕹️ Bắt tin rơi</h3>' +
      "<p>Các thẻ hành vi rơi từ trên xuống. <b>Bắt thẻ nên làm</b>, <b>né thẻ không nên làm</b>.<br>Bắt nhầm thẻ không nên làm sẽ mất 1 mạng (bạn có 3 mạng).</p>" +
      '<p class="fall-keys">← → hoặc A D để di chuyển • trên điện thoại: kéo ngón tay</p><button type="button" class="btn btn-submit" id="fall-start">▶ Bắt đầu</button></div>';
  }

  function start() {
    const good = shuffled(FALL_DATA.filter((c) => c.ok)).slice(0, TOTAL / 2), bad = shuffled(FALL_DATA.filter((c) => !c.ok)).slice(0, TOTAL / 2);
    root.innerHTML = '<div class="fall-hud"><span id="fl"></span><span id="fs"></span><span id="fc"></span><span id="fp"></span></div>' +
      '<div class="fall-arena" id="fa"><div class="fall-toast" id="ft"></div><div class="fall-ground"></div><img class="fall-player" id="fpl" alt=""></div>';
    const arena = root.querySelector("#fa");
    st = { arena, player: root.querySelector("#fpl"), toast: root.querySelector("#ft"), queue: shuffled(good.concat(bad)), spawned: 0, resolved: 0, correct: 0, lives: 3, score: 0, combo: 0, best: 0,
      cards: [], mistakes: [], w: arena.clientWidth || 600, x: 0, left: false, right: false, last: 0, lastSpawn: 0, toastT: 0, done: false };
    st.h = arena.clientHeight || 440; st.cw = Math.round(Math.max(92, Math.min(150, st.w * 0.3))); st.chh = st.cw < 120 ? 50 : 58; st.pw = st.w < 500 ? 52 : 64; st.k = st.w < 500 ? 0.85 : 1;
    st.player.style.width = st.pw + "px";
    st.x = st.w / 2;
    st.player.src = PX_IMG.stand;
    const setX = (e) => { const r = arena.getBoundingClientRect(); st.x = Math.max(st.pw / 2, Math.min(st.w - st.pw / 2, e.clientX - r.left)); };
    arena.addEventListener("pointerdown", setX);
    arena.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") setX(e); });
    hud();
    requestAnimationFrame((t) => { st.last = t; st.lastSpawn = t; loop(t); });
  }

  function hud() {
    root.querySelector("#fl").textContent = "❤️".repeat(st.lives) + "🖤".repeat(3 - st.lives);
    root.querySelector("#fs").textContent = "Điểm: " + st.score;
    root.querySelector("#fc").textContent = "Combo x" + st.combo;
    root.querySelector("#fp").textContent = "Thẻ " + Math.min(st.spawned, TOTAL) + "/" + TOTAL;
  }

  function say(msg, ok) {
    st.toast.textContent = msg; st.toast.className = "fall-toast show " + (ok ? "ok" : "no"); st.toastT = performance.now();
  }

  function resolve(c, caught) {
    st.resolved++; c.el.remove(); st.cards.splice(st.cards.indexOf(c), 1);
    const d = c.d;
    if (d.ok && caught) { st.correct++; st.combo++; st.best = Math.max(st.best, st.combo); st.score += 10 + Math.min(st.combo, 5) * 2; say("✔ " + d.why, true); }
    else if (d.ok) { st.combo = 0; st.mistakes.push("Bạn bỏ lỡ: “" + d.t + "” — " + d.why); say("Bỏ lỡ một hành vi tốt: " + d.t, false); }
    else if (caught) { st.lives--; st.combo = 0; st.mistakes.push("Bạn bắt nhầm: “" + d.t + "” — " + d.why); say("✘ " + d.why, false); }
    else { st.correct++; st.score += 2; }
    hud();
  }

  function loop(t) {
    if (!st || st.done) return;
    requestAnimationFrame(loop);
    if (!page.classList.contains("active")) { st.last = t; return; }
    const dt = Math.min(0.05, (t - st.last) / 1000); st.last = t;
    const v = (st.right ? 1 : 0) - (st.left ? 1 : 0);
    if (v) st.x = Math.max(st.pw / 2, Math.min(st.w - st.pw / 2, st.x + v * 420 * dt));
    st.player.style.transform = "translateX(" + (st.x - st.pw / 2) + "px)" + (v < 0 ? " scaleX(-1)" : "");
    st.player.src = v ? [PX_IMG.w1, PX_IMG.w2, PX_IMG.w3, PX_IMG.w4, PX_IMG.w5, PX_IMG.w6][Math.floor(t / 115) % 6] : (t % 3000 < 150 ? PX_IMG.blink : PX_IMG.stand);
    const gap = Math.max(750, 1500 - st.spawned * 38);
    if (st.spawned < TOTAL && t - st.lastSpawn > gap) {
      st.lastSpawn = t;
      const d = st.queue[st.spawned++], el = document.createElement("div");
      el.className = "fall-card"; el.textContent = d.t; el.style.width = st.cw + "px"; el.style.height = st.chh + "px"; el.style.fontSize = (st.cw < 120 ? 11 : 12) + "px"; st.arena.appendChild(el);
      st.cards.push({ d, el, x: st.cw / 2 + Math.random() * (st.w - st.cw), y: -st.chh, v: (120 + st.spawned * 7 + Math.random() * 30) * st.k });
      hud();
    }
    for (const c of st.cards.slice()) {
      c.y += c.v * dt;
      c.el.style.transform = "translate(" + (c.x - st.cw / 2) + "px," + c.y + "px)";
      if (c.y + st.chh >= (st.h - 100) && c.y <= st.h - 40 && Math.abs(c.x - st.x) < st.cw / 2 + st.pw / 4) resolve(c, true);
      else if (c.y > st.h - 34) resolve(c, false);
    }
    if (st.toastT && t - st.toastT > 2200) { st.toast.classList.remove("show"); st.toastT = 0; }
    if (st.lives <= 0 || (st.spawned >= TOTAL && !st.cards.length)) finish();
  }

  function finish() {
    st.done = true;
    if (window.markDone) markDone("act1");
    const ratio = st.correct / TOTAL, score = ratio * 10, s = st;
    root.innerHTML = '<div class="fall-end"><div class="result-box"><div class="result-score">' + fmt(score) + " / 10 điểm</div>" +
      '<div class="result-detail">Quyết định đúng ' + s.correct + "/" + TOTAL + " • Điểm game: " + s.score + " • Combo cao nhất: x" + s.best + "</div>" +
      '<div class="result-comment">' + (s.lives <= 0 ? "💥 Hết mạng rồi! " : "") + comment(ratio) + "</div></div>" +
      (s.mistakes.length ? '<ul class="fall-list">' + s.mistakes.slice(0, 6).map((m) => "<li>✘ " + esc(m) + "</li>").join("") + "</ul>" : "") +
      '<button type="button" class="btn btn-submit" id="fall-start">↺ Chơi lại</button></div>';
  }

  document.addEventListener("keydown", (e) => {
    if (!st || st.done || !page.classList.contains("active")) return;
    const k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") { st.left = true; e.preventDefault(); }
    if (k === "arrowright" || k === "d") { st.right = true; e.preventDefault(); }
  });
  document.addEventListener("keyup", (e) => {
    if (!st) return;
    const k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") st.left = false;
    if (k === "arrowright" || k === "d") st.right = false;
  });
  root.addEventListener("click", (e) => { if (e.target.closest("#fall-start")) start(); });
  menu();
})();
