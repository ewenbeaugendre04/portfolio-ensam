/* Navigation et rendu des pages — pas besoin de modifier ce fichier pour le contenu */
const app = document.getElementById("app");
const LBL = { "fait": "Terminé", "en-cours": "En cours", "a-venir": "À venir" };
const pad = n => String(n).padStart(2, "0");
let current = {};

/* ---------- Sélecteur d'école ---------- */
function setEcole(e){
  document.body.dataset.ecole = e;
  document.querySelectorAll(".switch button").forEach(b => b.classList.toggle("on", b.dataset.e === e));
  const on = document.querySelector(".switch button.on"), knob = document.querySelector(".switch-knob");
  if (on) { knob.style.left = on.offsetLeft + "px"; knob.style.width = on.offsetWidth + "px"; }
}
document.querySelectorAll(".switch button").forEach(b => b.onclick = () => { location.hash = "#/" + b.dataset.e; });
window.addEventListener("resize", () => setEcole(document.body.dataset.ecole));

/* ---------- Routeur ---------- */
function route(){
  document.body.classList.toggle("in-projet", /^#\/\w+\/\w+\/\w+/.test(location.hash));
  const [e, s, p, ph] = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean);
  if (e && ECOLES[e]) setEcole(e);
  if (!e || !ECOLES[e]) { current = {}; return home(); }
  if (p && PROJETS[p]) {
    if (current.p === p && current.e === e) return showPhase(ph);
    return projet(e, s, p, ph);
  }
  current = {}; ecole(e, s);
}
window.addEventListener("hashchange", route);

/* ---------- Accueil ---------- */
function home(){
  setEcole(document.body.dataset.ecole);
  app.innerHTML = `
  <section class="hero">
    <p class="eyebrow">Portfolio de projets</p>
    <h1>${PROFIL.nom}</h1>
    <p>${PROFIL.accroche}.<br><br>${PROFIL.intro}</p>
  </section>
  <section class="choose">
    ${["am", "but"].map(k => { const E = ECOLES[k], n = E.semestres.reduce((a, s) => a + s.projets.length, 0);
      return `<a class="school ${k}" href="#/${k}"><span class="bar"></span><p class="eyebrow">${E.periode}</p><h3>${E.long}</h3><p class="mut" style="margin:0">${E.texte}</p>
      <span class="go">${n ? n + " projet" + (n > 1 ? "s" : "") : "Bientôt"} →</span></a>`; }).join("")}
  </section>`;
  scrollTo(0, 0);
}

/* ---------- Page école + onglets semestre ---------- */
function ecole(e, sid){
  const E = ECOLES[e], sem = E.semestres.find(s => s.id === sid) || E.semestres[0];
  app.innerHTML = `
  <section class="hero">
    <p class="crumb"><a href="#/">Accueil</a> / ${E.court}</p>
    <p class="eyebrow">${E.periode}</p><h1>${E.court}</h1><p>${E.texte}</p>
  </section>
  <div class="wrap">
    <nav class="tabs">${E.semestres.map(s => `<a class="tab ${s === sem ? "on" : ""}" href="#/${e}/${s.id}">${s.label}</a>`).join("") || ""}</nav>
    ${!sem ? `<div class="empty">Les projets de cette formation arrivent bientôt.</div>` :
      sem.projets.length ? sem.projets.map(pid => projCard(e, sem, pid)).join("") : `<div class="empty">Projet à venir pour ${sem.label}.</div>`}
  </div>`;
  scrollTo(0, 0);
}
function avancement(P){ return Math.round(P.phases.reduce((a, f) => a + (f.statut === "fait" ? 1 : f.statut === "en-cours" ? .5 : 0), 0) / P.phases.length * 100); }
function projCard(e, sem, pid){
  const P = PROJETS[pid], pc = avancement(P);
  return `<a class="proj-card" href="#/${e}/${sem.id}/${pid}">
    <div class="pc-body"><p class="eyebrow" style="color:var(--c)">${sem.label} · ${sem.periode}</p><h2>${P.titre}</h2><p class="mut" style="margin:0">${P.resume}</p>
      <div class="progress"><i style="width:${pc}%"></i></div><p class="mono mut" style="font-size:.78rem;margin:0">Avancement ${pc} % · ${P.phases.length} étapes · Binôme : ${P.binome.join(" & ")}</p>
      <p class="mono" style="color:var(--c);margin:22px 0 0;font-weight:500">Ouvrir le projet →</p></div>
    <div class="pc-side">${P.specs.map(s => `<div class="kpi"><b>${s.val}</b><span>${s.label}</span></div>`).join("")}</div></a>`;
}

/* ---------- Page projet ---------- */
function projet(e, sid, pid, ph){
  const E = ECOLES[e], P = PROJETS[pid], sem = E.semestres.find(s => s.id === sid) || E.semestres[0];
  current = { e, s: sem.id, p: pid };
  app.innerHTML = `
  <section class="hero p-hero">
    <p class="crumb"><a href="#/">Accueil</a> / <a href="#/${e}">${E.court}</a> / <a href="#/${e}/${sem.id}">${sem.label}</a></p>
    ${P.image ? `<img class="p-img" src="${P.image}" alt="">` : ""}<p class="eyebrow">Projet · ${sem.periode}</p><h1>${P.titre}</h1><p>${P.sousTitre}</p>
    <div class="p-meta"><div>Binôme<b>${P.binome.join(" & ")}</b></div><div>Encadrement<b>${P.encadrants}</b></div>${P.specs.map(s => `<div>${s.label}<b>${s.val}</b></div>`).join("")}<div>Avancement<b>${avancement(P)} %</b></div></div>
  </section>
  <div class="pbar" id="pbar"><div class="pbar-in">
    <div class="pbar-title" onclick="scrollTo({top:0,behavior:'smooth'})">${P.titre}<small>${sem.label}</small></div>
    <nav class="tl" aria-label="Étapes du projet">${P.phases.map((f, i) => {
      const done = P.phases.slice(i + 1).some(x => x.statut !== "a-venir") || f.statut === "fait";
      return `<button class="tl-step ${f.statut} ${done ? "done" : ""}" data-id="${f.id}"><span class="pt"></span><span class="tl-num">${pad(i + 1)}</span>${f.court}</button>`; }).join("")}</nav>
  </div></div>
  <div class="wrap" id="phase"></div>`;
  app.querySelectorAll(".tl-step").forEach(b => b.onclick = () => go(b.dataset.id));
  showPhase(ph, true);
}
function go(id){ location.hash = `#/${current.e}/${current.s}/${current.p}/${id}`; }

function showPhase(id, first){
  const P = PROJETS[current.p], i = Math.max(0, P.phases.findIndex(f => f.id === id)), f = P.phases[i];
  app.querySelectorAll(".tl-step").forEach(b => b.classList.toggle("on", b.dataset.id === f.id));
  const onBtn = app.querySelector(".tl-step.on"); if (onBtn) { const tl = onBtn.parentNode; tl.scrollLeft = onBtn.offsetLeft - tl.clientWidth / 2 + onBtn.offsetWidth / 2; }
  const prev = P.phases[i - 1], next = P.phases[i + 1];
  const box = document.getElementById("phase");
  box.innerHTML = `<article class="phase">
    <header class="ph-head"><div class="ph-num">${pad(i + 1)}</div><div><h2>${f.titre}</h2><p>${f.intro}</p></div><span class="status ${f.statut}">${LBL[f.statut]}</span></header>
    ${f.blocs.map((b, k) => { const pe = f.blocs[k - 1], ne = f.blocs[k + 1], eq = b.type === "equation";
      const open = eq && !(pe && pe.type === "equation") ? `<div class="eq-row">` : "", close = eq && !(ne && ne.type === "equation") ? `</div>` : "";
      return open + `<section class="blk${eq ? " blk-eq" : ""}" data-k="${k}">${bloc(b)}</section>` + close; }).join("")}
    <nav class="ph-nav">${prev ? `<button data-id="${prev.id}"><small>← Étape précédente</small><b>${prev.court}</b></button>` : "<span></span>"}
      ${next ? `<button class="nx" data-id="${next.id}"><small>Étape suivante →</small><b>${next.court}</b></button>` : ""}</nav>
  </article>`;
  box.querySelectorAll(".ph-nav button").forEach(b => b.onclick = () => go(b.dataset.id));
  box.querySelectorAll("[data-stl]").forEach(el => {
    const chips = el.querySelectorAll(".v3d-bar .chip"), on = b => chips.forEach(c => c.classList.toggle("on", c === b));
    el.querySelectorAll(".v3d-bar [data-i]").forEach(b => b.onclick = () => { el.dataset.mode = "img"; on(b); el.querySelectorAll(".v3d-img").forEach(im => im.classList.toggle("on", im.dataset.i === b.dataset.i)); });
    const b3 = el.querySelector("[data-3d]"); let started = false;
    b3.onclick = () => { on(b3); el.dataset.mode = "3d";
      if (!started) { started = true; import("./viewer3d.js?v=1796998376").then(m => m.mount(el, el.dataset.stl)).catch(() => { el.querySelector(".v3d-msg").textContent = "La 3D n'a pas pu se charger sur cet appareil — les vues restent disponibles."; }); } };
  });
  box.querySelectorAll("[data-pieuvre]").forEach(el => WIDGETS.pieuvre(el, JSON.parse(el.dataset.pieuvre)));
  f.blocs.forEach((b, k) => { if (b.type === "widget" && WIDGETS[b.nom]) WIDGETS[b.nom](box.querySelector(`[data-k="${k}"]`), b.cfg); });
  if (!first) { const bar = document.getElementById("pbar"), top = box.getBoundingClientRect().top + scrollY - bar.offsetHeight;
    document.documentElement.style.scrollBehavior = "auto"; scrollTo({ top, behavior: "instant" }); document.documentElement.style.scrollBehavior = ""; } else scrollTo(0, 0);
}

/* ---------- Rendu des blocs ---------- */
const T = t => t ? `<p class="blk-t">${t}</p>` : "";
function img(src, cap, wide){
  return `<figure class="ph-img" style="margin:0">${src ? `<img src="${src}" alt="${cap || ""}" loading="lazy">` : `<div class="slot ${wide ? "wide" : ""}">[ ${cap || "Image"} ]<br>assets/img/…</div>`}${cap ? `<figcaption>${cap}</figcaption>` : ""}</figure>`;
}
function bloc(b){
  switch (b.type) {
    case "texte": return T(b.titre) + `<div class="card txt ${b.fond ? "fond-" + b.fond : ""}">${b.html}</div>`;
    case "texte-figure": return T(b.titre) + `<div class="tf ${b.inverse ? "inv" : ""}"><div class="txt ${b.fond ? "card fond-" + b.fond : ""}">${b.html}</div>${img(b.src, b.legende)}</div>`;
    case "chiffres": return T(b.titre) + `<div class="kpis">${b.items.map(k => `<div class="kpi"><b>${k.val}</b><span>${k.label}</span></div>`).join("")}</div>`;
    case "liste": return T(b.titre) + `<div class="card"><ul class="l">${b.items.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
    case "etapes": return T(b.titre) + `<div class="steps">${b.items.map(s => `<div class="card"><h4>${s.titre}</h4><p>${s.texte}</p></div>`).join("")}</div>`;
    case "figure": return T(b.titre) + img(b.src, b.legende, true);
    case "videos": return T(b.titre) + `<div class="gal vids">${b.items.map(v => `<figure class="ph-img" style="margin:0">${v.src ? `<video src="${v.src}" ${v.poster ? `poster="${v.poster}"` : ""} controls playsinline muted preload="metadata"></video>` : `<div class="slot">[ ${v.legende || "Vidéo"} ]<br>vidéo à venir</div>`}${v.legende ? `<figcaption>${v.legende}</figcaption>` : ""}</figure>`).join("")}</div>`;
    case "galerie": return T(b.titre) + `<div class="gal">${b.items.map(g => img(g.src, g.legende)).join("")}</div>`;
    case "tableau": return T(b.titre) + `<div class="tbl"><table><tr>${b.entetes.map(h => `<th>${h}</th>`).join("")}</tr>${b.lignes.map(l => `<tr>${l.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
    case "equation": { const L = v => [].concat(v || []);
      return `<div class="eq"><p class="eyebrow">${b.titre || "Équation"}</p><div class="f">${L(b.formule).map(x => `<span>${x}</span>`).join("")}</div>${b.legende ? `<div class="l">${L(b.legende).map(x => `<span>${x}</span>`).join("")}</div>` : ""}</div>`; }
    case "citation": return `<div class="quote">${b.html}</div>`;
    case "docs": return T("Documents") + `<div class="docs">${b.items.map(d => `<a class="doc" href="${d.lien || "#"}" ${d.lien ? 'target="_blank"' : ""}><i>${(d.lien.split(".").pop() || "PDF").toUpperCase().slice(0, 4) || "PDF"}</i>${d.nom}</a>`).join("")}</div>`;
    case "barres": { const mx = Math.max(...b.items.map(i => i.val), b.ref ? b.ref.val : 0) * 1.08;
      return T(b.titre) + `<div class="card bars">${b.items.map(i => `<div class="bar-row"><span class="bar-l">${i.label}</span><div class="bar-t">${b.ref ? `<i class="bar-ref" style="left:${b.ref.val / mx * 100}%"></i>` : ""}<div class="bar-f ${i.alerte ? "al" : ""}" style="width:${i.val / mx * 100}%"></div></div><b class="bar-v">${i.note || (String(i.val).replace(".", ",") + " " + (b.unite || ""))}</b></div>`).join("")}${b.ref ? `<p class="bar-leg"><i></i>${b.ref.label}</p>` : ""}</div>`; }
    case "stl3d": { const V = b.vues || [];
      return T(b.titre) + `<div class="card v3d" data-stl="${b.src}" data-mode="img"><div class="v3d-stage">${V.map((x, k) => `<img class="v3d-img ${k ? "" : "on"}" data-i="${k}" src="${x.src}" alt="${x.label}">`).join("")}<p class="v3d-msg mut mono">Chargement de la 3D…</p></div>
      <div class="v3d-bar"><button class="chip" data-3d>3D interactive</button>${V.map((x, k) => `<button class="chip ${k ? "" : "on"}" data-i="${k}">${x.label}</button>`).join("")}<span class="mut mono">${b.legende || ""}</span></div></div>`; }
    case "fast": return T(b.titre) + `<div class="card fast"><div class="fast-root">${b.racine}</div><div class="fast-br">${b.branches.map((x, i) => `<div class="fast-row"><div class="fast-f"><small>F${i + 1}</small>${x.f}</div><div class="fast-s">${x.s.map(y => `<div>${y}</div>`).join("")}</div></div>`).join("")}</div></div>`;
    case "pieuvre": return T(b.titre) + `<div class="card pv" data-pieuvre='${JSON.stringify(b).replace(/'/g, "&#39;")}'></div>`;
    case "plages": { const lg = v => Math.log(v), x = v => (lg(v) - lg(b.min)) / (lg(b.max) - lg(b.min)) * 100;
      const ticks = []; for (let v = b.min; v <= b.max + 1e-9; v += .5) ticks.push(v);
      return T(b.titre) + `<div class="card plg">${b.items.map(i => `<div class="plg-row ${i.focus ? "on" : ""}"><span>${i.label}</span><div class="plg-t">${ticks.map(v => `<i style="left:${x(v)}%"></i>`).join("")}<b style="left:${x(i.min)}%;width:${x(i.max) - x(i.min)}%"></b></div><em>${String(i.min).replace(".", ",")} – ${String(i.max).replace(".", ",")}</em></div>`).join("")}
        <div class="plg-row plg-ax"><span></span><div class="plg-t">${ticks.map(v => `<u style="left:${x(v)}%">${String(v).replace(".", ",")}</u>`).join("")}</div><em>${b.unite} (log)</em></div></div>`; }
    case "bilan": return T(b.titre || "Bilan de l'étape") + `<div class="bilan"><div class="card ok"><h4>✓ Ce qui a fonctionné</h4><ul class="l">${b.reussites.map(x => `<li>${x}</li>`).join("")}</ul></div><div class="card ko"><h4>△ Difficultés & limites</h4><ul class="l">${b.difficultes.map(x => `<li>${x}</li>`).join("")}</ul></div></div>`;
    case "widget": return "";
    default: return "";
  }
}

/* Agrandir les images au clic */
const lb = document.createElement("div"); lb.className = "lb"; lb.innerHTML = "<img alt=''><p></p>"; document.body.appendChild(lb);
lb.onclick = () => lb.classList.remove("on");
document.addEventListener("keydown", e => { if (e.key === "Escape") lb.classList.remove("on"); });
app.addEventListener("click", e => { const im = e.target.closest(".ph-img img"); if (!im) return;
  lb.querySelector("img").src = im.src; lb.querySelector("p").textContent = im.alt; lb.classList.add("on"); });
route();
document.fonts.ready.then(() => { setEcole(document.body.dataset.ecole); setTimeout(() => document.body.classList.remove("noanim"), 50); });
