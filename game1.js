// ===================== HOẠT ĐỘNG 1: BẮT TIN RƠI =====================
(function () {
  const root = document.getElementById("fall-app"), page = document.getElementById("page-act1");
  const TOTAL = 20;
  let st = null;

  function menu() {
    st = null; leaveFull();
    root.innerHTML = '<div class="fall-menu"><h3>' + t("g_title") + "</h3><p>" + t("g_rule") + '</p><p class="fall-keys">' + t("g_keys") + '</p><button type="button" class="btn btn-submit" id="fall-start">' + t("g_start") + "</button></div>";
  }
  function leaveFull() { if (root.classList.contains("full")) setFull(false); }
  function setFull(on) {
    root.classList.toggle("full", on); document.body.classList.toggle("fall-full", on);
    try {
      if (on) { const f = root.requestFullscreen || root.webkitRequestFullscreen; if (f) f.call(root).catch(() => {}); if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(() => {}); }
      else { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); if (screen.orientation && screen.orientation.unlock) screen.orientation.unlock(); }
    } catch (e) { /* bỏ qua */ }
    setTimeout(measure, 60);
    const b = root.querySelector("#fall-full"); if (b) b.textContent = on ? t("g_exitfull") : t("g_full");
  }
  document.addEventListener("fullscreenchange", () => { if (!document.fullscreenElement && root.classList.contains("full")) setFull(false); });

  function measure() {
    if (!st) return;
    st.w = st.arena.clientWidth || 600; st.h = st.arena.clientHeight || 440;
    st.cw = Math.round(Math.max(92, Math.min(150, st.w * 0.3))); st.chh = st.cw < 120 || st.h < 340 ? 46 : 58;
    st.pw = st.w < 500 || st.h < 340 ? 52 : 64; st.k = st.w < 500 ? 0.85 : 1;
    st.player.style.width = st.pw + "px"; st.x = Math.max(st.pw / 2, Math.min(st.w - st.pw / 2, st.x || st.w / 2));
  }

  function start() {
    const good = shuffled(FALL_DATA.filter((c) => c.ok)).slice(0, TOTAL / 2), bad = shuffled(FALL_DATA.filter((c) => !c.ok)).slice(0, TOTAL / 2);
    root.innerHTML = '<div class="fall-hud"><span id="fl"></span><span id="fs"></span><span id="fc"></span><span id="fp"></span>' +
      '<span class="fall-btns"><button type="button" id="fall-pause">' + t("g_pause") + '</button><button type="button" id="fall-full">' + (root.classList.contains("full") ? t("g_exitfull") : t("g_full")) + "</button></span></div>" +
      '<div class="fall-arena" id="fa"><div class="fall-toast" id="ft"></div><div class="fall-ground"></div><img class="fall-player" id="fpl" alt="">' +
      '<div class="fall-pause" id="fall-po" hidden><h3>' + t("g_ptitle") + '</h3><button type="button" class="btn btn-submit" id="fall-resume">' + t("g_resume") + '</button><button type="button" class="btn btn-reset" id="fall-quit">' + t("g_quit") + "</button></div></div>";
    const arena = root.querySelector("#fa");
    st = { arena, player: root.querySelector("#fpl"), toast: root.querySelector("#ft"), po: root.querySelector("#fall-po"), queue: shuffled(good.concat(bad)), spawned: 0, resolved: 0, correct: 0, lives: 3, score: 0, combo: 0, best: 0,
      cards: [], mistakes: [], x: 0, left: false, right: false, last: 0, lastSpawn: 0, toastT: 0, done: false, paused: false };
    measure(); st.x = st.w / 2; st.player.src = PX_IMG.stand;
    const setX = (e) => { const r = arena.getBoundingClientRect(); st.x = Math.max(st.pw / 2, Math.min(st.w - st.pw / 2, e.clientX - r.left)); };
    arena.addEventListener("pointerdown", setX);
    arena.addEventListener("pointermove", (e) => { if (e.buttons || e.pointerType === "touch") setX(e); });
    hud();
    requestAnimationFrame((tt) => { st.last = tt; st.lastSpawn = tt; loop(tt); });
  }

  function setPause(p) { if (!st || st.done) return; st.paused = p; st.left = st.right = false; st.po.hidden = !p; }
  function hud() {
    root.querySelector("#fl").textContent = "❤️".repeat(st.lives) + "🖤".repeat(3 - st.lives);
    root.querySelector("#fs").textContent = t("g_score") + ": " + st.score;
    root.querySelector("#fc").textContent = "Combo x" + st.combo;
    root.querySelector("#fp").textContent = t("g_card") + " " + Math.min(st.spawned, TOTAL) + "/" + TOTAL;
  }
  function say(msg, ok) { window.sfx && sfx(ok ? "good" : "bad"); st.toast.textContent = msg; st.toast.className = "fall-toast show " + (ok ? "ok" : "no"); st.toastT = performance.now(); }

  function resolve(c, caught) {
    st.resolved++; c.el.remove(); st.cards.splice(st.cards.indexOf(c), 1);
    const d = c.d, [txt, why] = ft(d);
    if (d.ok && caught) { st.correct++; st.combo++; st.best = Math.max(st.best, st.combo); st.score += 10 + Math.min(st.combo, 5) * 2; say("✔ " + why, true); }
    else if (d.ok) { st.combo = 0; st.mistakes.push(t("g_missed") + ": “" + txt + "” — " + why); say(t("g_toast_miss") + txt, false); }
    else if (caught) { st.lives--; st.combo = 0; st.mistakes.push(t("g_wrong") + ": “" + txt + "” — " + why); say("✘ " + why, false); }
    else { st.correct++; st.score += 2; }
    hud();
  }

  function loop(tt) {
    if (!st || st.done) return;
    requestAnimationFrame(loop);
    if (!page.classList.contains("active") || root.hidden) { menu(); return; }          // rời khỏi trang: hủy ván
    if (st.paused) { st.last = tt; return; }
    const dt = Math.min(0.05, (tt - st.last) / 1000); st.last = tt;
    const v = (st.right ? 1 : 0) - (st.left ? 1 : 0);
    if (v) st.x = Math.max(st.pw / 2, Math.min(st.w - st.pw / 2, st.x + v * 420 * dt));
    st.player.style.transform = "translateX(" + (st.x - st.pw / 2) + "px)" + (v < 0 ? " scaleX(-1)" : "");
    st.player.src = v ? [PX_IMG.w1, PX_IMG.w2, PX_IMG.w3, PX_IMG.w4][Math.floor(tt / 130) % 4] : PX_IMG.stand;
    const gap = Math.max(750, 1500 - st.spawned * 38);
    if (st.spawned < TOTAL && tt - st.lastSpawn > gap) {
      st.lastSpawn = tt;
      const d = st.queue[st.spawned++], el = document.createElement("div");
      el.className = "fall-card"; el.textContent = ft(d)[0]; el.style.width = st.cw + "px"; el.style.height = st.chh + "px"; el.style.fontSize = (st.cw < 120 ? 11 : 12) + "px"; st.arena.appendChild(el);
      st.cards.push({ d, el, x: st.cw / 2 + Math.random() * (st.w - st.cw), y: -st.chh, v: (120 + st.spawned * 7 + Math.random() * 30) * st.k * (st.h < 340 ? 0.8 : 1) });
      hud();
    }
    for (const c of st.cards.slice()) {
      c.y += c.v * dt;
      c.el.style.transform = "translate(" + (c.x - st.cw / 2) + "px," + c.y + "px)";
      if (c.y + st.chh >= st.h - 100 + (st.h < 340 ? 30 : 0) && c.y <= st.h - 40 && Math.abs(c.x - st.x) < st.cw / 2 + st.pw / 4) resolve(c, true);
      else if (c.y > st.h - 34) resolve(c, false);
    }
    if (st.toastT && tt - st.toastT > 2200) { st.toast.classList.remove("show"); st.toastT = 0; }
    if (st.lives <= 0 || (st.spawned >= TOTAL && !st.cards.length)) finish();
  }

  function finish() {
    st.done = true; if (window.markDone) markDone("act1");
    const ratio = st.correct / TOTAL, score = ratio * 10, s = st;
    leaveFull();
    root.innerHTML = '<div class="fall-end"><div class="result-box"><div class="result-score">' + fmt(score) + " / 10 " + t("g_pts") + "</div>" +
      '<div class="result-detail">' + t("g_right") + " " + s.correct + "/" + TOTAL + " • " + t("g_game") + ": " + s.score + " • " + t("g_best") + ": x" + s.best + "</div>" +
      '<div class="result-comment">' + (s.lives <= 0 ? t("g_dead") : "") + comment(ratio) + "</div></div>" +
      (s.mistakes.length ? '<ul class="fall-list">' + s.mistakes.slice(0, 6).map((m) => "<li>✘ " + esc(m) + "</li>").join("") + "</ul>" : "") +
      '<button type="button" class="btn btn-submit" id="fall-start">' + t("g_again") + "</button></div>";
  }

  const clearKeys = () => { if (st) st.left = st.right = false; };
  document.addEventListener("keydown", (e) => {
    if (!st || st.done || !page.classList.contains("active")) return;
    const k = e.key.toLowerCase();
    if (k === "escape" || k === "p") { if (k === "escape" && root.classList.contains("full") && !document.fullscreenElement) setFull(false); else setPause(!st.paused); e.preventDefault(); return; }
    if (st.paused) return;
    if (k === "arrowleft" || k === "a") { st.left = true; e.preventDefault(); }
    if (k === "arrowright" || k === "d") { st.right = true; e.preventDefault(); }
  });
  document.addEventListener("keyup", (e) => { if (!st) return; const k = e.key.toLowerCase(); if (k === "arrowleft" || k === "a") st.left = false; if (k === "arrowright" || k === "d") st.right = false; });
  window.addEventListener("blur", () => { clearKeys(); setPause(true); });
  document.addEventListener("visibilitychange", () => { if (document.hidden) { clearKeys(); setPause(true); } });
  window.addEventListener("resize", measure); window.addEventListener("orientationchange", () => setTimeout(measure, 200));
  root.addEventListener("click", (e) => {
    if (e.target.closest("#fall-start")) start();
    else if (e.target.closest("#fall-pause")) setPause(!st.paused);
    else if (e.target.closest("#fall-resume")) setPause(false);
    else if (e.target.closest("#fall-quit")) menu();
    else if (e.target.closest("#fall-full")) setFull(!root.classList.contains("full"));
  });
  onLang(() => { if (!st || st.done) menu(); });
  menu();
})();
