// ===================== CÀI ĐẶT: giao diện sáng/tối + ngôn ngữ =====================
(function () {
  const pop = document.getElementById("setPop"), lbl = document.getElementById("setThemeLbl"), ico = document.getElementById("setThemeIco");
  const svg = (p) => '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + p + "</svg>";
  const SUN = svg('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>');
  const MOON = svg('<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>');
  const GEAR = svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>');
  document.querySelectorAll(".set-gear").forEach((g) => (g.innerHTML = GEAR));
  function refresh() {
    const dark = document.body.classList.contains("dark");
    ico.innerHTML = dark ? MOON : SUN; lbl.textContent = dark ? t("dark") : t("light");
    pop.querySelectorAll("[data-lang]").forEach((b) => b.classList.toggle("on", b.dataset.lang === LANG));
  }
  const toggle = (open) => { pop.hidden = open === undefined ? !pop.hidden : !open; };
  document.querySelectorAll(".set-btn").forEach((b) => b.addEventListener("click", (e) => { e.stopPropagation(); toggle(); }));
  document.getElementById("setTheme").addEventListener("click", () => themeToggle.click());
  pop.addEventListener("click", (e) => { e.stopPropagation(); const l = e.target.closest("[data-lang]"); if (l) setLang(l.dataset.lang); });
  document.addEventListener("click", () => toggle(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") toggle(false); });
  new MutationObserver(refresh).observe(document.body, { attributes: true, attributeFilter: ["class"] });
  onLang(refresh); applyLang(); refresh();
})();
