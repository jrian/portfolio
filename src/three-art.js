import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

export function createThreeArtwork(canvas, kind, { interactive, reduced }) {
  canvas.dataset.webgl = 'true';
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.7)); renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.15;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(kind === 'knot' ? '#a7b4a6' : '#d9cbbb');
  const camera = new THREE.PerspectiveCamera(35, 1, .1, 50);
  camera.position.set(0, .5, kind === 'knot' ? 8.3 : 9.3); camera.lookAt(0, 0, 0);
  const pmrem = new THREE.PMREMGenerator(renderer); const room = new RoomEnvironment(); const env = pmrem.fromScene(room, .04); scene.environment = env.texture; room.dispose(); pmrem.dispose();
  const group = new THREE.Group(); scene.add(group);
  const materials = [], geometries = [];
  const material = (params) => { const m = new THREE.MeshStandardMaterial(params); materials.push(m); return m; };
  const mesh = (geometry, mat) => { geometries.push(geometry); const m = new THREE.Mesh(geometry, mat); group.add(m); return m; };
  if (kind === 'knot') {
    const knot = mesh(new THREE.TorusKnotGeometry(1.25, .43, 200, 40, 2, 3), material({ color: '#ccd3c1', metalness: 1, roughness: .19 }));
    knot.rotation.set(.8, -.4, -.25); group.position.set(.1, -.15, 0);
    const shadowCanvas = document.createElement('canvas'); shadowCanvas.width = shadowCanvas.height = 128; const c = shadowCanvas.getContext('2d'); const gradient = c.createRadialGradient(64, 64, 2, 64, 64, 62); gradient.addColorStop(0, 'rgba(20,35,20,.25)'); gradient.addColorStop(1, 'rgba(20,35,20,0)'); c.fillStyle = gradient; c.fillRect(0, 0, 128, 128);
    const tex = new THREE.CanvasTexture(shadowCanvas); const shadowMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }); materials.push(shadowMat);
    const shadowGeo = new THREE.PlaneGeometry(5.5, 1.1); geometries.push(shadowGeo); const shadow = new THREE.Mesh(shadowGeo, shadowMat); shadow.position.set(0, -2.05, -.8); scene.add(shadow);
  } else {
    const silver = material({ color: '#d5d1c3', metalness: 1, roughness: .21 }); const rust = material({ color: '#b34728', metalness: .25, roughness: .42 });
    const ring = mesh(new THREE.TorusGeometry(1.35, .34, 40, 100), silver); ring.position.set(-.55, .1, 0); ring.rotation.set(.3, .48, -.4);
    const ball = mesh(new THREE.SphereGeometry(.69, 48, 32), rust); ball.position.set(1.35, -.48, .3);
    const cube = mesh(new THREE.BoxGeometry(.95, .95, .95), material({ color: '#878c70', metalness: .3, roughness: .3 })); cube.position.set(-1.6, -.95, -.3); cube.rotation.set(.2, .3, -.14);
    const floor = mesh(new THREE.BoxGeometry(6.5, .15, 3), material({ color: '#c6b8a6', roughness: .85 })); floor.position.set(0, -1.75, -.2);
    group.rotation.set(.1, -.25, 0);
  }
  scene.add(new THREE.HemisphereLight('#fff8ea', '#758578', 2)); const key = new THREE.DirectionalLight('#fff8e5', 4); key.position.set(-3, 5, 4); scene.add(key);
  const controls = interactive ? new OrbitControls(camera, canvas) : null;
  if (controls) { controls.enableDamping = !reduced; controls.enablePan = false; controls.minDistance = 5; controls.maxDistance = 13; controls.enableZoom = false; controls.target.set(0, -.1, 0); }
  let moving = false, frame, previous = 0, visible = true;
  const render = () => renderer.render(scene, camera);
  const resize = () => { const { width, height } = canvas.parentElement.getBoundingClientRect(); if (!width || !height) return; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); render(); };
  const resizeObserver = new ResizeObserver(resize); resizeObserver.observe(canvas.parentElement); resize();
  const loop = (now) => { if (!moving) return; const dt = previous ? Math.min((now - previous) / 1000, .06) : 0; previous = now; if (!reduced) group.rotation.y += dt * .15; controls?.update(); render(); frame = requestAnimationFrame(loop); };
  const pause = () => { moving = false; previous = 0; cancelAnimationFrame(frame); };
  const play = () => { if (moving || reduced || !visible) return; moving = true; frame = requestAnimationFrame(loop); };
  const onVisibility = () => { visible = !document.hidden; if (!visible) pause(); else if (interactive) play(); };
  document.addEventListener('visibilitychange', onVisibility);
  controls?.addEventListener('change', render);
  if (interactive) play();
  return { play, pause, dispose() { pause(); resizeObserver.disconnect(); document.removeEventListener('visibilitychange', onVisibility); controls?.dispose(); geometries.forEach(g => g.dispose()); materials.forEach(m => { m.map?.dispose(); m.dispose(); }); env.dispose(); renderer.dispose(); } };
}
