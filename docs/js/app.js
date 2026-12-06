/* ==========================================================================
   APP BOOTSTRAP — Hydrates All Views Dynamically from window.APP_DATA
   ========================================================================== */
window.App = (() => {
  let curCodeIdx = 0;
  let curReportIdx = 0;

  function renderHero() {
    const p = window.APP_DATA.project;
    document.getElementById("hudBrandName").textContent = p.name;
    const titleEl = document.getElementById("heroTitle");
    titleEl.setAttribute("aria-label", p.name);
    let charIdx = 0;
    titleEl.innerHTML = p.name.split(" ").map((word, lineIdx) => {
      const chars = Array.from(word).map((ch) =>
        `<span class="hero-char" style="--i:${charIdx++}">${ch}</span>`
      ).join("");
      return `<span class="hero-line${lineIdx > 0 ? " hero-line-accent" : ""}" aria-hidden="true">${chars}</span>`;
    }).join("");
    document.getElementById("heroSubtitle").textContent = p.subtitle;

    document.getElementById("heroStats").innerHTML = p.stats.map((s) => `
      <div class="stat-pill">
        <div class="sv">${s.value}</div>
        <div class="sl">${s.label}</div>
      </div>`).join("");

    document.getElementById("heroRoster").innerHTML =
      `<div class="roster-title">Equipo de exposición</div>` +
      window.APP_DATA.team.map((m) => `
        <div class="roster-card" style="--c-accent:${m.accent};" onclick="DeckEngine.goSlide(${m.startSlideIndex})">
          <div class="rc-top"><span>${m.block}</span><span>${m.slidesLabel}</span></div>
          <div class="rc-name">${m.name}</div>
          <div class="rc-code">Código: ${m.code}</div>
        </div>`).join("");
  }

  function renderModules() {
    const list = document.getElementById("consoleMenuList");
    list.innerHTML = window.APP_DATA.modules.map((m, idx) => `
      <div class="term-opt ${idx === 0 ? "active" : ""}" onclick="App.selectModule(${idx}, this)">
        <span>${m.menuLabel}</span>
        <span style="color:#64748B;">${m.badge}</span>
      </div>`).join("") + `
      <div class="term-opt" style="opacity:0.65; cursor:default;"><span>6. Guardar datos</span><span style="color:#64748B;">guardarDatos()</span></div>
      <div class="term-opt" style="opacity:0.65; cursor:default;"><span>0. Salir</span><span style="color:#64748B;">Fin seguro</span></div>`;
    selectModule(0);
  }

  function selectModule(idx, el) {
    document.querySelectorAll("#consoleMenuList .term-opt").forEach((o) => o.classList.remove("active"));
    if (el) el.classList.add("active");
    else {
      const first = document.querySelectorAll("#consoleMenuList .term-opt")[idx];
      if (first) first.classList.add("active");
    }
    const m = window.APP_DATA.modules[idx];
    document.getElementById("termSelNum").textContent = m.id;
    document.getElementById("modMethodTag").textContent = m.methodTag;
    document.getElementById("modCounterTag").textContent = `Módulo ${m.id} de ${window.APP_DATA.modules.length}`;
    document.getElementById("modTitle").textContent = m.title;
    document.getElementById("modDesc").textContent = m.desc;
    document.getElementById("modChips").innerHTML = m.chips.map((c) => `<span class="sub-chip">${c}</span>`).join("");
    document.getElementById("modRule").innerHTML = m.rule;
  }

  function renderPooClasses() {
    document.getElementById("pooGrid").innerHTML = window.APP_DATA.pooClasses.map((c, idx) => `
      <div class="gcard stagger s${idx + 1}" style="--c-accent:${c.accent};">
        <h3><span style="color:${c.accent};">${window.Icons.svg(c.icon, 20)}</span> ${c.name} <span style="font-size:13px; color:${c.accent}; font-weight:500; font-family:var(--font-sans);">${c.stereotype}</span></h3>
        <ul>${c.items.map(([k, v]) => `<li><strong>${k}</strong> ${v}</li>`).join("")}</ul>
      </div>`).join("");
  }

  function renderCodeTabs() {
    const bar = document.getElementById("codeTabsBar");
    bar.innerHTML = window.APP_DATA.codeSnippets.map((s, i) => `
      <button class="ctab ${i === 0 ? "active" : ""}" onclick="App.selectCode(${i}, this)">${s.tab}</button>`).join("");
    selectCode(0);
  }

  function selectCode(idx, btn) {
    curCodeIdx = idx;
    const sn = window.APP_DATA.codeSnippets[idx];
    document.getElementById("codeDisplay").innerHTML = window.PersistenceSim.highlightCpp(sn.code);
    if (btn) {
      btn.parentElement.querySelectorAll(".ctab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    }
  }

  function focusCode() {
    const sn = window.APP_DATA.codeSnippets[curCodeIdx];
    window.DeckEngine.openModal(
      sn.title,
      `<div class="focus-card-clone" style="background:#070D19;color:#E2E8F0;"><pre class="code-pre" style="overflow:visible;">${window.PersistenceSim.highlightCpp(sn.code)}</pre></div>`
    );
  }

  function renderTestsAndReports() {
    document.getElementById("testTableBody").innerHTML = window.APP_DATA.testCases.map((tc) => `
      <tr>
        <td><strong>${tc.name}</strong></td>
        <td>${tc.detail}</td>
        <td><span class="badge-ok">OK</span></td>
      </tr>`).join("");

    document.getElementById("reportTabsBar").innerHTML = window.APP_DATA.reports.map((r, i) => `
      <button class="ctab ${i === 0 ? "active" : ""}" onclick="App.selectReport(${i}, this)">${r.filename}</button>`).join("");
    selectReport(0);
  }

  function selectReport(idx, btn) {
    curReportIdx = idx;
    document.getElementById("reportDisplay").textContent = window.APP_DATA.reports[idx].content;
    if (btn) {
      btn.parentElement.querySelectorAll(".ctab").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    }
  }

  function focusReport() {
    const rep = window.APP_DATA.reports[curReportIdx];
    window.DeckEngine.openModal(
      `Reporte Real Verificado — ${rep.filename}`,
      `<div class="focus-card-clone" style="background:#070D19;color:#E2E8F0;"><pre class="code-pre" style="overflow:visible;">${rep.content}</pre></div>`
    );
  }

  function renderDemoSteps() {
    const top4 = window.APP_DATA.demoSteps.slice(0, 4);
    const bot3 = window.APP_DATA.demoSteps.slice(4);
    const tpl = (s) => `
      <div class="demo-step">
        <span class="sub-chip" style="align-self:flex-start; color:${s.color}; border-color:${s.color};">${s.num}</span>
        <h4>${s.title}</h4>
        <p>${s.desc}</p>
        <div class="step-keys">${s.keys}</div>
      </div>`;
    document.getElementById("demoTopGrid").innerHTML = top4.map(tpl).join("");
    document.getElementById("demoBottomGrid").innerHTML = bot3.map(tpl).join("");
  }

  function renderClosing() {
    document.getElementById("kpiGrid").innerHTML = window.APP_DATA.kpis.map((k) => `
      <div class="gcard" style="--c-accent:${k.color}; text-align:center;">
        <div class="kpi-counter" data-target="${k.target}" data-suffix="${k.suffix}" style="font-family:var(--font-display); font-size:calc(48px * var(--scale)); font-weight:700; line-height:1.1; color:${k.color};">0</div>
        <strong>${k.label}</strong>
        <p>${k.sub}</p>
      </div>`).join("");

    const t = window.APP_DATA.team;
    document.getElementById("closingTeam").innerHTML =
      `${t[0].shortName} (${t[0].code}) · ${t[1].shortName} (${t[1].code})<br>` +
      `${t[2].shortName} (${t[2].code}) · ${t[3].shortName} (${t[3].code})`;
  }

  function boot() {
    window.Icons.hydrate();
    renderHero();
    renderModules();
    renderPooClasses();
    renderCodeTabs();
    renderTestsAndReports();
    renderDemoSteps();
    renderClosing();

    window.UmlViewport.init();
    window.DeckEngine.init();
  }

  document.addEventListener("DOMContentLoaded", boot);

  return { selectModule, selectCode, focusCode, selectReport, focusReport };
})();
