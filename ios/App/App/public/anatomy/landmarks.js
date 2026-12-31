// Bony landmarks, found on each species' own bone meshes.
// [latin, arabic, slab along the bone, direction, optional slab across (0 cranial .. 1 caudal), optional slab in height]
// Direction is [lateral, up along the bone, cranial]. Bones in WORLD use body axes; their slab runs caudal 0 .. cranial 1.
export const WORLD = new Set(['os-coxae', 'skull', 'mandible', 'atlas', 'axis', 'manubrium', 'sternum', 'hyoid', 'sacrum', 'tarsus', 'carpus', 'patella', 'phalanges-pelvic', 'phalanges-thoracic']);
export const LM = {
  scapula: { spina: ['Spina scapulae', 'شوكة لوح الكتف', [.45, .6], [1, 0, 0]], acromion: ['Acromion', 'الأخرم', [0, .35], [1, -.3, 0]], supraglen: ['Tuberculum supraglenoidale', 'الحديبة فوق الحقّ', [0, .1], [0, 0, 1]],
    fsupra: ['Fossa supraspinata', 'الحفرة فوق الشوكة', [.55, .7], [1, 0, 0], [.12, .3]], finfra: ['Fossa infraspinata', 'الحفرة تحت الشوكة', [.5, .65], [1, 0, 0], [.72, .86]], caudal: ['Margo caudalis', 'الحافة الذيلية', [.3, .5], [0, 0, -1]],
    serrata: ['Facies serrata', 'الوجه المنشاري', [.84, .93], [-1, 0, 0], [.4, .6]], dorsal: ['Margo dorsalis', 'الحافة الظهرية', [.8, 1], [0, 1, 0]], angle: ['Angulus caudalis', 'الزاوية الذيلية', [.6, 1], [0, .2, -1]] },
  humerus: { major: ['Tuberculum majus', 'الحديبة الكبرى', [.85, 1], [.4, .4, 1]], minor: ['Tuberculum minus', 'الحديبة الصغرى', [.85, .97], [-1, 0, .3]], deltoid: ['Tuberositas deltoidea', 'الحدبة الدالية', [.58, .74], [1, 0, .6]],
    teres: ['Tuberositas teres major', 'حدبة المدورة الكبيرة', [.6, .7], [-1, 0, 0]], epilat: ['Epicondylus lateralis', 'اللقيمة الوحشية', [.02, .14], [1, 0, -.2]], epimed: ['Epicondylus medialis', 'اللقيمة الإنسية', [.02, .14], [-1, 0, -.2]],
    cristalat: ['Crista supracondylaris lateralis', 'العرف فوق اللقمة الوحشي', [.15, .25], [1, 0, -.4]], caudolat: ['Facies caudalis', 'السطح الذيلي', [.67, .75], [.5, 0, -1]], tricip: ['Linea m. tricipitis', 'الخط الثلاثي', [.75, .82], [1, 0, 0]], medprox: ['Facies medialis', 'السطح الإنسي', [.72, .8], [-1, 0, 0]], crandist: ['Facies cranialis', 'السطح القحفي', [.18, .28], [0, 0, 1]] },
  radius: { tub: ['Tuberositas radii', 'حدبة الكعبرة', [.82, .9], [-1, 0, -.6]], distmed: ['Processus styloideus radii', 'الناتئ الإبري للكعبرة', [0, .06], [-1, 0, 0]], medial: ['Margo medialis', 'الحافة الإنسية', [.6, .75], [-1, 0, 0]] },
  ulna: { olecranon: ['Tuber olecrani', 'حدبة الزُّج', [.85, 1], [0, 1, -.8]], tub: ['Tuberositas ulnae', 'حدبة الزند', [.68, .76], [-1, 0, .3]], oleclat: ['Olecranon, facies lateralis', 'السطح الوحشي للزُّج', [.91, .97], [1, 0, 0]] },
  carpus: { acc: ['Os carpi accessorium', 'العظم الرسغي الإضافي', [0, 1], [0, 0, -1]] },
  metacarpus: { base: ['Basis ossis metacarpi II–III', 'قاعدة المشط II–III', [.88, .98], [-.4, 0, 1]], base5: ['Basis ossis metacarpi V', 'قاعدة المشط V', [.82, .95], [1, 0, 0]] },
  'os-coxae': { tisch: ['Tuber ischiadicum', 'الحدبة الإسكية', [0, .15], [.9, .1, -1]], tcox: ['Tuber coxae', 'الحدبة الحرقفية', [.9, 1], [.6, -1, .3]], crista: ['Crista iliaca', 'عرف الحرقفة', [.7, 1], [0, .6, 1]], glut: ['Facies glutea', 'السطح الألوي', [.72, .82], [1, .6, 0]], corpus: ['Corpus ossis ilii', 'جسم الحرقفة', [.5, .56], [1, -.4, 0]],
    symph: ['Symphysis pelvina', 'الارتفاق الحوضي', [.1, .35], [-1, -1, 0]], pecten: ['Pecten ossis pubis', 'مشط العانة', [.3, .5], [-.5, -1, .8]], obt: ['Foramen obturatum', 'الثقبة السدادية', [.18, .3], [.2, -1, 0]], isch: ['Corpus ossis ischii', 'جسم الإسك', [.22, .3], [1, .5, 0]], ischv: ['Facies ventralis ossis ischii', 'السطح البطني للإسك', [.05, .15], [0, -1, 0]] },
  femur: { major: ['Trochanter major', 'المدور الكبير', [.86, 1], [1, .4, -.2]], minor: ['Trochanter minor', 'المدور الصغير', [.78, .88], [-1, 0, -1]], tertius: ['Trochanter tertius', 'المدور الثالث', [.74, .83], [1, 0, -.4]], fossa: ['Fossa trochanterica', 'الحفرة المدورية', [.9, .97], [.3, 0, -1]], aspera: ['Facies aspera', 'السطح الخشن', [.38, .55], [.3, 0, -1]],
    suplat: ['Tuberositas supracondylaris lateralis', 'الحدبة فوق اللقمة الوحشية', [.17, .24], [.8, 0, -1]], supmed: ['Tuberositas supracondylaris medialis', 'الحدبة فوق اللقمة الإنسية', [.17, .24], [-.8, 0, -1]], fext: ['Fossa extensoria', 'الحفرة الباسطة', [.05, .13], [1, 0, .7]], condlat: ['Condylus lateralis', 'اللقمة الوحشية', [.03, .12], [1, 0, -.3]], epimed: ['Epicondylus medialis', 'اللقيمة الإنسية', [.06, .16], [-1, 0, 0]], distmed: ['Facies poplitea', 'السطح المأبضي', [.24, .32], [-.4, 0, -1]], cran: ['Facies cranialis', 'السطح القحفي', [.7, .8], [.3, 0, 1]], caudprox: ['Facies caudalis', 'السطح الذيلي', [.72, .8], [0, 0, -1]] },
  patella: { front: ['Patella', 'الرضفة', [0, 1], [0, 0, 1]], lat: ['Patella, margo lateralis', 'الحافة الوحشية للرضفة', [0, 1], [1, 0, 0]] },
  tibia: { tub: ['Tuberositas tibiae', 'حدبة الظنبوب', [.88, .98], [0, 0, 1]], condlat: ['Condylus lateralis', 'اللقمة الوحشية', [.9, .98], [1, 0, 0]], condmed: ['Condylus medialis', 'اللقمة الإنسية', [.9, .98], [-1, 0, 0]], medprox: ['Facies medialis', 'السطح الإنسي', [.74, .84], [-1, 0, .3]], cran: ['Margo cranialis', 'الحافة القحفية', [.68, .8], [0, 0, 1]], popl: ['Facies caudalis', 'السطح الذيلي', [.74, .84], [-.3, 0, -1]] },
  fibula: { head: ['Caput fibulae', 'رأس الشظية', [.92, 1], [1, .5, 0]], dist: ['Corpus fibulae', 'جسم الشظية', [.3, .42], [1, 0, 0]] },
  tarsus: { calc: ['Tuber calcanei', 'حدبة العقب', [0, 1], [0, 1, -.7]] },
  metatarsus: { basemed: ['Basis ossis metatarsi II', 'قاعدة المشط II', [.9, .99], [-1, 0, 0]], base5: ['Basis ossis metatarsi V', 'قاعدة المشط V', [.88, .97], [1, 0, 0]] },
  'phalanges-pelvic': { dist: ['Phalanges distales', 'السلاميات البعيدة', [0, 1], [0, 0, 1]] },
  'phalanges-thoracic': { dist: ['Phalanges distales', 'السلاميات البعيدة', [0, 1], [0, 0, 1]] },
  skull: { nuch: ['Crista nuchae', 'العرف القفوي', [0, .2], [0, 1, -.8]], zyg: ['Arcus zygomaticus', 'القوس الوجني', [.2, .7], [1, 0, 0]] },
  mandible: { coron: ['Processus coronoideus', 'الناتئ المنقاري', [0, .5], [0, 1, 0]], mass: ['Fossa masseterica', 'الحفرة الماضغية', [.2, .32], [1, 0, 0], null, [.35, .6]], vent: ['Margo ventralis', 'الحافة البطنية', [.35, .5], [.2, -1, 0]] },
  atlas: { ala: ['Ala atlantis', 'جناح الأطلس', [0, 1], [1, 0, 0]] },
  axis: { spin: ['Processus spinosus', 'الناتئ الشوكي', [0, 1], [0, 1, 0]] },
  manubrium: { tip: ['Manubrium sterni', 'قبضة القص', [.5, 1], [0, 0, 1]] },
  sternum: { body: ['Corpus sterni', 'جسم القص', [.3, .7], [0, -1, 0]], xiph: ['Processus xiphoideus', 'الناتئ الرهابي', [0, .3], [0, 0, -1]] },
  hyoid: { basi: ['Basihyoideum', 'العظم اللامي القاعدي', [0, 1], [0, -1, 0]] },
};
const S = `adductor|os-coxae/symph|femur/aspera
biceps-brachii|scapula/supraglen|radius/tub,ulna/tub
biceps-femoris|os-coxae/tisch|patella/front,tibia/tub,tarsus/calc
brachialis|humerus/caudolat|ulna/tub,radius/tub
brachiocephalicus|skull/nuch|humerus/crandist
deltoideus|scapula/spina,scapula/acromion|humerus/deltoid
diaphragm|vertebrae-lumbar,ribs,sternum/xiph|
epaxial|os-coxae/crista,sacrum,ribs|
extensor-carpi-radialis|humerus/cristalat|metacarpus/base
extensor-digitorum-communis|humerus/epilat|phalanges-thoracic/dist
extensor-digitorum-lateralis|fibula/head|phalanges-pelvic
extensor-digitorum-longus|femur/fext|phalanges-pelvic/dist
fibularis-longus|tibia/condlat,fibula/head|tarsus,metatarsus
flexor-carpi-ulnaris|humerus/epimed,ulna/olecranon|carpus/acc
flexor-digitorum-profundus-pelvic|tibia/popl,fibula|phalanges-pelvic/dist
flexor-digitorum-superficialis-pelvic|femur/suplat|phalanges-pelvic
gastrocnemius|femur/suplat,femur/supmed|tarsus/calc
gemelli|os-coxae/isch|femur/fossa
gluteus-medius|os-coxae/glut,os-coxae/crista|femur/major
gluteus-profundus|os-coxae/corpus|femur/major
gluteus-superficialis|sacrum|femur/tertius
gracilis|os-coxae/symph|tibia/cran,tarsus/calc
iliopsoas|vertebrae-lumbar,os-coxae|femur/minor
infraspinatus|scapula/finfra|humerus/major
latissimus-dorsi|vertebrae-lumbar,vertebrae-thoracic,ribs|humerus/teres
masseter|skull/zyg|mandible/mass
obliquus-externus-abdominis|ribs|os-coxae/pecten
obturator-externus|os-coxae/obt|femur/fossa
obturator-internus|os-coxae/obt|femur/fossa
omotransversarius|scapula/acromion|atlas/ala
pectineus|os-coxae/pecten|femur/distmed
pectorales|manubrium/tip,sternum/body|humerus/major,humerus/minor
popliteus|femur/condlat|tibia/popl
quadratus-femoris|os-coxae/ischv|femur/caudprox
quadriceps-femoris|os-coxae/corpus,femur/cran|patella/front,tibia/tub
rectus-abdominis|sternum/xiph|os-coxae/pecten
sartorius|os-coxae/crista,os-coxae/tcox|patella/front,tibia/cran
semimembranosus|os-coxae/tisch|femur/epimed,tibia/condmed
semitendinosus|os-coxae/tisch|tibia/medprox,tarsus/calc
serratus-ventralis|vertebrae-cervical,vertebra-c7,ribs|scapula/serrata
sternocephalicus|manubrium/tip|skull/nuch
supraspinatus|scapula/fsupra|humerus/major
temporalis|skull|mandible/coron
tensor-fasciae-latae|os-coxae/tcox|patella/front
tibialis-cranialis|tibia/condlat,tibia/cran|metatarsus/basemed
trapezius|vertebrae-cervical,vertebrae-thoracic|scapula/spina
triceps-brachii|scapula/caudal,humerus/tricip,humerus/medprox|ulna/olecranon`;
const CAT = `anconeus|humerus/epilat|ulna/oleclat
biceps-brachii|scapula/supraglen|radius/tub
biceps-femoris|os-coxae/tisch|patella/front,tibia/cran,tarsus/calc
brachialis|humerus/caudolat|ulna/tub
brachiocephalicus|clavicle,skull/nuch|ulna/tub
brachioradialis|humerus/cristalat|radius/distmed
caudofemoralis|vertebrae-caudal|patella/lat
diaphragm|vertebrae-lumbar,ribs,sternum/xiph|
digastricus|skull|mandible/vent
extensor-carpi-ulnaris|humerus/epilat|carpus/acc,metacarpus/base5
extensor-digitorum-lateralis|humerus/epilat|phalanges-thoracic
fibularis-brevis|fibula/dist,tibia|metatarsus/base5
flexor-carpi-radialis|humerus/epimed|metacarpus
flexor-digitorum-superficialis-thoracic|humerus/epimed|phalanges-thoracic
gluteus-superficialis|sacrum,vertebrae-caudal|femur/major
gracilis|os-coxae/symph|tibia/medprox
mylohyoideus|mandible|hyoid/basi
obliquus-capitis-caudalis|axis/spin|atlas/ala
obliquus-capitis-cranialis|atlas/ala|skull/nuch
obliquus-internus-abdominis|os-coxae/tcox|ribs
pectorales|sternum/body|humerus,ulna
pronator-teres|humerus/epimed|radius/medial
rectus-capitis-dorsalis|axis/spin,atlas|skull
rhomboideus|skull/nuch,vertebrae-cervical,vertebrae-thoracic|scapula/dorsal
sacrocaudales|sacrum,vertebrae-caudal|
semitendinosus|os-coxae/tisch|tibia/medprox,tarsus/calc
serratus-ventralis|vertebrae-cervical,ribs|scapula/serrata
soleus|fibula/head|tarsus/calc
sternocephalicus|sternum|skull/nuch
sternohyoideus|sternum|hyoid/basi
teres-major|scapula/angle|humerus/teres
tibialis-cranialis|tibia/condlat,tibia/cran,fibula/head|tarsus`;
const parse = s => Object.fromEntries(s.split('\n').map(l => { const [id, o, i] = l.split('|'); const f = x => x ? x.split(',').map(y => y.split('/')) : []; return [id, { o: f(o), i: f(i) }]; }));
const dog = parse(S);
export const ATTACH = { dog, cat: { ...dog, ...parse(CAT) } };

// verts: Float32Array of world positions of one bone; lateral: -1 when the bone (or wanted side) is on the animal's left
export function locate(bone, key, verts, lateral) {
  const [, , slab, dir, across, high] = LM[bone][key], n = verts.length / 3, c = [0, 0, 0];
  for (let i = 0; i < verts.length; i++) c[i % 3] += verts[i] / n;
  let up = [0, 1, 0], along = [0, 0, -1];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], unit = a => { const l = Math.hypot(...a); return a.map(v => v / l); };
  if (!WORLD.has(bone)) {           // long axis by power iteration on the covariance
    const m = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
    for (let i = 0; i < n; i++) { const p = [verts[3 * i] - c[0], verts[3 * i + 1] - c[1], verts[3 * i + 2] - c[2]]; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) m[a][b] += p[a] * p[b]; }
    for (let k = 0; k < 60; k++) up = unit(m.map(r => dot(r, up)));
    if (up[1] < 0) up = up.map(v => -v); along = up;
  }
  const perp = (a, b) => unit(a.map((v, i) => v - dot(a, b) * b[i]));
  const lat = perp([lateral, 0, 0], up), raw = perp([0, 0, -1], up), cra = perp(raw, lat);
  const f = [0, 1, 2].map(i => dir[0] * lat[i] + dir[1] * up[i] + dir[2] * cra[i]);
  const at = i => [verts[3 * i], verts[3 * i + 1], verts[3 * i + 2]];
  let lo = 1 / 0, hi = -1 / 0; for (let i = 0; i < n; i++) { const t = dot(at(i), along); lo = Math.min(lo, t); hi = Math.max(hi, t); }
  let set = []; for (let i = 0; i < n; i++) { const p = at(i), t = (dot(p, along) - lo) / (hi - lo); if (t >= slab[0] && t <= slab[1]) set.push(p); }
  if (across) { const u = set.map(p => -dot(p, cra)), a = Math.min(...u), b = Math.max(...u); set = set.filter((p, i) => { const k = (u[i] - a) / (b - a); return k >= across[0] && k <= across[1]; }); }
  if (high) { const y = set.map(p => p[1]), a = Math.min(...y), b = Math.max(...y); set = set.filter(p => { const k = (p[1] - a) / (b - a); return k >= high[0] && k <= high[1]; }); }
  let best = null, top = -1 / 0; for (const p of set) { const s = dot(p, f); if (s > top) { top = s; best = p; } }
  return best;
}
