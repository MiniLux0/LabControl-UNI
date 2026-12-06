/* ==========================================================================
   STATE MACHINE SIMULATOR — SVG Photon Particle Transition Animator
   ========================================================================== */
window.StateSimulator = (() => {
  let st = 1;
  const NAMES = ["", "Disponible", "Prestado", "En mantenimiento", "Fuera de servicio"];

  function clearEdges() {
    document.querySelectorAll("#stateSvg .flow-edge").forEach((e) => e.classList.remove("lit"));
  }

  function updateNodes() {
    for (let i = 1; i <= 4; i++) {
      const el = document.getElementById(`node${i}`);
      if (el) el.classList.toggle("active", i === st);
    }
  }

  /* Smooth glowing photon traveling along exact SVG transition path */
  function animatePhoton(pathId, color) {
    const path = document.getElementById(pathId);
    const photon = document.getElementById("statePhoton");
    if (!path || !photon) return;
    const len = path.getTotalLength();
    photon.setAttribute("fill", color);
    photon.style.opacity = "1";
    const start = performance.now();
    const dur = 540;
    function step(now) {
      const t = Math.min(1, (now - start) / dur);
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pt = path.getPointAtLength(len * eased);
      photon.setAttribute("cx", pt.x);
      photon.setAttribute("cy", pt.y);
      if (t < 1) requestAnimationFrame(step);
      else setTimeout(() => { photon.style.opacity = "0"; }, 180);
    }
    requestAnimationFrame(step);
  }

  function logMessage(text, isError) {
    const box = document.getElementById("simConsole");
    if (!box) return;
    box.classList.remove("err");
    void box.offsetWidth; // trigger reflow for shake animation
    if (isError) box.classList.add("err");
    box.firstElementChild.textContent = `Equipo 101 · Osciloscopio · ${text}`;
  }

  function setDirect(n) {
    st = n;
    clearEdges();
    updateNodes();
    logMessage(`Estado seleccionado → ${st} (${NAMES[st]}).`, false);
  }

  function cssVar(name, fallback) {
    return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
  }

  function run(action) {
    clearEdges();
    let msg = "", err = false, edge = "", color = cssVar("--green", "#1B6E43");

    if (action === "reset") {
      st = 1; msg = "Reiniciado → Estado 1 (Disponible).";
    } else if (action === "prestar") {
      if (st === 1) { st = 2; edge = "e_1_2"; color = cssVar("--blue", "#2C4A63"); msg = "Préstamo realizado. → Estado 2 (Prestado)."; }
      else { err = true; msg = 'Rechazado: "Equipo no disponible." (Requiere Estado 1)'; }
    } else if (action === "dev_ok") {
      if (st === 2) { st = 1; edge = "e_2_1"; color = cssVar("--green", "#1B6E43"); msg = "Devolución sin daño. → Vuelve a Estado 1 (Disponible)."; }
      else { err = true; msg = 'Rechazado: "No existe un préstamo activo para ese equipo."'; }
    } else if (action === "dev_danio") {
      if (st === 2) { st = 3; edge = "e_2_3"; color = cssVar("--amber", "#B45309"); msg = "Devolución con daño. → Pasa automáticamente a Estado 3 (En mantenimiento)."; }
      else { err = true; msg = 'Rechazado: "No existe un préstamo activo para ese equipo."'; }
    } else if (action === "mant") {
      if (st === 1) { st = 3; edge = "e_1_3"; color = cssVar("--amber", "#B45309"); msg = "Equipo enviado a mantenimiento. → Estado 3 (En mantenimiento)."; }
      else { err = true; msg = 'Rechazado: "No se puede cambiar el estado de este equipo."'; }
    } else if (action === "rep") {
      if (st === 3) { st = 1; edge = "e_3_1"; color = cssVar("--green", "#1B6E43"); msg = "Estado actualizado (Reparado). → Vuelve a Estado 1 (Disponible)."; }
      else { err = true; msg = "Rechazado: El equipo debe estar en Estado 3 (En mantenimiento)."; }
    } else if (action === "baja") {
      if (st === 3) { st = 4; edge = "e_3_4"; color = cssVar("--red", "#A61C28"); msg = "Estado actualizado (Irreparable). → Estado terminal 4 (Fuera de servicio)."; }
      else { err = true; msg = "Rechazado: Solo equipos en Estado 3 pueden pasar a Irreparable."; }
    }

    updateNodes();
    if (edge) {
      document.getElementById(edge).classList.add("lit");
      animatePhoton(edge, color);
    }
    logMessage(msg, err);
  }

  return { run, setDirect };
})();
