/* ==========================================================================
   DECK ENGINE — navegación, modal de ampliación y mapa de diapositivas
   ========================================================================== */
window.DeckEngine = (() => {
  let slides = [];
  let cur = 0;
  let lastFocused = null;
  const listeners = [];

  function onSlideChange(cb) { listeners.push(cb); }

  function goSlide(idx) {
    if (idx < 0 || idx >= slides.length) return;
    slides.forEach((s, i) => {
      s.classList.remove("active", "prev");
      if (i === idx) {
        s.classList.add("active");
        s.scrollTop = 0;
      } else if (i < idx) {
        s.classList.add("prev");
      }
    });
    cur = idx;

    const meta = window.APP_DATA.slidesMeta[cur];
    const speaker = window.APP_DATA.team[meta.speakerIdx];

    document.querySelectorAll(".ndot").forEach((d, i) => d.classList.toggle("active", i === cur));
    document.getElementById("dockCount").textContent = `${String(cur + 1).padStart(2, "0")} / ${slides.length}`;
    document.getElementById("topProgress").style.width = `${((cur + 1) / slides.length) * 100}%`;
    document.getElementById("hudSpeaker").textContent = `${speaker.shortName} · Bloque ${speaker.id}`;

    listeners.forEach((fn) => fn(cur));
  }

  function next() { goSlide(cur + 1); }
  function prev() { goSlide(cur - 1); }

  function toggleTheme() {
    const root = document.documentElement;
    const nextTheme = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", nextTheme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.innerHTML = nextTheme === "dark"
        ? `${window.Icons.svg("sun", 14)} <span class="hud-btn-label">Papel</span>`
        : `${window.Icons.svg("moon", 14)} <span class="hud-btn-label">Chasis</span>`;
    }
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {});
    else document.exitFullscreen().catch(() => {});
  }

  function openModal(title, htmlContent, extraButtons = "") {
    lastFocused = document.activeElement;
    document.getElementById("focusTitle").textContent = title;
    document.getElementById("focusExtraBtns").innerHTML =
      extraButtons + `<button id="modalCloseBtn" class="hud-btn btn-outline" onclick="DeckEngine.closeModal()">${window.Icons.svg("x", 14)} Cerrar (Esc)</button>`;
    document.getElementById("focusBody").innerHTML = htmlContent;
    document.getElementById("focusModal").classList.add("open");
    const closeBtn = document.getElementById("modalCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    document.getElementById("focusModal").classList.remove("open");
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  function openOverview() {
    const items = window.APP_DATA.slidesMeta.map((m, i) => {
      const sp = window.APP_DATA.team[m.speakerIdx];
      return `
        <div class="ov-card ${i === cur ? "current" : ""}" onclick="DeckEngine.goSlide(${i}); DeckEngine.closeModal();">
          <div class="ov-who">${sp.shortName}</div>
          <div class="ov-title">${m.title}</div>
        </div>`;
    }).join("");
    openModal("Diapositivas", `<div class="ov-grid">${items}</div>`);
  }

  /* Contadores animados de la última diapositiva */
  function animateKpis() {
    document.querySelectorAll(".kpi-counter").forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const suffix = el.dataset.suffix || "";
      const start = performance.now();
      const duration = 800;
      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function shouldIgnoreSwipe(target) {
    if (!target || typeof target.closest !== "function") return false;
    if (target.closest("#umlViewer, #umlViewport, .uml-viewer, .uml-workspace, .uml-stage, .uml-full-viewport")) return true;
    if (target.closest("pre, table, .table-plate, .code-tabs, .uml-presets, .schematic-plate, .code-card, button, a, input, select, textarea")) return true;
    let el = target;
    while (el && el !== document.body && !el.classList.contains("slide")) {
      if (el.scrollWidth > el.clientWidth + 2) {
        const ox = getComputedStyle(el).overflowX;
        if (ox === "auto" || ox === "scroll") return true;
      }
      el = el.parentElement;
    }
    return false;
  }

  function initTouchSwipe() {
    const stage = document.querySelector(".stage");
    if (!stage) return;
    let startX = 0, startY = 0, startTime = 0, tracking = false;

    stage.addEventListener("touchstart", (e) => {
      const modalOpen = document.getElementById("focusModal").classList.contains("open");
      if (modalOpen || e.touches.length !== 1 || shouldIgnoreSwipe(e.target)) {
        tracking = false;
        return;
      }
      const t = e.touches[0];
      startX = t.clientX;
      startY = t.clientY;
      startTime = Date.now();
      tracking = true;
    }, { passive: true });

    stage.addEventListener("touchmove", (e) => {
      if (e.touches.length > 1) tracking = false;
    }, { passive: true });

    stage.addEventListener("touchend", (e) => {
      if (!tracking || !e.changedTouches || e.changedTouches.length !== 1) {
        tracking = false;
        return;
      }
      tracking = false;
      const t = e.changedTouches[0];
      const dx = t.clientX - startX;
      const dy = t.clientY - startY;
      const dt = Date.now() - startTime;
      if (dt > 800) return;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) next();
        else prev();
      }
    }, { passive: true });

    stage.addEventListener("touchcancel", () => { tracking = false; }, { passive: true });
  }

  function init() {
    slides = Array.from(document.querySelectorAll(".slide"));
    const dotsNav = document.getElementById("dotsNav");
    dotsNav.innerHTML = "";
    slides.forEach((_, i) => {
      const d = document.createElement("div");
      d.className = "ndot" + (i === 0 ? " active" : "");
      d.title = window.APP_DATA.slidesMeta[i].title;
      d.onclick = () => goSlide(i);
      dotsNav.appendChild(d);
    });

    document.addEventListener("keydown", (e) => {
      const modalOpen = document.getElementById("focusModal").classList.contains("open");
      if (e.key === "Escape") { closeModal(); return; }
      if (modalOpen) return;
      const k = e.key.toLowerCase();
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") { e.preventDefault(); next(); }
      else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); prev(); }
      else if (e.key === "Home") goSlide(0);
      else if (e.key === "End") goSlide(slides.length - 1);
      else if (k === "f") toggleFullscreen();
      else if (k === "g") openOverview();
      else if (k === "t") toggleTheme();
    });

    onSlideChange((idx) => { if (idx === slides.length - 1) animateKpis(); });
    initTouchSwipe();
    goSlide(0);
  }

  return { init, goSlide, next, prev, toggleTheme, toggleFullscreen, openModal, closeModal, openOverview, onSlideChange };
})();
