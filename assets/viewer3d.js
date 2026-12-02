/* Visionneuse 3D du pied (three.js chargé depuis un CDN uniquement quand le bloc est affiché) */
export async function mount(el, src){
  const THREE = await import("three");
  const { STLLoader } = await import("three/addons/loaders/STLLoader.js");
  const { OrbitControls } = await import("three/addons/controls/OrbitControls.js");
  const stage = el.querySelector(".v3d-stage"), W = () => stage.clientWidth, H = () => stage.clientHeight;
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true }); r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.setSize(W(), H()); stage.appendChild(r.domElement);
  const s = new THREE.Scene();
  s.add(new THREE.HemisphereLight(0xffffff, 0x8a7f88, 1.6));
  const d = new THREE.DirectionalLight(0xffffff, 2.2); d.position.set(150, -200, 250); s.add(d);
  const d2 = new THREE.DirectionalLight(0xffffff, .8); d2.position.set(-200, 150, 100); s.add(d2);
  const cam = new THREE.PerspectiveCamera(30, W() / H(), 1, 5000); cam.up.set(0, 0, 1);
  const ctl = new OrbitControls(cam, r.domElement); ctl.enableDamping = true; ctl.autoRotate = true; ctl.autoRotateSpeed = 1.2; ctl.enablePan = false;
  const g = await new STLLoader().loadAsync(src); g.computeVertexNormals(); g.center();
  s.add(new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: 0xd9c6dc, roughness: .55, metalness: .05 })));
  s.add(new THREE.LineSegments(new THREE.EdgesGeometry(g, 30), new THREE.LineBasicMaterial({ color: 0x5a3a52, transparent: true, opacity: .5 })));
  const V = { iso: [260, -235, 170], dessus: [0, -1, 520], cote: [520, 0, 0], face: [0, -520, 0] };
  let anim = null;
  const go0 = k => { const to = new THREE.Vector3(...V[k]), from = cam.position.clone(); let t = 0; ctl.autoRotate = k === "iso";
    anim = () => { t = Math.min(1, t + .06); const e = 1 - Math.pow(1 - t, 3); cam.position.lerpVectors(from, to, e); if (t >= 1) anim = null; };
    };
  cam.position.set(...V.iso);
  const go = k => { el.dataset.mode = "3d"; go0(k); };
  el.goto3d = go;
  stage.addEventListener("pointerdown", () => { ctl.autoRotate = false; anim = null; });
  new ResizeObserver(() => { r.setSize(W(), H()); cam.aspect = W() / H(); cam.updateProjectionMatrix(); }).observe(stage);
  el.classList.add("ready");
  (function loop(){ if (!document.body.contains(el)) { r.dispose(); return; } requestAnimationFrame(loop); if (anim) anim(); ctl.update(); r.render(s, cam); })();
}
