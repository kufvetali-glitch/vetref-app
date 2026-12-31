import * as THREE from 'three';
import {OrbitControls} from './lib/OrbitControls.js';
import {GLTFLoader} from './lib/GLTFLoader.js';
import {MeshoptDecoder} from './lib/meshopt_decoder.module.js';
import {LM, ATTACH, locate} from './landmarks.js';

const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids.filter(k => k != null)); return e; };
const store = { get(k) { try { return localStorage.getItem(k); } catch { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch {} } };

/* ---------- words ---------- */
const T = {
  ar: { title: 'أطلس تشريح الكلب والقط', dog: 'كلب', cat: 'قط', marks: 'المعالم العظمية', find: 'ابحث بالعربية أو الإنجليزية أو اللاتينية', quiz: 'تحدّي', endquiz: 'إنهاء', undo: 'تراجع', ghost: 'تشفيف', iso: 'عزل', hide: 'إخفاء', all: 'إظهار الكل',
    skeletal: 'العظام', muscular: 'العضلات', visceral: 'الأحشاء', integumentary: 'الجلد', left: 'يسار', right: 'يمين', cranial: 'أمام', caudal: 'خلف', dorsal: 'ظهر', ventral: 'بطن', both: 'الجهتان',
    o: 'المنشأ', i: 'المرتكز', a: 'العمل', n: 'التعصيب', b: 'التروية الدموية', region: 'حسب المنطقة: يذكر الكتاب شريان المنطقة أو المجموعة العضلية، لا هذه العضلة باسمها.', book: 'المرجع', facts: 'من الكتب', alt_cat: 'مأخوذ من عظم القط ومضبوط على مقاس عظم الكلب، فتفاصيله تقريبية.', alt_paw: 'مأخوذ من القدم الخلفية للكلب نفسه ومضبوط على مقاس الأمامية، فتفاصيله تقريبية ولا يظهر الإصبع الأول.', chk: 'روجع على الكتاب', oi: 'المنشأ والمرتكز', differ: 'اختلاف بين المصادر', pg: 'ص', c: 'الأهمية السريرية', parts: 'الأجزاء', whole: 'الكل', load: 'جارٍ التحميل', fail: 'تعذّر تحميل المجسّم. أعد فتح الصفحة.', none: 'لا نتائج',
    pick: 'المس عظمًا أو عضلة لقراءة تفاصيلها. اسحب للتدوير، وقرّب بإصبعين.', count: n => `${n} بنية تشريحية`, shape: 'المجسّم', about: 'المصادر والترخيص', close: 'إغلاق',
    scan: 'مسح لعيّنة حقيقية', modeled: 'معدّل من مسح أو نموذج', illustrative: 'شكل توضيحي مبسّط', gen: 'وصف عام للأنواع', ask: 'ما اسم هذه البنية؟', askI: 'أيٌّ من هذه مرتكز لعضلة', askN: 'أي عصب يعصّب عضلة', askB: 'أي شريان يشارك في تروية عضلة', qm: '؟', next: 'التالي', good: 'صحيح', bad: 'الإجابة الصحيحة:', details: 'اقرأ التفاصيل', of: 'من' },
  en: { title: 'Dog and cat atlas', dog: 'Dog', cat: 'Cat', marks: 'Bony landmarks', find: 'Search English, Latin or Arabic', quiz: 'Challenge', endquiz: 'End', undo: 'Undo', ghost: 'Ghost', iso: 'Isolate', hide: 'Hide', all: 'Show all',
    skeletal: 'Bones', muscular: 'Muscles', visceral: 'Organs', integumentary: 'Skin', left: 'Left', right: 'Right', cranial: 'Cranial', caudal: 'Caudal', dorsal: 'Dorsal', ventral: 'Ventral', both: 'Both sides',
    o: 'Origin', i: 'Insertion', a: 'Action', n: 'Innervation', b: 'Blood supply', region: 'By region: the book names the artery of the region or muscle group, not of this muscle.', book: 'Reference', facts: 'From the books', alt_cat: 'Taken from the cat bone and fitted to the size of the dog bone, so details are approximate.', alt_paw: 'Taken from the dog’s own hindpaw and fitted to the size of the forepaw, so details are approximate and the first digit is not shown.', chk: 'Checked against the book', oi: 'origin and insertion', differ: 'Sources differ', pg: 'p.', c: 'Clinical relevance', parts: 'Parts', whole: 'All', load: 'Loading', fail: 'The model could not load. Reopen the page.', none: 'No matches',
    pick: 'Tap a bone or muscle to read about it. Drag to turn, pinch or scroll to zoom.', count: n => `${n} structures`, shape: 'Model', about: 'Sources and licence', close: 'Close',
    scan: 'scan of a real specimen', modeled: 'adapted from a scan or model', illustrative: 'simplified illustrative shape', gen: 'description shared by the species', ask: 'What is this structure?', askI: 'Which of these is an insertion of', askN: 'Which nerve supplies', askB: 'Which artery helps supply', qm: '?', next: 'Next', good: 'Correct', bad: 'The answer is:', details: 'Read details', of: 'of' },
};
const HOST = new URLSearchParams(location.search).get('app');   // inside the VetRef app: its language, no title of our own
let lang = (HOST || store.get('dog-lang')) === 'en' ? 'en' : 'ar';
if (HOST) document.documentElement.classList.add('in-app');
const t = k => T[lang][k];

/* ---------- state ---------- */
const SYS = ['skeletal', 'muscular', 'visceral', 'integumentary'];
const DOT = { skeletal: '#efe4c8', muscular: '#d9584a', visceral: '#d993a8', integumentary: '#c9a27c' };
const SIZE = { dog: { skeletal: 3296964, muscular: 2771772, visceral: 1758360, integumentary: 400720 }, cat: { skeletal: 2752100, muscular: 2003708, visceral: 1758404, integumentary: 1696716 } };
const books = {};
await Promise.all(['dog', 'cat'].map(async k => { const data = await fetch(k + '.json').then(r => r.json()); books[k] = { data, byId: new Map(data.map(d => [d.id, d])), meshes: [], done: {}, got: {}, root: null, spots: new Map() }; }));
const readHash = () => { const h = location.hash.slice(1), cat = h.startsWith('cat-'), id = cat ? h.slice(4) : h; return books[cat ? 'cat' : 'dog'].byId.has(id) ? { sp: cat ? 'cat' : 'dog', id } : null; };
let sp = readHash()?.sp || 'dog', { data, byId, meshes, done, got } = books[sp], BYTES = SIZE[sp];   // the animal on stage
const layers = { skeletal: true, muscular: true, visceral: false, integumentary: false };
let hidden = new Set(), iso = false, ghost = true, sel = null, quiz = null;  // sel {id, side:'L'|'R'|null, part}
const past = [];
const snap = () => { past.push({ layers: { ...layers }, hidden: new Set(hidden), iso, ghost, sel }); if (past.length > 60) past.shift(); };

/* ---------- scene ---------- */
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(32, 1, 0.02, 20);
camera.position.set(-2, .6, .2);
const orbit = new OrbitControls(camera, canvas);
orbit.enableDamping = true; orbit.minDistance = .12; orbit.maxDistance = 5; orbit.zoomSpeed = 1.2;
scene.add(new THREE.HemisphereLight('#fff6e4', '#2b5a58', 1.7));
const key = new THREE.DirectionalLight('#fff2dc', 2.5), rim = new THREE.DirectionalLight('#a9e4e0', 1.1);
key.position.set(-1.2, 1.6, .9); rim.position.set(1.4, .4, -1.2);
camera.add(key, rim); scene.add(camera);   // light follows the viewer, so no side is ever dark

let dirty = true, fly = null;
const still = matchMedia('(prefers-reduced-motion: reduce)');
orbit.addEventListener('change', () => dirty = true);
canvas.addEventListener('pointerdown', () => fly = null);
canvas.addEventListener('wheel', () => fly = null, { passive: true });
const size = () => { const { clientWidth: w, clientHeight: h } = $('stage'); if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); dirty = true; };
const ro = new ResizeObserver(size); ro.observe($('stage')); size();
const tick = now => {
  if (fly) {
    fly.t0 ??= now;
    const k = still.matches ? 1 : Math.min(1, (now - fly.t0) / 650), e = 1 - (1 - k) ** 3;
    orbit.target.lerpVectors(fly.a, fly.b, e);
    const dir = fly.d0.clone().lerp(fly.d1, e).normalize();
    camera.position.copy(orbit.target).addScaledVector(dir, fly.r0 + (fly.r1 - fly.r0) * e);
    dirty = true; if (k === 1) fly = null;
  }
  orbit.update();
  if (dirty) { dirty = false; camera.updateMatrixWorld(); if (tags.length) { clearings(); placeTags(); } renderer.render(scene, camera); }
};

const VIEW = { left: [-1, .08, .001], right: [1, .08, .001], cranial: [.001, .08, -1], caudal: [.001, .08, 1], dorsal: [0, 1, .02], ventral: [0, -1, .02] };
function frame(list, dir, pad = 1.25) {
  const box = new THREE.Box3(); list.forEach(m => box.expandByObject(m.mesh)); if (box.isEmpty()) return;
  const c = box.getCenter(new THREE.Vector3()), r = box.getSize(new THREE.Vector3()).length() / 2;
  const half = THREE.MathUtils.degToRad(camera.fov / 2), fit = Math.atan(Math.tan(half) * Math.min(1, camera.aspect));
  const off = camera.position.clone().sub(orbit.target);
  fly = { a: orbit.target.clone(), b: c, d0: off.clone().normalize(), d1: dir ? new THREE.Vector3(...dir).normalize() : off.clone().normalize(), r0: off.length(), r1: Math.max(.2, r / Math.sin(fit) * pad) };
  if (fly.d0.dot(fly.d1) < -.95) fly.d0.add(new THREE.Vector3(.12, .3, .12)).normalize();
}

/* ---------- models ---------- */
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
for (const b of Object.values(books)) { b.root = new THREE.Group(); scene.add(b.root); }
books.dog.root.visible = sp === 'dog'; books.cat.root.visible = sp === 'cat';
function progress() {
  const ks = Object.keys(got).filter(k => !done[k].ok), busy = ks.length > 0;
  $('load').hidden = !busy; if (!busy) return;
  $('loadt').textContent = t('load');
  $('bar').style.width = 100 * ks.reduce((s, k) => s + got[k], 0) / ks.reduce((s, k) => s + BYTES[k], 0) + '%';
}
// Muscle geometry carries `_fibre`: fibre direction (xyz) and share of tendon (w) at every point. Fascicles are drawn
// along that direction, tendon and aponeurosis turn pearly. After the MIT shader of Vet Atlas (components/viewer/materials.ts).
const F_VERT = 'attribute vec4 _fibre;\nattribute vec3 strand;\nuniform float strandMax;\nvarying vec4 vFib;\nvarying vec3 vFibPos;\nvoid main() {';
const F_FRAG = `varying vec4 vFib;
varying vec3 vFibPos;
uniform float fibScale;
float fHash(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float fNoise(vec3 x) {
  vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(fHash(i), fHash(i + vec3(1, 0, 0)), f.x), mix(fHash(i + vec3(0, 1, 0)), fHash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(fHash(i + vec3(0, 0, 1)), fHash(i + vec3(1, 0, 1)), f.x), mix(fHash(i + vec3(0, 1, 1)), fHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
`;
const F_SURF = `{
  float len = length(vFib.xyz), tendon = smoothstep(.15, .85, clamp(vFib.w, 0., 1.));
  if (len > .2) {
    // vFibPos hardly changes along a fibre (strands.bin), so equal values join into one unbroken strand
    vec3 q = vFibPos * fibScale;
    float px = length(fwidth(q));
    float bundle = mix(.5, fNoise(q * 330. + 40.), 1. - smoothstep(.0016, .0045, px));
    float strand = mix(.5, fNoise(q * 1050. + 90.), 1. - smoothstep(.0005, .0014, px));
    float h = .55 * bundle + .45 * strand;
    vec3 dx = dFdx(-vViewPosition), dy = dFdy(-vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx);
    float det = dot(dx, r1);
    normal = normalize(abs(det) * normal - sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * mix(.0006, .00015, tendon) / fibScale);
    float line = smoothstep(.2, .8, h);
    diffuseColor.rgb *= mix(mix(.55, 1.32, line), mix(.88, 1.06, line), tendon);
  }
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(diffuseColor.rgb, vec3(.8, .75, .66), .8), tendon);
  roughnessFactor = mix(roughnessFactor, .42, tendon);
}
#include <lights_physical_fragment>`;
function tissue(sys, color, geo, kind, strandMax) {
  const mat = new THREE.MeshStandardMaterial({ color, roughness: sys === 'skeletal' ? .72 : .55, side: THREE.DoubleSide, vertexColors: geo.hasAttribute('color') });
  // the baked shading of hollows, softened so that deep parts stay readable
  const soft = '#include <color_fragment>', shade = '#ifdef USE_COLOR\n  diffuseColor.rgb *= mix(vec3(1.), vColor, .6);\n#endif';
  const fib = geo.hasAttribute('_fibre') && geo.hasAttribute('strand');
  mat.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace(soft, shade);
    if (!fib) return;
    sh.uniforms.strandMax = { value: strandMax };
    sh.uniforms.fibScale = { value: kind === 'cat' ? 1.7 : 1 };   // a cat's bundles are finer
    sh.vertexShader = sh.vertexShader.replace('void main() {', F_VERT)
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvFib = vec4(length(_fibre.xyz) > .5 ? normalize(mat3(modelMatrix) * _fibre.xyz) : vec3(0.), _fibre.w);\nvFibPos = strand * strandMax;');
    sh.fragmentShader = (F_FRAG + sh.fragmentShader).replace('#include <lights_physical_fragment>', F_SURF);
  };
  mat.customProgramCacheKey = () => 'tissue' + fib;
  return mat;
}
const hue = id => [...id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % 100 / 100;
function tint(d) {
  if (d.sys === 'skeletal') return new THREE.Color('#e8dcc0');
  if (d.sys === 'muscular') return new THREE.Color('#a8473d').offsetHSL((hue(d.id) - .5) * .012, 0, (hue(d.id + 'x') - .5) * .07);
  return new THREE.Color(d.color || '#c98a84');
}
function load(sys) {
  if (done[sys]) return done[sys].p;
  const { byId, meshes, done: jobs, got, root } = books[sp], BYTES = SIZE[sp];
  const kind = sp, side = ext => fetch(`models/${kind}/strands.${ext}`).then(r => { if (!r.ok) throw 0; return ext === 'json' ? r.json() : r.arrayBuffer(); });
  const more = sys === 'muscular' ? Promise.all([side('json'), side('bin')]).catch(() => null) : null;   // without it muscles are just plain
  got[sys] = 0; const job = jobs[sys] = { ok: false };
  job.p = loader.loadAsync(`models/${sp}/${sys}.glb`, e => { got[sys] = Math.min(e.loaded, BYTES[sys]); progress(); }).then(async g => {
    const strands = await more;
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      const bits = o.name.split('_'), id = bits[2], d = byId.get(id); if (!d) return;
      const last = bits.at(-1), side = last === 'L' || last === 'R' ? last : null, part = bits.slice(3, side ? -1 : undefined).join('_') || null;
      const at = strands && strands[0][o.name], max = at ? at[2] : 0;
      if (at && at[1] === o.geometry.attributes.position.count) o.geometry.setAttribute('strand', new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(new Int16Array(strands[1], at[0], at[1] * 4), 4), 3, 0, true));
      o.material = tissue(sys, tint(d), o.geometry, kind, max);
      o.userData.base = o.material.color.clone();
      const m = { mesh: o, id, part, side, sys }; o.userData.m = m; meshes.push(m);
    });
    root.add(g.scene); root.updateMatrixWorld(true); job.ok = true; progress(); paint();
  }).catch(e => { delete jobs[sys]; delete got[sys]; throw e; });
  progress(); return job.p;
}

/* ---------- look of every mesh ---------- */
const isSel = m => sel && m.id === sel.id && (!sel.side || !m.side || m.side === sel.side) && (!sel.part || m.part === sel.part);
const HOT = new THREE.Color('#ffc91f'), ORG = new THREE.Color('#ff6d45'), INS = new THREE.Color('#4aa8ff');
function paint() {
  const d = sel && byId.get(sel.id), near = m => !sel?.side || !m.side || m.side === sel.side;
  const show = d && !quiz, at = show && links(d.id);
  const bones = at && [at.o, at.i].map(l => new Map(l.map(([b, k]) => [b, k])));
  for (const m of meshes) {
    const s = isSel(m), o = at && !s && bones[0].has(m.id) && near(m), i = at && !s && bones[1].has(m.id) && near(m);
    const mat = m.mesh.material;
    m.mesh.visible = s || (layers[m.sys] && !hidden.has(m.id) && (!iso || !sel || o || i));
    // a bone with an exact site gets a pale wash and a pin; one without is coloured whole
    const wash = o || i ? (o ? ORG : INS) : null, exact = wash && (o ? bones[0] : bones[1]).get(m.id);
    mat.color.copy(s ? HOT : wash ? m.mesh.userData.base.clone().lerp(wash, exact ? .3 : .85) : m.mesh.userData.base);
    mat.emissive.set(s ? '#5a3c00' : '#000');
    let a = 1;
    if (ghost && sel && !s) a = d.sys === 'skeletal' ? .13 : m.sys === 'skeletal' ? (d.sys === 'visceral' ? .22 : 1) : .07;
    if (m.sys === 'integumentary' && !s && (layers.skeletal || layers.muscular || layers.visceral)) a = Math.min(a, .16);
    mat.opacity = a; const tr = a < 1; if (mat.transparent !== tr) { mat.transparent = tr; mat.needsUpdate = true; }
    mat.depthWrite = !tr; mat.side = tr ? THREE.FrontSide : THREE.DoubleSide; m.mesh.renderOrder = tr ? 2 : 0;
  }
  pins(d, at);
  for (const b of $('layers').children) b.setAttribute('aria-pressed', layers[b.dataset.k]);
  for (const b of $('species').children) b.setAttribute('aria-pressed', b.dataset.k === sp);
  $('ghost').setAttribute('aria-pressed', ghost); $('iso').setAttribute('aria-pressed', iso);
  $('undo').disabled = !past.length || !!quiz; $('hide').disabled = $('iso').disabled = !sel || !!quiz;
  dirty = true;
}

/* ---------- landmarks and pins ---------- */
const links = id => { const a = ATTACH[sp][id]; return a && { o: a.o.filter(([b]) => byId.has(b)), i: a.i.filter(([b]) => byId.has(b)) }; };
function spot(bone, key, side) {              // world position, worked out once per bone and side
  const { spots } = books[sp], name = [bone, key, side].join(); if (spots.has(name)) return spots.get(name);
  const own = meshes.filter(m => m.id === bone && (!m.side || m.side === side)); if (!own.length) return null;
  const v = [], q = new THREE.Vector3();
  for (const { mesh } of own) { const a = mesh.geometry.attributes.position; for (let i = 0; i < a.count; i++) { q.fromBufferAttribute(a, i).applyMatrix4(mesh.matrixWorld); v.push(q.x, q.y, q.z); } }
  const p = locate(bone, key, v, side === 'R' ? 1 : -1), r = p && new THREE.Vector3(...p); spots.set(name, r); return r;
}
const ball = new THREE.SphereGeometry(1, 20, 14), pinSet = new THREE.Group(); scene.add(pinSet); let tags = [];
function pins(d, at) {
  pinSet.children.forEach(p => p.material.dispose()); pinSet.clear(); tags = []; $('tags').replaceChildren(); if (!d || quiz) return;
  const own = d.sys === 'skeletal' && LM[d.id] ? Object.keys(LM[d.id]).map(k => [d.id, k, '#fff6dc']) : [];
  const want = own.concat(at ? [...at.o.map(([b, k]) => [b, k, '#ff8a66']), ...at.i.map(([b, k]) => [b, k, '#7cc4ff'])] : []).filter(x => x[1]);
  for (const side of sel.side ? [sel.side] : d.paired ? ['L', 'R'] : ['L']) for (const [b, k, c] of want) {
    const p = spot(b, k, side); if (!p) continue;
    const dot = new THREE.Mesh(ball, new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true, toneMapped: false })); dot.position.copy(p); dot.renderOrder = 9; pinSet.add(dot);
    const e = el('span', { textContent: LM[b][k][0] }); e.style.setProperty('--k', c); $('tags').append(e); tags.push({ e, p, dot });
  }
}
let busy = [];
function clearings() { const o = $('stage').getBoundingClientRect(); busy = ['layers', 'views'].map(id => $(id).getBoundingClientRect()).concat($('undo').parentElement.getBoundingClientRect()).map(r => [r.left - o.left - 2, r.top - o.top - 2, r.right - o.left + 2, r.bottom - o.top + 2]); }
function placeTags() {
  const { clientWidth: w, clientHeight: h } = $('stage'), q = new THREE.Vector3(), used = busy.slice();
  for (const { e, p, dot } of tags) {
    dot.scale.setScalar(camera.position.distanceTo(p) * .0058);
    q.copy(p).project(camera); const x = (q.x + 1) / 2 * w, y = (1 - q.y) / 2 * h, W = e.w ??= e.offsetWidth, H = 22;
    const fits = l => l > 2 && l + W < w - 2 && !used.some(u => l < u[2] && l + W > u[0] && y - H / 2 < u[3] && y + H / 2 > u[1]);
    const left = [x + 10, x - 10 - W].find(fits), ok = left !== undefined && q.z < 1 && x > 0 && x < w && y > 0 && y < h, box = [left, y - H / 2, left + W, y + H / 2];
    e.style.visibility = ok ? '' : 'hidden'; if (ok) { used.push(box); e.style.transform = `translate(${left}px,${y - H / 2}px)`; }
  }
}
async function animal(k) {
  if (k === sp) return; if (quiz) endQuiz();
  const keep = sel?.id, side = sel?.side; books[sp].root.visible = false; sp = k; ({ data, byId, meshes, done, got } = books[sp]); BYTES = SIZE[sp]; books[sp].root.visible = true;
  past.length = 0; hidden = new Set(); iso = false; reindex(); shut();
  sel = byId.has(keep) ? { id: keep, part: null, side: byId.get(keep).paired ? (side === undefined ? 'L' : side) : null } : null;
  history.replaceState(null, '', sel ? hash(sel.id) : location.pathname + location.search); panel(); paint(); progress();
  const mine = sp; try { await Promise.all(SYS.filter(s => layers[s]).map(load)); } catch { return fail(); }
  if (mine !== sp) return; panel(); paint();
  sel ? frame(meshes.filter(isSel), null, 1.9) : frame(meshes.filter(m => m.mesh.visible), VIEW.left, .95);
}
const hash = id => '#' + (sp === 'cat' ? 'cat-' : '') + id;

/* ---------- choosing ---------- */
async function choose(id, { side, part = null, zoom = false, log = true } = {}) {
  const d = byId.get(id); if (!d) return;
  if (log) snap();
  sel = { id, part, side: d.paired ? (side === undefined ? (sel?.side || 'L') : side) : null };
  hidden.delete(id);
  if (!quiz) history.replaceState(null, '', hash(id));
  panel(); paint();
  if (!done[d.sys]?.ok) { try { await load(d.sys); } catch { return fail(); } }
  layers[d.sys] = true; paint();
  if (zoom && sel?.id === id) frame(meshes.filter(isSel), null, 1.9);
}
function clear() { if (!sel) return; snap(); sel = null; iso = false; history.replaceState(null, '', location.pathname + location.search); panel(); paint(); }

const ray = new THREE.Raycaster(); let down = null;
canvas.addEventListener('pointerdown', e => { down = e.isPrimary ? { x: e.clientX, y: e.clientY, t: performance.now() } : null; });
canvas.addEventListener('pointerup', e => {
  if (!down || quiz || Math.hypot(e.clientX - down.x, e.clientY - down.y) > 7 || performance.now() - down.t > 600) return;
  const r = canvas.getBoundingClientRect();
  ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
  const hit = set => ray.intersectObjects(set.map(m => m.mesh), false)[0]?.object.userData.m;
  const seen = meshes.filter(m => m.mesh.visible);
  // what looks solid wins; faint shapes are reachable where nothing solid is behind them
  const m = hit(seen.filter(m => !m.mesh.material.transparent)) || hit(seen.filter(m => m.mesh.material.transparent));
  if (!m) return clear();
  choose(m.id, { side: m.side });
});

/* ---------- side panel ---------- */
const la = s => el('span', { className: 'la', lang: 'la', textContent: s });
const partName = p => p.split('_').map(x => /^[a-z]{1,2}\d+$/.test(x) ? x.toUpperCase() : /^\d+$/.test(x) ? x : x.replace(/-/g, ' ')).join(' ');
const BOOK = { D: 'Dyce', H: 'Hudson & Hamilton', G: 'Dyce' };
const cite = ref => ['D', 'H', 'G'].map(k => [k, ref.split(',').filter(r => r[0] === k).map(r => `\u2066${r.slice(1)}\u2069`)]).filter(([, p]) => p.length).map(([k, p]) => `\u2068${BOOK[k]}\u2069 ${t('pg')} ${p.join(lang === 'ar' ? ' و' : ', ')}${k === 'G' ? ` (${t('gen')})` : ''}`).join(lang === 'ar' ? '، ' : '; ');
function panel() {
  const box = $('info'); box.scrollTop = 0;
  if (quiz) return quizPanel(box);
  history.replaceState(null, '', sel ? hash(sel.id) : location.pathname + location.search);
  const src = el('button', { className: 'link', textContent: t('about'), onclick: about });
  if (!sel) return box.replaceChildren(el('h2', { textContent: t('count')(data.length) }), el('p', { textContent: t('pick') }), src);
  const d = byId.get(sel.id), x = d[lang], out = [el('h2', { textContent: x.t }), la(d.nav)];
  if (lang === 'ar') out.push(el('p', { className: 'fine', lang: 'en', dir: 'ltr', style: 'margin:2px 0 0;text-align:end', textContent: d.en.t }));
  if (d.paired) out.push(el('div', { className: 'seg' }, ...[['L', 'left'], ['R', 'right'], [null, 'both']].map(([s, k]) => {
    const b = el('button', { textContent: t(k), onclick: () => choose(d.id, { side: s, part: sel.part }) }); b.setAttribute('aria-pressed', sel.side === s); return b; })));
  out.push(el('p', { textContent: x.s }));
  if (d.f) out.push(el('section', {}, el('h3', { textContent: t('facts') }), el('ul', { className: 'facts' }, ...d.f.map(f => el('li', {}, el('span', { textContent: f[lang] }), el('span', { className: 'fine', textContent: cite(f.ref) }))))));
  const parts = [...new Set(meshes.filter(m => m.id === d.id && m.part).map(m => m.part))];
  if (parts.length > 1) out.push(el('section', {}, el('h3', { textContent: t('parts') }), el('div', { className: 'bones' }, ...[null, ...parts].map(p => {
    const b = el('button', { textContent: p ? partName(p) : t('whole'), dir: p ? 'ltr' : '', onclick: () => choose(d.id, { side: sel.side, part: p }) }); b.setAttribute('aria-pressed', sel.part === p); return b; }))));
  for (const k of ['o', 'i', 'a', 'n', 'b', 'c']) {
    if (k === 'b' && d.b) out.push(el('section', { className: 'b' }, el('h3', { textContent: t('b') }), el('p', { textContent: d.b[lang] }), el('p', { className: 'fine', textContent: (d.b.lv === 'r' ? t('region') + ' ' : '') + `${t('book')}: ${cite(d.b.ref)}` })));
    if (!x[k]) continue;
    const bones = (k === 'o' || k === 'i') && links(d.id)?.[k];
    out.push(el('section', { className: bones?.length ? k : '' }, el('h3', { textContent: t(k) }), el('p', { textContent: x[k] }),
      bones?.length ? el('div', { className: 'bones' }, ...bones.map(([b, key]) => el('button', { textContent: byId.get(b)[lang].t + (key ? (lang === 'ar' ? '، ' + LM[b][key][1] : ', ' + LM[b][key][0]) : ''), onclick: () => choose(b, { side: sel.side ?? undefined, zoom: true }) }))) : null));
  }
  if (d.sys === 'skeletal' && LM[d.id]) out.push(el('section', {}, el('h3', { textContent: t('marks') }), ...Object.values(LM[d.id]).map(([l, a]) => el('div', { className: 'mark' }, lang === 'ar' ? el('span', { textContent: a }) : null, la(l)))));
  if (d.x) out.push(el('section', { className: 'x' }, el('h3', { textContent: t('differ') }), el('p', { textContent: d.x[lang] })));
  if (d.chk) out.push(el('section', { className: 'fine' }, `${t('chk')}: ` + [['oi', t('oi')], ['n', t('n')]].filter(([k]) => d.chk[k]).map(([k, w]) => `${w} ${cite(d.chk[k])}`).join(lang === 'ar' ? '، ' : '; ')));
  out.push(el('section', { className: 'fine' }, `${t('shape')}: ${t(d.fid)}. ${d.alt ? t('alt_' + d.alt) + ' ' : ''}`, src));
  box.replaceChildren(...out);
}

/* ---------- search ---------- */
const norm = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f\u064b-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/(^|\s)ال/g, '$1');
let index; const reindex = () => index = data.map(d => ({ d, k: norm([d.ar.t, d.en.t, d.nav].join(' ')) })); reindex();
let at = 0;
function search() {
  const words = norm($('q').value).split(/\s+/).filter(Boolean), box = $('hits');
  if (!words.length) return shut();
  const hits = index.filter(x => words.every(w => x.k.includes(w))).slice(0, 30); at = 0;
  box.replaceChildren(...(hits.length ? hits.map(({ d }, n) => { const b = el('button', { className: n ? '' : 'on', onclick: () => pick(d.id) }, el('span', { textContent: d[lang].t }), la(d.nav)); b.setAttribute('role', 'option'); return b; }) : [el('p', { textContent: t('none') })]));
  box.hidden = false; $('q').setAttribute('aria-expanded', 'true');
}
function shut() { $('hits').hidden = true; $('q').setAttribute('aria-expanded', 'false'); }
function pick(id) { if (quiz) endQuiz(); $('q').value = ''; $('q').blur(); shut(); choose(id, { zoom: true }); }
$('q').addEventListener('input', search); $('q').addEventListener('focus', search);
$('q').addEventListener('keydown', e => {
  const b = [...$('hits').querySelectorAll('button')];
  if (e.key === 'Escape') return shut();
  if (e.key === 'Enter' && !$('hits').hidden) return b[at]?.click();
  if (!b.length || !/^Arrow(Up|Down)$/.test(e.key)) return;
  e.preventDefault(); b[at]?.classList.remove('on'); at = (at + (e.key === 'ArrowDown' ? 1 : -1) + b.length) % b.length; b[at].classList.add('on'); b[at].scrollIntoView({ block: 'nearest' });
});
addEventListener('pointerdown', e => { if (!e.target.closest('.find')) shut(); });

/* ---------- challenge ---------- */
const mix = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const NERVE = { ischiadicus: ['Sciatic nerve', 'العصب الوركي'], tibialis: ['Tibial nerve', 'العصب الظنبوبي'], 'fibularis communis': ['Common fibular nerve', 'العصب الشظوي المشترك'], femoralis: ['Femoral nerve', 'العصب الفخذي'], obturatorius: ['Obturator nerve', 'العصب السدادي'], 'gluteus cranialis': ['Cranial gluteal nerve', 'العصب الألوي القحفي'], 'gluteus caudalis': ['Caudal gluteal nerve', 'العصب الألوي الذيلي'], radialis: ['Radial nerve', 'العصب الكعبري'], medianus: ['Median nerve', 'العصب الناصف'], ulnaris: ['Ulnar nerve', 'العصب الزندي'], musculocutaneus: ['Musculocutaneous nerve', 'العصب العضلي الجلدي'], axillaris: ['Axillary nerve', 'العصب الإبطي'], suprascapularis: ['Suprascapular nerve', 'العصب فوق الكتف'], thoracodorsalis: ['Thoracodorsal nerve', 'العصب الصدري الظهري'], accessorius: ['Accessory nerve', 'العصب الإضافي'] };
const SCIATIC = ['ischiadicus', 'tibialis', 'fibularis communis'];   // a trunk and its divisions are never offered together
// wrong choices that could also be defended for that answer or muscle
const HAMS = ['biceps-femoris', 'semitendinosus', 'semimembranosus'], HIP = ['quadratus-femoris', 'gemelli', 'obturator-internus'];
const PAIRS = [['a. glutea cranialis', 'a. glutea caudalis', 'a. iliolumbalis'], ['a. subscapularis', 'a. thoracodorsalis'], ['a. temporalis superficialis', 'a. maxillaris'], ['a. brachialis', 'a. profunda brachii', 'a. brachialis superficialis'], ['a. femoralis', 'a. profunda femoris']];
const UNFAIR = [[HAMS, ['gluteus caudalis', 'a. profunda femoris', 'a. femoralis']], [HIP, ['a. profunda femoris', 'a. femoralis']], [['tensor-fasciae-latae'], ['a. femoralis', 'a. profunda femoris']], [['pectineus'], ['femoralis']]];
const fair = (d, right, k) => !PAIRS.some(g => g.includes(right) && g.includes(k)) && !UNFAIR.some(([m, l]) => m.includes(d.id) && l.includes(k));
const KINDS = ['muscular', 'skeletal', 'i', 'n', 'b'];
// each kind gives {answer, wrong[]} for a structure, or null when the question would have more than one right choice
const near = d => mix(data.filter(x => x.region === d.region)).concat(mix(data.filter(x => x.region !== d.region)));   // same region first
function facts(kind, d) {
  if (kind === 'i') {
    if (d.x || d.id === 'caudofemoralis') return null;   // sources differ, or it ends in fascia
    const own = ATTACH[sp][d.id]?.i ?? [], key = a => a.join('/'), real = ([b, k]) => k && byId.has(b);
    const right = own.filter(real); if (!right.length) return null;
    const card = ([b, k]) => ({ key: key([b, k]), en: byId.get(b).nav === LM[b][k][0] ? byId.get(b).en.t : `${byId.get(b).en.t}, ${LM[b][k][0]}`, ar: byId.get(b).ar.t === LM[b][k][1] ? LM[b][k][1] : `${byId.get(b).ar.t}، ${LM[b][k][1]}`, la: LM[b][k][0] });
    const all = new Map(); for (const x of near(d)) for (const a of [...(ATTACH[sp][x.id]?.i ?? []), ...(ATTACH[sp][x.id]?.o ?? [])]) if (real(a) && !own.some(o => o[0] === a[0])) all.set(key(a), card(a));
    return { answer: card(mix(right)[0]), wrong: [...all.values()] };
  }
  if (kind === 'n') {
    const of = x => x.en.n?.match(/^[A-Z][^.;,()]*\(n\. ([a-z ]+)\)\.$/)?.[1], k = of(d); if (!NERVE[k]) return null;
    const card = n => ({ key: n, en: NERVE[n][0], ar: NERVE[n][1], la: 'n. ' + n });
    return { answer: card(k), wrong: [...new Set(near(d).map(of))].filter(n => NERVE[n] && n !== k && !(SCIATIC.includes(k) && SCIATIC.includes(n)) && fair(d, k, n)).map(card) };
  }
  const of = x => { const e = x.b?.en.match(/([A-Za-z ]+? arter(?:y|ies)) \((aa?\. [a-z ]+)\)/), a = x.b?.ar.match(/(الشري?ان [^()،.:]*?|الشرايين [^()،.:]*?) \((aa?\. [a-z ]+)\)/); return e && a && e[2] === a[2] && e[2] !== 'a. carotis externa' ? { key: e[2], en: e[1].trim().replace(/^.*\bthe /, '').replace(/^./, c => c.toUpperCase()), ar: a[1].replace(/^.* و(?=الشريان)/, ''), la: e[2] } : null; };
  const answer = of(d); if (!answer) return null;
  const core = c => c.en.toLowerCase().replace(/ arter(y|ies)$/, ''), text = d.b.en.toLowerCase(), all = new Map();
  for (const x of near(d)) if (x.sys === 'muscular') { const c = of(x); if (c && c.key !== answer.key && fair(d, answer.key, c.key) && !text.includes(core(c)) && !core(c).includes(core(answer))) all.set(c.key, c); }
  return { answer, wrong: [...all.values()] };
}
const fact = k => k.length === 1;
function startQuiz(sys = 'muscular') {
  if (!quiz) { snap(); quiz = { back: past.at(-1) }; }
  Object.assign(quiz, { sys, n: 0, right: 0, answer: null, pool: mix(data.filter(d => fact(sys) ? d.sys === 'muscular' && facts(sys, d)?.wrong.length >= 3 : d.sys === sys)) });
  hidden = new Set(); iso = false; ghost = true; layers.skeletal = layers.muscular = true; layers.visceral = layers.integumentary = false;
  ask();
}
function ask() {
  if (quiz.n >= quiz.pool.length) { quiz.n = 0; quiz.right = 0; quiz.pool = mix(quiz.pool); }
  const d = quiz.d = quiz.pool[quiz.n];
  if (fact(quiz.sys)) { const f = facts(quiz.sys, d); quiz.ok = f.answer; quiz.opts = mix([f.answer, ...f.wrong.slice(0, 3)]); }
  else {
    const card = x => ({ key: x.id, en: x.en.t, ar: x.ar.t, la: x.nav });
    const same = mix(quiz.pool.filter(x => x !== d && x.region === d.region)), other = mix(quiz.pool.filter(x => x !== d && x.region !== d.region));
    quiz.ok = card(d); quiz.opts = mix([quiz.ok, ...same.concat(other).slice(0, 3).map(card)]);
  }
  quiz.answer = null;
  sel = { id: d.id, part: null, side: d.paired ? 'L' : null };
  panel(); paint(); frame(meshes.filter(isSel), VIEW.left, 2.3); labels();
}
function endQuiz(keep) {
  const back = quiz.back; quiz = null; past.pop(); Object.assign(layers, back.layers); hidden = back.hidden; ({ iso, ghost } = back);
  if (!keep) sel = back.sel; labels(); panel(); paint();
}
function quizPanel(box) {
  const q = quiz, done = q.answer !== null, name = q.d[lang].t;
  const head = !fact(q.sys) ? t('ask') : `${t('ask' + q.sys.toUpperCase())} ${lang === 'ar' ? `«${name}»` : name}${t('qm')}`;
  const out = [el('div', { className: 'seg kinds' }, ...KINDS.map(s => { const b = el('button', { textContent: t(s), onclick: () => startQuiz(s) }); b.setAttribute('aria-pressed', q.sys === s); return b; })),
    el('h2', { textContent: head }), done ? el('p', { className: 'verdict', textContent: q.answer === q.ok.key ? t('good') : `${t('bad')} ${q.ok[lang]}` }) : null,
    el('div', { className: 'opt' }, ...q.opts.map(o => el('button', { className: !done ? '' : o.key === q.ok.key ? 'ok' : o.key === q.answer ? 'no' : '', onclick: () => { if (q.answer !== null) return; q.answer = o.key; q.n++; if (o.key === q.ok.key) q.right++; panel(); } }, el('span', { textContent: o[lang] }), lang === 'en' && q.sys === 'i' ? null : la(o.la))))].filter(Boolean);
  if (done) out.push(el('div', { className: 'seg' }, el('button', { className: 'hot', textContent: t('next'), onclick: ask }), el('button', { textContent: t('details'), onclick: () => endQuiz(true) })));
  out.push(el('p', { className: 'score', textContent: `${q.right} ${t('of')} ${q.n}` }));
  box.replaceChildren(...out);
}

/* ---------- sources ---------- */
const SRC = [
  ['3D Dog Bone Project, Massey University', 'CC BY-SA 4.0', 'https://sketchfab.com/3d-models/3d-dog-bone-project-partial-dog-skeleton-65a6c5db1c4c477aba475af5d86d59a5'],
  ['Reconstructed 3D anatomy of greyhound hindlimb, John Hutchinson, Royal Veterinary College', 'CC BY 4.0', 'https://doi.org/10.6084/m9.figshare.7240529.v2'],
  ['Greyhound pelvic limb CT scan, John Hutchinson, Royal Veterinary College', 'CC BY 4.0', 'https://figshare.com/articles/dataset/greyhound_pelvic_limb_CT_scan/7240520'],
  ['Manubrium, LMU Munich (vetanatMunich)', 'CC BY 4.0', 'https://sketchfab.com/vetanatMunich'],
  ['Hyoid and larynx, VetAgro Sup Anatomy', 'CC BY 4.0', 'https://sketchfab.com/VASAnatomy'],
  ['Dog Baculum, SusanElaineJones', 'CC BY 4.0', 'https://sketchfab.com/3d-models/dog-baculum-5b9ab71b1e4f43b0a70a2e9a86f177ac'],
  ['3D Canine Anatomy: Normal Abdomen, pixelbeaker', 'CC BY 4.0', 'https://sketchfab.com/3d-models/3d-canine-anatomy-normal-abdomen-962de878d2e94b75b10075931f0edaa3'],
  ['Normal Canine Heart Anatomy, pixelbeaker', 'CC BY 4.0', 'https://sketchfab.com/3d-models/normal-canine-heart-anatomy-5b4dec17040248948059e998b46f0b86'],
  ['Cortical Atlas of the Canine Brain, Cornell University', 'CC0 1.0', 'https://doi.org/10.7298/4t8z-aw34'],
  ['Canine Model, Lova Dahn', 'CC BY 4.0', 'https://sketchfab.com/3d-models/canine-model-5e9bd77e509c4b58aebab6385feae68c'],
  ['Feline Skeleton Dec, westerly', 'CC BY 4.0', 'https://sketchfab.com/3d-models/feline-skeleton-dec-a5d0bb8f55dc4f49b103cd20d65e0b17'],
  ['Feline Ecorche Dec, westerly', 'CC BY 4.0', 'https://sketchfab.com/3d-models/feline-ecorche-dec-4c08824eb4914ff4b6e71b4dc2ba080e'],
  ['Cat skull and jaw scans, RISD Nature Lab', 'CC BY 4.0', 'https://sketchfab.com/risdnaturelab'],
  ['Normal Feline Anatomy: Digestive System, pixelbeaker', 'CC BY 4.0', 'https://sketchfab.com/3d-models/normal-feline-anatomy-digestive-system-ab92a2a9d9024447b0ed4c080ad17106'],
  ['Feline brain MRI atlas, Cornell University', 'CC0 1.0', 'https://doi.org/10.7298/X48W3BHQ.2'],
  ['Cat Model, Lova Dahn', 'CC BY 4.0', 'https://sketchfab.com/3d-models/cat-model-f79fccece2d2403586ac7407c4fe582b'],
];
function about() {
  const ar = lang === 'ar';
  $('about').replaceChildren(el('h2', { textContent: t('about') }),
    el('p', { textContent: ar ? 'المجسّمات والنصوص الإنجليزية من مشروع Vet Atlas المفتوح (النصوص CC BY-SA 4.0)، وقد جُمعت من المصادر أدناه. النص العربي ترجمة مختصرة لها بالترخيص نفسه، ولم يراجعها طبيب بيطري بعد.' : 'Models and English text come from the open Vet Atlas project (text CC BY-SA 4.0), assembled from the sources below. The Arabic text is a shortened translation under the same licence and has not yet been reviewed by a veterinarian.' }),
    el('p', { textContent: ar ? 'سبعة من عظام الكلب (الأطلس والكعبرة والظنبوب والشظية والرسغ والمشط وسلاميات القدم الأمامية) أشكالها بديلة وتقريبية، لأن مسحها الأصلي غير مرخّص للاستخدام التجاري. ألياف العضلات مرسومة على اتجاهها؛ واتجاه العضلات العريضة مضبوط على الوصف في Dyce (ص 53 و83 و84) ولوحة Hudson & Hamilton (ص 47)، أما البقية فتتبع محور العضلة، ولا يظهر التريّش الداخلي. عضلات القط وهيكله منحوتة لا ممسوحة، عدا الجمجمة والفك السفلي. النقاط تحدد مركز المَعلَم العظمي التقريبي، وقد حُسبت من شكل العظم؛ وحيث يُلوَّن العظم كاملًا فلا نقطة محددة له.' : 'Seven dog bones (atlas, radius, tibia, fibula, carpus, metacarpus and forepaw phalanges) are approximate stand-ins, because their original scans are not licensed for commercial use. Muscle fibres are drawn along their direction: in the broad muscles it follows Dyce (pp. 53, 83, 84) and the plate in Hudson & Hamilton (p. 47); in the others it follows the axis of the muscle, and inner pennation is not shown. The cat muscles and skeleton are sculpted, not scanned, except the skull and mandible. Pins mark the approximate centre of each bony landmark, computed from the shape of the bone; where a whole bone is coloured, no exact site is given.' }),
    el('p', { textContent: ar ? 'فقرات «من الكتب» والتروية الدموية ومراجعة العضلات من كتابين، بصياغة جديدة ومع رقم الصفحة المطبوع، دون نقل نص أو صورة: Dyce, Sack & Wensing, Textbook of Veterinary Anatomy, 4th ed. (2010)، و Hudson & Hamilton, Atlas of Feline Anatomy for Veterinarians, 2nd ed. (2010). وأُضيف رأي كتاب ثالث في مواضع الاختلاف: König & Liebich, Veterinary Anatomy of Domestic Mammals, 3rd ed. لا يذكر أطلس القط منشأ كل عضلة ومرتكزها، فما لا يحمل رقم صفحة لم يُراجع على كتاب.' : 'The “From the books” notes, blood supply and muscle checks come from two books, reworded and cited by printed page, with no text or figures copied: Dyce, Sack & Wensing, Textbook of Veterinary Anatomy, 4th ed. (2010), and Hudson & Hamilton, Atlas of Feline Anatomy for Veterinarians, 2nd ed. (2010). Where sources differ, a third book was consulted: König & Liebich, Veterinary Anatomy of Domestic Mammals, 3rd ed. The cat atlas does not state the origin and insertion of every muscle; anything without a page number has not been checked against a book.' }),
    el('ul', { dir: 'ltr' }, el('li', {}, el('a', { href: 'https://github.com/ketbome/vet-atlas', textContent: 'Vet Atlas' }), ' (code MIT)'), ...SRC.map(([n, l, u]) => el('li', {}, el('a', { href: u, textContent: n }), `, ${l}`))),
    el('button', { textContent: t('close'), onclick: () => $('about').close() }));
  $('about').showModal();
}

/* ---------- controls ---------- */
$('layers').append(...SYS.map(k => { const b = el('button', { onclick: async () => { if (quiz) return; snap(); layers[k] = !layers[k]; paint(); if (layers[k]) { try { await load(k); } catch { fail(); } } } }); b.dataset.k = k; b.style.setProperty('--k', DOT[k]); return b; }));
$('species').append(...['dog', 'cat'].map(k => { const b = el('button', { onclick: () => animal(k) }); b.dataset.k = k; return b; }));
$('views').append(...Object.keys(VIEW).map(k => { const b = el('button', { onclick: () => frame(sel ? meshes.filter(isSel) : meshes.filter(m => m.mesh.visible), VIEW[k], sel ? 2.3 : .95) }); b.dataset.k = k; return b; }));
$('undo').onclick = () => { const p = past.pop(); if (!p) return; Object.assign(layers, p.layers); hidden = p.hidden; ({ iso, ghost, sel } = p); panel(); paint(); };
$('ghost').onclick = () => { snap(); ghost = !ghost; paint(); };
$('iso').onclick = () => { snap(); iso = !iso; paint(); };
$('hide').onclick = () => { snap(); hidden.add(sel.id); sel = null; iso = false; panel(); paint(); };
$('all').onclick = () => { if (quiz) endQuiz(); snap(); hidden = new Set(); iso = false; sel = null; layers.skeletal = layers.muscular = true; panel(); paint(); frame(meshes.filter(m => m.mesh.visible), VIEW.left, .95); };
$('quiz').onclick = () => quiz ? endQuiz() : done.muscular?.ok && done.skeletal?.ok && startQuiz();
$('lang').onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; store.set('dog-lang', lang); labels(); panel(); };
function labels() {
  document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  for (const e of document.querySelectorAll('[data-t]')) e.textContent = t(e.dataset.t);
  for (const e of document.querySelectorAll('#layers button,#views button,#species button')) e.textContent = t(e.dataset.k);
  $('q').placeholder = t('find'); $('quiz').textContent = t(quiz ? 'endquiz' : 'quiz'); $('lang').textContent = lang === 'ar' ? 'English' : 'العربية'; $('lang').lang = lang === 'ar' ? 'en' : 'ar';
}
function fail() { $('load').hidden = false; $('loadt').textContent = t('fail'); }
addEventListener('hashchange', async () => { const h = readHash(); if (!h || quiz) return; if (h.sp !== sp) await animal(h.sp); choose(h.id, { zoom: true }); });

/* ---------- start ---------- */
labels(); renderer.setAnimationLoop(tick);
const first = readHash()?.id || 'semitendinosus';
sel = { id: first, part: null, side: byId.get(first).paired ? 'L' : null };
panel(); paint();
try {
  await Promise.all([load('skeletal'), load('muscular'), load(byId.get(first).sys)]);
  layers[byId.get(first).sys] = true; panel(); paint();
  $('load').classList.add('small');
  frame(meshes.filter(isSel), [-1, .12, .45], first === 'semitendinosus' ? 1.9 : 2.2);
} catch (e) { console.error(e); fail(); }
