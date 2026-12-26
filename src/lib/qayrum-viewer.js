// QAYRUM interactive bottle. Reference build for the web model (three.js).
//   const v = createBottle(element, 'qayrum_bottle.glb');   v.dispose() removes it
// Give the element a 16:9 box. Follows the cursor, lifts the cap while hovered, and lets the perfume sway.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const MAX_TURN = THREE.MathUtils.degToRad(25);
const MAX_TILT = THREE.MathUtils.degToRad(5);
const CAP_LIFT = 0.028;                       // metres; clears the spray head
// Warm grey sweep. Put the same value on the card so the still image matches
export const BACKDROP = 'radial-gradient(120% 95% at 50% 58%, #d6cdc8 0%, #cfc5bf 45%, #beb3ad 100%)';
const clamp = THREE.MathUtils.clamp;

const smooth = 'float s(float a,float b,float x){ x = clamp((x-a)/(b-a),0.,1.); return x*x*(3.-2.*x); }';

// What the metal reflects: a mid-grey room, soft boxes and dark flags, as in the product photos
function studio(renderer) {
  const scene = new THREE.Scene();
  scene.add(new THREE.Mesh(new THREE.SphereGeometry(10, 48, 32), new THREE.ShaderMaterial({
    side: THREE.BackSide, vertexShader: 'varying vec3 d; void main(){ d = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec3 d; ${smooth}
      float card(float az,float c,float w,float f){ float x = abs(mod(az-c+540.,360.)-180.); return 1.-s(w,w+f,x); }
      void main(){ vec3 n = normalize(d); float az = degrees(atan(n.x, n.z)), up = n.y;
        float side = 1.-s(.55,.95,abs(up));
        float l = .06;
        l += side*( 1.75*card(az,-60.,8.,20.) + .62*card(az,-15.,8.,24.) + .30*card(az,14.,6.,26.)
                  + 1.45*card(az,68.,9.,24.) + .50*card(az,-128.,10.,22.) + .70*card(az,126.,12.,24.) );
        l *= 1. - .30*s(.0,.45,up);                         // a little darker towards the top
        l += 1.5*s(.80,.97,up) + .40*s(.25,.9,-up);         // ceiling box, light floor
        gl_FragColor = vec4(vec3(1.07,.955,.90)*l, 1.); }` })));
  const p = new THREE.PMREMGenerator(renderer);
  const t = p.fromScene(scene, .008, .1, 50).texture;
  p.dispose();
  return t;
}

// Soft contact shadow on the floor
function shadow() {
  const o = new THREE.Mesh(new THREE.PlaneGeometry(.60, .60), new THREE.ShaderMaterial({ transparent: true, depthWrite: false,
    vertexShader: 'varying vec2 p; void main(){ p = position.xy*1000.; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: `varying vec2 p; ${smooth}
      float box(vec2 q, vec2 b, float r){ q = abs(q)-b+r; return length(max(q,0.))+min(max(q.x,q.y),0.)-r; }
      void main(){ float d = box(p, vec2(31.,20.), 12.), w = box(p-vec2(6.,0.), vec2(34.,22.), 12.);
        float a = .55*(1.-s(-4.,6.,d)) + .17*(1.-s(-6.,48.,w)) + .10*(1.-s(0.,190.,w));
        gl_FragColor = vec4(.25,.17,.115, min(a,.8));
      }` }));
  o.rotation.x = -Math.PI / 2; o.position.y = -.0004;
  return o;
}

export function createBottle(el, url, { background = true, onReady } = {}) {
  const renderer = new THREE.WebGLRenderer({ preserveDrawingBuffer: !!globalThis.__bottleTest, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.NeutralToneMapping;
  renderer.toneMappingExposure = 1.0;
  el.appendChild(renderer.domElement);
  renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y pinch-zoom';
  renderer.domElement.addEventListener('webglcontextlost', () => el.dispatchEvent(new CustomEvent('bottle-failed')));

  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  scene.environmentIntensity = 1;
  const cam = new THREE.PerspectiveCamera(16, 1, .05, 5);
  const ground = shadow();
  scene.add(ground);
  if (background) el.style.background = BACKDROP;

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const aim = { x: 0, y: 0, hover: 0 };       // where the cursor is, -1 to 1
  const now = { yaw: 0, tilt: 0, cap: 0 }, vel = { yaw: 0, tilt: 0, cap: 0 };
  const sway = { x: 0, vx: 0, z: 0, vz: 0 };
  const tilt = { value: new THREE.Vector2() }, toBottle = { value: new THREE.Matrix4() };
  let parts = null, visible = true, raf = 0, last = 0, lastInput = -1e9, drag = null, moved = false, open = false;

  new GLTFLoader().load(url, ({ scene: g }) => {
    const get = n => g.getObjectByName(n);
    parts = { bottle: get('QAYRUM_Bottle'), cap: get('Cap_Lift'), head: get('SprayHead') };
    g.traverse(o => {
      if (!o.isMesh || o.material.name !== 'Glass_And_Perfume') return;
      const m = o.material;
      m.toneMapped = false; m.envMapIntensity = .2;      // the rendered views already hold most reflections
      m.onBeforeCompile = sh => {                          // the perfume's surface tilts inside the still glass
        sh.uniforms.sway = tilt;
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vBottle;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvBottle = (modelMatrix * vec4(position, 1.)).xyz;');
        sh.vertexShader = sh.vertexShader.replace('vBottle = (modelMatrix', 'vBottle = (toBottle * modelMatrix').replace('varying vec3 vBottle;', 'varying vec3 vBottle; uniform mat4 toBottle;');
        sh.uniforms.toBottle = toBottle;
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vBottle; uniform vec2 sway;')
          .replace('#include <emissivemap_fragment>', `
            float h = vBottle.y*1000.;
            float grip = h < 62.4 ? smoothstep(40., 62.4, h) : 1. - smoothstep(62.4, 66.2, h);
            float rise = clamp(.10*(sway.x*vBottle.x + sway.y*vBottle.z)*1000., -2.6, 2.6)*grip;
            totalEmissiveRadiance *= texture2D(emissiveMap, vEmissiveMapUv + vec2(0., rise/82.)).rgb;`);
      };
    });
    scene.add(g);
    onReady?.();
  }, undefined, e => { console.error('Bottle could not load', e); el.dispatchEvent(new CustomEvent('bottle-failed')); });

  // Semi-implicit spring: k = stiffness, c = damping
  const spring = (s, v, key, target, k, c, dt) => { v[key] += (k * (target - s[key]) - c * v[key]) * dt; s[key] += v[key] * dt; };

  function step(dt, t) {
    const idle = t - lastInput > 2.5 && !aim.hover && !calm;
    const tx = idle ? .32 * Math.sin(t * .6) : aim.x, ty = idle ? 0 : aim.y;
    const before = vel.yaw, beforeT = vel.tilt;
    spring(now, vel, 'yaw', tx * MAX_TURN, 26, 9.2, dt);
    spring(now, vel, 'tilt', ty * MAX_TILT, 26, 9.2, dt);
    spring(now, vel, 'cap', aim.hover, 34, 11, dt);
    // Perfume: pushed by the bottle's acceleration, then rocks and settles
    const ax = (vel.yaw - before) / dt, az = (vel.tilt - beforeT) / dt;
    sway.vx += (-95 * sway.x - 2.6 * sway.vx + ax * 17) * dt; sway.x = clamp(sway.x + sway.vx * dt, -1, 1);
    sway.vz += (-95 * sway.z - 2.6 * sway.vz + az * 40) * dt; sway.z = clamp(sway.z + sway.vz * dt, -1, 1);
  }

  function pose() {
    if (!parts) return;
    parts.bottle.rotation.set(now.tilt, now.yaw, 0);
    parts.cap.position.y = CAP_LIFT * now.cap;
    tilt.value.set(sway.x, sway.z);
    parts.bottle.updateMatrixWorld(true);
    toBottle.value.copy(parts.bottle.matrixWorld).invert();
    scene.environmentRotation.y = now.yaw * .5;
  }

  function frame(ms) {
    raf = visible ? requestAnimationFrame(frame) : 0;
    const t = ms / 1000; let dt = Math.min(t - last, .05); last = t;
    for (; dt > 0; dt -= 1 / 120) step(Math.min(dt, 1 / 120), t);
    pose();
    renderer.render(scene, cam);
  }

  const move = e => {
    const r = el.getBoundingClientRect();
    if (e.pointerType === 'touch') {
      if (drag === null || (!moved && Math.abs(e.clientX - drag) < 6)) return;
      if (!moved) { moved = true; aim.hover = 1; el.dispatchEvent(new CustomEvent('bottle-dragged')); }
      aim.x = clamp(aim.x + (e.clientX - drag) / r.width * 2.4, -1, 1); drag = e.clientX; lastInput = last;
      return;
    }
    aim.x = clamp((e.clientX - r.left) / r.width * 2 - 1, -1, 1);
    aim.y = clamp((e.clientY - r.top) / r.height * 2 - 1, -1, 1);
    aim.hover = 1; lastInput = last;
  };
  const leave = () => { drag = null; aim.x = aim.y = 0; aim.hover = +open; lastInput = last; };
  // Touch has no hover: the cap lifts during a drag, and a tap opens or closes it
  const down = e => { if (e.pointerType === 'touch') { drag = e.clientX; moved = false; } };
  const up = e => { if (e.pointerType === 'touch' && drag !== null && !moved) { open = !open; aim.hover = +open; } };
  el.addEventListener('pointermove', move); el.addEventListener('pointerdown', down); el.addEventListener('pointerup', up);
  for (const n of ['pointerleave', 'pointercancel']) el.addEventListener(n, leave);

  const size = new ResizeObserver(() => {
    const w = el.clientWidth || 1, h = el.clientHeight || 1;
    renderer.setSize(w, h, false);
    cam.aspect = w / h;
    // Fit 162 mm of height (room for the lifted cap) and at least 96 mm of width. The camera sits
    // low and looks level, like a product photo; the picture is shifted up instead of tilted
    const tan = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), low = .026, mid = .0705;
    const dist = Math.max(.162 / 2 / tan, .096 / 2 / tan / cam.aspect);
    cam.position.set(0, low, dist); cam.rotation.set(0, 0, 0); cam.updateProjectionMatrix();
    cam.projectionMatrix.elements[9] = (mid - low) * cam.projectionMatrix.elements[5] / dist;
    cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert();
  });
  size.observe(el);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !raf) { last = performance.now() / 1000; raf = requestAnimationFrame(frame); } });
  seen.observe(el);

  return {
    // For tests: jump to a state and draw it
    still(yaw, tilt, cap, sx = 0) { cancelAnimationFrame(raf); raf = 1; visible = false; now.yaw = yaw * MAX_TURN; now.tilt = tilt * MAX_TILT; now.cap = cap; sway.x = sx; pose(); renderer.render(scene, cam); return renderer.domElement.toDataURL('image/png'); },
    simulate(x, seconds) { aim.x = x; aim.hover = 1; const out = []; for (let i = 0; i < seconds * 120; i++) { step(1 / 120, i / 120); if (i % 6 === 0) out.push([+(now.yaw * 57.3).toFixed(2), +sway.x.toFixed(3), +now.cap.toFixed(3)]); } return out; },
    dispose() {
      cancelAnimationFrame(raf); visible = false; size.disconnect(); seen.disconnect();
      el.removeEventListener('pointermove', move); el.removeEventListener('pointerdown', down); el.removeEventListener('pointerup', up);
      for (const n of ['pointerleave', 'pointercancel']) el.removeEventListener(n, leave);
      scene.traverse(o => { o.geometry?.dispose(); if (o.material) { for (const v of Object.values(o.material)) if (v?.isTexture) v.dispose(); o.material.dispose(); } });
      scene.environment.dispose(); renderer.dispose(); renderer.domElement.remove();
    },
  };
}
