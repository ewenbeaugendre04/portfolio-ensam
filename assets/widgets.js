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
    const cyc = D.cycles || [D.points], all = cyc.flat();
    el.innerHTML = `<p class="blk-t">${D.titre || "Courbe force – déplacement"}</p>${D.exemple ? `<p class="ex">Données d'exemple (data.js → ESSAI1)</p>` : ""}<div class="card"></div>${D.note ? `<p class="mut" style="font-size:.85rem;margin-top:8px">${D.note}</p>` : ""}`;
    const W = 680, H = 360, m = { l: 52, r: 20, t: 20, b: 42 };
    const xmax = Math.ceil(Math.max(30, ...all.map(p => p[0])) / 5) * 5, ymax = Math.max(300, ...all.map(p => p[1])) * 1.08;
    const sx = v => m.l + v / xmax * (W - m.l - m.r), sy = v => H - m.b - v / ymax * (H - m.t - m.b);
    const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg", role: "img", "aria-label": "Courbe force – déplacement de l'essai du pied n°1" }), ax = S("g", { class: "ax" }, svg);
    for (let x = 0; x <= xmax; x += 5) { S("line", { x1: sx(x), x2: sx(x), y1: sy(0), y2: m.t, stroke: "#efede8" }, ax); S("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax, x); }
    for (let y = 0; y <= ymax; y += (ymax > 500 ? 100 : 50)) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#efede8" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
    S("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax, "Déplacement (mm)"); S("text", { x: 10, y: m.t }, ax, "F (N)");
    S("path", { d: `M${sx(23)},${sy(0)} V${sy(270)} H${m.l}`, stroke: "#2f8a5a", "stroke-dasharray": "4 3", fill: "none" }, svg);
    S("circle", { cx: sx(23), cy: sy(270), r: 6, fill: "none", stroke: "#2f8a5a", "stroke-width": 2 }, svg);
    S("text", { x: sx(4), y: sy(270) - 8, style: "font:10px var(--mono);fill:#2f8a5a" }, svg, "cible 23 mm @ 270 N");
    S("text", { x: m.l + 10, y: m.t + 12, style: `font:10px var(--mono);fill:${C}` }, svg, ymax > 1080 ? "" : "↑ 1080 N (sécurité) hors échelle");
    const ops = [1, .55, .3], paths = cyc.map((pts, k) => S("path", { d: "M" + pts.map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: C, "stroke-opacity": ops[k] ?? .3, "stroke-width": k ? 1.8 : 2.4, "stroke-linejoin": "round" }, svg));
    if (D.mesure) { S("circle", { cx: sx(D.mesure.d), cy: sy(D.mesure.F), r: 5, fill: C }, svg);
      S("text", { x: sx(D.mesure.d) - 4, y: sy(D.mesure.F) - 14, "text-anchor": "end", style: `font:600 11px var(--mono);fill:${C}` }, svg, `${String(D.mesure.d).replace(".", ",")} mm @ ${D.mesure.F} N`); }
    if (D.legende) D.legende.forEach((l, k) => { const y = sy(0) - 14 - (D.legende.length - 1 - k) * 16, x = W - m.r - 250;
      S("line", { x1: x, x2: x + 22, y1: y - 4, y2: y - 4, stroke: C, "stroke-opacity": ops[k] ?? .3, "stroke-width": k ? 1.8 : 2.4 }, svg);
      S("text", { x: x + 30, y, style: "font:10px var(--mono)", fill: "currentColor" }, svg, l); });
    if (D.rupture) { const R = D.rupture;
      if (R.apres) S("path", { d: `M${sx(R.d)},${sy(R.F)} L${sx(R.apres.d)},${sy(R.apres.F)}`, stroke: C, "stroke-width": 1.6, "stroke-dasharray": "3 3", fill: "none" }, svg);
      S("text", { x: sx(R.d), y: sy(R.F) + 4, "text-anchor": "middle", style: `font:700 13px var(--mono);fill:${C}` }, svg, "✕");
      if (R.apres) S("circle", { cx: sx(R.apres.d), cy: sy(R.apres.F), r: 3.5, fill: "none", stroke: C, "stroke-width": 1.6 }, svg);
      S("text", { x: W - m.r, y: sy(R.F) - 32, "text-anchor": "end", style: `font:600 11px var(--mono);fill:${C}` }, svg, R.label || `✕ rupture ${R.F} N`); }
    const cur = S("circle", { r: 4.5, fill: C, opacity: 0 }, svg);
    svg.onmousemove = e => { const b = svg.getBoundingClientRect(), px = (e.clientX - b.left) / b.width * W, py = (e.clientY - b.top) / b.height * H;
      let best = all[0], bd = Infinity; all.forEach(p => { const dd = (sx(p[0]) - px) ** 2 + (sy(p[1]) - py) ** 2; if (dd < bd) { bd = dd; best = p; } });
      cur.setAttribute("cx", sx(best[0])); cur.setAttribute("cy", sy(best[1])); cur.setAttribute("opacity", 1); showTip(e, `d = ${best[0]} mm<br>F = ${best[1]} N`); };
    svg.onmouseleave = () => { hideTip(); cur.setAttribute("opacity", 0); };
    el.querySelector(".card").appendChild(svg);
    paths.forEach((path, k) => { const len = path.getTotalLength(); path.style.strokeDasharray = len; path.style.strokeDashoffset = len; path.style.transition = `stroke-dashoffset 1.4s ease ${k * .5}s`;
      requestAnimationFrame(() => requestAnimationFrame(() => path.style.strokeDashoffset = 0)); });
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
  // Mer bleue : coin supérieur droit, occupé par le seul n°3 ; n°28 et n°29 en bordure (mapping revu le 03/12/2026).
  const BLEUE = [3], BORD = [28, 29], ZB = { x0: 2.25, y0: 2.25 };
  const zone = b => BLEUE.includes(b.n) ? "bleue" : BORD.includes(b.n) ? "bord" : (b.x >= -2 && b.x <= 0.5 && b.y >= -2 && b.y <= 0.5 ? "rouge" : "autre");
  el.innerHTML = `<p class="blk-t">Mapping interactif des brevets</p>
    <div class="chips"><button class="chip on" data-f="tous">Les 28 brevets</button><button class="chip" data-f="bleue">Mer bleue</button><button class="chip" data-f="rouge">Mer rouge</button>
      <button class="chip bm-mode" data-m="img" style="margin-left:auto">Dessins</button><button class="chip bm-mode" data-m="num">Numéros</button></div>
    <div class="bm-wrap"><div class="bm card"><div class="bm-plane"></div></div><div class="card bm-info"></div></div>
    <p class="mut mono" style="font-size:.75rem;margin:10px 0 0">Survolez un dessin pour l'agrandir, cliquez pour la fiche complète. Axes : coût (−3 très coûteux → +3 peu coûteux) · compatibilité impression 3D polymère, PLA (−3 → +3). Nouvelle estimation du 03/12/2026, d\'après le matériau des lames.</p>`;
  const plane = el.querySelector(".bm-plane"), info = el.querySelector(".bm-info");
  const X = v => (v + 3.5) / 7 * 100, Y = v => (3.5 - v) / 7 * 100;
  let h = `<div class="bm-zone rouge" style="left:${X(-2.9)}%;top:${Y(1.4)}%;width:${X(1.2) - X(-2.9)}%;height:${Y(-2.6) - Y(1.4)}%"><span>MER ROUGE</span></div>
    <div class="bm-zone bleue" style="left:${X(ZB.x0)}%;top:0;right:0;height:${Y(ZB.y0)}%"><span>MER BLEUE</span></div>
    <div class="bm-ax h" style="top:${Y(0)}%"></div><div class="bm-ax v" style="left:${X(0)}%"></div>`;
  for (let v = -3; v <= 3; v++) if (v) h += `<i class="bm-t" style="left:${X(v)}%;top:${Y(0)}%">${v > 0 ? "+" + v : v}</i><i class="bm-t" style="left:${X(0)}%;top:${Y(v)}%">${v > 0 ? "+" + v : v}</i>`;
  h += `<b class="bm-l" style="right:6px;top:calc(${Y(0)}% - 22px)">PEU COÛTEUX →</b><b class="bm-l" style="left:6px;top:calc(${Y(0)}% - 22px)">← TRÈS COÛTEUX</b>
    <b class="bm-l o" style="right:calc(${100 - X(0)}% + 8px);top:6px">↑ COMPATIBLE IMPRESSION 3D</b><b class="bm-l o" style="left:calc(${X(0)}% + 8px);bottom:6px">↓ PEU COMPATIBLE</b>`;
  // positions puis écartement des cartes qui se chevauchent (distance mini en % de largeur)
  const P = {}; BREVETS.forEach((b, k) => P[b.n] = [X(b.x) + Math.cos(k * 2.4) * .6, Y(b.y) * .8 + Math.sin(k * 2.4) * .6]);
  const D = 8.2, zx = X(ZB.x0), zy = Y(ZB.y0) * .8, M = 3.8;
  P[3] = [X(3), Y(3) * .8];
  for (let it = 0; it < 300; it++) {
    BREVETS.forEach(a => BREVETS.forEach(b => { if (a.n >= b.n) return;
      const p = P[a.n], q = P[b.n], dx = q[0] - p[0], dy = q[1] - p[1], d = Math.hypot(dx, dy) || .01, dm = (a.n === 3 || b.n === 3) ? D * 1.6 : D;
      if (d < dm) { const m = (dm - d) / d; if (a.n === 3) { q[0] += dx * m; q[1] += dy * m; } else if (b.n === 3) { p[0] -= dx * m; p[1] -= dy * m; } else { p[0] -= dx * m / 2; p[1] -= dy * m / 2; q[0] += dx * m / 2; q[1] += dy * m / 2; } } }));
    // la mer bleue reste dégagée : seuls les brevets qui y sont classés y restent
    BREVETS.forEach(b => { if (BLEUE.includes(b.n)) return; const p = P[b.n];
      if (p[0] > zx - M && p[1] < zy + M) { if ((p[0] - (zx - M)) < ((zy + M) - p[1])) p[0] = zx - M; else p[1] = zy + M; } });
    BREVETS.forEach(b => { const p = P[b.n]; p[0] = Math.max(3.5, Math.min(94.5, p[0])); p[1] = Math.max(2.5, Math.min(77.5, p[1])); });
  }
  const off = {}; BREVETS.forEach(b => off[b.n] = [P[b.n][0] - X(b.x), P[b.n][1] / .8 - Y(b.y)]);
  for (let v = -3; v <= 3; v++) h += `<span class="bm-g v" style="left:${X(v)}%"></span><span class="bm-g h" style="top:${Y(v)}%"></span>`;
  BREVETS.forEach(b => { h += `<button class="bm-c ${b.n === 3 ? "ref" : ""}" data-n="${b.n}" style="left:calc(${X(b.x) + off[b.n][0]}%);top:calc(${Y(b.y) + off[b.n][1]}%)" aria-label="Brevet ${b.n} : ${b.titre}"><img src="assets/img/brevets/b${b.n}.jpg" alt="" loading="lazy"><em>${b.n}</em></button>`; });
  plane.innerHTML = h;
  const show = b => { plane.querySelectorAll(".bm-c").forEach(c => c.classList.toggle("sel", +c.dataset.n === b.n));
    info.innerHTML = `<img src="assets/img/brevets/b${b.n}.jpg" alt="Dessin du brevet ${b.num}"><p class="eyebrow" style="color:${C}">Brevet n°${b.n} · ${b.date.slice(-4)}</p>
      <h3>${b.titre}</h3><p class="mono mut" style="font-size:.76rem;margin:0 0 12px">${b.dep}</p>
      <div class="bm-sc"><span>Coût<b>${b.x > 0 ? "+" : ""}${b.x}</b></span><span>Impression 3D<b>${b.y > 0 ? "+" : ""}${b.y}</b></span><span>Zone<b>${{ bleue: "Mer bleue", bord: "Bord de la mer bleue", rouge: "Mer rouge", autre: "—" }[zone(b)]}</b></span></div>
      ${b.mat ? `<p style="font-size:.85rem;margin:0 0 6px"><b>Lame / principe :</b> ${b.mat}</p>` : ""}${b.x0 != null && (b.x0 !== b.x || b.y0 !== b.y) ? `<p class="mono mut" style="font-size:.72rem;margin:0 0 12px">1re version : coût ${b.x0 > 0 ? "+" : ""}${b.x0} · impression 3D ${b.y0 > 0 ? "+" : ""}${b.y0}</p>` : ""}
      <a class="doc" href="${b.lien}" target="_blank" rel="noopener"><i>LIEN</i>${b.num}</a>`; };
  plane.querySelectorAll(".bm-c").forEach(c => { const b = BREVETS.find(x => x.n === +c.dataset.n); c.onclick = () => show(b); c.onmouseenter = () => show(b); });
  show(BREVETS.find(b => b.n === 3)); plane.querySelector('.bm-c[data-n="3"]').classList.remove("sel"); // fiche du n°3 affichée, sans zoom : la mer bleue reste lisible
  el.querySelectorAll(".chip[data-f]").forEach(c => c.onclick = () => { el.querySelectorAll(".chip[data-f]").forEach(x => x.classList.toggle("on", x === c));
    plane.querySelectorAll(".bm-c").forEach(k => { const b = BREVETS.find(x => x.n === +k.dataset.n); const z = zone(b); k.classList.toggle("dim", !(c.dataset.f === "tous" || z === c.dataset.f || (c.dataset.f === "bleue" && z === "bord"))); }); });
  const setMode = m => { plane.classList.toggle("num", m === "num"); el.querySelectorAll(".bm-mode").forEach(x => x.classList.toggle("on", x.dataset.m === m)); };
  el.querySelectorAll(".bm-mode").forEach(c => c.onclick = () => setMode(c.dataset.m)); setMode(innerWidth < 700 ? "num" : "img");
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

WIDGETS.cone = function(el, cfg){
  const D = MEF_COURBES, C = cssv("--c"), pal = ["#3b6ea5", C, "#c27c14"];
  const xmax = cfg.xmax || 32, ymax = cfg.ymax || 400, W = 720, H = 380, m = { l: 52, r: 16, t: 28, b: 44 };
  const sx = v => m.l + v / xmax * (W - m.l - m.r), sy = v => H - m.b - v / ymax * (H - m.t - m.b);
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" });
  S("defs", {}, svg).innerHTML = `<clipPath id="clip${cfg.ref}"><rect x="${m.l}" y="${m.t}" width="${W - m.l - m.r}" height="${H - m.t - m.b}"/></clipPath>`;
  const ax = S("g", { class: "ax" }, svg);
  for (let x = 0; x <= xmax; x += 4) { S("line", { x1: sx(x), x2: sx(x), y1: sy(0), y2: m.t, stroke: "#efede8" }, ax); S("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax, x); }
  for (let y = 0; y <= ymax; y += (ymax > 500 ? 100 : 50)) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#efede8" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
  S("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax, "Déplacement imposé (mm)"); S("text", { x: 8, y: 12 }, ax, "Effort (N)");
  const g = S("g", { "clip-path": `url(#clip${cfg.ref})` }, svg);
  const interp = (c, u) => { for (let i = 1; i < c.length; i++) if (c[i][0] >= u) { const a = c[i - 1], b = c[i]; return a[1] + (b[1] - a[1]) * (u - a[0]) / ((b[0] - a[0]) || 1); } return null; };
  if (!cfg.sansCone) { const us = []; for (let u = 0; u <= xmax; u += .25) us.push(u);
    const lo = [], hi = []; us.forEach(u => { const v = cfg.courbes.map(([k]) => interp(D[k], u)).filter(x => x != null); if (v.length === cfg.courbes.length) { lo.push([u, Math.min(...v)]); hi.push([u, Math.max(...v)]); } });
    S("path", { d: "M" + hi.map(p => sx(p[0]) + "," + sy(p[1])).join(" L") + " L" + lo.reverse().map(p => sx(p[0]) + "," + sy(p[1])).join(" L") + "Z", fill: C, opacity: .12 }, g); }
  S("line", { x1: m.l, x2: W - m.r, y1: sy(270), y2: sy(270), stroke: "#9a988f", "stroke-dasharray": "4 4" }, g);
  S("text", { x: W - m.r - 4, y: sy(270) - 6, "text-anchor": "end", style: "font:10px var(--mono);fill:#77756f" }, svg, "270 N");
  const lines = [];
  cfg.courbes.forEach(([k, lab], i) => { const pth = S("path", { d: "M" + D[k].map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: pal[i], "stroke-width": k === cfg.ref ? 2.6 : 1.8, "stroke-dasharray": k === cfg.ref ? "" : "6 4" }, g); lines.push([lab, pal[i], k === cfg.ref ? "" : "6 4", pth]); });
  if (!cfg.sansExp) { const pe = S("path", { d: "M" + D.exp.map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: "#15161a", "stroke-width": 2.6 }, g); lines.unshift(["Essai pied n°1", "#15161a", "", pe]); }
  const cur = S("g", { opacity: 0 }, svg), vl = S("line", { y1: m.t, y2: sy(0), stroke: "#15161a", "stroke-width": .8, "stroke-dasharray": "2 3" }, cur);
  svg.onmousemove = e => { const b = svg.getBoundingClientRect(), u = Math.max(0, Math.min(xmax, ((e.clientX - b.left) / b.width * W - m.l) / (W - m.l - m.r) * xmax));
    vl.setAttribute("x1", sx(u)); vl.setAttribute("x2", sx(u)); cur.setAttribute("opacity", 1);
    const rows = [...(cfg.sansExp ? [] : [["Essai", "exp"]]), ...cfg.courbes.map(([k, l]) => [l, k])].map(([l, k]) => { const f = interp(D[k], u); return f == null ? "" : `${l} : ${f.toFixed(0)} N`; }).filter(Boolean);
    showTip(e, `<b>${u.toFixed(1)} mm</b><br>` + rows.join("<br>")); };
  svg.onmouseleave = () => { hideTip(); cur.setAttribute("opacity", 0); };
  el.innerHTML = `<p class="blk-t">${cfg.titre}</p><div class="card cone"></div><div class="cone-leg">${lines.map(([l, c, d]) => `<span><svg width="26" height="10"><line x1="0" y1="5" x2="26" y2="5" stroke="${c}" stroke-width="2.4" ${d ? `stroke-dasharray="${d}"` : ""}/></svg>${l}</span>`).join("")}${cfg.sansCone ? "" : `<span><i class="cone-sw"></i>Cône de tolérance</span>`}</div>`;
  el.querySelector(".cone").appendChild(svg);
};

WIDGETS.momentAngle = function(el, cfg){
  const D = MA_COURBES, C = cssv("--c");
  let L = [["nu", "72 kg pied nu", "#2f7fbf"], ["pro", "72 kg avec prothèse", "#d08a1f"], ["b1", "Pied v1 — roll over shape bloc 1 (× 3,02)", "#9a988f"], ["b2", "Pied v2 — roll over shape bloc 2 (× 3,02)", C]];
  if (cfg && cfg.sans) L = L.filter(l => !cfg.sans.includes(l[0]));
  const W = 720, H = 400, m = { l: 56, r: 16, t: 16, b: 44 }, x0 = -12, x1 = 18, y0 = -120, y1 = 30;
  const sx = v => m.l + (v - x0) / (x1 - x0) * (W - m.l - m.r), sy = v => H - m.b - (v - y0) / (y1 - y0) * (H - m.t - m.b);
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" }), ax = S("g", { class: "ax" }, svg);
  for (let x = x0; x <= x1; x += 3) { S("line", { x1: sx(x), x2: sx(x), y1: sy(y0), y2: sy(y1), stroke: x ? "#efede8" : "#9a988f" }, ax); S("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax, x); }
  for (let y = y0; y <= y1; y += 20) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: y ? "#efede8" : "#9a988f" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
  S("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax, "Angle de cheville (°)  [+ flexion plantaire / − flexion dorsale]"); S("text", { x: 8, y: 12 }, ax, "Moment (N·m)");
  L.forEach(([k, , c]) => S("path", { d: "M" + D[k].map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: c, "stroke-width": k === "b2" ? 3 : 2, opacity: k === "b1" ? .8 : 1, "stroke-dasharray": k === "b1" ? "6 4" : "" }, svg));
  el.innerHTML = `<p class="blk-t">Moment – angle de la cheville pendant l'appui</p><div class="card"></div><div class="cone-leg">${L.map(([, l, c], i) => `<span><svg width="26" height="10"><line x1="0" y1="5" x2="26" y2="5" stroke="${c}" stroke-width="2.6" ${L[i][0] === "b1" ? 'stroke-dasharray="6 4"' : ""}/></svg>${l}</span>`).join("")}</div>`;
  el.querySelector(".card").appendChild(svg);
};
WIDGETS.convergence = function(el){
  const C = cssv("--c"), N = [16500, 33900, 76200], mx = [39.3, 44.7, 46.2], p95 = [24.6, 27.8, 30.3];
  const W = 720, H = 320, m = { l: 56, r: 24, t: 20, b: 48 }, lx = v => Math.log10(v), X0 = lx(12000), X1 = lx(100000);
  const sx = v => m.l + (lx(v) - X0) / (X1 - X0) * (W - m.l - m.r), sy = v => H - m.b - (v - 15) / (55 - 15) * (H - m.t - m.b);
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" }), ax = S("g", { class: "ax" }, svg);
  [15000, 20000, 30000, 50000, 75000, 100000].forEach(v => { S("line", { x1: sx(v), x2: sx(v), y1: sy(15), y2: sy(55), stroke: "#efede8" }, ax); S("text", { x: sx(v), y: H - m.b + 16, "text-anchor": "middle" }, ax, (v / 1000) + " k"); });
  for (let y = 15; y <= 55; y += 10) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#efede8" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
  S("text", { x: W - m.r, y: H - 8, "text-anchor": "end" }, ax, "Nombre de nœuds (échelle log)"); S("text", { x: 8, y: 12 }, ax, "S22 dans la lame (MPa)");
  // bande ±5 % autour du maillage fin
  S("rect", { x: m.l, y: sy(46.2 * 1.05), width: W - m.l - m.r, height: sy(46.2 * .95) - sy(46.2 * 1.05), fill: C, opacity: .1 }, svg);
  S("text", { x: m.l + 6, y: sy(46.2 * 1.05) - 5, style: `font:10px var(--mono);fill:${C}` }, svg, "± 5 % du maillage fin");
  S("rect", { x: sx(33900) - 30, y: m.t, width: 60, height: sy(15) - m.t, fill: "#2f8a5a", opacity: .07 }, svg);
  S("text", { x: sx(33900), y: m.t + 10, "text-anchor": "middle", style: "font:600 10px var(--mono);fill:#23683f" }, svg, "RETENU");
  [[mx, C, "S22 max. lame"], [p95, "#9a988f", "S22 P95 lame"]].forEach(([v, c]) => {
    S("path", { d: "M" + N.map((n, i) => sx(n) + "," + sy(v[i])).join(" L"), fill: "none", stroke: c, "stroke-width": 2.4 }, svg);
    N.forEach((n, i) => { S("circle", { cx: sx(n), cy: sy(v[i]), r: 5, fill: "#fff", stroke: c, "stroke-width": 2.4 }, svg); S("text", { x: sx(n), y: sy(v[i]) - 10, "text-anchor": "middle", style: `font:600 11px var(--mono);fill:${c}` }, svg, String(v[i]).replace(".", ",")); });
  });
  el.innerHTML = `<p class="blk-t">Convergence de S22 dans la lame (ramenée à 1 080 N)</p><div class="card"></div><div class="cone-leg"><span><svg width="26" height="10"><line x1="0" y1="5" x2="26" y2="5" stroke="${C}" stroke-width="2.6"/></svg>S22 max. dans la lame</span><span><svg width="26" height="10"><line x1="0" y1="5" x2="26" y2="5" stroke="#9a988f" stroke-width="2.6"/></svg>S22 95ᵉ centile</span><span><i class="cone-sw"></i>± 5 % du maillage fin</span></div>`;
  el.querySelector(".card").appendChild(svg);
};

WIDGETS.flexion = function(el){
  const D = FLEX_COURBES, C = cssv("--c");
  const L = [["xy1", "XY 1 — à plat", "#3b6ea5", ""], ["xy2", "XY 2", "#3b6ea5", "5 4"], ["yz1", "YZ 1 — sur la tranche", C, ""], ["yz2", "YZ 2", C, "5 4"], ["z1", "XZ — debout", "#c27c14", ""], ["xy10", "XY creuse 10 % n°1", "#2f8a5a", ""], ["xy10b", "XY creuse 10 % n°2", "#2f8a5a", "5 4"]];
  const W = 720, H = 380, m = { l: 52, r: 16, t: 24, b: 44 }, xmax = 18, ymax = 550;
  const sx = v => m.l + v / xmax * (W - m.l - m.r), sy = v => H - m.b - v / ymax * (H - m.t - m.b);
  const svg = S("svg", { viewBox: `0 0 ${W} ${H}`, class: "w-svg" }), ax = S("g", { class: "ax" }, svg);
  for (let x = 0; x <= xmax; x += 2) { S("line", { x1: sx(x), x2: sx(x), y1: sy(0), y2: m.t, stroke: "#efede8" }, ax); S("text", { x: sx(x), y: H - m.b + 16, "text-anchor": "middle" }, ax, x); }
  for (let y = 0; y <= ymax; y += 100) { S("line", { x1: m.l, x2: W - m.r, y1: sy(y), y2: sy(y), stroke: "#efede8" }, ax); S("text", { x: m.l - 8, y: sy(y) + 3, "text-anchor": "end" }, ax, y); }
  S("text", { x: W - m.r, y: H - 6, "text-anchor": "end" }, ax, "Flèche (mm)"); S("text", { x: 8, y: 12 }, ax, "Effort (N)");
  L.forEach(([k, , c, d]) => S("path", { d: "M" + D[k].map(p => sx(p[0]) + "," + sy(p[1])).join(" L"), fill: "none", stroke: c, "stroke-width": 2.2, "stroke-dasharray": d }, svg));
  el.innerHTML = `<p class="blk-t">Courbes effort – flèche des éprouvettes (essais bruts)</p><div class="card"></div><div class="cone-leg">${L.map(([, l, c, d]) => `<span><svg width="26" height="10"><line x1="0" y1="5" x2="26" y2="5" stroke="${c}" stroke-width="2.4" ${d ? `stroke-dasharray="${d}"` : ""}/></svg>${l}</span>`).join("")}</div>`;
  el.querySelector(".card").appendChild(svg);
};
