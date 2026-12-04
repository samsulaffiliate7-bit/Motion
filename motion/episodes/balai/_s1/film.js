// Shot khusus FILM Season 1 (16:9, 1920x1080): kartu bab, putusan warga, judul, Agenda 9 (kota mati, gudang, minimarket, atap), notulen, kredit, pasca-kredit.
// Nama shot diawali F_ supaya player tidak menengahkan lapisan teksnya (khusus shot lama vertikal). Konsep: docs/konsep/S1-FILM-BALAI.md.
import { THREE, lerp, seg, E, mesh, G, group, camera, grade } from '../../../engine/w3d/kit.js';
import { X, at, canvasPlane } from '../../../engine/w3d/desa3d.js';
import { SIANG, SENJA, MALAM, gilang, yati, kardi, sinta, warga, zombie, kades, motorDinas, gerobak, desaTerakhir, SPOT, RF, karung, bambu, BIG, TAG, show, pulse, ease, FONT, BONE, AMBER, RUST, MOSS } from './dunia.js';
import { W as WW, M4, Q, V3, S3, COL, LERP3, CA, CB, kerumunan, parit, tangan, ZC, ZS, kawanan, GELAP, obor, radio, peta, WAR, api, tumbang, kadesZ, zArms, cincinApi, DAWN } from '../s1e10/shots.js';

const SW = 1920, SH = 1080;
const T = (root, html, css = {}) => X.ab(Object.assign({ left: 0, top: 0, width: SW, textAlign: 'center', fontFamily: FONT, opacity: 0 }, css), root, html);
const BIGW = (root, txt, css = {}) => T(root, txt, Object.assign({ top: 380, fontSize: '120px', fontWeight: 800, color: BONE, textShadow: '0 6px 0 #5A1E1E, 0 14px 30px #000a', letterSpacing: '2px', lineHeight: '1.05' }, css));
const TAGW = (root, html, css = {}) => X.ab(Object.assign({ left: 0, top: 150, width: SW, textAlign: 'center', opacity: 0 }, css), root,
  `<span style="display:inline-block;background:rgba(30,42,28,.92);color:${BONE};font-family:${FONT};font-weight:700;font-size:40px;padding:12px 30px;border-radius:12px;border-left:10px solid ${AMBER};box-shadow:0 10px 24px #0008">${html}</span>`);
const v = s => s.data || {};
const ORBIT = (cam, a, h, d, tg = [0, 0, 0]) => { cam.position.set(tg[0] + Math.sin(a) * d, tg[1] + h, tg[2] + Math.cos(a) * d); cam.lookAt(...tg) };
const langit = w => w === 'siang' ? SIANG({ hemi: 1.3 }) : w === 'senja' ? SENJA({ hemi: 1.3 }) : MALAM({ sky: ['#121C48', '#3E3C78'], hemi: 1.35, fog: ['#2E3870', 60, 260] });

// ---- kota mati (Agenda 9) ----
const RUKO = ['#D9C9A3', '#C8B48E', '#B9C2C8', '#D6B4A0', '#C9CFB4', '#E0D2B8'];
function mobil(parent, p, ry = 0, c = '#7A8794', i = 0) { const g = group(parent, p); g.rotation.y = ry; g.add(mesh(G.box(1.9, .7, 4.2), c, [0, .65, 0])); g.add(mesh(G.box(1.7, .6, 2.2), c, [0, 1.25, -.2]));
  g.add(mesh(G.box(1.72, .45, 2), '#2A3440', [0, 1.28, -.2], { cast: false })); [[-1, 1.3], [1, 1.3], [-1, -1.3], [1, -1.3]].forEach(([x, z]) => g.add(mesh(G.cyl(.36, .36, .3, 12), '#1A1A1A', [x * .95, .36, z], { rot: [0, 0, Math.PI / 2] })));
  if (i % 3 === 0) g.rotation.z = .04; return g }
function kota(sc, o = {}) {
  sc.add(mesh(G.box(400, .02, 400), '#8E9A7A', [0, -.03, 0], { cast: false })); sc.add(mesh(G.box(14, .03, 300), '#55585E', [0, 0, 0], { cast: false }));
  for (let z = -140; z < 140; z += 6) sc.add(mesh(G.box(.3, .04, 2.6), '#E8E2CC', [0, .03, z], { cast: false }));
  [-1, 1].forEach(sd => { sc.add(mesh(G.box(4, .2, 300), '#A9A49A', [sd * 9, .1, 0], { cast: false }));
    for (let i = 0; i < 46; i++) { const z = -135 + i * 6, h = 6 + (i * 37 % 5) * 1.6, c = RUKO[(i + (sd > 0 ? 2 : 0)) % 6]; const b = group(sc, [sd * 15, 0, z]);
      b.add(mesh(G.box(9, h, 5.7), c, [0, h / 2, 0])); b.add(mesh(G.box(.2, 2.6, 4.6), '#3A3E44', [-sd * 4.5, 1.4, 0], { cast: false })); b.add(mesh(G.box(.3, .9, 5.2), ['#B5452B', '#3E86B0', '#E8B94A', '#6E9A5C'][i % 4], [-sd * 4.6, 3.4, 0], { cast: false }));
      for (let f = 1; f < h / 3.2 - .5; f++) [-1.4, 1.4].forEach(dz => b.add(mesh(G.box(.15, 1.1, 1.3), (i + f) % 5 ? '#4A5A66' : '#FFD98A', [-sd * 4.52, 2 + f * 3, dz], { cast: false }))) } });
  const cars = []; for (let i = 0; i < 22; i++) { const z = -120 + i * 11 + (i * 7 % 5), x = (i % 2 ? 1 : -1) * (1.5 + (i * 13 % 4)); cars.push(mobil(sc, [x, 0, z], (i * 1.7) % 1.2 - .6, ['#7A8794', '#B5452B', '#E9E4D8', '#3E5E86', '#2A2A2A', '#8A9A5A'][i % 6], i)) }
  for (let i = 0; i < 14; i++) { const z = -130 + i * 20; [-1, 1].forEach(sd => { bambu(sc, [sd * 7.4, 0, z], 6, .08, '#5A5E64'); sc.add(mesh(G.box(1.2, .12, .3), '#5A5E64', [sd * 6.9, 6, z], { cast: false })) }) }
  return { cars };
}
function gudang(sc, p) { const g = group(sc, p); g.add(mesh(G.box(22, 9, 16), '#B9BDB4', [0, 4.5, 0])); const r = mesh(G.box(23, .6, 17), '#7A6A5A', [0, 9.3, 0]); g.add(r);
  const pintu = mesh(G.box(8, 6.5, .2), '#8A8F86', [0, 3.25, 8.05]); g.add(pintu); for (let i = 0; i < 12; i++) g.add(mesh(G.box(8, .06, .25), '#6A6F66', [0, .4 + i * .52, 8.12], { cast: false }));
  const papan = canvasPlane(10, 1.6, (x, w, h) => { x.fillStyle = '#1E2A1C'; x.fillRect(0, 0, w, h); x.fillStyle = '#F2B33D'; x.font = `800 ${h * .55}px Poppins`; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('GUDANG BERAS KOTA', w / 2, h / 2) }, 900);
  papan.position.set(0, 7.6, 8.2); g.add(papan); return { g, pintu } }
function minimarket(sc, p) { const g = group(sc, p); g.add(mesh(G.box(12, .1, 10), '#D8D4C8', [0, .05, 0], { cast: false }));
  [[-6, 0, .2, 10], [6, 0, .2, 10]].forEach(([x, , w, d]) => g.add(mesh(G.box(w, 4, d), '#E9E4D8', [x, 2, 0]))); g.add(mesh(G.box(12, 4, .2), '#E9E4D8', [0, 2, -5])); g.add(mesh(G.box(12, .2, 10), '#C9C4B8', [0, 4.1, 0]));
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { const sx = -3.5 + r * 3.5, sz = -2.2 + k * 3; g.add(mesh(G.box(2.6, 1.8, .7), '#B9C2C8', [sx, .9, sz])); for (let i = 0; i < 9; i++) g.add(mesh(G.box(.22, .3, .2), ['#B5452B', '#E8B94A', '#3E86B0', '#6E9A5C'][(i + r) % 4], [sx - 1.1 + i * .27, (i % 3) * .55 + .45, sz + .4], { cast: false })) }
  return g }

export const SHOTS = {
  F_JUDUL(s, root) {   // judul film di atas desa dari udara (senja)
    const sc = SENJA({ hemi: 1.3 }); const D = desaTerakhir(sc); D.obor(.001); const cam = camera(40);
    const t1 = BIGW(root, '12 MALAM BERTAHAN', { top: 330, fontSize: '128px' }); const t2 = BIGW(root, 'DI DESA TERAKHIR', { top: 480, fontSize: '96px', color: AMBER }); const t3 = T(root, 'S E A S O N &nbsp; 1', { top: 640, fontSize: '40px', fontWeight: 700, color: BONE, letterSpacing: '10px' });
    return { scene: sc, cam, upd(t, dur) { ORBIT(cam, .3 + t * .03, 70 - t * 2, 120, [0, 0, 0]); const o = 1 - seg(t, dur - .6, dur); show(t1, seg(t, .3, 1) * o); show(t2, seg(t, .8, 1.5) * o); show(t3, seg(t, 1.4, 2) * o) } };
  },
  F_BAB(s, root) {   // kartu bab "AGENDA RAPAT DARURAT No. N" di atas desa (waktu = siang/senja/malam)
    const d = v(s); const sc = langit(d.waktu); const D = desaTerakhir(sc); D.obor(d.waktu === 'malam' ? 1 : .001); const cam = camera(40);
    const k = T(root, `<span style="background:${RUST};color:${BONE};font-size:34px;font-weight:800;letter-spacing:8px;padding:12px 30px;border-radius:10px">AGENDA RAPAT DARURAT No. ${d.no}</span>`, { top: 330 });
    const j = BIGW(root, d.judul, { top: 430, fontSize: '112px' }); const w = T(root, d.ket || '', { top: 590, fontSize: '42px', fontWeight: 700, color: AMBER });
    return { scene: sc, cam, upd(t, dur) { ORBIT(cam, (d.no || 1) * .7 + t * .05, 55 - t * 1.5, 95, [0, 0, 0]); show(k, seg(t, .2, .6)); show(j, seg(t, .5, 1)); show(w, seg(t, .9, 1.4)) } };
  },
  F_PUTUSAN(s, root) {   // cap "DISETUJUI WARGA" + hasil voting asli, di atas balai desa
    const d = v(s); const sc = langit(d.waktu); const D = desaTerakhir(sc); D.obor(d.waktu === 'malam' ? 1 : .001); const cam = camera(40);
    const cap = T(root, `<div style="display:inline-block;transform:rotate(-6deg);border:10px solid #C8372D;color:#C8372D;background:rgba(243,233,210,.93);padding:20px 50px;border-radius:14px;box-shadow:0 14px 30px #0009">
      <div style="font-size:84px;font-weight:800;letter-spacing:6px;line-height:1">DISETUJUI WARGA</div><div style="font-size:44px;font-weight:700;color:#5A1E1E;margin-top:10px">${d.pilihan}</div><div style="font-size:36px;font-weight:700;color:#1E2A1C;margin-top:6px">${d.suara}</div></div>`, { top: 300 });
    return { scene: sc, cam, upd(t, dur) { ORBIT(cam, 2 + t * .04, 22, 40, SPOT.balai); const p = seg(t, .4, .7); cap.style.opacity = p; cap.style.transform = `scale(${lerp(1.8, 1, E.out(p))})` } };
  },
  // ---- AGENDA 9: misi gudang kota + semalam di minimarket ----
  F9_JALAN(s, root) {   // sore: motor dinas + gerobak masuk kota mati, mobil terbengkalai
    const sc = SENJA({ sky: ['#7A6A8A', '#E8A070'], hemi: 1.2, fog: ['#C8A090', 40, 220] }); kota(sc); const mg = group(sc, [-2.5, 0, 60]); mg.rotation.y = Math.PI; motorDinas(mg, [0, 0, 0]);
    const J = gilang([0, 0, 0]); mg.add(J); J.position.set(.1, .55, 0); J.rotation.y = Math.PI / 2; const S = sinta([0, 0, 0]); mg.add(S); S.position.set(-.6, .55, 0); S.rotation.y = Math.PI / 2; S.scale.setScalar(.85);
    const Gr = gerobak(sc, [-2.5, 0, 63]); Gr.rotation.y = Math.PI / 2; const K = kardi([-2.5, 0, 64.6]); K.rotation.y = Math.PI; sc.add(K); const cam = camera(42);
    const tg = TAGW(root, '🏙️ kota sebelah · sudah mati sejak hari pertama');
    return { scene: sc, cam, upd(t, dur) { const z = 60 - t * 2.2; mg.position.z = z; Gr.position.z = z + 3; K.position.z = z + 4.6; K.pose(t, { walk: 1 }); J.pose(t, {}); S.pose(t, {});
      const p = ease(t, 0, dur); cam.position.set(lerp(8, 5, p), lerp(6, 3.2, p), z - lerp(14, 9, p)); cam.lookAt(-2, 1.4, z + 2); show(tg, seg(t, .5, 1) * (1 - seg(t, dur - .8, dur - .4))) } };
  },
  F9_GUDANG(s, root) {   // menyelinap ke gudang: zombie diam berdiri di parkiran, tiga orang mengendap
    const sc = SENJA({ sky: ['#5A4A7A', '#C88070'], hemi: 1.1, fog: ['#9A7A8A', 30, 180] }); kota(sc); const Gd = gudang(sc, [-24, 0, -10]); Gd.g.rotation.y = Math.PI / 2;
    const Zs = Array.from({ length: 9 }, (_, i) => { const z = zombie([-6 - (i % 3) * 2.2, 0, -16 + i * 1.9], i); z.rotation.y = (i * 1.3) % 6; sc.add(z); return z });
    const P = [gilang([3, 0, 2]), sinta([4, 0, 3.2]), kardi([2, 0, 3.6])]; P.forEach(p => { p.rotation.y = -1.9; sc.add(p) }); const cam = camera(42);
    const tg = TAGW(root, '🤫 jangan bersuara sedikit pun');
    return { scene: sc, cam, upd(t, dur) { Zs.forEach((z, i) => z.shamble(t * .3 + i, .15)); const w = Math.min(t, dur) * .9; P.forEach((p, i) => { p.position.x = [3, 4, 2][i] - w; p.pose(t + i, { walk: .5 }); p.position.y = -.15 });
      const p = ease(t, 0, dur); cam.position.set(lerp(12, 8, p), lerp(4, 2.6, p), lerp(12, 9, p)); cam.lookAt(lerp(0, -6, p), 1.2, -2); show(tg, seg(t, 1, 1.4) * (1 - seg(t, dur - .8, dur - .4))) } };
  },
  F9_KALENG(s, root) {   // Pak Kardi menyenggol kaleng: KLONTANG -> semua zombie menoleh
    const sc = SENJA({ sky: ['#4A3A6A', '#B87060'], hemi: 1.05, fog: ['#8A6A7A', 30, 160] }); kota(sc); const mm = minimarket(sc, [-16, 0, 12]); mm.rotation.y = Math.PI / 2;
    const K = kardi([0, 0, 0]); K.rotation.y = -1.2; sc.add(K); const kal = mesh(G.cyl(.12, .12, .3, 10), '#C8C8C8', [.6, .9, .2]); sc.add(kal);
    const Zs = Array.from({ length: 12 }, (_, i) => { const z = zombie([4 + (i % 4) * 2.2, 0, -10 + Math.floor(i / 4) * 3], i); z.rotation.y = -.8; sc.add(z); return z }); const cam = camera(40);
    const kl = BIGW(root, 'KLONTANG!', { top: 330, fontSize: '150px', color: '#FFE0A0' }); const lr = BIGW(root, 'LARI!', { top: 330, fontSize: '170px', color: '#FFB4A8' });
    return { scene: sc, cam, upd(t, dur) { const tk = at(s, 'kaleng', dur * .35), tl = at(s, 'lari', dur * .75); const f = seg(t, tk, tk + .5); kal.position.set(.6 + f * .5, lerp(.9, .15, E.in(f)), .2 + f * .3); kal.rotation.z = f * 6;
      K.pose(t, { walk: t > tl ? 1.6 : 0 }); if (t > tl) { K.rotation.y = 1.9; K.position.x = -(t - tl) * 3.5 } Zs.forEach((z, i) => { z.shamble(t + i, t > tk + .4 ? 1 : .1); z.rotation.y = t > tk + .3 ? lerp(-.8, -2.1, seg(t, tk + .3, tk + .8)) : -.8; if (t > tk + .8) z.position.x = 4 + (i % 4) * 2.2 - (t - tk - .8) * 1.4 });
      const q = ease(t, tl - .5, tl + .5); cam.position.set(...LERP3([-2.5, 1.8, 4], [-9, 4, 9], q)); cam.lookAt(...LERP3([.5, 1, -1], [0, 1, -3], q)); pulse(kl, seg(t, tk + .1, tk + .4) * (1 - seg(t, tl - .4, tl - .1))); pulse(lr, seg(t, tl, tl + .3)) } };
  },
  F9_MINI(s, root) {   // malam di dalam minimarket: 31 penyintas bersembunyi, lilin, zombie menggaruk kaca
    const sc = MALAM({ sky: ['#0C1230', '#20244A'], hemi: .9, fog: ['#1A1E3A', 20, 90] }); const g = minimarket(sc, [0, 0, 0]); const P = kerumunan(sc, 31, [0, 0, 2.6], 9, 2.6, CA.concat(CB), 61);
    const tim = [gilang([-1.2, 0, -3.4]), sinta([0, 0, -3.6]), kardi([1.4, 0, -3.3])]; tim.forEach(p => sc.add(p)); const L = new THREE.PointLight('#FFC870', 10, 9); L.position.set(0, 1.4, -1.5); sc.add(L);
    sc.add(mesh(G.cyl(.06, .06, .3, 8), '#F3E9D2', [0, .95, -1.5])); const fl = mesh(G.sph(.07, 8, 6), '#FFB347', [0, 1.15, -1.5], { cast: false, mat: { emissive: '#FF9A30', emissiveIntensity: 2.4 } }); sc.add(fl);
    const Zs = Array.from({ length: 6 }, (_, i) => { const z = zombie([-4 + i * 1.6, 0, 6.6], i); z.rotation.y = Math.PI; sc.add(z); return z }); const cam = camera(44);
    const tg = TAGW(root, '🕯️ 31 penyintas · satu lilin · satu malam'); const tg2 = TAGW(root, '🫡 Pak Kardi: "saya jaga pintu"... tidur duluan');
    return { scene: sc, cam, upd(t, dur) { P.upd(t * .2); L.intensity = 9 + Math.sin(t * 11) * 1.2; Zs.forEach((z, i) => { z.shamble(t * .5 + i, .2); zArms(z, t) }); tim.forEach((p, i) => p.pose(t + i, { nod: i === 2 && t > dur * .6 }));
      const tk = at(s, 'Kardi', dur * .6); const p = ease(t, 0, dur); cam.position.set(lerp(-3.5, 3, p), 2.5, -4.4); cam.lookAt(lerp(-1, 1, p), 1, 3); show(tg, seg(t, .5, 1) * (1 - seg(t, tk - .4, tk - .1))); show(tg2, seg(t, tk, tk + .4)) } };
  },
  F9_ATAP(s, root) {   // subuh dari atap minimarket: gerombolan raksasa dipimpin Pak Kades zombie berjalan ke arah desa
    const sc = SENJA({ sky: ['#6A6AA0', '#F0B080'], hemi: 1.15, fog: ['#D0A090', 60, 320] }); kota(sc); const H = kawanan(sc, 1800, [0, 0, -40], 60, 70, [0, 0, -1.4], 71);
    const KZ = kadesZ([0, 0, -12]); KZ.rotation.y = Math.PI; sc.add(KZ); const tim = [gilang([-11.2, 7.65, 6]), sinta([-10.4, 7.65, 6.4])]; tim.forEach(p => { p.rotation.y = 2.6; sc.add(p) }); const cam = camera(42);
    const t1 = BIGW(root, 'RIBUAN', { top: 330, fontSize: '150px', color: '#FFB4A8' }); const t2 = TAGW(root, '🧢 paling depan: Pak Kades · arahnya... ke desa kita', { top: 160 });
    return { scene: sc, cam, upd(t, dur) { H.upd(t); KZ.position.z = -12 - t * 1.4; KZ.pose(t * .55, { walk: .8 }); zArms(KZ, t); tim.forEach((p, i) => p.pose(t + i, { point: i === 1 }));
      const tk = at(s, 'Kades', dur * .55); const q = ease(t, 0, dur); cam.position.set(...LERP3([-14.5, 11, 12.5], [-13.5, 10.2, 10.5], q)); cam.lookAt(...LERP3([-4, 4, -12], [0, 1.5, KZ.position.z], q)); pulse(t1, seg(t, .6, .9) * (1 - seg(t, tk - .4, tk - .1))); show(t2, seg(t, tk, tk + .4)) } };
  },
  // ---- penutup ----
  F_NOTULEN(s, root) {   // notulen rapat penutup di atas desa pagi: angka akhir
    const d = v(s); const sc = SIANG({ hemi: 1.3 }); const D = desaTerakhir(sc); D.obor(.001); const cam = camera(40);
    const n = T(root, `<div style="display:inline-block;text-align:left;background:#F7F1E1;color:#1E2A1C;padding:34px 60px;border-radius:12px;box-shadow:0 18px 40px #000a;border-top:16px solid ${RUST};font-size:42px;font-weight:700;line-height:1.55">
      <div style="font-size:34px;letter-spacing:6px;color:${RUST};font-weight:800">NOTULEN RAPAT TERAKHIR · SEASON 1</div>${(d.baris || []).map(b => `<div>✔ ${b}</div>`).join('')}<div style="margin-top:14px;font-size:38px;color:${RUST};font-weight:800">RAPAT DITUTUP.</div></div>`, { top: 200 });
    return { scene: sc, cam, upd(t, dur) { ORBIT(cam, 4 + t * .03, 60, 110); show(n, seg(t, .3, .9)) } };
  },
  F_KREDIT(s, root) {   // kredit bergulir di atas desa malam yang tenang
    const d = v(s); const sc = MALAM({ hemi: 1.2 }); const D = desaTerakhir(sc); D.obor(1); const cam = camera(40);
    const r = T(root, (d.baris || []).map(b => b.startsWith('#') ? `<div style="font-size:34px;letter-spacing:6px;color:${AMBER};margin-top:40px">${b.slice(1)}</div>` : `<div style="font-size:46px">${b}</div>`).join(''), { top: SH, fontWeight: 700, color: BONE, lineHeight: '1.5', opacity: 1, textShadow: '0 4px 14px #000' });
    return { scene: sc, cam, upd(t, dur) { ORBIT(cam, 1 + t * .02, 80, 140); r.style.top = (SH - t / dur * (SH + r.offsetHeight)) + 'px' } };
  },
  F_PASCA1(s, root) {   // pasca-kredit 1: abu lingkaran api, tangan hijau memungut peci
    const sc = MALAM({ sky: ['#0A0E24', '#1A1C3A'], hemi: .8, fog: ['#141830', 10, 60] }); sc.add(mesh(G.box(60, .02, 60), '#3A3A3A', [0, -.01, 0], { cast: false }));
    const asap = Array.from({ length: 7 }, (_, i) => { const m = mesh(G.sph(.25 + (i % 3) * .1, 8, 6), '#6A6A70', [(i * 1.7 % 5) - 2.5, .3, -1.5 - (i * 2.3 % 3)], { cast: false, mat: { transparent: true, opacity: .25 } }); sc.add(m); return m });
    const peci = group(sc, [0, .08, 0]); peci.add(mesh(G.cyl(.16, .17, .14, 16), '#1A1A1A', [0, .07, 0])); const tg = group(sc, [.4, -.4, .2]); tg.add(mesh(G.box(.18, .5, .14), '#96C45E', [0, 0, 0])); [-.06, 0, .06].forEach(x => tg.add(mesh(G.box(.035, .16, .04), '#86B44E', [x, .3, 0])));
    const L = new THREE.PointLight('#FF8A40', 6, 8); L.position.set(.5, .9, .8); sc.add(L); const cam = camera(30);
    const q = T(root, '"...Saudara-saudara sekalian..."', { top: 820, fontSize: '54px', fontWeight: 700, color: '#C8F0A0', fontStyle: 'italic', textShadow: '0 4px 14px #000' });
    return { scene: sc, cam, upd(t, dur) { asap.forEach((m, i) => { m.position.y = .3 + ((t * .2 + i * .3) % 2); m.material.opacity = .35 * (1 - ((t * .2 + i * .3) % 2) / 2) });
      const g = seg(t, dur * .35, dur * .6); tg.position.set(lerp(.4, .05, g), lerp(-.4, .25, g), lerp(.2, .05, g)); if (g >= 1) { const u = seg(t, dur * .6, dur * .8); peci.position.y = .08 + u * .6; tg.position.y = .25 + u * .6 }
      cam.position.set(2.4, 1.4, 2.8); cam.lookAt(0, .25, 0); show(q, seg(t, dur * .78, dur * .85)) } };
  },
  F_PASCA2(s, root) {   // pasca-kredit 2: peta rute merah ke pelabuhan + radio "kapal terakhir berangkat 30 hari lagi" -> SEASON 2
    const sc = MALAM({ sky: ['#121C48', '#2E2C5A'], hemi: 1.1 }); const tb = group(sc, [0, 0, 0]); tb.add(mesh(G.box(3, .1, 2), '#8A6A3E', [0, .9, 0]));
    const map = canvasPlane(2.6, 1.6, (x, w, h) => { x.fillStyle = '#E9DDB8'; x.fillRect(0, 0, w, h); x.strokeStyle = '#8A6E3A'; x.lineWidth = 5; x.strokeRect(10, 10, w - 20, h - 20);
      x.fillStyle = '#5E6E4A'; x.beginPath(); x.arc(w * .15, h * .7, h * .08, 0, 6.28); x.fill(); x.fillStyle = '#3E86B0'; x.fillRect(w * .82, 0, w * .18, h);
      x.font = `700 ${h * .06}px Poppins`; x.fillStyle = '#2A1E10'; x.fillText('DESA TERAKHIR', w * .06, h * .86); x.fillText('PASAR', w * .32, h * .42); x.fillText('TERMINAL', w * .5, h * .7); x.fillText('TOL', w * .64, h * .3); x.fillText('PELABUHAN', w * .66, h * .12) }, 1200);
    map.rotation.x = -Math.PI / 2; map.position.set(0, .96, 0); tb.add(map); const R = radio(sc, [1.15, .95, -.55], 1.4);
    const rute = canvasPlane(2.6, 1.6, (x, w, h) => { x.strokeStyle = '#D02A1A'; x.lineWidth = 12; x.setLineDash([26, 16]); x.beginPath(); x.moveTo(w * .15, h * .7); x.bezierCurveTo(w * .3, h * .45, w * .45, h * .75, w * .55, h * .62); x.bezierCurveTo(w * .62, h * .5, w * .62, h * .3, w * .7, h * .28); x.lineTo(w * .78, h * .14); x.stroke() }, 1200);
    rute.material.transparent = true; rute.material.depthWrite = false; rute.rotation.x = -Math.PI / 2; rute.position.set(0, .97, 0); tb.add(rute); const L = new THREE.PointLight('#FFD9A0', 10, 8); L.position.set(0, 2.6, 1); sc.add(L); const cam = camera(38);
    const q = T(root, '📻 "...kapal terakhir berangkat <b>30 hari lagi</b>..."', { top: 120, fontSize: '50px', fontWeight: 700, color: '#BFF0B0', textShadow: '0 4px 14px #000' });
    const s2 = BIGW(root, 'SEASON 2', { top: 380, fontSize: '150px' }); const s3 = BIGW(root, 'JALAN KE PELABUHAN', { top: 560, fontSize: '80px', color: AMBER }); const s4 = T(root, 'S E G E R A', { top: 700, fontSize: '40px', fontWeight: 700, color: BONE, letterSpacing: '12px' });
    return { scene: sc, cam, upd(t, dur) { R.children[2].material.emissiveIntensity = 1 + Math.sin(t * 18) * .8; const g = seg(t, .5, 3); rute.scale.set(Math.max(.01, g), 1, 1); rute.position.x = -1.3 * (1 - g);
      const p = ease(t, 0, dur * .6); cam.position.set(0, lerp(2.4, 3.6, p), lerp(1.6, 2.4, p)); cam.lookAt(0, .9, 0); const ts = dur * .55; show(q, seg(t, .6, 1) * (1 - seg(t, ts - .4, ts))); show(s2, seg(t, ts, ts + .5)); show(s3, seg(t, ts + .4, ts + .9)); show(s4, seg(t, ts + .8, ts + 1.2)) } };
  },
};
