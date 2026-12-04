// Shot Desa Terakhir S1 Episode 10 FINAL "Perang Terakhir" (lihat episode.py). Helper disalin dari Ep 2-9.
import { THREE, lerp, seg, E, mesh, G, group, camera, grade } from '../../../engine/w3d/kit.js';
import { X, at, canvasPlane } from '../../../engine/w3d/desa3d.js';
import { SIANG, SENJA, MALAM, gilang, yati, kardi, sinta, warga, zombie, kades, motorDinas, gerobak, desaTerakhir, menara, SPOT, RF, karung, ikatBambu, bambu, BIG, TAG, show, pulse, ease, FONT, BONE, AMBER, RUST, MOSS } from '../_s1/dunia.js';

const W = (p, d) => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), V3 = new THREE.Vector3(), S3 = new THREE.Vector3(), COL = new THREE.Color();
const LERP3 = (a, b, p) => [lerp(a[0], b[0], p), lerp(a[1], b[1], p), lerp(a[2], b[2], p)];
const CA = ['#3E86B0', '#2E6E9A', '#5E9AC4', '#3E7CB1'], CB = ['#E8B94A', '#D9774A', '#F2C14E', '#C98E3A'], SK = ['#E2A97E', '#C98E64', '#B97A52'];
// kerumunan instanced (badan kapsul + kepala) dalam kotak w x d, warna kaos kelompok
function kerumunan(sc, n, c, w, d, cols, seed = 3) {
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .75, 3, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .7 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(.17, 10, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .6 }), n);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [];
  for (let i = 0; i < n; i++) { const x = c[0] + (R() - .5) * w, z = c[2] + (R() - .5) * d; P.push([x, z]); body.setColorAt(i, COL.set(grade(cols[i % cols.length]))); head.setColorAt(i, COL.set(grade(SK[i % 3]))) }
  const upd = t => { P.forEach(([x, z], i) => { const y = Math.abs(Math.sin(t * 3 + i)) * .05; M4.compose(V3.set(x, .72 + y, z), Q.identity(), S3.set(1, 1, 1)); body.setMatrixAt(i, M4); M4.compose(V3.set(x, 1.42 + y, z), Q, S3.set(1, 1, 1)); head.setMatrixAt(i, M4) }); body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true };
  upd(0); body.castShadow = head.castShadow = true; sc.add(body); sc.add(head); return { upd };
}
// parit keliling di luar pagar: cincin tanah gelap + air cokelat; f = bagian yang sudah tergali (0..1, mulai dari gerbang ke timur)
function parit(sc, r = RF + 4, lebar = 2.4) {
  const tanah = new THREE.Mesh(new THREE.RingGeometry(r - lebar / 2 - .6, r + lebar / 2 + .6, 160, 1, 0, Math.PI * 2), new THREE.MeshStandardMaterial({ color: grade('#7A5A3A'), roughness: 1, side: THREE.DoubleSide }));
  tanah.rotation.x = Math.PI / 2; tanah.position.y = .03; tanah.receiveShadow = true; sc.add(tanah);
  const air = new THREE.Mesh(new THREE.RingGeometry(r - lebar / 2, r + lebar / 2, 160, 1, 0, Math.PI * 2), new THREE.MeshStandardMaterial({ color: grade('#5E6E5A'), roughness: .25, metalness: .2, side: THREE.DoubleSide }));
  air.rotation.x = Math.PI / 2; air.position.y = .06; sc.add(air);
  const set = f => { const th = Math.max(.01, f) * Math.PI * 2; [tanah, air].forEach(m => { const g = m.geometry.parameters; m.geometry.dispose(); m.geometry = new THREE.RingGeometry(g.innerRadius, g.outerRadius, 160, 1, Math.PI / 2 - .12 - (th - .24), th - .24) }) };
  return { r, set };
}
// alat di tangan kanan
const tangan = p => group(p.userData.st.arms[1].userData.elbow, [0, -.31, 0]);
function cangkul(p) { const k = tangan(p); k.add(mesh(G.cyl(.03, .03, 1.1, 6), '#8A6A3A', [0, 0, .25], { rot: [Math.PI / 2, 0, 0] })); k.add(mesh(G.box(.32, .26, .03), '#9AA3AC', [0, -.12, .78], { mat: { metalness: .5, roughness: .4 } })); return k }
function busur(p) { const k = tangan(p); const b = new THREE.Mesh(new THREE.TorusGeometry(.42, .025, 6, 20, Math.PI), new THREE.MeshStandardMaterial({ color: grade('#7A4E2A') })); b.rotation.set(0, Math.PI / 2, Math.PI / 2); b.position.z = .12; k.add(b); return k }
function panah(sc) { const g = group(sc, [0, 0, 0]); g.add(mesh(G.cyl(.018, .018, .9, 5), '#C9A86A', [0, 0, 0], { rot: [0, 0, Math.PI / 2] })); g.add(mesh(G.cone(.05, .14, 5), '#5A5A62', [.5, 0, 0], { rot: [0, 0, -Math.PI / 2] })); g.add(mesh(G.box(.14, .1, .01), '#C8372D', [-.42, 0, 0], { cast: false })); return g }
function sasaran(sc, p) { const g = group(sc, p); g.add(mesh(G.cyl(.7, .7, .25, 20), '#E2C46A', [0, 1.2, 0], { rot: [Math.PI / 2, 0, 0] })); [[.5, '#C8372D'], [.3, '#F4F0E6'], [.13, '#C8372D']].forEach(([r, c], i) => g.add(mesh(G.cyl(r, r, .27 + i * .01, 20), c, [0, 1.2, 0], { rot: [Math.PI / 2, 0, 0], cast: false })));
  [-1, 1].forEach(x => g.add(mesh(G.box(.08, 1.4, .08), '#5A3E22', [x * .4, .55, -.1]))); return g }
function perban(p, k = 0) { p.userData.st.arms[k].userData.elbow.add(mesh(G.cyl(.075, .075, .2, 10), '#F4F0E6', [0, -.16, 0])); p.userData.st.arms[k].add(mesh(G.cyl(.08, .08, .16, 10), '#E8E0CC', [0, -.2, 0])) }
const DUO = (a, b, c) => `<div style="display:inline-block;background:rgba(30,42,28,.94);border-radius:14px;padding:12px 28px 16px;border-bottom:8px solid ${c};box-shadow:0 12px 28px #0000005c"><div style="font-size:60px;font-weight:800;color:${c}">${a}</div><div style="font-size:36px;font-weight:700;color:${BONE}">${b}</div></div>`;
const LABEL = (root, a, b, top = 330, c = AMBER) => X.ab({ left: 60, top, width: 960, textAlign: 'center', opacity: 0, fontFamily: FONT }, root, DUO(a, b, c));
const pin = (root, html, css = {}) => { const w = X.ab({ left: 0, top: 0 }, root); const e = TAG(w, html, Object.assign({ position: 'relative', left: 0, top: 0, transform: 'translate(-50%,-100%)', fontSize: '36px' }, css)); return { w, e, at(obj, cam, off) { const [x, y] = X.proj(obj, cam, off); w.style.left = Math.max(320, Math.min(760, x)) + 'px'; w.style.top = y + 'px' } } };

function barak(parent, p, n = 6) {   // barak karantina: deret bilik bambu bernomor, papan "1 KAMAR 1 ORANG"
  const g = group(parent, p);
  for (let i = 0; i < n; i++) { const b = group(g, [i * 2.2, 0, 0]); b.add(mesh(G.box(2, 2.2, 2), '#D6BE7A', [0, 1.1, 0])); b.add(mesh(G.box(.9, 1.6, .05), '#5A3E22', [0, .8, 1.01], { cast: false }));
    const r = new THREE.Mesh(new THREE.CylinderGeometry(0, 1, 1, 4, 1), new THREE.MeshStandardMaterial({ color: grade('#B89A5A'), flatShading: true })); r.scale.set(1.7, .8, 1.7); r.rotation.y = Math.PI / 4; r.position.y = 2.6; r.castShadow = true; b.add(r);
    const no = canvasPlane(.5, .4, (x, W2, H) => { x.fillStyle = '#F3E9D2'; x.fillRect(0, 0, W2, H); x.fillStyle = '#B5452B'; x.font = `800 ${H * .7}px Poppins`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(String(i + 1), W2 / 2, H / 2 + 2) }, 120); no.position.set(0, 1.85, 1.03); b.add(no) }
  const pp = canvasPlane(4.4, .8, (x, W2, H) => { x.fillStyle = '#1E2A1C'; x.fillRect(0, 0, W2, H); x.fillStyle = '#F2B33D'; x.font = `800 ${H * .5}px Poppins`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('KARANTINA · 1 KAMAR 1 ORANG', W2 / 2, H / 2 + 3) }, 700);
  pp.position.set((n - 1) * 1.1, 3.4, 1.1); g.add(pp); return g;
}
const ZC = ['#7C8B9A', '#9A7A5A', '#8A6A8A', '#6E7E5E'], ZS = ['#96C45E', '#8CBF6A', '#A3C964'];
const HY = (x, z) => Math.max(0, 44 * (1 - Math.hypot(x, z + 118) / 78) - .5);   // tinggi bukit utara (dunia.js BUKIT[0])
function gerombolan(sc, n, c, w, d, seed = 4) {   // kerumunan zombie instanced (kepala hijau), condong & bergoyang menyeret
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .75, 3, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .8 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .7, emissive: '#2A3A10', emissiveIntensity: .4 }), n);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [];
  for (let i = 0; i < n; i++) { P.push([c[0] + (R() - .5) * w, c[2] + (R() - .5) * d, R() * 6]); body.setColorAt(i, COL.set(grade(ZC[i % 4]))); head.setColorAt(i, COL.set(grade(ZS[i % 3]))) }
  const upd = t => { P.forEach(([x, z, ph], i) => { const lean = Math.sin(t * 2 + ph) * .12; Q.setFromEuler(new THREE.Euler(.15, 0, lean)); const zz = z + t * .4, y = HY(x, zz); M4.compose(V3.set(x, y + .72, zz), Q, S3.set(1, 1, 1)); body.setMatrixAt(i, M4);
    M4.compose(V3.set(x + lean * .6, y + 1.4, zz + .12), Q, S3.set(1, 1, 1)); head.setMatrixAt(i, M4) }); body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true };
  upd(0); body.castShadow = head.castShadow = true; sc.add(body); sc.add(head); return { upd };
}
const angkat = p => { const st = p.userData.st; st.arms.forEach((A, k) => { A.rotation.x = -2.9; A.rotation.z = (k ? -1 : 1) * .25 }) };
function cakar(p) { const e = p.userData.st.arms[0].userData.elbow; return [-.05, 0, .05].map((d, i) => { const m = mesh(G.box(.012, .16, .02), '#C8372D', [d, -.15 - i * .01, .075], { cast: false, rot: [0, 0, .5] }); e.add(m); return m }) }
function perbanBuka(p) { const e = p.userData.st.arms[0].userData.elbow; const m = mesh(G.cyl(.078, .078, .22, 10), '#F4F0E6', [0, -.16, 0]); e.add(m); return m }
function ARROWAT(a, p0, p1, u, arc = 1) { a.position.set(lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) + Math.sin(u * Math.PI) * arc, lerp(p0[2], p1[2], u)); const v = Math.min(1, u + .02); a.lookAt(lerp(p0[0], p1[0], v), lerp(p0[1], p1[1], v) + Math.sin(v * Math.PI) * arc, lerp(p0[2], p1[2], v)); a.rotateY(-Math.PI / 2) }
const NIGHT = () => { const sc = MALAM(); const D = desaTerakhir(sc); D.obor(1); D.gate.userData.set(0); parit(sc).set(.12); return [sc, D] };

function pagarDobel(sc, r = RF + 1.7) {   // ring pagar bambu kedua (lebih rendah, rapat), celah gerbang di selatan
  const N = Math.round(2 * Math.PI * r / .34), pole = new THREE.InstancedMesh(new THREE.CylinderGeometry(.1, .11, 1, 6), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .8, flatShading: true }), N); let c = 0;
  for (let k = 0; k < N; k++) { const a = k / N * Math.PI * 2; if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a)) - Math.PI / 2) < 5.2 / r) continue; const h = 2.2 + (k % 3) * .15;
    M4.compose(V3.set(Math.cos(a) * r, h / 2, Math.sin(a) * r), Q.identity(), S3.set(1, h, 1)); pole.setMatrixAt(c, M4); pole.setColorAt(c, COL.set(grade(['#B89E5A', '#C9B06A', '#A88E50'][k % 3]))); c++ }
  pole.count = c; pole.castShadow = true; sc.add(pole); return pole;
}
function ranjau(sc, r = RF + 7) {   // ranjau bambu runcing condong keluar; grow(f) = tumbuh dari gerbang memutar
  const N = 300, m = new THREE.InstancedMesh(new THREE.ConeGeometry(.12, 1.6, 5), new THREE.MeshStandardMaterial({ color: grade('#C9B06A'), roughness: .8, flatShading: true }), N); m.castShadow = true; sc.add(m);
  const A = Array.from({ length: N }, (_, k) => [Math.PI / 2 + .14 + k / N * (Math.PI * 2 - .28), (k % 2 ? .5 : -.5)]);
  const grow = f => { A.forEach(([a, o], k) => { const s = Math.max(.001, Math.min(1, f * N / 30 - k / 30)); const x = Math.cos(a) * (r + o), z = Math.sin(a) * (r + o);
    Q.setFromEuler(new THREE.Euler(Math.sin(a) * .55, 0, -Math.cos(a) * .55)); M4.compose(V3.set(x, .6 * s, z), Q, S3.set(s, s, s)); m.setMatrixAt(k, M4) }); m.instanceMatrix.needsUpdate = true };
  grow(1); return { grow, r };
}
function rakBusur(sc, p, n = 10) { const g = group(sc, p); [0, 1.1].forEach(y => g.add(mesh(G.box(4.4, .1, .3), '#7A5E30', [0, 1 + y, 0]))); [-2.1, 2.1].forEach(x => g.add(mesh(G.box(.12, 2.4, .12), '#5A3E22', [x, 1.2, 0])));
  for (let i = 0; i < n; i++) { const b = new THREE.Mesh(new THREE.TorusGeometry(.42, .025, 6, 18, Math.PI), new THREE.MeshStandardMaterial({ color: grade('#7A4E2A') })); b.position.set(-1.8 + (i % 5) * .9, 1.2 + Math.floor(i / 5) * 1.1, .1); b.rotation.z = Math.PI / 2; g.add(b) } return g }
function sulut(sc, p) {   // obor genggam + cahaya
  const f = mesh(G.sph(.16, 8, 6), '#FFB347', p, { cast: false, mat: { emissive: '#FF8A1E', emissiveIntensity: 2.2 } }); sc.add(f); const l = new THREE.PointLight('#FFB060', 6, 10); l.position.set(p[0], p[1] + .3, p[2]); sc.add(l); return { f, l } }

function kawanan(sc, n, c, w, d, v = [0, 0, -.5], seed = 6) {   // kerumunan zombie instanced bergerak ke arah v (m/dtk)
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .75, 3, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .8 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .7, emissive: '#2A3A10', emissiveIntensity: .5 }), n);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [];
  for (let i = 0; i < n; i++) { P.push([c[0] + (R() - .5) * w, c[2] + (R() - .5) * d, R() * 6]); body.setColorAt(i, COL.set(grade(ZC[i % 4]))); head.setColorAt(i, COL.set(grade(ZS[i % 3]))) }
  const upd = (t, turn = 0) => { P.forEach(([x, z, ph], i) => { const lean = Math.sin(t * 2 + ph) * .12, X0 = x + v[0] * t, Z0 = z + v[2] * t; Q.setFromEuler(new THREE.Euler(.15, 0, lean)); M4.compose(V3.set(X0, .72, Z0), Q, S3.set(1, 1, 1)); body.setMatrixAt(i, M4);
    M4.compose(V3.set(X0 + lean * .6 + turn * .1, 1.4, Z0 + .12), Q, S3.set(1, 1, 1)); head.setMatrixAt(i, M4) }); body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true };
  upd(0); body.castShadow = head.castShadow = true; sc.add(body); sc.add(head); return { upd };
}
function ransel(sc, p) { const g = group(sc, p); g.add(mesh(G.box(.5, .6, .3), '#5E6A3A', [0, .3, 0])); g.add(mesh(G.box(.4, .2, .08), '#4A5530', [0, .25, .19])); [-1, 1].forEach(x => g.add(mesh(G.box(.06, .5, .04), '#3A4220', [x * .16, .32, -.17]))); return g }
const GELAP = o => { const sc = MALAM(Object.assign({ sky: ['#0E1638', '#33356A'], hemi: 1.15, fog: ['#232A58', 40, 200] }, o)); const D = desaTerakhir(sc); D.obor(.001); D.gate.userData.set(0); parit(sc).set(1); pagarDobel(sc); ranjau(sc); return [sc, D] };
function obor(p, sc) { const k = tangan(p); const st = mesh(G.cyl(.03, .04, .6, 6), '#5A3E22', [0, -.1, .1], { rot: [.4, 0, 0] }); k.add(st); const f = mesh(G.sph(.13, 8, 6), '#FFB347', [0, .18, .2], { cast: false, mat: { emissive: '#FF8A1E', emissiveIntensity: 2.4 } }); k.add(f); const l = new THREE.PointLight('#FFB060', 9, 12); sc.add(l); return { f, l } }
const pemimpin = (sc, p) => { const m = warga(p, 0, { body: '#3A4A3A', pants: '#222' }); m.userData.st.body.add(mesh(G.box(.36, .1, .24), '#2A2A2A', [0, .5, 0], { cast: false })); sc.add(m); return m };

function radio(parent, p, s = 1) { const g = group(parent, p); g.scale.setScalar(s); g.add(mesh(G.box(.18, .32, .08), '#2A2A30', [0, .16, 0])); g.add(mesh(G.cyl(.012, .012, .3, 6), '#1A1A1A', [.05, .45, 0]));
  g.add(mesh(G.box(.12, .08, .01), '#7FD07A', [0, .24, .045], { cast: false, mat: { emissive: '#7FD07A', emissiveIntensity: 1 } })); [0, 1, 2].forEach(i => g.add(mesh(G.box(.12, .012, .01), '#111', [0, .08 + i * .03, .045], { cast: false }))); return g }
function peta(parent, p) { const pl = canvasPlane(.9, .65, (x, W2, H) => { x.fillStyle = '#E9DDB8'; x.fillRect(0, 0, W2, H); x.strokeStyle = '#8A6E3A'; x.lineWidth = 6; x.beginPath(); x.arc(W2 / 2, H / 2, H * .32, 0, 6.28); x.stroke();
  x.fillStyle = '#5E6E4A'; for (let i = 0; i < 40; i++) x.fillRect(W2 / 2 + Math.cos(i) * H * .2 * (i % 3) / 2, H / 2 + Math.sin(i * 1.7) * H * .2 * (i % 4) / 3, 10, 10);
  x.strokeStyle = '#D02A1A'; x.lineWidth = 16; x.beginPath(); x.moveTo(W2 * .33, H * .25); x.lineTo(W2 * .67, H * .75); x.moveTo(W2 * .67, H * .25); x.lineTo(W2 * .33, H * .75); x.stroke() }, 520); pl.rotation.x = -Math.PI / 2; pl.position.set(...p); parent.add(pl); return pl }
function panahApi(sc) { const a = panah(sc); const f = mesh(G.sph(.09, 6, 5), '#FFB347', [.55, 0, 0], { cast: false, mat: { emissive: '#FF7A10', emissiveIntensity: 2.6 } }); a.add(f); return a }
const LABEL2 = (root, html, top = 250) => X.ab({ left: 0, top, width: 1080, textAlign: 'center', fontFamily: FONT, fontWeight: 800, fontSize: '40px', color: '#1E2A1C', letterSpacing: '4px' }, root, `<span style="background:${AMBER};padding:8px 24px;border-radius:10px">${html}</span>`);

// ---- Ep 8 ----
const JEBOL = [0, .07];   // lubang pagar timur (x = +RF, z = 0), setengah lebar ±3,2 m
const WAR = o => { const sc = MALAM(Object.assign({ sky: ['#121C48', '#3E3C78'], hemi: 1.35, fog: ['#2E3870', 50, 230] }, o)); const D = desaTerakhir(sc, { jebol: JEBOL, hole: (x, z) => x > RF - 18 && Math.abs(z) < 13 }); D.obor(1); D.gate.userData.set(0); parit(sc).set(1); return [sc, D] };
function api(sc, p, w = 3, n = 14, seed = 2) {   // kobaran api: kerucut emisif berkedip + cahaya; set(k, t)
  const g = group(sc, p); let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  const F = Array.from({ length: n }, (_, i) => { const m = mesh(G.cone(.35 + R() * .3, 1.2 + R() * 1.2, 6), i % 3 ? '#FFB347' : '#FF6A1E', [(R() - .5) * 1.2, 0, (R() - .5) * w], { cast: false }); m.material = new THREE.MeshBasicMaterial({ color: ['#FFC24A', '#FF8A1E', '#FF5A14'][i % 3], transparent: true, opacity: .92 }); g.add(m); return [m, R() * 6] });
  const L = new THREE.PointLight('#FF8A30', 0, 22, 1.2); L.position.set(0, 2.2, 0); g.add(L);
  const set = (k, t) => { F.forEach(([m, ph]) => { const f = k * (.8 + .35 * Math.sin(t * 13 + ph)); m.visible = k > .01; m.scale.set(Math.max(.01, k), Math.max(.01, f), Math.max(.01, k)); m.position.y = f * .6 }); L.intensity = 40 * k * (.85 + .15 * Math.sin(t * 17)) };
  set(0, 0); return { g, set };
}
function serbu(sc, n, c, w, d, v, stop, seed = 9) {   // gerombolan bergerak sepanjang x (v m/dtk, negatif = ke barat), berhenti di x = stop(z) + acak
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .75, 3, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .8 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .7, emissive: '#2A3A10', emissiveIntensity: .5 }), n);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647; const P = [];
  for (let i = 0; i < n; i++) { P.push([c[0] + (R() - .5) * w, c[2] + (R() - .5) * d, R() * 6, R()]); body.setColorAt(i, COL.set(grade(ZC[i % 4]))); head.setColorAt(i, COL.set(grade(ZS[i % 3]))) }
  const upd = (t, vv = v) => { P.forEach(([x, z, ph, r], i) => { const lean = Math.sin(t * 2.4 + ph) * .14; let X0 = x + vv * t; const st = stop ? stop(z) + r * 2.2 : null; if (st !== null && vv < 0) X0 = Math.max(X0, st); if (st !== null && vv > 0) X0 = Math.max(x, X0);
      Q.setFromEuler(new THREE.Euler(0, 0, (vv < 0 ? 1 : -1) * .18 + lean)); M4.compose(V3.set(X0, .72, z), Q, S3.set(1, 1, 1)); body.setMatrixAt(i, M4); M4.compose(V3.set(X0 + (vv < 0 ? -.12 : .12) + lean * .5, 1.4, z), Q, S3.set(1, 1, 1)); head.setMatrixAt(i, M4) });
    body.instanceMatrix.needsUpdate = head.instanceMatrix.needsUpdate = true };
  upd(0); body.castShadow = head.castShadow = true; sc.add(body); sc.add(head); return { upd };
}
function tombak(p) { const k = tangan(p); k.add(mesh(G.cyl(.03, .035, 2.6, 6), '#C9B06A', [0, 0, .7], { rot: [Math.PI / 2, 0, 0] })); k.add(mesh(G.cone(.06, .32, 6), '#E2CC8A', [0, 0, 2.15], { rot: [Math.PI / 2, 0, 0] })); return k }
function spanduk(parent, p) {   // spanduk "bantuan kota" di dua tiang bambu
  const g = group(parent, p); [-1.9, 1.9].forEach(x => bambu(g, [x, 0, 0], 2.6, .06));
  const pl = canvasPlane(3.8, 1.1, (x, W2, H) => { x.fillStyle = '#F7F1E1'; x.fillRect(0, 0, W2, H); x.fillStyle = '#C8372D'; x.fillRect(0, 0, W2, H * .1); x.fillRect(0, H * .9, W2, H * .1);
    x.fillStyle = '#1E2A1C'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `800 ${H * .27}px Poppins`; x.fillText('TETAP SEMANGAT, WARGA!', W2 / 2, H * .42); x.font = `700 ${H * .17}px Poppins`; x.fillStyle = '#7A5A3A'; x.fillText('salam hangat dari kota · Pak Kades', W2 / 2, H * .72) }, 900);
  pl.position.set(0, 1.9, 0); g.add(pl); g.userData.kain = pl; return g;
}
function puing(sc) { for (let i = 0; i < 9; i++) { const m = mesh(G.cyl(.11, .12, 2.6, 6), ['#C9B06A', '#B89E5A', '#A88E50'][i % 3], [RF + .6 + (i % 3) * .5, .12, -2.6 + i * .65], { rot: [Math.PI / 2, (i * 1.3) % 1, Math.PI / 2 + (i % 2 ? .3 : -.4)] }); sc.add(m) } }
function jeramiTumpuk(sc, p) { const g = group(sc, p); [[0, 0, 1], [.9, .2, .8], [-.7, -.4, .85], [.2, -1, .7]].forEach(([x, z, s]) => g.add(mesh(G.cone(1.1 * s, 1.6 * s, 7), '#D9B85A', [x, .8 * s, z]))); return g }
const sendiri = (p, ry) => { p.rotation.y = ry; return p };

// ---- Ep 9 ----
function baliho(parent, p) {   // baliho kampanye kades "PILIH LAGI PAK KADES" + lampu sorot
  const g = group(parent, p); [-2.7, 2.7].forEach(x => bambu(g, [x, 0, 0], 4.4, .09, '#8A6E3A'));
  const pl = canvasPlane(5.6, 2.8, (x, W2, H) => { const gr = x.createLinearGradient(0, 0, W2, 0); gr.addColorStop(0, '#B5452B'); gr.addColorStop(1, '#7A2A1E'); x.fillStyle = gr; x.fillRect(0, 0, W2, H);
    x.fillStyle = '#F3E9D2'; x.beginPath(); x.arc(H * .5, H * .5, H * .34, 0, 6.28); x.fill(); x.fillStyle = '#C98E64'; x.beginPath(); x.arc(H * .5, H * .54, H * .24, 0, 6.28); x.fill();
    x.fillStyle = '#1E1E1E'; x.fillRect(H * .3, H * .22, H * .4, H * .12); x.fillRect(H * .38, H * .5, H * .05, H * .05); x.fillRect(H * .57, H * .5, H * .05, H * .05); x.fillRect(H * .4, H * .64, H * .2, H * .04);
    x.fillStyle = '#F2C14E'; x.textAlign = 'left'; x.textBaseline = 'middle'; x.font = `800 ${H * .155}px Poppins`; x.fillText('PILIH LAGI', H * .95, H * .3); x.fillText('PAK KADES!', H * .95, H * .52);
    x.fillStyle = '#F3E9D2'; x.font = `700 ${H * .075}px Poppins`; x.fillText('bersama membangun desa · No. 1', H * .95, H * .76) }, 1000);
  pl.position.set(0, 2.9, 0); g.add(pl); const L = new THREE.PointLight('#FFF0C0', 26, 16); L.position.set(0, 5.2, 2.4); g.add(L);
  [-1.6, 1.6].forEach(x => g.add(mesh(G.sph(.18, 8, 6), '#FFF3B0', [x, 4.5, .4], { cast: false, mat: { emissive: '#FFE680', emissiveIntensity: 2 } }))); return g;
}
const DAWN = () => { const sc = SENJA({ hemi: 1.3 }); const D = desaTerakhir(sc, { jebol: JEBOL, hole: (x, z) => x > RF - 18 && Math.abs(z) < 13 }); D.obor(.001); D.gate.userData.set(0); parit(sc).set(1); return [sc, D] };
const cardAB = (k, t, c) => `<div style="background:rgba(30,42,28,.95);border-radius:16px;padding:14px 18px 18px;border-bottom:9px solid ${c};width:440px;box-shadow:0 14px 30px #0008"><div style="font-size:92px;font-weight:800;color:${c};line-height:1">${k}</div><div style="font-size:40px;font-weight:800;color:${BONE};line-height:1.1">${t}</div></div>`;

// ---- Ep 10 FINAL ----
const SK_Z = '#96C45E';
const kadesZ = (p) => { const k = kades(p, { skin: SK_Z }); return k };
const zArms = (p, t = 0) => { const st = p.userData.st; st.arms.forEach((a, i) => { a.rotation.x = -1.5 + Math.sin(t * 3 + i) * .08; a.rotation.z = 0; a.userData.elbow.rotation.x = 0 }) };
function tumbang(sc, n, c, w, d, seed = 31) {   // zombie rebah (badan kapsul mendatar) untuk ladang kemenangan
  const body = new THREE.InstancedMesh(new THREE.CapsuleGeometry(.17, .75, 3, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .9 }), n);
  const head = new THREE.InstancedMesh(new THREE.SphereGeometry(.18, 10, 8), new THREE.MeshStandardMaterial({ color: '#FFFFFF', roughness: .8 }), n);
  let s = seed; const R = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < n; i++) { const x = c[0] + (R() - .5) * w, z = c[2] + (R() - .5) * d, a = R() * 6.28; Q.setFromEuler(new THREE.Euler(Math.PI / 2, 0, a)); M4.compose(V3.set(x, .2, z), Q, S3.set(1, 1, 1)); body.setMatrixAt(i, M4);
    M4.compose(V3.set(x + Math.sin(a) * .62, .2, z - Math.cos(a) * .62), Q, S3.set(1, 1, 1)); head.setMatrixAt(i, M4); body.setColorAt(i, COL.set(grade(ZC[i % 4]))); head.setColorAt(i, COL.set(grade(ZS[i % 3]))) }
  body.receiveShadow = true; sc.add(body); sc.add(head); return body;
}
function cincinApi(sc, r, n = 36) { const F = Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; const f = api(sc, [Math.cos(a) * r, 0, Math.sin(a) * r], 3.2, 7, i + 3); f.g.rotation.y = -a; return [f, a] });
  return (k, t, a0 = Math.PI / 2) => F.forEach(([f, a]) => { const d = Math.abs(Math.atan2(Math.sin(a - a0), Math.cos(a - a0))) / Math.PI; f.set(Math.max(0, Math.min(1, (k - d) * 4)), t) }) }
const NIGHT10 = o => WAR(Object.assign({ sky: ['#0E1640', '#3A3474'] }, o));

export const SHOTS = {
  E10_HOOK(s, root) {   // udara malam: ribuan zombie dari segala arah menuju desa; EPISODE 10 · FINAL · PERANG TERAKHIR
    const [sc, D] = NIGHT10(); const H = [kawanan(sc, 900, [0, 0, RF + 20], 110, 18, [0, 0, -1.2]), kawanan(sc, 700, [RF + 20, 0, 0], 18, 110, [-1.2, 0, 0], 7), kawanan(sc, 700, [-RF - 20, 0, 0], 18, 110, [1.2, 0, 0], 8), kawanan(sc, 600, [0, 0, -RF - 20], 110, 18, [0, 0, 1.2], 9)];
    const cam = camera(48); const lab = LABEL2(root, 'EPISODE 10 · FINAL SEASON 1'); lab.style.opacity = 1; const big = BIG(root, 'PERANG TERAKHIR', { top: 330, fontSize: '118px', color: '#FFB4A8' });
    return { scene: sc, cam, upd(t, dur) { H.forEach(h => h.upd(t)); D.obor(k => .9 + .15 * Math.sin(t * 9 + k)); const tp = at(s, 'perang', dur - 1.3); const p = ease(t, 0, dur);
      cam.position.set(lerp(8, 0, p), lerp(150, 118, p), lerp(120, 96, p)); cam.lookAt(0, 0, lerp(8, 4, p)); pulse(big, seg(t, tp, tp + .3)); lab.style.opacity = 1 - seg(t, dur - .3, dur) } };
  },
  E10_REKAP(s, root) {   // senja, jalan pulang dari gudang kota: warga bawa gerobak beras + rombongan penyintas baru (±5 dtk)
    const sc = SENJA({ hemi: 1.3 }); const D = desaTerakhir(sc); D.obor(.001); D.gate.userData.set(Math.PI / 2 * .9);
    const G1 = gerobak(sc, [.8, 0, RF + 14]); G1.rotation.y = Math.PI / 2; [-.3, .3].forEach(dx => karung(G1, [dx, 1, 0], .55)); const P = kerumunan(sc, 31, [-.6, 0, RF + 19], 3.4, 7, CA.concat(CB), 41);
    const J = gilang([1.9, 0, RF + 13]); J.rotation.y = Math.PI; sc.add(J); const cam = camera(44);
    const big = BIG(root, '+31 PENYINTAS', { top: 330, fontSize: '120px', color: '#C8F0A0' }); const tg = TAG(root, '🌾 beras dari gudang kota', { left: 300, top: 470 });
    return { scene: sc, cam, upd(t, dur) { const tb = at(s, 'penyintas', dur * .6) - .5; P.upd(t); J.pose(t, { walk: 1 }); const dz = -t * 1.2; G1.position.z = RF + 14 + dz; J.position.z = RF + 13 + dz;
      cam.position.set(4.5, 2.6, RF + 6 - t * .6); cam.lookAt(.4, 1.1, RF + 15 + dz); show(tg, seg(t, .2, .5)); pulse(big, seg(t, tb, tb + .3)) } };
  },
  E10_KADESZ(s, root) {   // senja kelam, jalan bukit: ribuan zombie berjalan ke kamera; paling depan Pak Kades zombie (peci, safari)
    const sc = SENJA({ sky: ['#4A3A6A', '#D9774A'], hemi: 1.05, fog: ['#9A6A6A', 40, 200] }); const D = desaTerakhir(sc); D.obor(.001);
    const K = kawanan(sc, 1400, [0, 0, RF + 70], 70, 40, [0, 0, -1.1], 15); const KZ = kadesZ([0, 0, RF + 44]); KZ.rotation.y = Math.PI; sc.add(KZ);
    const Zs = [-1.6, 1.7].map((x, i) => { const z = zombie([x, 0, RF + 46.5], i + 2); z.rotation.y = Math.PI; sc.add(z); return z }); const cam = camera(42);
    const t1 = BIG(root, 'RIBUAN ZOMBIE', { top: 330, fontSize: '110px', color: '#FFB4A8' }); const t2 = BIG(root, 'PAK KADES... JADI ZOMBIE?!', { top: 330, fontSize: '80px', color: '#C8F0A0' });
    const t3 = TAG(root, '🧢 masih pakai peci · masih minta dibukain', { left: 180, top: 470 });
    return { scene: sc, cam, upd(t, dur) { K.upd(t); const tr = at(s, 'ribuan', .6), tk = at(s, 'Kades', dur * .45), tm = at(s, 'minta', dur * .8);
      const wz = RF + 44 - t * 1.1; KZ.position.z = wz; KZ.pose(t * .55, { walk: .8, talk: t > tm - .4 }); zArms(KZ, t); Zs.forEach((z, i) => { z.position.z = RF + 46.5 - t * 1.1; z.shamble(t + i) });
      const q = ease(t, tk - 1, tk + .4); cam.position.set(...LERP3([6, 9, RF + 22], [.9, 1.9, wz - 4.6 + t * 0], q)); cam.lookAt(...LERP3([0, 1, RF + 60], [0, 1.6, wz], q));
      pulse(t1, seg(t, tr, tr + .3) * (1 - seg(t, tk - .5, tk - .2))); pulse(t2, seg(t, tk + .3, tk + .6) * (1 - seg(t, tm - .3, tm))); show(t3, seg(t, tm, tm + .3)) } };
  },
  E10_SIAP(s, root) {   // malam, dalam desa: persiapan (Bu Yati perban, Sinta peta parit api, warga isi jerami ke parit, Pak Kardi duduk di karung)
    const [sc, D] = NIGHT10(); const pp = SPOT.posko; const tb = [pp[0] - 3, 0, pp[2] - 4]; const tbl = group(sc, tb); tbl.add(mesh(G.box(2, .1, 1.2), '#9C7A46', [0, .9, 0])); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => tbl.add(mesh(G.box(.08, .9, .08), '#7A5E30', [x * .9, .45, z * .5])));
    const M = peta(sc, W(tb, [0, .97, 0])); const S = sinta(W(tb, [.2, 0, -1.1])); sc.add(S); const Y = yati(W(tb, [-1.8, 0, -.6])); Y.rotation.y = .5; sc.add(Y);
    const kk = [W(tb, [3.4, 0, -.4]), W(tb, [4.2, 0, .3]), W(tb, [3.8, .7, -.1])]; kk.forEach(p => karung(sc, p, .9)); const Kd = kardi(W(tb, [3.6, .55, 1.2])); Kd.rotation.y = -.4; sc.add(Kd);
    const L = new THREE.PointLight('#FFD9A0', 18, 12); L.position.set(...W(tb, [1, 3, 1.5])); sc.add(L); const cam = camera(44);
    const T = [TAG(root, '🩺 Bu Yati · siapin perban', { left: 280, top: 330 }), TAG(root, '🧠 Sinta · rencana PARIT API', { left: 270, top: 330 }), TAG(root, '🫡 Pak Kardi · "jaga" gudang beras', { left: 220, top: 330 })];
    return { scene: sc, cam, upd(t, dur) { D.obor(1); const tw = [at(s, 'Yati', 1), at(s, 'Sinta', dur * .4), at(s, 'Kardi', dur * .75)]; Y.pose(t, { hold: true }); S.pose(t, { point: t > tw[1], talk: t > tw[1] && t < tw[2] }); Kd.pose(t, { nod: true });
      const px = lerp(lerp(-1.8, .2, ease(t, tw[1] - .5, tw[1] + .2)), 3.6, ease(t, tw[2] - .5, tw[2] + .2)); cam.position.set(...W(tb, [px, 2.1, 5])); cam.lookAt(...W(tb, [px, .9, 0]));
      T.forEach((e, i) => show(e, seg(t, tw[i], tw[i] + .3) * (i < 2 ? 1 - seg(t, tw[i + 1] - .3, tw[i + 1]) : 1))) } };
  },
  E10_GEL1(s, root) {   // gerbang selatan: gelombang 1 nabrak pagar, panah api dari menara + gerbang, bambu runcing, zombie depan tumbang
    const [sc, D] = NIGHT10(); const g = group(sc, [0, 0, 0]); g.rotation.y = -Math.PI / 2; const H = serbu(g, 700, [RF + 22, 0, 0], 26, 60, -2.4, () => RF + 1.2, 51);
    const front = Array.from({ length: 8 }, (_, i) => { const z = zombie([-6 + i * 1.7, 0, RF + 2.2 + (i % 2) * .6], i); z.rotation.y = Math.PI; sc.add(z); return z });
    const Wd = [-4.5, -2, 2, 4.5].map((x, i) => { const w = warga([x, 0, RF - 1.6], i); tombak(w); sc.add(w); return w }); const A = Array.from({ length: 16 }, () => panahApi(sc)); const cam = camera(46);
    const big = BIG(root, 'GELOMBANG 1', { top: 330, fontSize: '120px', color: '#FFB4A8' }); const tm = BIG(root, 'TUMBANG!', { top: 330, fontSize: '140px', color: '#FFE0A0' });
    return { scene: sc, cam, upd(t, dur) { D.obor(1); const tn = at(s, 'nabrak', 1.2), ta = at(s, 'api', dur * .4), tt = at(s, 'tumbang', dur - 1); H.upd(t + 3);
      front.forEach((z, i) => { z.shamble(t + i); const f = seg(t, tt - 1.2 + i * .12, tt - .8 + i * .12); z.rotation.x = -f * 1.45; z.position.y = f * .1 });
      Wd.forEach((w, i) => { w.pose(t + i, { bounce: true }); w.userData.st.arms[1].rotation.x = -1.4 - Math.max(0, Math.sin(t * 5 + i)) * .4 * (t > tn) });
      A.forEach((a, i) => { const per = 1.1, u = ((t - ta - i * .07) % per + per) % per / per; a.visible = t > ta + i * .07; const sx = [-8, -2.6, 2.6, 8][i % 4]; ARROWAT(a, [sx, 5.5, RF - .5], [-12 + (i * 5.3) % 24, .2, RF + 3 + (i * 2.7) % 9], u, 4) });
      const p = ease(t, 0, dur); cam.position.set(lerp(-.3, -.2, p), lerp(9.5, 7.6, p), lerp(RF - 9, RF - 5, p)); cam.lookAt(0, .8, RF + 7);
      pulse(big, seg(t, tn, tn + .3) * (1 - seg(t, ta - .3, ta))); pulse(tm, seg(t, tt, tt + .3)) } };
  },
  E10_GEL2(s, root) {   // gelombang 2: gerbang selatan roboh, Pak Kades zombie masuk duluan dan jalan lurus ke balai desa (kebiasaan)
    const [sc, D] = NIGHT10(); const g = group(sc, [0, 0, 0]); g.rotation.y = -Math.PI / 2; const H = serbu(g, 900, [RF + 24, 0, 0], 30, 70, -2.4, z => Math.abs(z) < 3 ? RF - 3 : RF + 1.2, 53);
    const KZ = kadesZ([0, 0, RF + 1]); KZ.rotation.y = Math.PI; sc.add(KZ); const cam = camera(44);
    const big = BIG(root, 'PAGAR SELATAN ROBOH!', { top: 330, fontSize: '90px', color: '#FFB4A8' }); const tg = TAG(root, '🏛️ langsung ke balai desa · kebiasaan', { left: 210, top: 330 });
    return { scene: sc, cam, upd(t, dur) { D.obor(1); const tr = at(s, 'roboh', 1.5), tb = at(s, 'balai', dur * .7); D.gate.userData.set(Math.PI / 2 * 1.1 * E.out(seg(t, tr - .1, tr + .4))); H.upd(t + 2);
      const walk = Math.max(0, t - tr - .3); const kz = RF + 1 - walk * 1.6; KZ.position.z = Math.max(SPOT.balai[2] + 6, kz); KZ.pose(t * .55, { walk: .8 }); zArms(KZ, t);
      const q = ease(t, tb - 1.2, tb); cam.position.set(...LERP3([5, 4.5, RF - 9], [3.2, 2.4, KZ.position.z - 4.5], q)); cam.lookAt(...LERP3([0, 1.2, RF], [0, 1.5, KZ.position.z + 2], q));
      pulse(big, seg(t, tr, tr + .3) * (1 - seg(t, tb - .8, tb - .5))); show(tg, seg(t, tb, tb + .3)) } };
  },
  E10_API(s, root) {   // udara: Sinta teriak SEKARANG, parit dinyalakan, lingkaran api mengurung ribuan zombie di luar pagar
    const [sc, D] = NIGHT10(); parit(sc).set(1); const ring = cincinApi(sc, RF + 4, 44); const H = [kawanan(sc, 900, [0, 0, RF + 14], 100, 12, [0, 0, -.6]), kawanan(sc, 700, [RF + 14, 0, 0], 12, 100, [-.6, 0, 0], 7), kawanan(sc, 700, [-RF - 14, 0, 0], 12, 100, [.6, 0, 0], 8)];
    const cam = camera(48); const big = BIG(root, 'SEKARANG!', { top: 330, fontSize: '150px', color: '#FFE0A0' }); const tg = BIG(root, 'LINGKARAN API 🔥', { top: 330, fontSize: '100px', color: '#FFB347' });
    return { scene: sc, cam, upd(t, dur) { D.obor(1); const ts = at(s, 'Sekarang', .8), tl = at(s, 'dinyalain', dur * .35); H.forEach(h => h.upd(Math.min(t, tl + 1.5))); ring(seg(t, tl, tl + 3.5) * 1.3, t);
      const p = ease(t, 0, dur); cam.position.set(lerp(26, 8, p), lerp(66, 20, p), lerp(100, RF + 32, p)); cam.lookAt(0, 0, lerp(26, RF + 3, p));
      pulse(big, seg(t, ts, ts + .3) * (1 - seg(t, tl - .2, tl + .1))); pulse(tg, seg(t, tl + .4, tl + .7) * (1 - seg(t, dur - 1.6, dur - 1.2))) } };
  },
  E10_MENANG(s, root) {   // subuh: ladang zombie rebah berasap, warga bersorak di atas gerbang; 1.327 PENYINTAS SELAMAT
    const sc = SENJA({ sky: ['#7A86C0', '#FFC896'], hemi: 1.35 }); const D = desaTerakhir(sc); D.obor(.001); parit(sc).set(1); tumbang(sc, 1600, [0, 0, RF + 22], 110, 34);
    const W8 = Array.from({ length: 8 }, (_, i) => { const w = warga([-7 + i * 2, 0, RF - 1.8], i); sc.add(w); return w }); const J = gilang([0, 0, RF + 2.5]); J.rotation.y = Math.PI; sc.add(J); const cam = camera(44);
    const big = BIG(root, 'DESA TERAKHIR MENANG!', { top: 330, fontSize: '92px', color: '#C8F0A0' }); const sub = BIG(root, '1.327 PENYINTAS SELAMAT', { top: 560, fontSize: '62px', color: '#FFE0A0' });
    return { scene: sc, cam, upd(t, dur) { const ts = at(s, 'penyintas', dur * .45), tm = at(s, 'menang', dur - 1); W8.forEach((w, i) => w.pose(t + i, { cheer: t > ts - .5, bounce: t > ts - .5 })); J.pose(t, { cheer: t > tm - .3 });
      const p = ease(t, 0, dur); cam.position.set(lerp(-10, -4, p), lerp(14, 6, p), lerp(RF + 34, RF + 12, p)); cam.lookAt(0, 1.2, RF);
      pulse(sub, seg(t, ts, ts + .3)); pulse(big, seg(t, tm, tm + .3)) } };
  },
  E10_TAMAT(s, root) {   // pagi di balai: TAMAT SEASON 1, radio bunyi "masih ada yang hidup di kota", A/B Season 2, follow
    const sc = SIANG({ hemi: 1.3 }); const D = desaTerakhir(sc); D.obor(.001); const bp = SPOT.balai; const tb = [bp[0] + 2.5, 0, bp[2] + 8]; const tbl = group(sc, tb); tbl.add(mesh(G.box(1.6, .1, 1), '#9C7A46', [0, .9, 0])); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => tbl.add(mesh(G.box(.08, .9, .08), '#7A5E30', [x * .7, .45, z * .4])));
    const R = radio(sc, W(tb, [0, .95, 0]), 1.6); const P = [gilang(W(tb, [-1.4, 0, -.6])), sinta(W(tb, [1.2, 0, -.8])), yati(W(tb, [-2.5, 0, .4])), kardi(W(tb, [2.4, 0, .5]))]; P.forEach((p, i) => { p.rotation.y = [.5, -.5, .9, -.9][i]; sc.add(p) }); const cam = camera(42);
    const fin = BIG(root, 'TAMAT · SEASON 1', { top: 330, fontSize: '110px', color: '#FFE0A0' }); const q = X.ab({ left: 70, top: 300, width: 940, fontFamily: FONT, fontWeight: 800, fontSize: '54px', color: '#BFF0B0', textAlign: 'center', background: 'rgba(14,20,14,.88)', borderRadius: '16px', padding: '18px 24px', border: '3px solid #7FD07A', opacity: 0 }, root, '📻 "...masih ada yang hidup<br>di kota..."');
    const ab = X.ab({ left: 60, top: 300, width: 960, display: 'flex', gap: '24px', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, opacity: 0 }, root, cardAB('A', '🏙️ BERANGKAT KE KOTA', '#9AD07A') + cardAB('B', '🏡 BANGUN DESA DULU', '#FFB4A8'));
    const fol = BIG(root, 'FOLLOW · SEASON 2 SEGERA', { top: 640, fontSize: '60px', color: AMBER });
    return { scene: sc, cam, upd(t, dur) { const tr = at(s, 'radio', dur * .3), tc = at(s, 'Komen', dur * .6), tf = at(s, 'Follow', dur - 2); R.children[2].material.emissiveIntensity = t > tr ? 1 + Math.sin(t * 18) * .8 : .3;
      P.forEach((p, i) => p.pose(t + i, { look: t > tr ? [.6, -.6, .8, -.8][i] : 0, talk: i === 0 && t < tr })); const p = ease(t, 0, dur); cam.position.set(...W(tb, [lerp(.6, .2, p), lerp(3.2, 2.5, p), lerp(7, 5.4, p)])); cam.lookAt(...W(tb, [0, 1.1, 0]));
      pulse(fin, seg(t, .2, .5) * (1 - seg(t, tr - .4, tr - .1))); show(q, seg(t, tr + .2, tr + .5) * (1 - seg(t, tc - .3, tc))); show(ab, seg(t, tc, tc + .4)); pulse(fol, seg(t, tf, tf + .3)) } };
  },
};

// ekspor helper untuk film Season 1 (episodes/balai/_s1/film.js)
export { W, M4, Q, V3, S3, COL, LERP3, CA, CB, SK, kerumunan, parit, tangan, busur, panah, ZC, ZS, ARROWAT, kawanan, ransel, GELAP, obor, radio, peta, panahApi, JEBOL, WAR, api, serbu, tombak, spanduk, puing, jeramiTumpuk, sendiri, baliho, DAWN, cardAB, kadesZ, zArms, tumbang, cincinApi, NIGHT10 };
