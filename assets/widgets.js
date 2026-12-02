/* Widgets interactifs (graphiques SVG) */
const NS = "http://www.w3.org/2000/svg";
const tip = () => document.getElementById("tooltip");
function showTip(e, h){ const t = tip(); t.innerHTML = h; t.style.opacity = 1; t.style.left = e.clientX + 12 + "px"; t.style.top = e.clientY + 12 + "px"; }
function hideTip(){ tip().style.opacity = 0; }
function S(tag, a, p, txt){ const el = document.createElementNS(NS, tag); for (const k in a) el.setAttribute(k, a[k]); if (txt != null) el.textContent = txt; if (p) p.appendChild(el); return el; }
const cssv = n => getComputedStyle(document.body).getPropertyValue(n).trim();

const WIDGETS = {
  map(el){
    const techs = [...new Set(ETAT_ART.filter(d => !d.nous).map(d => d.techno))];
    const pal = ["#3b6ea5", "#2f8a5a", "#c27c14", "#6d4fa0", "#2c97a0", "#8a6d3b"];
    const col = t => pal[techs.indexOf(t) % pal.length], C = cssv("--c");
    el.innerHTML = `<p class="blk-t">Cartographie interactive</p><p class="ex">Positions indicatives — à ajuster (data.js → ETAT_ART)</p>
      <div class="chips"><button class="chip on" data-t="*">Tout</button>${techs.map(t => `<button class="chip" data-t="${t}">${t}</button>`).join("")}</div>
      <div class="map"><div class="card m-svg"></div><div class="card m-info"><p class="mut mono" style="font-size:.8rem">Survolez un point pour afficher la fiche.</p></div></div>`;
    const W = 600, H = 400, m = 48, sx = v => m + (v - .5) / 5 * (W - 2 * m), sy = v => H - m - (v - .5) / 5 * (H - 2 * m);
    const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" });
    S("rect", { x: m, y: m - 10, width: sx(3) - m, height: sy(3) - m + 10, fill: cssv("--tint"), opacity: .7 }, svg);
    S("line", { x1: sx(3), x2: sx(3), y1: m - 10, y2: H - m, stroke: "#d8d5cc", "stroke-dasharray": "4 4" }, svg);
    S("line", { x1: m, x2: W - m, y1: sy(3), y2: sy(3), stroke: "#d8d5cc", "stroke-dasharray": "4 4" }, svg);
    [["ACCESSIBLE & PERFORMANT", 1.75, 5.25], ["HAUT DE GAMME", 4.25, 5.25], ["BASIQUE", 1.75, .7], ["CHER, PEU DYNAMIQUE", 4.25, .7]].forEach(([t, x, y]) => S("text", { x: sx(x), y: sy(y), "text-anchor": "middle", style: "font:10px var(--mono);fill:#9a988f;letter-spacing:.1em" }, svg, t));
    S("line", { x1: m, y1: H - m, x2: W - m, y2: H - m, stroke: "#15161a" }, svg); S("line", { x1: m, y1: H - m, x2: m, y2: m - 10, stroke: "#15161a" }, svg);
    S("text", { x: W - m, y: H - m + 30, "text-anchor": "end", style: "font:10px var(--mono)" }, svg, "COÛT →");
    S("text", { x: m - 14, y: m, transform: `rotate(-90 ${m - 14} ${m})`, "text-anchor": "end", style: "font:10px var(--mono)" }, svg, "RESTITUTION D'ÉNERGIE →");
    const info = el.querySelector(".m-info");
    const show = d => info.innerHTML = `<p class="eyebrow" style="color:${d.nous ? C : col(d.techno)}">${d.techno}</p><h3 style="margin:8px 0 4px">${d.nom}</h3><p class="mono mut" style="font-size:.78rem;margin:0 0 10px">Public : ${d.public}</p><p style="margin:0">${d.note}</p>`;
    const pts = ETAT_ART.map(d => {
      const g = S("g", {}, svg), x = sx(d.x), y = sy(d.y), right = d.x > 3.2;
      if (d.nous) S("circle", { cx: x, cy: y, r: 17, fill: "none", stroke: C, "stroke-dasharray": "3 3" }, g);
      const c = S("circle", { cx: x, cy: y, r: d.nous ? 9 : 7, fill: d.nous ? C : col(d.techno), class: "dotp" }, g);
      S("text", { x: x + (right ? -13 : 13), y: y + 4, "text-anchor": right ? "end" : "start", style: `font:${d.nous ? 600 : 400} 11px var(--mono)` }, g, d.nom);
      c.addEventListener("mouseenter", () => show(d)); c.addEventListener("click", () => show(d));
      return { d, g };
    });
    el.querySelector(".m-svg").appendChild(svg);
    el.querySelectorAll(".chip").forEach(b => b.onclick = () => {
      el.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b));
      pts.forEach(p => p.g.style.opacity = (b.dataset.t === "*" || p.d.techno === b.dataset.t || p.d.nous) ? 1 : .12);
    });
  },

  matrice(el){
    const M = MATRICE;
    el.innerHTML = `<p class="blk-t">Matrice de décision — réglez les poids</p><p class="ex">Notes /5 indicatives (data.js → MATRICE)</p><div class="tbl"><table></table></div>`;
    const t = el.querySelector("table");
    const draw = () => {
      const tot = M.materiaux.map(m => m.notes.reduce((a, n, i) => a + n * M.criteres[i].poids, 0)), best = tot.indexOf(Math.max(...tot));
      t.innerHTML = `<tr><th>Matériau</th>${M.criteres.map((c, i) => `<th>${c.nom}<br><input type="range" min="0" max="5" value="${c.poids}" data-i="${i}" aria-label="Poids ${c.nom}"> ×${c.poids}</th>`).join("")}<th>Score</th></tr>` +
        M.materiaux.map((m, j) => `<tr class="${j === best ? "best" : ""}"><td>${m.nom}</td>${m.notes.map(n => `<td>${n}</td>`).join("")}<td>${tot[j]}</td></tr>`).join("");
      t.querySelectorAll("input").forEach(r => r.oninput = () => { M.criteres[r.dataset.i].poids = +r.value; draw(); t.querySelector(`input[data-i="${r.dataset.i}"]`).focus(); });
    };
    draw();
  },

  rdm(el){
    el.innerHTML = `<p class="blk-t">Calculateur — poutre encastrée</p><div class="card"><div class="calc">
      ${[["cF", "F (N)", 270], ["cL", "L (mm)", 90], ["cb", "b (mm)", 40], ["ch", "h (mm)", 6], ["cE", "E (MPa)", 3000]].map(([id, l, v]) => `<div><label for="${id}">${l}</label><input id="${id}" type="number" value="${v}"></div>`).join("")}
      </div><div class="calc-out"></div><p class="ex" style="margin:12px 0 0">Valeurs par défaut fictives : saisir vos dimensions et le E mesuré.</p></div>`;
    const run = () => {
      const g = id => +el.querySelector("#" + id).value, F = g("cF") * Math.cos(Math.PI / 9), L = g("cL"), b = g("cb"), h = g("ch"), E = g("cE");
      const I = b * h ** 3 / 12, f = F * L ** 3 / (3 * E * I), s = 6 * F * L / (b * h * h);
      el.querySelector(".calc-out").innerHTML = `<span>I = <b>${I.toFixed(0)}</b> mm⁴</span><span>f = <b>${f.toFixed(1)}</b> mm ${Math.abs(f - 23) < 1.5 ? "✓" : "<span class='mut'>(cible 23)</span>"}</span><span>σmax = <b>${s.toFixed(1)}</b> MPa</span>`;
    };
    el.querySelectorAll("input").forEach(i => i.oninput = run); run();
  },

  courbe(el){
    const D = ESSAI1, C = cssv("--c");
    el.innerHTML = `<p class="blk-t">Courbe force – déplacement</p>${D.exemple ? `<p class="ex">Données d'exemple (data.js → ESSAI1)</p>` : ""}<div class="card"></div>`;
    const W = 680, H = 360, m = { l: 52, r: 20, t: 20, b: 42 };
    const xmax = Math.max(35, ...D.points.map(p => p[0])), ymax = Math.max(400, ...D.points.map(p => p[1])) * 1.05;
    const sx = v => m.l + v / xmax * (W - m.l - m.r), sy = v => H - m.b - v / ymax * (H - m.t - m.b);
    const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" }), ax = S("g", { class: "ax" }, svg);
    for (let x = 0; x <= xmax; x += 5) { S("line", { x1: sx(x), x2: sx(x), y1: sy(0), y2: m.t, stroke: "#efede8" }, ax); S("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax, x); }
    for (let y = 0; y <= ymax; y += 100) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#efede8" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
    S("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax, "Déplacement (mm)"); S("text", { x: 10, y: m.t }, ax, "F (N)");
    S("path", { d: `M${sx(23)},${sy(0)} V${sy(270)} H${m.l}`, stroke: "#2f8a5a", "stroke-dasharray": "4 3", fill: "none" }, svg);
    S("circle", { cx: sx(23), cy: sy(270), r: 6, fill: "none", stroke: "#2f8a5a", "stroke-width": 2 }, svg);
    S("text", { x: sx(23) + 10, y: sy(270) + 18, style: "font:10px var(--mono);fill:#2f8a5a" }, svg, "cible 23 mm @ 270 N");
    S("text", { x: W - m.r - 4, y: m.t + 12, "text-anchor": "end", style: `font:10px var(--mono);fill:${C}` }, svg, ymax > 1080 ? "" : "↑ 1080 N (sécurité) hors échelle");
    const path = S("path", { d: "M" + D.points.map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: C, "stroke-width": 2.4, "stroke-linejoin": "round" }, svg);
    if (D.rupture) S("text", { x: sx(D.rupture.d), y: sy(D.rupture.F) - 12, "text-anchor": "middle", style: `font:600 11px var(--mono);fill:${C}` }, svg, `✕ rupture ${D.rupture.F} N`);
    const cur = S("circle", { r: 4.5, fill: C, opacity: 0 }, svg);
    svg.onmousemove = e => { const b = svg.getBoundingClientRect(), d = ((e.clientX - b.left) / b.width * W - m.l) / (W - m.l - m.r) * xmax;
      let best = D.points[0]; D.points.forEach(p => { if (Math.abs(p[0] - d) < Math.abs(best[0] - d)) best = p; });
      cur.setAttribute("cx", sx(best[0])); cur.setAttribute("cy", sy(best[1])); cur.setAttribute("opacity", 1); showTip(e, `d = ${best[0]} mm<br>F = ${best[1]} N`); };
    svg.onmouseleave = () => { hideTip(); cur.setAttribute("opacity", 0); };
    el.querySelector(".card").appendChild(svg);
    const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len; path.style.transition = "stroke-dashoffset 1.6s ease";
    requestAnimationFrame(() => requestAnimationFrame(() => path.style.strokeDashoffset = 0));
  },

  iterations(el){
    el.innerHTML = `<p class="blk-t">Itérations Abaqus — flèche à 270 N</p><p class="ex">Valeurs d'exemple (data.js → ITERATIONS)</p><div class="card"></div>
      <div class="tbl" style="margin-top:14px"><table><tr><th>Version</th><th>Modification</th><th>Flèche (mm)</th><th>σ VM max (MPa)</th><th>CdC</th></tr>
      ${ITERATIONS.map(i => `<tr><td><b>${i.v}</b></td><td>${i.desc}</td><td>${i.fleche}</td><td>${i.vm}</td><td>${i.ok ? "✓" : "✕"}</td></tr>`).join("")}</table></div>`;
    const W = 680, H = 230, m = 40, max = Math.max(...ITERATIONS.map(i => i.fleche)) * 1.18, C = cssv("--c");
    const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" }), bw = (W - 2 * m) / ITERATIONS.length, y = v => H - m - v / max * (H - 2 * m);
    ITERATIONS.forEach((it, k) => { const x = m + k * bw + bw * .22;
      S("rect", { x, y: y(it.fleche), width: bw * .56, height: y(0) - y(it.fleche), rx: 6, fill: it.ok ? C : "#cfcbc1" }, svg);
      S("text", { x: x + bw * .28, y: H - m + 18, "text-anchor": "middle", style: "font:11px var(--mono)" }, svg, it.v);
      S("text", { x: x + bw * .28, y: y(it.fleche) - 8, "text-anchor": "middle", style: "font:600 12px var(--mono)" }, svg, it.fleche + " mm"); });
    S("line", { x1: m, x2: W - m, y1: y(23), y2: y(23), stroke: "#2f8a5a", "stroke-dasharray": "5 4" }, svg);
    S("text", { x: W - m, y: y(23) - 6, "text-anchor": "end", style: "font:10px var(--mono);fill:#2f8a5a" }, svg, "cible 23 mm");
    el.querySelector(".card").appendChild(svg);
  }
};

WIDGETS.brevets = function(el){
  const C = cssv("--c");
  el.innerHTML = `<p class="blk-t">Mapping interactif des brevets</p>
    <div class="chips"><button class="chip on" data-f="tous">Les 28 brevets</button><button class="chip" data-f="bleue">Mer bleue (coût faible + impression 3D)</button><button class="chip" data-f="rouge">Mer rouge (zone centrale)</button></div>
    <div class="map"><div class="card m-svg"></div><div class="card m-info b-info"><p class="mut mono" style="font-size:.8rem">Survolez ou touchez un numéro pour afficher le brevet et son dessin.</p></div></div>`;
  const W = 620, H = 520, m = 46, sx = v => m + (v + 3.4) / 6.8 * (W - 2 * m), sy = v => H - m - (v + 3.4) / 6.8 * (H - 2 * m);
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" });
  S("rect", { x: sx(1.5), y: sy(3.4), width: sx(3.4) - sx(1.5), height: sy(1.5) - sy(3.4), rx: 14, fill: "#1f7fbf", opacity: .1 }, svg);
  S("text", { x: sx(3.3), y: sy(1.5) - 8, "text-anchor": "end", style: "font:600 10px var(--mono);fill:#1f6fa8;letter-spacing:.12em" }, svg, "MER BLEUE");
  S("ellipse", { cx: sx(1.3), cy: sy(1.1), rx: (sx(2.6) - sx(0)) / 2, ry: (sy(-.4) - sy(2.6)) / 2, fill: "#c0392b", opacity: .08 }, svg);
  S("text", { x: sx(.1), y: sy(-.55), style: "font:600 10px var(--mono);fill:#b03a2e;letter-spacing:.12em" }, svg, "MER ROUGE");
  for (let v = -3; v <= 3; v++) { S("line", { x1: sx(v), x2: sx(v), y1: sy(-3.4), y2: sy(3.4), stroke: "#eeece6" }, svg); S("line", { x1: sx(-3.4), x2: sx(3.4), y1: sy(v), y2: sy(v), stroke: "#eeece6" }, svg);
    S("text", { x: sx(v), y: sy(0) + 15, "text-anchor": "middle", style: "font:9px var(--mono);fill:#9a988f" }, svg, v || ""); S("text", { x: sx(0) - 7, y: sy(v) + 3, "text-anchor": "end", style: "font:9px var(--mono);fill:#9a988f" }, svg, v || ""); }
  S("line", { x1: sx(-3.4), x2: sx(3.4), y1: sy(0), y2: sy(0), stroke: "#1f4e79", "stroke-width": 1.6 }, svg);
  S("line", { x1: sx(0), x2: sx(0), y1: sy(-3.4), y2: sy(3.4), stroke: "#b5532a", "stroke-width": 1.6 }, svg);
  S("text", { x: sx(3.4), y: sy(0) - 8, "text-anchor": "end", style: "font:600 10px var(--mono);fill:#1f4e79" }, svg, "PEU COÛTEUX →");
  S("text", { x: sx(-3.4), y: sy(0) - 8, style: "font:600 10px var(--mono);fill:#1f4e79" }, svg, "← TRÈS COÛTEUX");
  S("text", { x: sx(0) + 8, y: sy(3.4) + 12, style: "font:600 10px var(--mono);fill:#b5532a" }, svg, "↑ COMPATIBLE IMPRESSION 3D");
  S("text", { x: sx(0) + 8, y: sy(-3.4) - 4, style: "font:600 10px var(--mono);fill:#b5532a" }, svg, "↓ PEU COMPATIBLE");
  // décalage des points superposés
  const groups = {}; BREVETS.forEach(b => (groups[b.x + "," + b.y] ||= []).push(b));
  const pos = {}; Object.values(groups).forEach(g => g.forEach((b, i) => { const a = i / g.length * 2 * Math.PI, r = g.length > 1 ? 13 : 0; pos[b.n] = [sx(b.x) + r * Math.cos(a), sy(b.y) + r * Math.sin(a)]; }));
  const info = el.querySelector(".b-info");
  const zone = b => b.x >= 2 && b.y >= 2 ? "bleue" : (b.x >= 0 && b.x <= 2.5 && b.y >= -0.5 && b.y <= 2.5 ? "rouge" : "autre");
  let sel = null;
  const show = (b, g) => { if (sel) sel.classList.remove("on"); sel = g; g.classList.add("on");
    info.innerHTML = `<img src="assets/img/brevets/b${b.n}.jpg" alt="Dessin du brevet ${b.num}" style="width:100%;max-height:220px;object-fit:contain;background:#fff;border-radius:10px;margin-bottom:14px">
      <p class="eyebrow" style="color:${C}">Brevet n°${b.n} · ${b.date.slice(-4)}</p><h3 style="margin:6px 0 6px;font-size:1.15rem">${b.titre}</h3>
      <p class="mono mut" style="font-size:.76rem;margin:0 0 10px">${b.dep}</p>
      <p style="margin:0 0 12px;font-size:.9rem">Coût <b>${b.x > 0 ? "+" : ""}${b.x}</b> · Compatibilité 3D <b>${b.y > 0 ? "+" : ""}${b.y}</b></p>
      <a class="doc" href="${b.lien}" target="_blank" rel="noopener" style="display:inline-flex"><i>LIEN</i>${b.num}</a>`; };
  const gs = BREVETS.map(b => {
    const [x, y] = pos[b.n], ours = b.n === 3, g = S("g", { class: "bpt", style: "cursor:pointer" }, svg);
    S("circle", { cx: x, cy: y, r: 11, fill: ours ? C : "#fff", stroke: ours ? C : "#15161a", "stroke-width": 1.4 }, g);
    S("text", { x, y: y + 3.5, "text-anchor": "middle", style: `font:600 9.5px var(--mono);fill:${ours ? "#fff" : "#15161a"};pointer-events:none` }, g, b.n);
    g.addEventListener("mouseenter", () => show(b, g)); g.addEventListener("click", () => show(b, g));
    return { b, g };
  });
  el.querySelector(".m-svg").appendChild(svg);
  show(BREVETS.find(b => b.n === 3), gs.find(o => o.b.n === 3).g);
  el.querySelectorAll(".chip").forEach(c => c.onclick = () => { el.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === c));
    gs.forEach(o => o.g.style.opacity = c.dataset.f === "tous" || zone(o.b) === c.dataset.f ? 1 : .15); });
};

WIDGETS.pieuvre = function(el, d){
  const C = cssv("--c"), W = 760, H = 400, cx = W / 2, cy = 190;
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" });
  const info = document.createElement("p"); info.className = "pv-info"; info.innerHTML = `<b>${d.fp.id}</b> — ${d.fp.label} : le pied permet à l'enfant d'agir sur le sol.`;
  // FP : arc reliant les deux éléments en passant par le centre
  const A = [cx - 260, 50], B = [cx + 260, 50];
  S("path", { d: `M${A[0]},${A[1] + 18} Q${cx},${2 * cy - A[1] - 18} ${B[0]},${B[1] + 18}`, fill: "none", stroke: C, "stroke-width": 3 }, svg);
  S("text", { x: cx, y: 56, "text-anchor": "middle", style: `font:600 12px var(--mono);fill:${C}` }, svg, d.fp.id + " · " + d.fp.label);
  const node = (x, y, label, opts = {}) => { const g = S("g", { class: "pv-n" + (opts.fp ? " fp" : "") }, svg), w = Math.max(96, label.length * 7.4 + 28);
    S("rect", { x: x - w / 2, y: y - 18, width: w, height: 36, rx: 18, fill: opts.fp ? C : "#fff", stroke: opts.fp ? C : "#15161a", "stroke-width": 1.4 }, g);
    S("text", { x, y: y + 4.5, "text-anchor": "middle", style: `font:500 12.5px var(--sans);fill:${opts.fp ? "#fff" : "#15161a"}` }, g, label); return g; };
  // FC
  const n = d.fc.length;
  d.fc.forEach((f, i) => { const a = Math.PI * (0.12 + 0.76 * i / (n - 1)), x = cx - Math.cos(a) * 300, y = cy + Math.sin(a) * 160 + 10;
    S("line", { x1: cx, y1: cy, x2: x, y2: y, stroke: "#bdb9ae", "stroke-width": 1.4 }, svg);
    const mx = (cx + x) / 2, my = (cy + y) / 2; S("text", { x: mx, y: my - 6, "text-anchor": "middle", style: "font:600 10.5px var(--mono);fill:#6e6d68" }, svg, f.id);
    const g = node(x, y, f.label); g.style.cursor = "pointer";
    const on = () => { svg.querySelectorAll(".pv-n").forEach(e => e.classList.remove("hl")); g.classList.add("hl"); info.innerHTML = `<b>${f.id}</b> — ${f.detail}`; };
    g.addEventListener("mouseenter", on); g.addEventListener("click", on); });
  node(A[0], A[1], d.fp.a, { fp: true }); node(B[0], B[1], d.fp.b, { fp: true });
  const c = S("g", {}, svg); S("ellipse", { cx, cy, rx: 92, ry: 34, fill: cssv("--c-dk") }, c);
  S("text", { x: cx, y: cy + 5, "text-anchor": "middle", style: "font:700 14px var(--sans);fill:#fff" }, c, d.centre);
  el.appendChild(svg); el.appendChild(info);
};
