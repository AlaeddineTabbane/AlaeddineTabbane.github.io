import * as THREE from 'three';

export type GraphLabels = { agent: string; server: string; tools: [string, string, string] };

/**
 * The home page graph as a real 3D model: the agent on top, the MCP server in
 * the middle, three tool spheres standing in a circle below it. It turns slowly,
 * leans toward the mouse, and signals travel down its edges.
 * Returns a function that stops it and frees its memory.
 */
export function mount(host: HTMLElement, labels: GraphLabels, onReady: () => void): () => void {
  let renderer: THREE.WebGLRenderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%';
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 1.9, 10.4);
  camera.lookAt(0, 0.18, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8577, 1.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2.1);
  sun.position.set(3, 6, 5);
  scene.add(sun);

  const rig = new THREE.Group();
  scene.add(rig);

  const ink = new THREE.MeshStandardMaterial({ roughness: 0.42, metalness: 0.05 });
  const mark = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.05 });
  const edge = new THREE.MeshStandardMaterial({ roughness: 0.8 });
  const signalMat = new THREE.MeshBasicMaterial();
  const cageMat = new THREE.MeshBasicMaterial({ wireframe: true, transparent: true, opacity: 0.3 });
  const ringMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.5, side: THREE.DoubleSide });
  const orbitMat = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.6, side: THREE.DoubleSide });

  const AGENT = new THREE.Vector3(0, 2.25, 0);
  const HUB = new THREE.Vector3(0, 0.35, 0);
  const R = 2.15;
  const TOOLS = [210, 90, 330].map((deg) => {
    const a = (deg * Math.PI) / 180;
    return new THREE.Vector3(Math.cos(a) * R, -1.75, Math.sin(a) * R);
  });

  const ball = (at: THREE.Vector3, r: number, mat: THREE.Material) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), mat);
    m.position.copy(at);
    rig.add(m);
    return m;
  };
  const up = new THREE.Vector3(0, 1, 0);
  const link = (a: THREE.Vector3, b: THREE.Vector3) => {
    const dir = b.clone().sub(a);
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, dir.length(), 10), edge);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(up, dir.normalize());
    rig.add(m);
  };

  ball(AGENT, 0.27, ink);
  const hub = ball(HUB, 0.6, mark);
  TOOLS.forEach((p) => ball(p, 0.29, ink));
  link(AGENT, HUB);
  TOOLS.forEach((p) => link(HUB, p));

  const cage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.95, 1), cageMat);
  cage.position.copy(HUB);
  rig.add(cage);

  const ring = new THREE.Mesh(new THREE.RingGeometry(0.62, 0.7, 48), ringMat);
  ring.position.copy(HUB);
  scene.add(ring);

  const orbit = new THREE.Mesh(new THREE.RingGeometry(R - 0.012, R + 0.012, 96), orbitMat);
  orbit.rotation.x = Math.PI / 2;
  orbit.position.y = -1.75;
  rig.add(orbit);

  const signals = TOOLS.map((to, i) => {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 12), signalMat);
    rig.add(m);
    return { m, to, offset: i / 3 };
  });

  // Labels are plain HTML placed over the 3D points, so the text stays sharp.
  const tags = [
    { text: labels.agent, at: AGENT, dx: 26, dy: 0 },
    { text: labels.server, at: HUB, dx: 66, dy: 0 },
    ...TOOLS.map((at, i) => ({ text: labels.tools[i], at, dx: 0, dy: 30 })),
  ].map((t) => {
    const el = document.createElement('span');
    el.className = 'g3d-label';
    el.textContent = t.text;
    host.appendChild(el);
    return { ...t, el };
  });

  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    const c = (name: string) => new THREE.Color(css.getPropertyValue(name).trim() || '#888');
    ink.color = c('--ink');
    mark.color = c('--mark');
    mark.emissive = c('--mark').multiplyScalar(0.18);
    edge.color = c('--rule');
    signalMat.color = c('--accent');
    cageMat.color = c('--faint');
    ringMat.color = c('--mark');
    orbitMat.color = c('--rule');
  };
  paint();
  const themeWatch = new MutationObserver(paint);
  themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'data-palette'] });

  let w = 0;
  let h = 0;
  const fit = () => {
    w = host.clientWidth;
    h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  fit();
  const sizeWatch = new ResizeObserver(fit);
  sizeWatch.observe(host);

  // The mouse leans the model; dragging spins it.
  const lean = { x: 0, y: 0 };
  let spin = 0;
  let drag: number | null = null;
  const onMove = (e: PointerEvent) => {
    const box = host.getBoundingClientRect();
    lean.y = ((e.clientX - box.left) / box.width - 0.5) * 0.9;
    lean.x = ((e.clientY - box.top) / box.height - 0.5) * 0.45;
    if (drag !== null) {
      spin += (e.clientX - drag) * 0.012;
      drag = e.clientX;
    }
  };
  const onLeave = () => { lean.x = 0; lean.y = 0; drag = null; };
  const onDown = (e: PointerEvent) => { if (e.pointerType === 'mouse') drag = e.clientX; };
  const onUp = () => { drag = null; };
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('pointerdown', onDown);
  window.addEventListener('pointerup', onUp);

  const p = new THREE.Vector3();
  let t = 0;
  let last = 0;
  let grow = 0;
  let first = true;
  const frame = (now: number) => {
    const dt = Math.min((now - (last || now)) / 1000, 0.05);
    last = now;
    t += dt;
    grow = Math.min(1, grow + dt * 1.4);
    const ease = 1 - Math.pow(1 - grow, 3);

    const k = 1 - Math.exp(-dt * 5);
    rig.rotation.y += (t * 0.28 + spin + lean.y - rig.rotation.y) * k;
    rig.rotation.x += (lean.x - rig.rotation.x) * k;
    rig.position.y = Math.sin(t * 1.1) * 0.09;
    rig.scale.setScalar(0.55 + 0.45 * ease);

    hub.scale.setScalar(1 + Math.sin(t * 2.2) * 0.03);
    cage.rotation.x = t * 0.35;
    cage.rotation.z = t * 0.22;

    const beat = (t * 0.45) % 1;
    ring.position.copy(HUB).applyMatrix4(rig.matrixWorld);
    ring.quaternion.copy(camera.quaternion);
    ring.scale.setScalar((1 + beat * 1.1) * rig.scale.x);
    ringMat.opacity = 0.5 * (1 - beat);

    for (const s of signals) {
      const u = (t * 0.3 + s.offset) % 1;
      if (u < 0.42) s.m.position.lerpVectors(AGENT, HUB, u / 0.42);
      else s.m.position.lerpVectors(HUB, s.to, (u - 0.42) / 0.58);
      s.m.visible = u > 0.03 && u < 0.97;
    }

    renderer.render(scene, camera);

    for (const tag of tags) {
      p.copy(tag.at).applyMatrix4(rig.matrixWorld);
      const depth = p.z;
      p.project(camera);
      const x = (p.x * 0.5 + 0.5) * w + tag.dx;
      const y = (-p.y * 0.5 + 0.5) * h + tag.dy;
      tag.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${tag.dx ? '0' : '-50%'}, -50%)`;
      tag.el.style.opacity = (0.86 + 0.14 * Math.min(1, Math.max(0, (depth + R) / (2 * R)))).toFixed(2);
    }

    if (first) {
      first = false;
      onReady();
    }
  };

  // Only draw while the graph is on screen and the tab is visible.
  let inView = true;
  const run = () => {
    last = 0;
    renderer.setAnimationLoop(inView && !document.hidden ? frame : null);
  };
  const viewWatch = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; run(); });
  viewWatch.observe(host);
  document.addEventListener('visibilitychange', run);
  run();

  return () => {
    renderer.setAnimationLoop(null);
    viewWatch.disconnect();
    sizeWatch.disconnect();
    themeWatch.disconnect();
    document.removeEventListener('visibilitychange', run);
    host.removeEventListener('pointermove', onMove);
    host.removeEventListener('pointerleave', onLeave);
    host.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointerup', onUp);
    scene.traverse((o) => {
      if (o instanceof THREE.Mesh) o.geometry.dispose();
    });
    [ink, mark, edge, signalMat, cageMat, ringMat, orbitMat].forEach((m) => m.dispose());
    renderer.dispose();
    renderer.domElement.remove();
    tags.forEach((tag) => tag.el.remove());
  };
}
