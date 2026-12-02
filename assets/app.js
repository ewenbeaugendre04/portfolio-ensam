/* Logique d'affichage — normalement pas besoin de modifier ce fichier */
const $ = s => document.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
const LBL = { "fait": "FAIT", "en-cours": "EN COURS", "a-venir": "À VENIR" };
const tip = $("#tooltip");
function showTip(e, html){ tip.innerHTML = html; tip.style.opacity = 1; tip.style.left = e.clientX + 12 + "px"; tip.style.top = e.clientY + 12 + "px"; }
function hideTip(){ tip.style.opacity = 0; }
function svgEl(tag, attrs, parent){ const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); if (parent) parent.appendChild(el); return el; }

/* Semestres */
SEMESTRES.forEach(s => {
  const b = document.createElement("button");
  b.textContent = s.id; b.title = s.titre + " — " + s.periode;
  if (s.actif) b.classList.add("on"); else b.disabled = true;
  $("#semSwitch").appendChild(b);
});

/* Specs + avancement */
$("#specs").innerHTML = SPECS.map(s => `<div class="spec"><b>${s.val}</b><span>${s.label}</span></div>`).join("");
const score = ETAPES.reduce((a, e) => a + (e.statut === "fait" ? 1 : e.statut === "en-cours" ? .5 : 0), 0);
const pct = Math.round(score / ETAPES.length * 100);
setTimeout(() => { $("#progressBar").style.width = pct + "%"; $("#progressPct").textContent = pct + " %"; }, 300);
$("#maj").textContent = new Date(document.lastModified).toLocaleDateString("fr-FR");

/* Chaîne en serpentin : 7 étapes en haut, le reste en bas (retour) */
(function chain(){
  const W = 1100, H = 380, perRow = 7, bw = 128, bh = 64, gx = (W - 40 - bw) / (perRow - 1);
  const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
  const defs = svgEl("defs", {}, svg);
  const mk = svgEl("marker", { id: "arr", viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" }, defs);
  svgEl("path", { d: "M0,0 L10,5 L0,10 z", fill: "#1d1f24" }, mk);
  const mk2 = mk.cloneNode(true); mk2.id = "arr2"; mk2.firstChild.setAttribute("fill", "#7a1f3d"); defs.appendChild(mk2);
  const pos = ETAPES.map((e, i) => {
    const row = i < perRow ? 0 : 1, col = row ? perRow - 1 - (i - perRow) : i;
    return { x: 20 + col * gx, y: row ? 220 : 50 };
  });
  // flèches principales
  pos.forEach((p, i) => { if (i === pos.length - 1) return; const q = pos[i + 1];
    if (p.y === q.y) { const dir = q.x > p.x ? 1 : -1;
      svgEl("line", { x1: dir > 0 ? p.x + bw : p.x, y1: p.y + bh / 2, x2: dir > 0 ? q.x - 2 : q.x + bw + 2, y2: q.y + bh / 2, stroke: "#1d1f24", "stroke-width": 1.5, "marker-end": "url(#arr)" }, svg);
    } else svgEl("path", { d: `M${p.x + bw / 2},${p.y + bh} V${q.y - 2}`, stroke: "#1d1f24", "stroke-width": 1.5, fill: "none", "marker-end": "url(#arr)" }, svg);
  });
  // boucles de rétroaction (pointillés)
  const idx = id => ETAPES.findIndex(e => e.id === id);
  [["flex", "mef", "E réel"], ["essai1", "mef", "recalage"], ["marche", "butee", "angle cheville"]].forEach(([a, b, lab]) => {
    const p = pos[idx(a)], q = pos[idx(b)]; if (!p || !q) return;
    const x1 = p.x + bw / 2, x2 = q.x + bw / 2, y1 = p.y + (p.y < q.y ? bh : 0), y2 = q.y + (p.y === q.y ? 0 : 0);
    const same = p.y === q.y, dep = 30 + Math.abs(x2 - x1) / 8;
    const ctrlY = same ? p.y + bh + dep : (y1 + y2) / 2;
    const path = same ? `M${x1},${p.y + bh} C${x1},${ctrlY} ${x2},${ctrlY} ${x2},${q.y + bh + 2}` : `M${x1},${y1} C${x1},${ctrlY} ${x2},${ctrlY} ${x2},${q.y - 2}`;
    svgEl("path", { d: path, stroke: "#7a1f3d", "stroke-width": 1.3, "stroke-dasharray": "5 4", fill: "none", "marker-end": "url(#arr2)" }, svg);
    const t = svgEl("text", { x: (x1 + x2) / 2, y: same ? ctrlY - dep * .25 + 12 : ctrlY - 4, "text-anchor": "middle", class: "phase-label", fill: "#7a1f3d" }, svg); t.textContent = lab;
  });
  const col = { "fait": "#2f7d4f", "en-cours": "#c07a12", "a-venir": "#9a978f" };
  ETAPES.forEach((e, i) => {
    const p = pos[i], g = svgEl("g", { class: "node", transform: `translate(${p.x},${p.y})` }, svg);
    svgEl("rect", { width: bw, height: bh }, g);
    svgEl("rect", { width: 6, height: bh, fill: col[e.statut], stroke: "none" }, g);
    const n = svgEl("text", { x: 14, y: 20 }, g); n.textContent = e.num + " · " + e.phase.toUpperCase();
    const words = e.titre.split(" "); let l1 = "", l2 = "";
    words.forEach(w => { if ((l1 + w).length < 17 && !l2) l1 += w + " "; else l2 += w + " "; });
    const t1 = svgEl("text", { x: 14, y: 39, class: "t" }, g); t1.textContent = l1.trim();
    const t2 = svgEl("text", { x: 14, y: 54, class: "t" }, g); t2.textContent = l2.trim().slice(0, 20);
    g.addEventListener("click", () => openStep(e.id));
    g.addEventListener("mousemove", ev => showTip(ev, `${e.titre}<br>${LBL[e.statut]}`)); g.addEventListener("mouseleave", hideTip);
  });
  $("#chain").appendChild(svg);
})();

/* Étapes */
$("#steps").innerHTML = ETAPES.map(e => `
<article class="step" id="step-${e.id}">
  <div class="step-side"><div class="n">${e.num}</div><div class="ph">${e.phase.toUpperCase()}</div></div>
  <div class="step-body">
    <div class="step-head" data-id="${e.id}">
      <h3>${e.titre}</h3><span class="badge ${e.statut}">${LBL[e.statut]}</span>
      <button class="toggle" aria-label="Déplier l'étape ${e.titre}">+</button>
    </div>
    <p class="step-sum">${e.resume}</p>
    <div class="step-detail">
      <div class="cols">
        <div><p class="box-title">OBJECTIFS</p><ul>${e.objectifs.map(o => `<li>${o}</li>`).join("")}</ul></div>
        <div><p class="box-title">DÉMARCHE & RÉSULTATS</p><p style="margin:0">${e.contenu}</p></div>
      </div>
      <div class="cols" style="margin-top:20px">
        <div class="placeholder">[ Figure / photo — déposer dans assets/img/${e.id}.jpg ]</div>
        <div><p class="box-title">LIVRABLES</p><div class="files">${e.livrables.map(l => `<a class="file" href="#">↓ ${l}</a>`).join("")}</div>
          <p class="box-title" style="margin-top:18px">CE QU'ON RETIENT</p><p class="muted" style="margin:0">[À compléter : 1–2 phrases de bilan / difficulté rencontrée]</p></div>
      </div>
      ${e.widget ? `<div class="widget" id="w-${e.widget}"></div>` : ""}
    </div>
  </div>
</article>`).join("");

document.querySelectorAll(".step-head").forEach(h => h.addEventListener("click", () => toggle(h.dataset.id)));
const built = {};
function toggle(id, force){
  const s = $("#step-" + id), open = force ?? !s.classList.contains("open");
  s.classList.toggle("open", open); s.querySelector(".toggle").textContent = open ? "−" : "+";
  const e = ETAPES.find(x => x.id === id);
  if (open && e.widget && !built[e.widget]) { built[e.widget] = 1; WIDGETS[e.widget]($("#w-" + e.widget)); }
}
function openStep(id){ toggle(id, true); $("#step-" + id).scrollIntoView({ behavior: "smooth", block: "start" }); }

/* ---------------- WIDGETS ---------------- */
const WIDGETS = {
  cdc(el){
    el.innerHTML = `<p class="box-title">CRITÈRES CHIFFRÉS</p>
    <table><tr><th>Fonction</th><th>Critère</th><th>Niveau</th><th>Flexibilité</th></tr>
    <tr><td>Supporter l'enfant en marche</td><td>Charge à 20° sur l'avant-pied</td><td>270 N</td><td>F0</td></tr>
    <tr><td>Assurer le confort</td><td>Flèche sous 270 N</td><td>23 mm</td><td>F1 (± x mm)</td></tr>
    <tr><td>Résister aux activités dynamiques</td><td>Charge sans rupture</td><td>1080 N (coef. 4)</td><td>F0</td></tr>
    <tr><td>Reproduire la cheville</td><td>Limitation de dorsiflexion</td><td>[à définir] °</td><td>F2</td></tr>
    <tr><td>Être accessible</td><td>Coût matière</td><td>[à définir] €</td><td>F2</td></tr></table>`;
  },

  map(el){
    const techs = [...new Set(ETAT_ART.map(d => d.techno))];
    const pal = ["#1f4e79", "#2f7d4f", "#c07a12", "#6b4c9a", "#3a8a94", "#8a6d3b", "#555"];
    const color = t => pal[techs.indexOf(t) % pal.length];
    el.innerHTML = `<p class="box-title">CARTOGRAPHIE INTERACTIVE DE L'ÉTAT DE L'ART</p>
      <p class="note-ex">Positions indicatives — à ajuster avec vos sources (fichier data.js → ETAT_ART)</p>
      <div class="filters" id="mapF"><button class="chip on" data-t="*">Tout</button>${techs.map(t => `<button class="chip" data-t="${t}">${t}</button>`).join("")}</div>
      <div class="map-wrap"><div id="mapSvg"></div><div class="map-card" id="mapCard"><p class="muted mono small">Survolez ou cliquez un point pour voir la fiche de la solution.</p></div></div>`;
    const W = 560, H = 380, m = 46;
    const sx = v => m + (v - .5) / 5 * (W - 2 * m), sy = v => H - m - (v - .5) / 5 * (H - 2 * m);
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` });
    // quadrants
    svgEl("line", { x1: sx(3), x2: sx(3), y1: m - 10, y2: H - m, stroke: "#c9c2b3", "stroke-dasharray": "4 4" }, svg);
    svgEl("line", { x1: m, x2: W - m + 10, y1: sy(3), y2: sy(3), stroke: "#c9c2b3", "stroke-dasharray": "4 4" }, svg);
    [["Accessible & performant", sx(1.75), sy(5.2)], ["Haut de gamme", sx(4.25), sy(5.2)], ["Basique", sx(1.75), sy(.75)], ["Cher, peu dynamique", sx(4.25), sy(.75)]].forEach(([t, x, y]) => {
      const tx = svgEl("text", { x, y, "text-anchor": "middle", class: "phase-label" }, svg); tx.textContent = t.toUpperCase(); });
    svgEl("line", { x1: m, y1: H - m, x2: W - m + 10, y2: H - m, stroke: "#1d1f24", "stroke-width": 1.5, "marker-end": "" }, svg);
    svgEl("line", { x1: m, y1: H - m, x2: m, y2: m - 10, stroke: "#1d1f24", "stroke-width": 1.5 }, svg);
    const ax = svgEl("text", { x: W - m, y: H - m + 28, "text-anchor": "end", class: "phase-label" }, svg); ax.textContent = "COÛT →";
    const ay = svgEl("text", { x: m - 30, y: m, transform: `rotate(-90 ${m - 30} ${m})`, "text-anchor": "end", class: "phase-label" }, svg); ay.textContent = "RESTITUTION D'ÉNERGIE →";
    const card = $("#mapCard");
    const show = d => card.innerHTML = `<p class="mono small" style="color:${d.nous ? "#7a1f3d" : color(d.techno)};margin:0">${d.techno.toUpperCase()}</p>
      <h4>${d.nom}</h4><p class="mono small muted" style="margin:0 0 8px">Public : ${d.public}</p><p style="margin:0">${d.note}</p>`;
    const pts = ETAT_ART.map(d => {
      const g = svgEl("g", {}, svg);
      if (d.nous) svgEl("circle", { cx: sx(d.x), cy: sy(d.y), r: 16, fill: "none", stroke: "#7a1f3d", "stroke-dasharray": "3 3" }, g);
      const c = svgEl("circle", { cx: sx(d.x), cy: sy(d.y), r: d.nous ? 9 : 7, fill: d.nous ? "#7a1f3d" : color(d.techno), class: "pt" }, g);
      const right = d.x > 3.2; const t = svgEl("text", { x: sx(d.x) + (right ? -12 : 12), y: sy(d.y) + 4, "text-anchor": right ? "end" : "start", style: "font:11px var(--mono)" }, g); t.textContent = d.nom;
      c.addEventListener("mouseenter", () => show(d)); c.addEventListener("click", () => show(d));
      return { d, g };
    });
    $("#mapSvg").appendChild(svg);
    el.querySelectorAll(".chip").forEach(b => b.addEventListener("click", () => {
      el.querySelectorAll(".chip").forEach(x => x.classList.remove("on")); b.classList.add("on");
      pts.forEach(p => p.g.style.opacity = (b.dataset.t === "*" || p.d.techno === b.dataset.t || p.d.nous) ? 1 : .12);
    }));
  },

  matrice(el){
    const M = MATRICE;
    el.innerHTML = `<p class="box-title">MATRICE DE DÉCISION — AJUSTEZ LES POIDS</p><p class="note-ex">Notes /5 indicatives — modifiables dans data.js</p>
      <div style="overflow-x:auto"><table id="mt"></table></div>`;
    const draw = () => {
      const tot = M.materiaux.map(m => m.notes.reduce((a, n, i) => a + n * M.criteres[i].poids, 0));
      const best = tot.indexOf(Math.max(...tot));
      $("#mt").innerHTML = `<tr><th>Matériau</th>${M.criteres.map((c, i) => `<th>${c.nom}<br><input type="range" min="0" max="5" value="${c.poids}" data-i="${i}" aria-label="Poids ${c.nom}"> ×${c.poids}</th>`).join("")}<th>Score</th></tr>` +
        M.materiaux.map((m, j) => `<tr class="${j === best ? "best" : ""}"><td>${m.nom}</td>${m.notes.map(n => `<td>${n}</td>`).join("")}<td>${tot[j]}</td></tr>`).join("");
      $("#mt").querySelectorAll("input").forEach(r => r.addEventListener("input", () => { M.criteres[r.dataset.i].poids = +r.value; draw(); }));
    };
    draw();
  },

  rdm(el){
    el.innerHTML = `<p class="box-title">CALCULATEUR — POUTRE ENCASTRÉE, SECTION RECTANGULAIRE</p>
      <p class="muted small">f = F·cos(20°)·L³ / (3·E·I) &nbsp;·&nbsp; σ = 6·F·cos(20°)·L / (b·h²)</p>
      <div class="calc">
        <div><label>F (N)</label><input id="cF" type="number" value="270"></div>
        <div><label>L (mm)</label><input id="cL" type="number" value="90"></div>
        <div><label>b (mm)</label><input id="cb" type="number" value="40"></div>
        <div><label>h (mm)</label><input id="ch" type="number" value="6"></div>
        <div><label>E (MPa) — essai flexion</label><input id="cE" type="number" value="3000"></div>
      </div>
      <div class="calc-out" id="cOut"></div><p class="note-ex">Valeurs par défaut fictives : saisir vos dimensions et le E mesuré en étape 07.</p>`;
    const run = () => {
      const g = id => +$("#" + id).value, F = g("cF") * Math.cos(20 * Math.PI / 180), L = g("cL"), b = g("cb"), h = g("ch"), E = g("cE");
      const I = b * h ** 3 / 12, f = F * L ** 3 / (3 * E * I), s = 6 * F * L / (b * h * h);
      $("#cOut").innerHTML = `<span>I = <b>${I.toFixed(0)}</b> mm⁴</span><span>Flèche = <b>${f.toFixed(1)}</b> mm ${Math.abs(f - 23) < 2 ? "✓" : "(cible 23)"}</span><span>σ max = <b>${s.toFixed(1)}</b> MPa</span>`;
    };
    el.querySelectorAll("input").forEach(i => i.addEventListener("input", run)); run();
  },

  courbe(el){
    const D = ESSAI1;
    el.innerHTML = `<p class="box-title">COURBE FORCE – DÉPLACEMENT · PIED N°1</p>${D.exemple ? `<p class="note-ex">Données d'exemple — à remplacer dans data.js (ESSAI1)</p>` : ""}<div class="chart" id="ch1"></div>`;
    const W = 640, H = 340, m = { l: 52, r: 20, t: 20, b: 40 };
    const xmax = Math.max(35, ...D.points.map(p => p[0])), ymax = Math.max(400, ...D.points.map(p => p[1])) * 1.05;
    const sx = v => m.l + v / xmax * (W - m.l - m.r), sy = v => H - m.b - v / ymax * (H - m.t - m.b);
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` }), ax = svgEl("g", { class: "axis" }, svg);
    for (let x = 0; x <= xmax; x += 5) { svgEl("line", { x1: sx(x), x2: sx(x), y1: sy(0), y2: m.t, stroke: "#eee" }, ax); svgEl("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax).textContent = x; }
    for (let y = 0; y <= ymax; y += 100) { svgEl("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#eee" }, ax); svgEl("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax).textContent = y; }
    svgEl("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax).textContent = "Déplacement (mm)";
    svgEl("text", { x: 12, y: m.t + 4 }, ax).textContent = "F (N)";
    // cible
    svgEl("line", { x1: sx(23), x2: sx(23), y1: sy(0), y2: sy(270), stroke: "#2f7d4f", "stroke-dasharray": "4 3" }, svg);
    svgEl("line", { x1: m.l, x2: sx(23), y1: sy(270), y2: sy(270), stroke: "#2f7d4f", "stroke-dasharray": "4 3" }, svg);
    svgEl("circle", { cx: sx(23), cy: sy(270), r: 5, fill: "none", stroke: "#2f7d4f", "stroke-width": 2 }, svg);
    svgEl("text", { x: sx(23) + 8, y: sy(270) + 16, style: "font:10px var(--mono);fill:#2f7d4f" }, svg).textContent = "Cible 23 mm @ 270 N";
    if (ymax > 1080) svgEl("line", { x1: m.l, x2: W - m.r, y1: sy(1080), y2: sy(1080), stroke: "#7a1f3d", "stroke-dasharray": "6 4" }, svg);
    else svgEl("text", { x: W - m.r - 4, y: m.t + 12, "text-anchor": "end", style: "font:10px var(--mono);fill:#7a1f3d" }, svg).textContent = "↑ 1080 N (sécurité) hors échelle";
    const path = svgEl("path", { d: "M" + D.points.map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: "#1f4e79", "stroke-width": 2.2 }, svg);
    const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len;
    path.style.transition = "stroke-dashoffset 1.6s ease"; requestAnimationFrame(() => requestAnimationFrame(() => path.style.strokeDashoffset = 0));
    if (D.rupture) { const r = D.rupture; svgEl("text", { x: sx(r.d), y: sy(r.F) - 10, "text-anchor": "middle", style: "font:600 11px var(--mono);fill:#7a1f3d" }, svg).textContent = `✕ Rupture ${r.F} N`; }
    // curseur
    const cur = svgEl("circle", { r: 4, fill: "#1f4e79", opacity: 0 }, svg);
    svg.addEventListener("mousemove", e => {
      const b = svg.getBoundingClientRect(), x = (e.clientX - b.left) / b.width * W, d = (x - m.l) / (W - m.l - m.r) * xmax;
      let best = D.points[0]; D.points.forEach(p => { if (Math.abs(p[0] - d) < Math.abs(best[0] - d)) best = p; });
      cur.setAttribute("cx", sx(best[0])); cur.setAttribute("cy", sy(best[1])); cur.setAttribute("opacity", 1);
      showTip(e, `d = ${best[0]} mm<br>F = ${best[1]} N`);
    });
    svg.addEventListener("mouseleave", () => { hideTip(); cur.setAttribute("opacity", 0); });
    $("#ch1").appendChild(svg);
  },

  iterations(el){
    el.innerHTML = `<p class="box-title">ITÉRATIONS ABAQUS — FLÈCHE À 270 N</p><p class="note-ex">Valeurs d'exemple — à remplacer (ITERATIONS dans data.js)</p><div class="chart" id="it"></div>
      <table style="margin-top:12px"><tr><th>Version</th><th>Modification</th><th>Flèche (mm)</th><th>σ VM max (MPa)</th><th>CdC</th></tr>
      ${ITERATIONS.map(i => `<tr><td>${i.v}</td><td>${i.desc}</td><td>${i.fleche}</td><td>${i.vm}</td><td>${i.ok ? "✓" : "✕"}</td></tr>`).join("")}</table>`;
    const W = 640, H = 220, m = 40, max = Math.max(...ITERATIONS.map(i => i.fleche)) * 1.15;
    const svg = svgEl("svg", { viewBox: `0 0 ${W} ${H}` }), bw = (W - 2 * m) / ITERATIONS.length;
    const y = v => H - m - v / max * (H - 2 * m);
    svgEl("line", { x1: m, x2: W - m, y1: y(23), y2: y(23), stroke: "#2f7d4f", "stroke-dasharray": "5 4" }, svg);
    svgEl("text", { x: W - m, y: y(23) - 6, "text-anchor": "end", style: "font:10px var(--mono);fill:#2f7d4f" }, svg).textContent = "cible 23 mm";
    const g = svgEl("g", { class: "bars" }, svg);
    ITERATIONS.forEach((it, k) => {
      const x = m + k * bw + bw * .2;
      svgEl("rect", { x, y: y(it.fleche), width: bw * .6, height: y(0) - y(it.fleche), class: "bar" + (it.ok ? " ok" : "") }, g);
      svgEl("text", { x: x + bw * .3, y: H - m + 16, "text-anchor": "middle", style: "font:11px var(--mono)" }, svg).textContent = it.v;
      svgEl("text", { x: x + bw * .3, y: y(it.fleche) - 6, "text-anchor": "middle", style: "font:600 11px var(--mono)" }, svg).textContent = it.fleche;
    });
    $("#it").appendChild(svg);
  }
};

/* Équipe */
$("#team").innerHTML = EQUIPE.map(p => `<div class="member"><div class="avatar">${p.initiales}</div><div><h3>${p.nom}</h3><p class="mono small muted" style="margin:2px 0">${p.role}</p><p style="margin:0">${p.focus}</p></div></div>`).join("");

/* Ouvre la première étape par défaut */
toggle("eda", true);
