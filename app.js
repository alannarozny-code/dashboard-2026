// ═══════════════════════════════════════════════════════════════════════
// app.js — logika aplikacji.
// UWAGA: ten plik jest ładowany DOPIERO po prawidłowej autoryzacji.
// Gate-logika jest w index.html (inline), data.js też ładuje się po gate.
// ═══════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════
// HELPERS — matematyka ocen
// ═══════════════════════════════════════════════════════════════════════

function gradeColor(v) {
  if (v == null) return "#3f3f46";
  if (v < 1.75) return "#ef4444";
  if (v < 2.5) return "#f97316";
  if (v < 3.5) return "#eab308";
  if (v < 4.5) return "#84cc16";
  return "#22c55e";
}

function gradeLabel(v) {
  if (v == null) return "—";
  if (v < 1.75) return "ndst";
  if (v < 2.5) return "dop";
  if (v < 3.5) return "dst";
  if (v < 4.5) return "db";
  return "bdb";
}

function subjColorClass(v) {
  if (v < 1.75) return { border: "", value: "subj__value--red" };
  if (v < 2.5) return { border: "subj--orange", value: "subj__value--orange" };
  return { border: "subj--yellow", value: "subj__value--yellow" };
}

function shortName(p) {
  const map = {
    "diagnostyka i naprawa urządzeń techniki komputerowej": "Diagnostyka UTK",
    "administracja systemami operacyjnymi": "Admin. sys. oper.",
    "urządzenia techniki komputerowej": "UTK",
    "sieci komputerowe": "Sieci komputerowe",
    "systemy operacyjne": "Systemy operacyjne",
    "Edukacja dla bezpieczeństwa": "EDB",
    "Wychowanie fizyczne": "WF",
    "Biznes i zarządzanie": "Biznes i zarz.",
  };
  return map[p] || p;
}

// Średnia ważona z listy ocen (każda ma {wartosc, waga})
function srednia(oceny) {
  if (!oceny.length) return null;
  let sumW = 0, sumWV = 0;
  for (const o of oceny) {
    sumW += o.waga;
    sumWV += o.wartosc * o.waga;
  }
  return sumW > 0 ? sumWV / sumW : null;
}

// Jaka średnia z dodatkowej serii ocen daje docelową końcową?
// obecnaSrednia = sumaWV / sumaW
// nowa = (sumaWV + x * dodanaWaga) / (sumaW + dodanaWaga)
// → x = (nowa * (sumaW + dodanaWaga) - sumaWV) / dodanaWaga
function wymaganaSrednia(oceny, cel, dodanaWaga) {
  let sumW = 0, sumWV = 0;
  for (const o of oceny) {
    sumW += o.waga;
    sumWV += o.wartosc * o.waga;
  }
  if (dodanaWaga <= 0) return null;
  return (cel * (sumW + dodanaWaga) - sumWV) / dodanaWaga;
}

// Nowa średnia po dodaniu oceny
function noweSrednie(oceny, nowaWartosc, nowaWaga) {
  let sumW = nowaWaga, sumWV = nowaWartosc * nowaWaga;
  for (const o of oceny) {
    sumW += o.waga;
    sumWV += o.wartosc * o.waga;
  }
  return sumWV / sumW;
}

// ═══════════════════════════════════════════════════════════════════════
// CHART DEFAULTS
// ═══════════════════════════════════════════════════════════════════════

Chart.defaults.font.family = "-apple-system, BlinkMacSystemFont, system-ui";
Chart.defaults.color = "#a1a1aa";

// Tracking chartów żeby je zniszczyć przed re-renderem
const chartInstances = {};

// ═══════════════════════════════════════════════════════════════════════
// §01 — TREND CHART
// ═══════════════════════════════════════════════════════════════════════

function renderTrendChart() {
  const data = Object.entries(SREDNIE)
    .filter(([_, v]) => v[1] != null && v[2] != null)
    .map(([p, v]) => ({
      name: shortName(p), fullName: p,
      zmiana: v[2] - v[1], semI: v[1], semII: v[2],
    }))
    .sort((a, b) => a.zmiana - b.zmiana);

  const canvas = document.getElementById("trend-chart");
  if (chartInstances.trend) chartInstances.trend.destroy();

  chartInstances.trend = new Chart(canvas, {
    type: "bar",
    data: {
      labels: data.map(d => d.name),
      datasets: [{
        data: data.map(d => d.zmiana),
        backgroundColor: data.map(d =>
          d.zmiana < -0.5 ? "#ef4444" :
          d.zmiana < 0 ? "#f97316" :
          d.zmiana === 0 ? "#52525b" : "#22c55e"
        ),
        borderWidth: 0,
      }]
    },
    options: {
      indexAxis: "y",
      maintainAspectRatio: false,
      responsive: true,
      layout: { padding: 8 },
      scales: {
        x: {
          min: -1.6, max: 2.3,
          grid: { color: "#1f1f1f", drawTicks: false },
          ticks: {
            font: { family: "SF Mono, Menlo, Monaco, monospace", size: 10 },
            callback: v => (v > 0 ? "+" : "") + v.toFixed(1),
          },
          border: { display: false },
        },
        y: {
          grid: { display: false },
          ticks: { font: { family: "SF Mono, Menlo, Monaco, monospace", size: 10 }, autoSkip: false },
          border: { display: false },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0a0a0a",
          borderColor: "#2a2a2a",
          borderWidth: 1,
          padding: 10,
          titleFont: { size: 11 },
          bodyFont: { family: "SF Mono, monospace", size: 11 },
          callbacks: {
            title: items => data[items[0].dataIndex].fullName,
            label: item => {
              const d = data[item.dataIndex];
              return [
                `Sem I: ${d.semI.toFixed(2)}`,
                `Sem II: ${d.semII.toFixed(2)}`,
                `Zmiana: ${d.zmiana > 0 ? "+" : ""}${d.zmiana.toFixed(2)}`,
              ];
            },
          },
        },
      },
      animation: { duration: 800, easing: "easeOutCubic" },
    },
    plugins: [{
      id: "zeroLine",
      afterDraw: (chart) => {
        const { ctx, chartArea: { top, bottom }, scales: { x } } = chart;
        ctx.save();
        ctx.strokeStyle = "#52525b";
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x.getPixelForValue(0), top);
        ctx.lineTo(x.getPixelForValue(0), bottom);
        ctx.stroke();
        ctx.restore();
      }
    }]
  });
}

// ═══════════════════════════════════════════════════════════════════════
// §02 — SEM II CHART
// ═══════════════════════════════════════════════════════════════════════

function renderSem2Chart() {
  const data = Object.entries(SREDNIE)
    .filter(([_, v]) => v[2] != null)
    .map(([p, v]) => ({ name: shortName(p), fullName: p, srednia: v[2] }))
    .sort((a, b) => a.srednia - b.srednia);

  const canvas = document.getElementById("sem2-chart");
  if (chartInstances.sem2) chartInstances.sem2.destroy();

  chartInstances.sem2 = new Chart(canvas, {
    type: "bar",
    data: {
      labels: data.map(d => d.name),
      datasets: [{
        data: data.map(d => d.srednia),
        backgroundColor: data.map(d => gradeColor(d.srednia)),
        borderWidth: 0,
      }]
    },
    options: {
      indexAxis: "y",
      maintainAspectRatio: false,
      responsive: true,
      layout: { padding: { left: 4, right: 38, top: 4, bottom: 4 } },
      scales: {
        x: {
          min: 0, max: 6,
          ticks: { font: { family: "SF Mono, Menlo, Monaco, monospace", size: 10 }, stepSize: 1 },
          grid: { color: "#1f1f1f" },
          border: { display: false },
        },
        y: {
          grid: { display: false },
          ticks: { font: { family: "SF Mono, Menlo, Monaco, monospace", size: 10 }, autoSkip: false },
          border: { display: false },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0a0a0a",
          borderColor: "#2a2a2a",
          borderWidth: 1,
          padding: 10,
          titleFont: { size: 11 },
          bodyFont: { family: "SF Mono, monospace", size: 11 },
          callbacks: {
            title: items => data[items[0].dataIndex].fullName,
            label: item => `Średnia: ${item.parsed.x.toFixed(2)} (${gradeLabel(item.parsed.x)})`,
          },
        },
      },
      animation: { duration: 900, easing: "easeOutCubic" },
    },
    plugins: [
      {
        id: "valueLabels",
        afterDatasetsDraw: (chart) => {
          const { ctx, data, scales: { x, y } } = chart;
          ctx.save();
          ctx.font = "600 10px SF Mono, Menlo, monospace";
          ctx.fillStyle = "#fafafa";
          ctx.textAlign = "left";
          ctx.textBaseline = "middle";
          data.datasets[0].data.forEach((v, i) => {
            ctx.fillText(v.toFixed(2), x.getPixelForValue(v) + 6, y.getPixelForValue(i));
          });
          ctx.restore();
        }
      },
      {
        id: "thresholdLines",
        afterDraw: (chart) => {
          const { ctx, chartArea: { top, bottom }, scales: { x } } = chart;
          ctx.save();
          ctx.setLineDash([4, 4]);
          ctx.lineWidth = 1;
          ctx.strokeStyle = "rgba(239,68,68,0.4)";
          ctx.beginPath();
          ctx.moveTo(x.getPixelForValue(2), top);
          ctx.lineTo(x.getPixelForValue(2), bottom);
          ctx.stroke();
          ctx.strokeStyle = "rgba(234,179,8,0.4)";
          ctx.beginPath();
          ctx.moveTo(x.getPixelForValue(4), top);
          ctx.lineTo(x.getPixelForValue(4), bottom);
          ctx.stroke();
          ctx.restore();
        }
      }
    ],
  });
}

// ═══════════════════════════════════════════════════════════════════════
// §03 — SUBJECT CARDS (interaktywne: tabs, filtry, prognoza, symulator)
// ═══════════════════════════════════════════════════════════════════════

// Stan per przedmiot - co jest zaznaczone
const subjState = {};

function initSubjectState(przedmiot) {
  if (!subjState[przedmiot]) {
    subjState[przedmiot] = {
      activeTab: "oceny",
      filters: new Set(), // puste = pokaż wszystkie
      prognoza: { cel: 3.0, waga: 10 },
      symulator: { grade: null, waga: 3 },
    };
  }
  return subjState[przedmiot];
}

function renderSubjects() {
  const container = document.getElementById("subjects-container");
  container.innerHTML = "";

  const kolejnosc = ["Matematyka", "Informatyka", "Chemia", "Język polski", "Biologia"];

  kolejnosc.forEach((przedmiot, idx) => {
    const state = initSubjectState(przedmiot);
    const oceny = OCENY_S2[przedmiot] || [];
    const sredniaObecna = srednia(oceny);
    const sredniaI = SREDNIE[przedmiot]?.[1];
    const klasy = subjColorClass(sredniaObecna);
    const kategorie = [...new Set(oceny.map(o => o.kategoria).filter(Boolean))];

    const card = document.createElement("div");
    card.className = `subj ${klasy.border}`;
    card.dataset.przedmiot = przedmiot;

    const arrow = sredniaObecna < sredniaI ? "↓" : "↑";
    const arrowClass = sredniaObecna < sredniaI ? "arrow-down" : "arrow-up";

    card.innerHTML = `
      <div class="subj__top">
        <div class="subj__info">
          <div class="subj__grade-label">${gradeLabel(sredniaObecna)}</div>
          <div class="subj__name">${przedmiot}</div>
          <div class="subj__trend mono">
            Sem I: ${sredniaI.toFixed(2)} <span class="${arrowClass}">${arrow}</span> Sem II: ${sredniaObecna.toFixed(2)}
          </div>
        </div>
        <div class="subj__value mono ${klasy.value}" data-srednia>${sredniaObecna.toFixed(2)}</div>
      </div>

      <div class="subj__tabs" role="tablist">
        <button class="subj__tab ${state.activeTab === 'oceny' ? 'subj__tab--active' : ''}" data-tab="oceny">Oceny</button>
        <button class="subj__tab ${state.activeTab === 'wykres' ? 'subj__tab--active' : ''}" data-tab="wykres">Wykres</button>
        <button class="subj__tab ${state.activeTab === 'prognoza' ? 'subj__tab--active' : ''}" data-tab="prognoza">Prognoza</button>
      </div>

      <!-- TAB: Oceny -->
      <div class="subj__tab-content ${state.activeTab === 'oceny' ? 'subj__tab-content--active' : ''}" data-tab-content="oceny">
        ${kategorie.length > 1 ? `
          <div class="subj__filters">
            <button class="subj__filter ${state.filters.size === 0 ? 'subj__filter--active' : ''}" data-filter="_all">Wszystkie (${oceny.length})</button>
            ${kategorie.map(k => {
              const count = oceny.filter(o => o.kategoria === k).length;
              return `<button class="subj__filter ${state.filters.has(k) ? 'subj__filter--active' : ''}" data-filter="${k}">${k} (${count})</button>`;
            }).join("")}
          </div>
        ` : ""}
        <div class="subj__grades">
          ${oceny.map(o => {
            const dimmed = state.filters.size > 0 && !state.filters.has(o.kategoria);
            return `
              <div class="subj__grade ${dimmed ? 'subj__grade--dim' : ''}">
                <span class="subj__grade-date mono">${o.data.slice(5)}</span>
                <span class="subj__grade-cat">${o.kategoria || "—"}</span>
                <span class="subj__grade-waga mono">w:${o.waga}</span>
                <span class="subj__grade-wpis mono" style="color:${gradeColor(o.wartosc)}">${o.wpis}</span>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <!-- TAB: Wykres -->
      <div class="subj__tab-content ${state.activeTab === 'wykres' ? 'subj__tab-content--active' : ''}" data-tab-content="wykres">
        <div class="subj__chart">
          <canvas id="chart-${idx}"></canvas>
        </div>
      </div>

      <!-- TAB: Prognoza -->
      <div class="subj__tab-content ${state.activeTab === 'prognoza' ? 'subj__tab-content--active' : ''}" data-tab-content="prognoza">
        ${renderPrognoza(przedmiot, oceny, sredniaObecna, state)}
      </div>
    `;

    container.appendChild(card);

    // Attach event listeners
    attachSubjectEvents(card, przedmiot, oceny, idx);

    // Renderuj wykres od razu jeśli tab aktywny
    if (state.activeTab === "wykres") {
      setTimeout(() => renderSubjectChart(idx, oceny, sredniaObecna), 50);
    }
  });
}

function renderPrognoza(przedmiot, oceny, sredniaObecna, state) {
  const { cel, waga } = state.prognoza;
  const wymagana = wymaganaSrednia(oceny, cel, waga);
  const wagiZostalo = SZACOWANE_WAGI_DO_KONCA[przedmiot] || 10;

  const status = wymagana == null || wymagana > 6 ? "bad"
    : wymagana > 5 ? "bad"
    : wymagana > 4 ? "warn"
    : "ok";

  const opis = wymagana > 6 ? "Niemożliwe — nawet same szóstki nie wystarczą."
    : wymagana > 5 ? "Bardzo trudne — potrzeba głównie piątek i szóstek."
    : wymagana > 4 ? "Trudne ale wykonalne — przeciętnie czwórki z plusem."
    : wymagana > 3 ? "Realne — przeciętnie trójki i czwórki."
    : "Łatwe — jeden lub dwa dobre wyniki wystarczą.";

  // Symulator
  const simGrade = state.symulator.grade;
  const simWaga = state.symulator.waga;
  let simResult = "";
  if (simGrade != null) {
    const nowa = noweSrednie(oceny, simGrade, simWaga);
    const delta = nowa - sredniaObecna;
    const deltaClass = delta > 0 ? "delta--up" : "delta--down";
    const deltaStr = (delta > 0 ? "+" : "") + delta.toFixed(3);
    simResult = `
      <div class="sim__result">
        <div><span class="old">Obecna średnia: <strong>${sredniaObecna.toFixed(2)}</strong></span></div>
        <div style="margin-top:4px">Po dodaniu oceny <strong class="new">${simGrade}</strong> z wagą ${simWaga}:</div>
        <div style="margin-top:4px"><span class="new mono" style="font-size:18px">${nowa.toFixed(3)}</span>
        &nbsp;<span class="delta ${deltaClass}">(${deltaStr})</span></div>
      </div>
    `;
  } else {
    simResult = `<div class="sim__result" style="color:var(--text-muted)">Wybierz ocenę powyżej żeby zobaczyć wpływ na średnią.</div>`;
  }

  return `
    <div class="prog">
      <div class="prog__section">
        <div class="prog__label">Cel końcowy (ocena roczna)</div>
        <div class="prog__cel-label">
          <span>cel:</span>
          <strong data-cel-label>${cel.toFixed(1)}</strong>
        </div>
        <input type="range" min="1.75" max="5" step="0.25" value="${cel}" class="prog__slider" data-cel-slider>
      </div>

      <div class="prog__section">
        <div class="prog__label">Ile wag jeszcze zostanie wystawionych</div>
        <div class="prog__cel-label">
          <span>waga łączna:</span>
          <strong data-waga-label>${waga}</strong>
        </div>
        <input type="range" min="1" max="40" step="1" value="${waga}" class="prog__slider" data-waga-slider>
        <div style="font-size:10px;color:var(--text-muted);margin-top:4px">
          Szacunkowo do końca roku: <strong style="color:var(--text)">${wagiZostalo}</strong> wag
        </div>
      </div>

      <div class="prog__result" data-prognoza-result>
        <div class="prog__result-lab">Wymagana średnia z pozostałych ocen</div>
        <div class="prog__result-val prog__result-val--${status}">
          ${wymagana == null ? "—" : wymagana.toFixed(2)}
        </div>
        <div class="prog__result-desc">${opis}</div>
      </div>

      <div class="prog__section" style="margin-top:24px">
        <div class="prog__label">Symulator: co jeśli dostanę...</div>
        <div class="sim__grid">
          ${[1, 2, 3, 4, 5, 6].map(g => `
            <button class="sim__grade sim__grade--${g} ${simGrade === g ? 'sim__grade--active' : ''}" data-sim-grade="${g}">${g}</button>
          `).join("")}
        </div>
        <div class="sim__waga-wrap">
          <label>waga:</label>
          <input type="range" min="1" max="15" step="1" value="${simWaga}" class="prog__slider" data-sim-waga style="flex:1">
          <span class="sim__waga-info" data-sim-waga-label>${simWaga}</span>
        </div>
        ${simResult}
      </div>
    </div>
  `;
}

function attachSubjectEvents(card, przedmiot, oceny, idx) {
  const state = subjState[przedmiot];

  // Tabs
  card.querySelectorAll(".subj__tab").forEach(tab => {
    tab.addEventListener("click", () => {
      state.activeTab = tab.dataset.tab;
      card.querySelectorAll(".subj__tab").forEach(t =>
        t.classList.toggle("subj__tab--active", t.dataset.tab === state.activeTab));
      card.querySelectorAll(".subj__tab-content").forEach(c =>
        c.classList.toggle("subj__tab-content--active", c.dataset.tabContent === state.activeTab));

      // Renderuj wykres przy pierwszym pokazaniu
      if (state.activeTab === "wykres" && !chartInstances[`subj-${idx}`]) {
        setTimeout(() => renderSubjectChart(idx, oceny, srednia(oceny)), 50);
      }
    });
  });

  // Filters
  card.querySelectorAll(".subj__filter").forEach(filter => {
    filter.addEventListener("click", () => {
      const val = filter.dataset.filter;
      if (val === "_all") {
        state.filters.clear();
      } else {
        if (state.filters.has(val)) state.filters.delete(val);
        else state.filters.add(val);
      }
      updateFilters(card, przedmiot, oceny);
    });
  });

  // Prognoza — slider celu
  const celSlider = card.querySelector("[data-cel-slider]");
  if (celSlider) {
    celSlider.addEventListener("input", () => {
      state.prognoza.cel = parseFloat(celSlider.value);
      card.querySelector("[data-cel-label]").textContent = state.prognoza.cel.toFixed(1);
      updatePrognoza(card, oceny);
    });
  }

  // Prognoza — slider wagi
  const wagaSlider = card.querySelector("[data-waga-slider]");
  if (wagaSlider) {
    wagaSlider.addEventListener("input", () => {
      state.prognoza.waga = parseInt(wagaSlider.value);
      card.querySelector("[data-waga-label]").textContent = state.prognoza.waga;
      updatePrognoza(card, oceny);
    });
  }

  // Symulator — klik oceny
  card.querySelectorAll("[data-sim-grade]").forEach(btn => {
    btn.addEventListener("click", () => {
      const g = parseInt(btn.dataset.simGrade);
      state.symulator.grade = state.symulator.grade === g ? null : g;
      card.querySelectorAll("[data-sim-grade]").forEach(b => {
        b.classList.toggle("sim__grade--active", parseInt(b.dataset.simGrade) === state.symulator.grade);
      });
      updateSymulator(card, oceny, przedmiot);
    });
  });

  // Symulator — slider wagi
  const simWagaSlider = card.querySelector("[data-sim-waga]");
  if (simWagaSlider) {
    simWagaSlider.addEventListener("input", () => {
      state.symulator.waga = parseInt(simWagaSlider.value);
      card.querySelector("[data-sim-waga-label]").textContent = state.symulator.waga;
      updateSymulator(card, oceny, przedmiot);
    });
  }
}

function updateFilters(card, przedmiot, oceny) {
  const state = subjState[przedmiot];
  card.querySelectorAll(".subj__filter").forEach(f => {
    if (f.dataset.filter === "_all") {
      f.classList.toggle("subj__filter--active", state.filters.size === 0);
    } else {
      f.classList.toggle("subj__filter--active", state.filters.has(f.dataset.filter));
    }
  });
  card.querySelectorAll(".subj__grade").forEach((g, i) => {
    const o = oceny[i];
    const dimmed = state.filters.size > 0 && !state.filters.has(o.kategoria);
    g.classList.toggle("subj__grade--dim", dimmed);
  });
}

function updatePrognoza(card, oceny) {
  const przedmiot = card.dataset.przedmiot;
  const state = subjState[przedmiot];
  const wymagana = wymaganaSrednia(oceny, state.prognoza.cel, state.prognoza.waga);

  const status = wymagana == null || wymagana > 6 ? "bad"
    : wymagana > 5 ? "bad"
    : wymagana > 4 ? "warn"
    : "ok";

  const opis = wymagana > 6 ? "Niemożliwe — nawet same szóstki nie wystarczą."
    : wymagana > 5 ? "Bardzo trudne — potrzeba głównie piątek i szóstek."
    : wymagana > 4 ? "Trudne ale wykonalne — przeciętnie czwórki z plusem."
    : wymagana > 3 ? "Realne — przeciętnie trójki i czwórki."
    : "Łatwe — jeden lub dwa dobre wyniki wystarczą.";

  const resultBox = card.querySelector("[data-prognoza-result]");
  resultBox.innerHTML = `
    <div class="prog__result-lab">Wymagana średnia z pozostałych ocen</div>
    <div class="prog__result-val prog__result-val--${status}">
      ${wymagana == null ? "—" : wymagana.toFixed(2)}
    </div>
    <div class="prog__result-desc">${opis}</div>
  `;
}

function updateSymulator(card, oceny, przedmiot) {
  const state = subjState[przedmiot];
  const sredniaObecna = srednia(oceny);
  const resBox = card.querySelector(".sim__result");

  if (state.symulator.grade == null) {
    resBox.style.color = "var(--text-muted)";
    resBox.textContent = "Wybierz ocenę powyżej żeby zobaczyć wpływ na średnią.";
    return;
  }

  const g = state.symulator.grade;
  const w = state.symulator.waga;
  const nowa = noweSrednie(oceny, g, w);
  const delta = nowa - sredniaObecna;
  const deltaClass = delta > 0 ? "delta--up" : "delta--down";
  const deltaStr = (delta > 0 ? "+" : "") + delta.toFixed(3);

  resBox.style.color = "";
  resBox.innerHTML = `
    <div><span class="old">Obecna średnia: <strong>${sredniaObecna.toFixed(2)}</strong></span></div>
    <div style="margin-top:4px">Po dodaniu oceny <strong class="new">${g}</strong> z wagą ${w}:</div>
    <div style="margin-top:4px"><span class="new mono" style="font-size:18px">${nowa.toFixed(3)}</span>
    &nbsp;<span class="delta ${deltaClass}">(${deltaStr})</span></div>
  `;
}

function renderSubjectChart(idx, oceny, sredniaObecna) {
  const canvas = document.getElementById(`chart-${idx}`);
  if (!canvas) return;
  if (chartInstances[`subj-${idx}`]) chartInstances[`subj-${idx}`].destroy();

  chartInstances[`subj-${idx}`] = new Chart(canvas, {
    type: "line",
    data: {
      labels: oceny.map(o => o.data.slice(5)),
      datasets: [{
        data: oceny.map(o => o.wartosc),
        borderColor: "#52525b",
        borderWidth: 1.5,
        backgroundColor: "transparent",
        pointBackgroundColor: oceny.map(o => gradeColor(o.wartosc)),
        pointBorderColor: "#fafafa",
        pointBorderWidth: 1,
        pointRadius: oceny.map(o => 4 + Math.min(o.waga, 6) * 0.7),
        pointHoverRadius: oceny.map(o => 6 + Math.min(o.waga, 6) * 0.7),
        tension: 0.2,
      }],
    },
    options: {
      maintainAspectRatio: false,
      responsive: true,
      scales: {
        y: {
          min: 0, max: 6,
          ticks: { font: { size: 9, family: "SF Mono, monospace" }, stepSize: 1, color: "#52525b" },
          grid: { color: "#1f1f1f" },
          border: { display: false },
        },
        x: {
          ticks: { font: { size: 9, family: "SF Mono, monospace" }, color: "#52525b" },
          grid: { display: false },
          border: { display: false },
        },
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          backgroundColor: "#0a0a0a",
          borderColor: "#2a2a2a",
          borderWidth: 1,
          padding: 8,
          titleFont: { size: 10 },
          bodyFont: { family: "SF Mono, monospace", size: 10 },
          callbacks: {
            title: items => oceny[items[0].dataIndex].data,
            label: item => {
              const o = oceny[item.dataIndex];
              return [`${o.wpis} (${o.wartosc})`, `waga ${o.waga}`, o.kategoria];
            },
          },
        },
      },
      animation: { duration: 700 },
    },
    plugins: [{
      id: "avgLine",
      afterDraw: (chart) => {
        const { ctx, chartArea: { left, right }, scales: { y } } = chart;
        ctx.save();
        ctx.strokeStyle = "#f59e0b";
        ctx.lineWidth = 1;
        ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(left, y.getPixelForValue(sredniaObecna));
        ctx.lineTo(right, y.getPixelForValue(sredniaObecna));
        ctx.stroke();
        ctx.restore();
      }
    }]
  });
}

// ═══════════════════════════════════════════════════════════════════════
// §04 — PRIORITIES
// ═══════════════════════════════════════════════════════════════════════

function renderPriorities() {
  const c = document.getElementById("priorities-container");
  c.innerHTML = "";

  PRIORYTETY.forEach(p => {
    const szansaColor = p.szansa < 40 ? "#ef4444"
      : p.szansa < 60 ? "#f97316"
      : p.szansa < 75 ? "#eab308" : "#22c55e";

    c.insertAdjacentHTML("beforeend", `
      <div class="prio">
        <div class="prio__head">
          <div class="prio__num mono">#${p.nr}</div>
          <div>
            <div class="prio__teacher">${p.nauczyciel}</div>
            <div class="prio__name">${p.przedmiot}</div>
            <div class="prio__score mono">
              <span style="color:${gradeColor(p.stan)}">${p.stan.toFixed(2)}</span>
              <span style="color:#52525b"> → </span>
              <span style="color:#22c55e">cel ${p.cel.toFixed(1)}</span>
            </div>
          </div>
          <div style="font-size:24px;font-weight:900;font-family:'SF Mono',monospace;color:${szansaColor}">${p.szansa}%</div>
        </div>
        <div class="prio__bar-wrap">
          <div class="prio__bar-label mono">
            <span>szansa ratowania</span>
            <span>${p.szansa}%</span>
          </div>
          <div class="prio__bar">
            <div class="prio__bar-fill" style="width:${p.szansa}%;background:${szansaColor}"></div>
          </div>
        </div>
        <div class="prio__action-label">Następny krok</div>
        <div class="prio__action">${p.akcja}</div>
      </div>
    `);
  });
}

// ═══════════════════════════════════════════════════════════════════════
// §05 — CALENDAR
// ═══════════════════════════════════════════════════════════════════════

function renderCalendar() {
  const c = document.getElementById("calendar-container");
  c.innerHTML = "";

  NADCHODZACE.forEach(s => {
    const d = new Date(s.data);
    const dni = Math.round((d - META.dataDzis) / (1000 * 60 * 60 * 24));
    const label = dni <= 0 ? "DZIŚ" : dni === 1 ? "JUTRO" : `+${dni}d`;

    c.insertAdjacentHTML("beforeend", `
      <div class="cal-item ${s.critical ? "cal-item--critical" : ""}">
        <div class="cal-item__dni mono">${label}</div>
        <div class="cal-item__date mono">${s.data.slice(5)}</div>
        <div class="cal-item__subj">${s.przedmiot}</div>
        <div class="cal-item__type mono">${s.typ}</div>
        ${s.critical ? '<div class="cal-item__badge mono">★ krytyczny</div>' : ""}
      </div>
    `);
  });
}

// ═══════════════════════════════════════════════════════════════════════
// RENDER
// ═══════════════════════════════════════════════════════════════════════

function render() {
  renderTrendChart();
  renderSem2Chart();
  renderSubjects();
  renderPriorities();
  renderCalendar();
}

// Init — app.js jest ładowany przez gate dopiero po poprawnym haśle,
// więc możemy od razu renderować. Data.js już załadowane (ładowane przed app.js).
render();
