/* ==========================================================================
   UML CAMERA ENGINE — Resolution-Independent Box Fit, Cursor-Anchored Zoom,
   Zero-Latency Drag Pan, Luminous Focus Ring & Fullscreen Camera Presets
   ========================================================================== */
window.UmlViewport = (() => {
  function createCamera(viewportEl, imgEl, ringEl, controlsBottomReserve) {
    const state = {
      s: 1, tx: 0, ty: 0,
      baseW: 0, baseH: 0,
      renderScale: 1,
      crispTimer: null,
      dragging: false, startX: 0, startY: 0,
      activeZone: "all"
    };

    function measureBase() {
      const vw = viewportEl.clientWidth;
      const vh = viewportEl.clientHeight;
      if (!vw || !vh || !imgEl.naturalWidth) return false;
      const ar = imgEl.naturalWidth / imgEl.naturalHeight;
      const usableH = Math.max(120, vh - controlsBottomReserve);
      let bw, bh;
      if ((vw * 0.96) / (usableH * 0.96) > ar) {
        bh = usableH * 0.96;
        bw = bh * ar;
      } else {
        bw = vw * 0.96;
        bh = bw / ar;
      }
      const resized = Math.abs(bw - state.baseW) > 0.5 || Math.abs(bh - state.baseH) > 0.5;
      state.baseW = bw;
      state.baseH = bh;
      if (resized) {
        state.renderScale = 1;
        imgEl.style.transition = "none";
        imgEl.style.width = `${bw.toFixed(2)}px`;
        imgEl.style.height = `${bh.toFixed(2)}px`;
      }
      return true;
    }

    /* Re-rasteriza el SVG a su tamaño real al terminar el zoom para nitidez vectorial 100% */
    function commitCrisp() {
      if (!state.baseW) return;
      state.renderScale = state.s;
      imgEl.style.transition = "none";
      imgEl.style.width = `${(state.baseW * state.renderScale).toFixed(2)}px`;
      imgEl.style.height = `${(state.baseH * state.renderScale).toFixed(2)}px`;
      imgEl.style.transform = `translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) scale(1)`;
    }

    function render(smooth) {
      clearTimeout(state.crispTimer);
      const rel = state.s / state.renderScale;
      imgEl.style.transition = smooth ? "transform 0.48s cubic-bezier(.16, 1, .3, 1)" : "none";
      imgEl.style.transform = `translate3d(${state.tx.toFixed(2)}px, ${state.ty.toFixed(2)}px, 0) scale(${rel.toFixed(4)})`;
      if (Math.abs(rel - 1) > 0.002) {
        state.crispTimer = setTimeout(commitCrisp, smooth ? 500 : 120);
      }
    }

    function flashRing(box) {
      if (!ringEl) return;
      if (!box) {
        ringEl.style.opacity = "0";
        return;
      }
      const rx = state.tx + state.s * (box.x * state.baseW);
      const ry = state.ty + state.s * (box.y * state.baseH);
      const rw = state.s * (box.w * state.baseW);
      const rh = state.s * (box.h * state.baseH);
      ringEl.style.transition = "all 0.52s cubic-bezier(.16, 1, .3, 1), opacity 0.35s ease";
      ringEl.style.left = `${rx}px`;
      ringEl.style.top = `${ry}px`;
      ringEl.style.width = `${rw}px`;
      ringEl.style.height = `${rh}px`;
      ringEl.style.opacity = "1";
      clearTimeout(ringEl._hideTimer);
      ringEl._hideTimer = setTimeout(() => { ringEl.style.opacity = "0"; }, 1700);
    }

    function fitZone(zoneKey, smooth = true) {
      if (!measureBase()) return;
      const z = window.APP_DATA.umlZones[zoneKey] || window.APP_DATA.umlZones.all;
      state.activeZone = zoneKey;

      const vw = viewportEl.clientWidth;
      const vh = viewportEl.clientHeight;
      const usableH = Math.max(120, vh - controlsBottomReserve);
      const pad = zoneKey === "all" ? 0.96 : 0.88;

      const boxW = z.box.w * state.baseW;
      const boxH = z.box.h * state.baseH;
      const targetScale = Math.min(4.6, Math.max(0.85, Math.min((vw * pad) / boxW, (usableH * pad) / boxH)));

      const cx = (z.box.x + z.box.w / 2) * state.baseW;
      const cy = (z.box.y + z.box.h / 2) * state.baseH;

      state.s = targetScale;
      state.tx = vw / 2 - targetScale * cx;
      state.ty = usableH / 2 + 4 - targetScale * cy;

      render(smooth);
      flashRing(z.highlight ? z.box : null);
    }

    function zoomAt(factor, clientX, clientY, smooth = false) {
      if (!state.baseW && !measureBase()) return;
      const rect = viewportEl.getBoundingClientRect();
      const mx = clientX !== undefined ? clientX - rect.left : rect.width / 2;
      const my = clientY !== undefined ? clientY - rect.top : (rect.height - controlsBottomReserve) / 2;

      const nextS = Math.min(5.0, Math.max(0.75, state.s * factor));
      const ratio = nextS / state.s;
      state.tx = mx - (mx - state.tx) * ratio;
      state.ty = my - (my - state.ty) * ratio;
      state.s = nextS;
      if (ringEl) ringEl.style.opacity = "0";
      render(smooth);
    }

    /* Events: Cursor-Anchored Wheel, Zero-Latency Drag, Smart Double-Click */
    viewportEl.addEventListener("wheel", (e) => {
      e.preventDefault();
      zoomAt(e.deltaY < 0 ? 1.18 : 1 / 1.18, e.clientX, e.clientY, false);
    }, { passive: false });

    viewportEl.addEventListener("mousedown", (e) => {
      if (e.target.closest("button")) return;
      state.dragging = true;
      state.startX = e.clientX - state.tx;
      state.startY = e.clientY - state.ty;
      if (ringEl) ringEl.style.opacity = "0";
    });

    viewportEl.addEventListener("dblclick", (e) => {
      if (e.target.closest("button")) return;
      if (state.s < 1.55) zoomAt(2.25 / state.s, e.clientX, e.clientY, true);
      else fitZone("all", true);
    });

    window.addEventListener("mousemove", (e) => {
      if (!state.dragging) return;
      state.tx = e.clientX - state.startX;
      state.ty = e.clientY - state.startY;
      render(false);
    });

    window.addEventListener("mouseup", () => { state.dragging = false; });

    return { fitZone, zoomAt, state };
  }

  let inlineCam = null;
  let fullCam = null;

  function setPresetButtonActive(containerSelector, zoneKey) {
    document.querySelectorAll(`${containerSelector} .preset-chip`).forEach((b) => {
      b.classList.toggle("active", b.dataset.zone === zoneKey);
    });
  }

  function focus(zoneKey, btn) {
    if (btn) setPresetButtonActive("#umlPresetsBar", zoneKey);
    else setPresetButtonActive("#umlPresetsBar", zoneKey);
    if (inlineCam) inlineCam.fitZone(zoneKey, true);
  }

  function zoomStep(mult) {
    if (inlineCam) inlineCam.zoomAt(mult, undefined, undefined, true);
  }

  function focusFull(zoneKey) {
    setPresetButtonActive("#fullUmlPresets", zoneKey);
    if (fullCam) fullCam.fitZone(zoneKey, true);
  }

  function fullZoom(mult) {
    if (fullCam) fullCam.zoomAt(mult, undefined, undefined, true);
  }

  function openFullscreen() {
    const src = window.APP_DATA.project.umlAsset;
    const zones = window.APP_DATA.umlZones;
    const presetBtns = Object.keys(zones).map((k) =>
      `<button class="preset-chip ${k === "all" ? "active" : ""}" data-zone="${k}" onclick="UmlViewport.focusFull('${k}')">${zones[k].label}</button>`
    ).join("");

    const extra = `
      <div id="fullUmlPresets" style="display:flex; gap:6px; flex-wrap:wrap; margin-right:8px;">${presetBtns}</div>
      <button class="hud-btn" onclick="UmlViewport.fullZoom(0.8)">−</button>
      <button class="hud-btn" onclick="UmlViewport.fullZoom(1.25)">+</button>`;

    window.DeckEngine.openModal(
      "Diagrama de clases · Rueda para acercar · Arrastra para mover",
      `<div class="uml-full-viewport" id="fullUmlVp">
         <img id="fullUmlImg" src="${src}" alt="UML 2.5 Fullscreen"/>
         <div class="uml-focus-ring" id="fullUmlRing"></div>
       </div>`,
      extra
    );

    const vp = document.getElementById("fullUmlVp");
    const im = document.getElementById("fullUmlImg");
    const rg = document.getElementById("fullUmlRing");
    fullCam = createCamera(vp, im, rg, 16);

    const startFit = () => fullCam.fitZone(inlineCam ? inlineCam.state.activeZone : "all", false);
    if (im.complete && im.naturalWidth) requestAnimationFrame(startFit);
    else im.onload = () => requestAnimationFrame(startFit);
  }

  function renderPresetButtons() {
    const bar = document.getElementById("umlPresetsBar");
    if (!bar) return;
    const zones = window.APP_DATA.umlZones;
    bar.innerHTML = Object.keys(zones).map((k) =>
      `<button class="preset-chip ${k === "all" ? "active" : ""}" data-zone="${k}" onclick="UmlViewport.focus('${k}', this)">${zones[k].label}</button>`
    ).join("");
  }

  function init() {
    const viewer = document.getElementById("umlViewer");
    const img = document.getElementById("umlImg");
    const ring = document.getElementById("umlRing");
    if (!viewer || !img) return;

    renderPresetButtons();
    img.src = window.APP_DATA.project.umlAsset;
    inlineCam = createCamera(viewer, img, ring, 12);

    /* Atajos rápidos en Diapositiva 7 (o en UML pantalla completa): 0..5 y +/- */
    const zoneKeys = ["all", "lab", "equipo", "prestamo", "estudiante", "relaciones"];
    document.addEventListener("keydown", (e) => {
      const modalOpen = document.getElementById("focusModal").classList.contains("open");
      const fullOpen = modalOpen && !!document.getElementById("fullUmlVp");
      const slideActive = viewer.closest(".slide")?.classList.contains("active");
      if (!fullOpen && (modalOpen || !slideActive)) return;

      if (e.key >= "0" && e.key <= "5") {
        const key = zoneKeys[Number(e.key)];
        if (fullOpen) focusFull(key);
        else focus(key);
      } else if (e.key === "+" || e.key === "=") {
        if (fullOpen) fullZoom(1.25);
        else zoomStep(1.25);
      } else if (e.key === "-") {
        if (fullOpen) fullZoom(0.8);
        else zoomStep(0.8);
      }
    });

    const refit = () => inlineCam.fitZone(inlineCam.state.activeZone, false);
    if (img.complete && img.naturalWidth) requestAnimationFrame(refit);
    else img.onload = () => requestAnimationFrame(refit);

    window.addEventListener("resize", () => {
      if (inlineCam) inlineCam.fitZone(inlineCam.state.activeZone, false);
      if (fullCam && document.getElementById("focusModal").classList.contains("open")) {
        fullCam.fitZone(fullCam.state.activeZone, false);
      }
    });

    /* Refit cleanly whenever Slide 7 becomes active (in case viewport resized while hidden) */
    if (window.DeckEngine && window.DeckEngine.onSlideChange) {
      window.DeckEngine.onSlideChange((idx) => {
        if (idx === 6 && inlineCam) {
          requestAnimationFrame(() => inlineCam.fitZone(inlineCam.state.activeZone, false));
        }
      });
    }
  }

  return { init, focus, zoomStep, openFullscreen, focusFull, fullZoom };
})();
