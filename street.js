// ===================== PHỐ ĐI BỘ (TRANG CHỦ) =====================
(function () {
  const WORLD = 3000, SPEED = 300;
  const PLACES = [
    { id: "bus", name: "Bến xe buýt", x: 260, w: 168, h: 148, kind: "bus", btn: "Xem bảng thông báo" },
    { id: "cafe", name: "Quán cà phê", x: 694, w: 200, h: 168, c: "#d97706", page: "music", btn: "Vào quán cà phê" },
    { id: "lib", name: "Thư viện", x: 1160, w: 232, h: 208, c: "#7c3aed", page: "lesson", btn: "Vào Thư viện" },
    { id: "play", name: "Game Center", x: 1636, w: 220, h: 168, c: "#db2777", page: "act1", btn: "Vào Game Center" },
    { id: "tech", name: "Tòa nhà công nghệ", x: 2116, w: 240, h: 320, c: "#2563eb", choices: [["act2", "Trắc nghiệm"], ["act3", "Đúng / Sai"]], btn: "Vào tòa nhà" },
    { id: "news", name: "Tòa soạn kiểm chứng", x: 2602, w: 232, h: 240, c: "#0d9488", page: "act4", btn: "Vào tòa soạn" }
  ];
  // ---------- Sprite PNG pixel art từ assets/ (lưới gốc, hiển thị nearest-neighbor) ----------
  const PX = 4;
  const IMG = {
    stand: "assets/character/student_idle.png",
    blink: "assets/character/student_idle_blink.png",
    w1: "assets/character/student_walk_1.png",
    w2: "assets/character/student_walk_2.png",
    w3: "assets/character/student_walk_3.png",
    w4: "assets/character/student_walk_4.png",
    w5: "assets/character/student_walk_5.png",
    w6: "assets/character/student_walk_6.png",
    tree: "assets/environment/round_tree.png",
    pine: "assets/environment/pine_tree.png",
    cloud: "assets/environment/cloud.png",
    lamp: "assets/environment/street_lamp.png",
    lampNight: "assets/environment/street_lamp_night.png",
    bench: "assets/environment/stone_bench.png",
    flowers: "assets/environment/flower_bush.png",
    bin: "assets/environment/waste_bin.png",
    bus: "assets/environment/city_bus.png",
    busNight: "assets/environment/city_bus_night.png",
    car: (c) => ({
      "#22d3ee": "assets/environment/car_cyan.png",
      "#ef4444": "assets/environment/car_red.png",
      "#fbbf24": "assets/environment/car_yellow.png",
      "#e2e8f0": "assets/environment/car_white.png"
    }[c] || "assets/environment/car_cyan.png"),
    carNight: (c) => ({
      "#22d3ee": "assets/environment/car_cyan_night.png",
      "#ef4444": "assets/environment/car_red_night.png",
      "#fbbf24": "assets/environment/car_yellow_night.png",
      "#e2e8f0": "assets/environment/car_white_night.png"
    }[c] || "assets/environment/car_cyan_night.png")
  };
  // Vị trí biển tên trong ảnh (điểm ảnh gốc: cột, hàng, rộng, cao) để chữ HTML nằm đúng trên bảng vẽ sẵn
  const SIGN = { bus: [2, 5, 38, 4], cafe: [2, 11, 46, 8], lib: [5, 9, 48, 6], play: [3, 6, 49, 12], tech: [5, 9, 50, 9], news: [4, 9, 50, 7] };
  const BOARD = [9, 13, 24, 10];
  const BLD_ASSET = { bus: "bus", cafe: "cafe", lib: "library", play: "play", tech: "tech", news: "news" };
  const box = ([c, r, w, h]) => "left:" + c * PX + "px;top:" + r * PX + "px;width:" + w * PX + "px;height:" + h * PX + "px";
  // Tải trước ảnh để đổi khung đi bộ và đổi ngày/đêm không bị chớp
  [IMG.stand, IMG.blink, IMG.w1, IMG.w2, IMG.w3, IMG.w4, IMG.w5, IMG.w6, IMG.lampNight, IMG.busNight, IMG.bin, IMG.cloud]
    .concat(Object.keys(BLD_ASSET).reduce((l, k) => l.concat(["day", "night"].map((n) => "assets/buildings/" + BLD_ASSET[k] + "_" + n + ".png")), []))
    .concat(["assets/backgrounds/city_far_day.png", "assets/backgrounds/city_far_night.png", "assets/backgrounds/city_mid_day.png", "assets/backgrounds/city_mid_night.png"])
    .concat(["#22d3ee", "#ef4444", "#fbbf24", "#e2e8f0"].flatMap((c) => [IMG.car(c), IMG.carNight(c)]))
    .forEach((u) => { new Image().src = u; });
  const $ = (id) => document.getElementById(id);
  const home = $("page-home"), world = $("stWorld"), far = $("stFar"), mid = $("stMid");
  const charEl = document.createElement("div"), btn = document.createElement("button");
  const S = { x: PLACES[0].x, dir: 1, target: null, left: false, right: false, cam: 0, active: null, wasHome: null, last: 0 };

  function setTitle() { $("stTitle").innerHTML = "<b>" + CITY_NAME + "</b><small>" + t("city_sub") + "</small>"; }
  document.title = CITY_NAME + " • " + t("city_sub");
  document.querySelectorAll(".logo").forEach((l) => (l.innerHTML = "<span>" + CITY_NAME + '</span><span class="logo-sub"> • ' + t("city_sub") + "</span>"));
  setTitle();

  // ---------- Dựng cảnh ----------
  let html = '<div class="st-ground" style="width:' + WORLD + 'px"></div>';
  // Vạch qua đường đặt ở mép dưới phần mặt đường, tách khỏi vạch phân làn ngang.
  [590, 1060, 1530, 2000, 2470, 2860].forEach((x) => {
    html += '<div class="road-crossing" style="left:' + x + 'px"></div>';
  });
  const rnd = (i) => { const u = Math.sin(i * 12.9898) * 43758.5453; return u - Math.floor(u); };
  for (let x = 120; x < WORLD; x += 110 + rnd(x) * 90) {                       // cây
    if (PLACES.some((p) => Math.abs(p.x - x) < p.w / 2 + 40)) continue;
    const pine = rnd(x + 2) > .5, k = 3 + Math.floor(rnd(x + 1) * 2);
    html += '<img class="deco px" src="' + (pine ? IMG.pine : IMG.tree) + '" style="left:' + x + 'px;width:' + (pine ? 14 : 16) * k + 'px" alt="">';
  }
  [539, 989, 1471, 1941, 2431, 2760].forEach((x) => { html += '<img class="deco px night-swap" src="' + IMG.lamp + '" data-day-src="' + IMG.lamp + '" data-night-src="' + IMG.lampNight + '" style="left:' + x + 'px;width:32px;height:120px" alt=""><i class="lamp-glow" style="left:' + (x - 64) + 'px"></i>'; });   // đèn đường
  [421, 871, 1353, 1823, 2313].forEach((x) => {
    html += '<img class="deco px" src="' + IMG.bench + '" style="left:' + x + 'px;width:96px;height:48px" alt="">';
  });
  [799, 1751].forEach((x) => {
    html += '<img class="deco px" src="' + IMG.flowers + '" style="left:' + x + 'px;width:64px;height:40px" alt="">';
  });
  // Thùng rác trên vỉa hè, đặt xen kẽ ghế và bồn hoa.
  [349, 1281, 2241, 2820].forEach((x) => {
    html += '<img class="deco px deco-bin" src="' + IMG.bin + '" style="left:' + x + 'px;width:48px;height:60px" alt="Thùng rác">';
  });
  PLACES.forEach((p, i) => {
    const b = !!p.kind, assetName = BLD_ASSET[p.id];
    html += '<div class="zone" data-z="' + i + '" style="left:' + (p.x - p.w / 2 - 30) + "px;width:" + (p.w + 60) + 'px"></div>';
    html += `<div class="bld ${p.kind || ""}" data-i="${i}" style="left:${p.x - p.w / 2}px;width:${p.w}px;height:${p.h}px;--bg:url(assets/buildings/${assetName}_day.png);--bgn:url(assets/buildings/${assetName}_night.png)">` +
      '<div class="sign" style="' + box(SIGN[p.id]) + '">' + t("p_" + p.id) + "</div>" +
      (b ? '<div class="board" style="' + box(BOARD) + '">' + t("n_head") + "</div>" : "") +
      (p.id === "cafe" ? '<i class="note-fx n1"></i><i class="note-fx n2"></i><i class="note-fx n3"></i>' : "") +
      "</div>";
  });
  world.innerHTML = html;
  function syncNightSprites() {
    const night = document.body.classList.contains("dark");
    world.querySelectorAll("img[data-day-src][data-night-src]").forEach((img) => {
      const src = night ? img.dataset.nightSrc : img.dataset.daySrc;
      if (img.getAttribute("src") !== src) img.src = src;
    });
  }
  syncNightSprites();
  new MutationObserver(syncNightSprites).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  // Mây pixel art nằm ở phần trời phía trên, chuyển động chậm; ban đêm chỉ giữ ánh mây rất nhẹ.
  const sky = document.querySelector(".st-sky");
  let stars = "";
  for (let i = 0; i < 80; i++) stars += '<i class="star" style="left:' + (rnd(i * 3 + 1) * 100) + "%;top:" + (rnd(i * 7 + 2) * 58) + "%;width:" + (2 + Math.floor(rnd(i) * 3)) + "px;height:" + (2 + Math.floor(rnd(i) * 3)) + "px;animation-delay:" + (rnd(i * 5) * 3) + 's"></i>';
  sky.innerHTML = stars;
  // Mây trôi một chiều (trái → phải): vào từ ngoài màn hình, trôi hết thì xóa và sinh đám mới
  const still = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Lớp mây riêng: nằm trước dãy nhà ở xa nhưng phía sau các tòa nhà tương tác được
  const cloudBox = document.createElement("div");
  cloudBox.className = "st-clouds";
  $("street").insertBefore(cloudBox, world);
  let cloudNo = 0;
  function spawnCloud(progress) {
    const el = document.createElement("img"), w = 96 + Math.random() * 64, dur = (window.innerWidth + w) / (12 + Math.random() * 7);
    el.className = "st-cloud"; el.alt = ""; el.src = IMG.cloud;
    el.style.cssText = "width:" + w + "px;top:" + (cloudNo++ % 2 ? 7 + Math.random() * 7 : 18 + Math.random() * 12) + "vh;--from:" + -w + "px;--to:100vw;animation-duration:" + dur + "s;animation-delay:" + -dur * progress + "s";
    if (still) el.style.cssText += ";animation:none;left:" + progress * 100 + "%";
    el.addEventListener("animationend", () => { el.remove(); spawnCloud(0); });
    cloudBox.appendChild(el);
  }
  [0.08, 0.34, 0.6, 0.85].forEach(spawnCloud);
  charEl.className = "hero-char"; charEl.innerHTML = '<img class="px" width="64" height="96" alt="">'; const charImg = charEl.firstChild; charImg.src = IMG.stand; world.appendChild(charEl);
  btn.className = "act-btn"; btn.hidden = true; $("street").appendChild(btn);
  world.style.width = WORLD + "px";
  // Dải background pixel art lặp ngang, song song với chiều cuộn của phố.
  far.innerHTML = ""; mid.innerHTML = "";
  far.style.width = mid.style.width = WORLD + "px";
  far.classList.add("city-bg-layer", "city-bg-far");
  mid.classList.add("city-bg-layer", "city-bg-mid");

  // ---------- Bảng điều khiển / hộp thoại ----------
  const panel = $("stPanel"), card = $("stCard");
  function openPanel(htmlStr) { card.classList.remove("is-lift"); card.innerHTML = htmlStr; panel.hidden = false; $("stHint").classList.add("off"); }
  function closePanel() { panel.hidden = true; }
  const closeBtn = '<button type="button" data-close>Đóng</button>';
  function busPanel() {
    const now = new Date(), pad = (n) => String(n).padStart(2, "0"), days = t("days");
    const wait = 10 - (now.getMinutes() % 10), next = Math.floor(now.getMinutes() / 10) % 5;
    const tips = FALL_DATA.filter((c) => c.ok), tip = ft(tips[Math.floor(Math.random() * tips.length)])[0];
    const routes = PLACES.slice(1).map((p, i) => "<li><b>" + t("n_route") + " " + pad(i + 1) + "</b> " + esc(t("p_" + p.id)) + "<span>" + (i === next ? t("n_next", { m: wait }) : t("n_every")) + "</span></li>").join("");
    openPanel('<div class="notice"><div class="n-head"><span>' + t("n_head") + "</span><em>" + days[now.getDay()] + ", " + pad(now.getDate()) + "/" + pad(now.getMonth() + 1) + " • " + pad(now.getHours()) + ":" + pad(now.getMinutes()) + "</em></div>" +
      '<h3 class="n-title">' + esc(t("n_title", { n: MEMBERS.length, c: CITY_NAME })) + '</h3><p class="n-lede">' + t("n_lede") + '</p><ol class="n-members">' +
      MEMBERS.map((m, i) => "<li><b>" + esc(m.name) + "</b><small>" + t("n_citizen") + " " + pad(i + 1) + (m.dob ? " • " + t("n_born") + " " + esc(m.dob) : "") + (m.hobby ? " • " + t("n_hobby") + ": " + esc(m.hobby) : "") + "</small></li>").join("") + "</ol>" +
      '<div class="n-cols"><div><h4>' + t("n_bus") + '</h4><ul class="n-routes">' + routes + "</ul></div><div><h4>" + t("n_tip") + '</h4><p class="n-tip">“' + esc(tip) + '”</p></div></div>' +
      '<div class="n-foot">' + esc(t("n_foot", { c: CITY_NAME })) + '</div></div><div class="st-row"><button type="button" data-close>' + t("close") + "</button></div>");
  }
  function choicePanel() {
    const here = home.classList.contains("active") ? "home" : document.body.dataset.view;
    const floor = (no, page) => '<button type="button" class="floor' + (here === page ? " here" : "") + (no === "G" ? " lobby" : "") + '" data-floor="' + no + '" data-to="' + page + '"' + (here === page ? " disabled" : "") + '><span class="fl-no">' + no + "</span><span><b>" +
      t(no === "G" ? (here === "home" ? "l_g" : "l_exit") : "l_" + no) + "</b>" + (no === "G" ? "" : "<small>" + t("l_" + no + "s") + (here === page ? " • " + t("l_here") : "") + "</small>") + "</span></button>";
    openPanel('<div class="lift"><div class="lift-head"><span>' + t("l_title") + '</span><b class="lift-led">' + (here === "act3" ? "2" : here === "act2" ? "1" : "G") + '</b></div><p class="lift-hint">' + t("l_pick") + "</p>" +
      floor("2", "act3") + floor("1", "act2") + floor("G", "home") + '<button type="button" class="lift-out" data-close>' + t(here === "home" ? "l_out" : "close") + '</button><div class="lift-doors"><i></i><i></i></div></div>');
    card.classList.add("is-lift");
  }
  function rideTo(b) {
    const lift = card.querySelector(".lift");
    if (!lift || lift.classList.contains("moving")) return;
    lift.classList.add("moving"); b.classList.add("lit");
    const led = lift.querySelector(".lift-led"), target = b.dataset.floor, from = led.textContent;
    if (target === "2" && from === "G") setTimeout(() => (led.textContent = "1"), 450);
    setTimeout(() => (led.textContent = target), 800);
    setTimeout(() => window.sfx && sfx("ding"), 850);
    setTimeout(() => {
      if (panel.hidden) return;
      closePanel();
      if (b.dataset.to === "home") { S.x = PLACES.find((p) => p.id === "tech").x; S.target = null; }   // ra khỏi thang: đứng trước tòa nhà
      showPage(b.dataset.to);
    }, 1150);
  }
  document.body.appendChild(panel);   // để bảng thang máy hiện được ở cả các trang trong tòa nhà
  document.addEventListener("click", (e) => { if (e.target.closest(".lift-btn")) choicePanel(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) closePanel(); });
  panel.addEventListener("click", (e) => { const f = e.target.closest("[data-to]"); if (f) rideTo(f); });
  document.addEventListener("keydown", (e) => {
    if (panel.hidden || !["1", "2", "g", "G"].includes(e.key)) return;
    const f = card.querySelector('[data-floor="' + e.key.toUpperCase() + '"]:not(:disabled)'); if (f) rideTo(f);
  });
  function act(p) {
    if (!p) return;
    $("stHint").classList.add("off");
    if (p.page) showPage(p.page); else if (p.choices) choicePanel(p); else busPanel();
  }
  panel.addEventListener("click", (e) => {
    if (e.target === panel || e.target.closest("[data-close]") || e.target.closest("[data-page]")) closePanel();
  });

  // ---------- "Địa điểm đi" ----------
  const places = $("stPlaces");
  const buildMenu = () => { places.innerHTML = PLACES.map((p) => '<button type="button" data-walk="' + p.id + '">' + t(p.id === "bus" ? "m_bus" : "p_" + p.id) + "</button>").join(""); };
  buildMenu();
  $("stPlacesBtn").addEventListener("click", (e) => { e.stopPropagation(); places.hidden = !places.hidden; });
  places.addEventListener("click", (e) => {
    places.hidden = true;
    const w = e.target.closest("[data-walk]");
    if (w) { S.x = PLACES.find((p) => p.id === w.dataset.walk).x; S.target = null; S.left = S.right = false; $("stHint").classList.add("off"); }   // dịch chuyển tức thì tới địa điểm
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".st-drop")) places.hidden = true; });
  window.addEventListener("blur", () => { S.left = S.right = false; });
  document.addEventListener("visibilitychange", () => { S.left = S.right = false; });
  onLang(() => {
    document.title = CITY_NAME + " • " + t("city_sub");
    document.querySelectorAll(".logo").forEach((l) => (l.innerHTML = "<span>" + CITY_NAME + '</span><span class="logo-sub"> • ' + t("city_sub") + "</span>"));
    setTitle(); buildMenu(); closePanel(); S.active = -1;
    const bd = world.querySelector(".board"); if (bd) bd.textContent = t("n_head");
    world.querySelectorAll(".bld").forEach((b) => (b.querySelector(".sign").textContent = t("p_" + PLACES[+b.dataset.i].id)));
  });

  // ---------- Điều khiển ----------
  btn.addEventListener("click", (e) => { e.stopPropagation(); act(S.active); });
  world.addEventListener("click", (e) => {
    if (e.target === btn || btn.contains(e.target)) return;
    const b = e.target.closest(".bld");
    S.target = b ? PLACES[+b.dataset.i].x : Math.max(40, Math.min(WORLD - 40, e.clientX + S.cam));
  });
  const homeOn = () => home.classList.contains("active");
  document.addEventListener("keydown", (e) => {
    if (!homeOn() || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === "Escape") { closePanel(); places.hidden = true; return; }
    if (!panel.hidden) return;
    const k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") { S.left = true; e.preventDefault(); }
    else if (k === "arrowright" || k === "d") { S.right = true; e.preventDefault(); }
    else if (["arrowup", "w", "e", "enter", " "].includes(k) && S.active && document.activeElement.tagName !== "BUTTON") { e.preventDefault(); act(S.active); }
  });
  document.addEventListener("keyup", (e) => {
    const k = e.key.toLowerCase();
    if (k === "arrowleft" || k === "a") S.left = false;
    if (k === "arrowright" || k === "d") S.right = false;
  });
  [["padL", "left"], ["padR", "right"]].forEach(([id, key]) => {
    const el = $(id);
    el.addEventListener("pointerdown", (e) => { e.preventDefault(); S[key] = true; });
    ["pointerup", "pointerleave", "pointercancel"].forEach((ev) => el.addEventListener(ev, () => (S[key] = false)));
  });

  // ---------- Vòng lặp ----------
  const cars = [], CAR_SPEED = 430, CAR_SRC = ["#22d3ee", "#ef4444", "#fbbf24", "#e2e8f0"];
  let carWait = 0.3;
  function traffic(dt, vw) {
    carWait -= dt;
    const tail = cars[cars.length - 1], isBus = Math.random() < 0.18, w = isBus ? 160 : 96, from = S.cam - w - 20;
    if (carWait <= 0 && cars.length < 4 && (!tail || tail.x > from + tail.w + 80)) {
      const c = CAR_SRC[Math.floor(Math.random() * CAR_SRC.length)], day = isBus ? IMG.bus : IMG.car(c), night = isBus ? IMG.busNight : IMG.carNight(c);
      const el = document.createElement("div"); el.className = "car"; el.style.cssText = "left:0;width:" + w + "px;bottom:calc(var(--gh) * .04)";
      el.innerHTML = '<img class="px night-swap" alt="" data-day-src="' + day + '" data-night-src="' + night + '"><i class="beam"></i>';
      el.firstChild.src = document.body.classList.contains("dark") ? night : day;
      world.appendChild(el); cars.push({ el, x: from, w }); carWait = 0.9 + Math.random() * 1.8;
    }
    for (let i = cars.length - 1; i >= 0; i--) {
      const c = cars[i]; c.x += CAR_SPEED * dt;
      if (c.x > S.cam + vw + 40 || c.x < S.cam - vw - 400) { c.el.remove(); cars.splice(i, 1); }   // ra khỏi màn hình thì xóa
      else c.el.style.transform = "translateX(" + c.x + "px)";
    }
  }
  function frame(ts) {
    requestAnimationFrame(frame);
    const on = homeOn();
    if (on !== S.wasHome) { document.body.classList.toggle("on-home", on); S.wasHome = on; S.last = ts; }
    if (!on) { S.left = S.right = false; return; }
    const dt = Math.min(0.05, (ts - S.last) / 1000 || 0); S.last = ts;
    let v = (S.right ? 1 : 0) - (S.left ? 1 : 0);
    if (v) S.target = null;
    else if (S.target !== null && panel.hidden) {
      const d = S.target - S.x;
      if (Math.abs(d) < 6) { S.x = S.target; S.target = null; } else v = Math.sign(d);
    }
    if (v && ts - (S.step || 0) > 270) { S.step = ts; window.sfx && sfx("step"); }
    if (v) { S.x = Math.max(40, Math.min(WORLD - 40, S.x + v * SPEED * dt)); S.dir = v; }
    world.classList.toggle("music-on", typeof ytmAudio !== "undefined" && !ytmAudio.paused);
    charEl.classList.toggle("walk", !!v);
    charImg.src = v ? [IMG.w1, IMG.w2, IMG.w3, IMG.w4, IMG.w5, IMG.w6][Math.floor(ts / 115) % 6] : (ts % 3000 < 150 ? IMG.blink : IMG.stand);
    charImg.style.transform = S.dir < 0 ? "scaleX(-1)" : "";
    charEl.style.left = S.x + "px";
    const vw = home.clientWidth || innerWidth, maxCam = Math.max(0, WORLD - vw);
    S.cam = Math.max(0, Math.min(maxCam, S.x - vw / 2));
    world.style.transform = "translateX(" + -S.cam + "px)";
    traffic(dt, vw);
    mid.style.transform = "translateX(" + -S.cam * 0.5 + "px)";
    far.style.transform = "translateX(" + -S.cam * 0.25 + "px)";
    const a = PLACES.find((p) => Math.abs(S.x - p.x) <= p.w / 2 + 30) || null;
    if (a !== S.active) {
      S.active = a;
      world.querySelectorAll(".zone").forEach((z) => z.classList.toggle("on", !!a && PLACES[+z.dataset.z] === a));
      world.querySelectorAll(".bld").forEach((b) => b.classList.toggle("on", !!a && PLACES[+b.dataset.i] === a));
      btn.hidden = !a;
      if (a) { btn.innerHTML = t("b_" + a.id) + "<small>" + t("key") + "</small>"; }
    }
  }
  window.markDone = () => { setTimeout(() => window.sfx && sfx("win"), 250); };   // chỉ phát nhạc hoàn thành
  window.PX_IMG = IMG;   // chia sẻ sprite pixel cho minigame
  requestAnimationFrame(frame);
})();
