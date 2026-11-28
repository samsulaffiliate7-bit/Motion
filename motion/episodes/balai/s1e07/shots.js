// Shot Desa Terakhir S1 Arc 2 PART 1/5 "Radio" (lihat STORYBOARD.md). Helper disalin dari Ep 2-6.
import { THREE, lerp, seg, E, mesh, G, group, camera, grade } from '../../../engine/w3d/kit.js';
import { X, at, canvasPlane } from '../../../engine/w3d/desa3d.js';
import { SIANG, SENJA, MALAM, gilang, yati, kardi, sinta, warga, zombie, desaTerakhir, menara, SPOT, RF, karung, ikatBambu, bambu, BIG, TAG, show, pulse, ease, FONT, BONE, AMBER, RUST, MOSS } from '../_s1/dunia.js';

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

export const SHOTS = {
  P1_HOOK(s, root) {   // POV mata kamu di balik gerbang gelap: gerbang pelan terbuka, ratusan zombie di luar. JAM 2 PAGI
    const [sc, D] = GELAP(); const K = kawanan(sc, 700, [0, 0, RF + 40], 46, 26, [0, 0, -.35]); const cam = camera(48);
    const lab = LABEL2(root, 'PART 1/5 · MALAM PENYERBUAN'); const big = BIG(root, 'JAM 2 PAGI', { top: 330, fontSize: '130px' }); big.style.opacity = lab.style.opacity = 1;
    const sub = BIG(root, 'kamu disuruh keluar gerbang', { top: 500, fontSize: '50px', color: '#FFD0A0' });
    return { scene: sc, cam, upd(t, dur) { K.upd(t); const tk = at(s, 'keluar', dur * .75); D.gate.userData.set(Math.PI / 2 * .9 * E.inout(seg(t, tk - .3, dur)));
      const bob = Math.sin(t * 2.2) * .02; cam.position.set(.2, 1.62 + bob, RF - 4.5 + t * .25); cam.lookAt(0, 1.4, RF + 12);
      const off = 1 - seg(t, dur - .35, dur); big.style.opacity = off; lab.style.opacity = off; show(sub, seg(t, tk, tk + .3) * off) } };
  },
  P1_PANAH(s, root) {   // atas menara: pemanah menyalakan panah api, hujan panah melengkung ke kerumunan zombie
    const [sc] = GELAP({ hemi: 1.3 }); const K = kawanan(sc, 700, [0, 0, RF + 22], 40, 14, [0, 0, -.3]);
    const P = [-3.7, 3.7].map((x, i) => { const w = warga([x, 3.4, RF + .3], i + 2, { body: '#6E7E4A' }); busur(w); sc.add(w); return w });
    const A = Array.from({ length: 14 }, () => panahApi(sc)); const cam = camera(44);
    const l = LABEL(root, '🔥 PILIHAN WARGA', 'hujan panah api + 1 orang lari ambil ransel', 300);
    return { scene: sc, cam, upd(t, dur) { K.upd(t); P.forEach(w => { w.pose(t); w.userData.st.arms.forEach(a => a.rotation.x = -1.7) }); const th = at(s, 'hujan', 1);
      A.forEach((a, i) => { const per = 1.4, u = ((t - th - i * .1) % per + per) % per / per; a.visible = t > th + i * .1; const sx = i % 2 ? 3.7 : -3.7, p0 = [sx, 5, RF + .4], p1 = [-12 + (i * 7.3) % 24, .2, RF + 14 + (i * 3.1) % 10]; ARROWAT(a, p0, p1, u, 6) });
      const p = ease(t, 0, dur); cam.position.set(lerp(-10, -8.5, p), lerp(9.5, 8.5, p), lerp(RF - 7, RF - 5.5, p)); cam.lookAt(0, 2, RF + 14); show(l, seg(t, .3, .7)) } };
  },
  P1_LARI(s, root) {   // POV kamu lari keluar: panah api di atas, ransel di depan, zombie mendekat; balik badan, gerbang dibanting
    const [sc, D] = GELAP(); const K = kawanan(sc, 500, [0, 0, RF + 20], 30, 10, [0, 0, -.9]); const rp = [.8, 0, RF + 6.4]; const B = ransel(sc, rp);
    const Zs = [0, 1, 2].map(i => { const z = zombie([-1.2 + i * 1.4, 0, RF + 11 + i * .6], i); z.rotation.y = Math.PI; sc.add(z); return z });
    const A = Array.from({ length: 8 }, () => panahApi(sc)); const cam = camera(50);
    const m3 = BIG(root, '3 METER!', { top: 330, fontSize: '120px', color: '#FFB4A8' }); const brak = BIG(root, 'BRAK!', { top: 330, fontSize: '150px', color: '#FFE0A0' });
    return { scene: sc, cam, upd(t, dur) { K.upd(t); const t3 = at(s, 'tiga', dur * .55), tb = at(s, 'dibanting', dur - .8); A.forEach((a, i) => { const per = 1.1, u = ((t - i * .14) % per + per) % per / per; ARROWAT(a, [i % 2 ? 3.7 : -3.7, 5, RF], [-4 + i, .2, RF + 13 + i * .5], u, 5) });
      Zs.forEach((z, i) => { z.position.z = RF + 11 + i * .6 - t * 1.1; z.shamble(t + i) });
      const go = seg(t, 0, t3 - .6), back = seg(t, t3 - .2, tb); const z0 = RF - .5, z1 = rp[2] - .6; const bob = Math.sin(t * 11) * .06;
      if (back <= 0) { cam.position.set(lerp(.2, .7, go), 1.55 + bob - seg(t, t3 - 1, t3 - .6) * .6, lerp(z0, z1, go)); cam.lookAt(lerp(.4, rp[0], go), lerp(1.2, .1, seg(t, t3 - 1.2, t3 - .6)), z1 + 6); B.visible = true }
      else { B.visible = false; const yaw = E.inout(seg(t, t3 - .2, t3 + .3)); const zz = lerp(z1, RF - 3, E.in(back)); cam.position.set(.6, 1.55 + bob, zz); cam.lookAt(.6 + Math.sin(yaw * Math.PI) * 3, 1.3, zz + Math.cos(yaw * Math.PI) * 6) }
      D.gate.userData.set(Math.PI / 2 * .9 * (1 - E.in(seg(t, tb - .4, tb)))); pulse(m3, seg(t, t3, t3 + .25) * (1 - seg(t, tb - .5, tb - .2))); pulse(brak, seg(t, tb, tb + .25)) } };
  },
  P1_RANSEL(s, root) {   // meja posko, lampu minyak: ransel dibuka -> peta desa dicoret merah + radio
    const [sc, D] = GELAP({ hemi: 1.45 }); const pp = SPOT.posko; const tb = [pp[0] - 3, 0, pp[2] - 4]; const tbl = group(sc, tb); tbl.add(mesh(G.box(2, .1, 1.2), '#9C7A46', [0, .9, 0])); [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => tbl.add(mesh(G.box(.08, .9, .08), '#7A5E30', [x * .9, .45, z * .5])));
    const B = ransel(sc, W(tb, [-.6, .95, 0])); const M = peta(sc, W(tb, [.2, .97, .05])); const R = radio(sc, W(tb, [.75, .95, -.15]), 1.2);
    const J = gilang(W(tb, [-.4, 0, -1.3])); J.rotation.y = .2; const Y = yati(W(tb, [.9, 0, -1.2])); Y.rotation.y = -.3; sc.add(J); sc.add(Y); const lamp = new THREE.PointLight('#FFD9A0', 12, 8); lamp.position.set(...W(tb, [0, 2.4, .6])); sc.add(lamp); const cam = camera(44);
    const t1 = TAG(root, '🗺️ peta desa kita · dicoret merah', { left: 170 }); const t2 = TAG(root, '📻 radio', { left: 420, top: 420 });
    return { scene: sc, cam, upd(t, dur) { J.pose(t, { look: .2 }); Y.pose(t); const tp = at(s, 'peta', 1), tr = at(s, 'radio', dur * .7); M.visible = t > tp - .3; R.visible = t > tr - .3;
      const p = ease(t, 0, tr); const q = ease(t, tr - .2, tr + .6); cam.position.set(...LERP3(LERP3(W(tb, [0, 2.6, 1.8]), W(tb, [.1, 2.1, 1.2]), p), W(tb, [.9, 1.5, .8]), q)); cam.lookAt(...LERP3(W(tb, [.1, .95, 0]), W(tb, [.75, 1.1, -.15]), q));
      show(t1, seg(t, tp, tp + .3) * (1 - seg(t, tr - .3, tr))); show(t2, seg(t, tr, tr + .3)) } };
  },
  P1_RADIO(s, root) {   // radio berkedip bunyi: kutipan suara misterius; Pak Kardi merebut radio: "ini siapa ya?"
    const [sc] = GELAP({ hemi: 1.45 }); const pp = SPOT.posko; const tb = [pp[0] - 3, 0, pp[2] - 4]; const tbl = group(sc, tb); tbl.add(mesh(G.box(2, .1, 1.2), '#9C7A46', [0, .9, 0]));
    const R = radio(sc, W(tb, [.4, .95, 0]), 1.3); const K = kardi(W(tb, [1.5, 0, .3])); K.rotation.y = -1.6; sc.add(K); const J = gilang(W(tb, [-.9, 0, -.9])); J.rotation.y = .6; sc.add(J);
    const lamp = new THREE.PointLight('#FFD9A0', 12, 8); lamp.position.set(...W(tb, [0, 2.4, .6])); sc.add(lamp); const cam = camera(44);
    const q = X.ab({ left: 70, top: 300, width: 940, fontFamily: FONT, fontWeight: 800, fontSize: '56px', color: '#BFF0B0', textAlign: 'center', background: 'rgba(14,20,14,.88)', borderRadius: '16px', padding: '18px 24px', border: '3px solid #7FD07A', opacity: 0 }, root, '📻 "Desa Terakhir...<br>kami tahu kalian di situ."');
    const k = X.ab({ left: 120, top: 300, width: 840, fontFamily: FONT, fontWeight: 800, fontSize: '64px', color: '#1E2A1C', textAlign: 'center', background: '#FBF7EC', borderRadius: '16px', padding: '16px 24px', boxShadow: '0 14px 30px #0008', opacity: 0 }, root, '🫡 "Halo... ini siapa ya?"');
    return { scene: sc, cam, upd(t, dur) { const tk = at(s, 'Pak', dur * .55); const st = K.userData.st; J.pose(t, { shake: t > tk + .6 }); K.pose(t, { talk: t > tk });
      if (t > tk) { st.arms[1].rotation.x = -2.2; st.arms[1].userData.elbow.rotation.x = -1.4; R.position.set(...LERP3(W(tb, [.4, .95, 0]), W(tb, [1.3, 1.55, .5]), ease(t, tk, tk + .5))) } R.children[2].material.emissiveIntensity = t < tk ? 1 + Math.sin(t * 20) * .8 : 1;
      const z = ease(t, tk - .3, tk + .5); cam.position.set(...LERP3(W(tb, [.4, 1.6, 1.4]), W(tb, [-.2, 1.9, 2.8]), z)); cam.lookAt(...LERP3(W(tb, [.4, 1.1, 0]), W(tb, [1.2, 1.4, .3]), z));
      show(q, seg(t, .3, .6) * (1 - seg(t, tk - .3, tk))); show(k, seg(t, tk + .4, tk + .7)) } };
  },
  P1_AJAK(s, root) {   // POV: tanganmu memegang radio di menara; A/B besar; ajakan tag teman; loop ke "jam dua pagi"
    const [sc] = GELAP(); const K = kawanan(sc, 700, [0, 0, RF + 30], 46, 20, [0, 0, -.25]); const cam = camera(46); sc.add(cam);
    const R = radio(cam, [.26, -.34, -.8], 1.3); R.rotation.set(.2, -.3, .1);
    const card = (k, t, c) => `<div style="background:rgba(30,42,28,.95);border-radius:16px;padding:14px 18px 18px;border-bottom:9px solid ${c};width:440px;box-shadow:0 14px 30px #0008"><div style="font-size:92px;font-weight:800;color:${c};line-height:1">${k}</div><div style="font-size:40px;font-weight:800;color:${BONE};line-height:1.1">${t}</div></div>`;
    const ab = X.ab({ left: 60, top: 300, width: 960, display: 'flex', gap: '24px', justifyContent: 'center', textAlign: 'center', fontFamily: FONT, opacity: 0 }, root, card('A', '📻 JAWAB RADIONYA', '#9AD07A') + card('B', '🔇 MATIIN RADIONYA', '#FFB4A8'));
    const tag = BIG(root, 'tag temen lo yang<br>pasti langsung jawab 👇', { top: 640, fontSize: '60px', color: AMBER, lineHeight: '1.05' });
    return { scene: sc, cam, upd(t, dur) { K.upd(t); const ta = at(s, 'A,', dur * .3), tt = at(s, 'Tag', dur * .7); R.children[2].material.emissiveIntensity = 1 + Math.sin(t * 9) * .7;
      cam.position.set(1.6 + Math.sin(t * .8) * .04, 5.8, RF - 1); cam.lookAt(lerp(1, .4, ease(t, 0, dur)), .8, RF + 14); show(ab, seg(t, ta, ta + .4)); pulse(tag, seg(t, tt, tt + .3)) } };
  },
};
