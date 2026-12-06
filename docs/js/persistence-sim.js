/* ==========================================================================
   PERSISTENCE SIMULATOR & C++ SYNTAX HIGHLIGHTER
   ========================================================================== */
window.PersistenceSim = (() => {
  let corrupt = false;

  function highlightCpp(src) {
    let s = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const KW = /^(int|bool|void|if|else|for|while|return|true|false|class|private|public|const|static|constexpr|auto|size_t|static_cast)$/;
    const TY = /^(string|vector|ostream|ofstream|ifstream|cout|cin|endl|getline)$/;
    /* Una sola pasada: evita que un resaltado vuelva a procesar el HTML de otro */
    s = s.replace(/(\/\/[^\n]*)|("(?:[^"\\\n]|\\.)*")|\b([A-Za-z_]\w*)\b/g, (m, cm, st, id) => {
      if (cm) return `<span class="cm">${cm}</span>`;
      if (st) return `<span class="st">${st}</span>`;
      if (KW.test(id)) return `<span class="kw">${id}</span>`;
      if (TY.test(id)) return `<span class="ty">${id}</span>`;
      return m;
    });    return s;
  }

  function toggleCorrupt() {
    corrupt = !corrupt;
    const btn = document.getElementById("btnCorruptSim");
    btn.classList.toggle("active", corrupt);
    btn.innerHTML = corrupt
      ? `${window.Icons.svg("check", 14)} Restaurar estado normal`
      : `${window.Icons.svg("shield", 14)} Simular archivo faltante`;

    document.getElementById("pBoxLeft").style.stroke = corrupt ? "var(--red)" : "var(--green)";
    document.getElementById("pBoxLeftLine2").textContent = corrupt ? "[X] prestamos.txt FALTANTE" : "prestamos.txt";
    document.getElementById("pBoxLeftStatus").textContent = corrupt ? "Error: archivo incompleto detectado" : "OK: 3/3 archivos íntegros";
    document.getElementById("pBoxLeftStatus").style.fill = corrupt ? "var(--red)" : "var(--green)";
    document.getElementById("pBoxMid").style.stroke = corrupt ? "var(--red)" : "var(--blue)";
    document.getElementById("pBoxMidStatus").textContent = corrupt ? "Abortado: main() retorna 1 sin sobreescribir" : "OK: validación cruzada verificada";
    document.getElementById("pBoxMidStatus").style.fill = corrupt ? "var(--red)" : "var(--green)";
    document.getElementById("pArrLoad").style.stroke = corrupt ? "var(--red)" : "var(--green)";
  }

  return { highlightCpp, toggleCorrupt };
})();
