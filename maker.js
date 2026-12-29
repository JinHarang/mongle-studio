// 캐릭터 만들기. 캐릭터는 원본 몽글이 PNG와 같은 그림체의 인형 그림, 연못은 도형으로 만든 3D. three.js (MIT) 사용.
window.Maker = (() => {
  const T = window.THREE, W0 = 900, H0 = 1186;
  const COLORS = { mint: '#a5e3bd', butter: '#ffd777', peach: '#ffb095', sky: '#9accf4', lilac: '#c6aef2', milk: '#fff0dc' };
  let dayBg, nightBg, hemi, sun, pond, sky, flies, dark = false, renderer, scene, cam, hero, sign, water = [], want = 0, turn = 0, jump = 0, canvas, visible = true, still, W = 1, H = 1;

  // 천 결: 연잎, 꽃, 언덕에도 몽글이처럼 보송한 결을 입힌다
  let cloth; const weave = () => { if (cloth) return cloth; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), d = x.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = 226 + Math.random() * 29; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0); x.globalAlpha = .5; x.drawImage(c, 1, 1); cloth = new T.CanvasTexture(c); cloth.wrapS = cloth.wrapT = T.RepeatWrapping; cloth.anisotropy = 8; return cloth; };
  const mat = (c, r = .95) => new T.MeshStandardMaterial({ color: c, roughness: r, map: r > .5 ? weave() : null });
  const ball = (m, x, y, z, sx, sy = sx, sz = sx) => { const o = new T.Mesh(new T.SphereGeometry(1, 40, 28), m); o.position.set(x, y, z); o.scale.set(sx, sy, sz); o.castShadow = true; return o; };
  // 인형 그림: 동물 인형 위에 장식을 얹고, 민트색 털만 고른 색으로 바꾼다. 민트 개구리에 연꽃이면 원본 몽글이 그대로.
  const art = {}, MINT = [188, 234, 199];
  // 장식을 머리 크기와 귀 자리에 맞춘다: [크기, 위아래 이동]
  const FIT = { frog: [1, 0], bear: [1.06, -66], rabbit: [.76, -30], cat: [.9, -36] };
  const ready = () => Promise.all(Object.entries(window.DOLLS).map(([k, u]) => { const i = art[k] = new Image(); i.src = u; return i.decode(); }));
  function paint(o) {
    const c = document.createElement('canvas'); c.width = W0; c.height = H0; const x = c.getContext('2d', { willReadFrequently: true });
    if (o.animal === 'frog' && o.color === 'mint' && o.hat === 'lotus') { x.drawImage(art.mongle, 0, H0 - art.mongle.naturalHeight); return c; }
    x.drawImage(art[o.animal], 0, 0);
    if (o.color !== 'mint') {
      const d = x.getImageData(0, 0, W0, H0), p = d.data, n = parseInt(COLORS[o.color].slice(1), 16), t = [n >> 16, n >> 8 & 255, n & 255].map((v, i) => v - MINT[i]);
      for (let i = 0; i < p.length; i += 4) { const g = p[i + 1], m = Math.min(1, Math.max(0, (g - p[i]) / (g * .19 + 1))) * g / 234; if (p[i + 3] && m) for (let k = 0; k < 3; k++) p[i + k] += m * t[k]; }
      x.putImageData(d, 0, 0);
    }
    if (art[o.hat]) { const [k, dy] = FIT[o.animal], K = W0 / 1283, cx = 645 * K, cy = 600 * K; x.translate(cx, cy + dy * K); x.scale(k, k); x.drawImage(art[o.hat], -cx, -cy); }
    return c;
  }
  function build(o) {
    const g = new T.Group(), tx = new T.CanvasTexture(paint(o)); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    const m = new T.Mesh(new T.PlaneGeometry(2.74, 2.74 * H0 / W0), new T.MeshBasicMaterial({ map: tx, transparent: true, alphaTest: .05, side: T.DoubleSide })); m.position.set(0, 1.785, .3); m.castShadow = true; g.add(m); return g;
  }

  const free = g => g.traverse(m => { m.geometry?.dispose(); [m.material].flat().forEach(k => { if (k?.map !== cloth) k?.map?.dispose(); k?.dispose(); }); });

  function makeSign(name) {
    const c = document.createElement('canvas'); c.width = 768; c.height = 384; const x = c.getContext('2d');
    x.fillStyle = '#fff6e2'; x.fillRect(0, 0, 768, 384); x.strokeStyle = '#d9a86c'; x.lineWidth = 20; x.strokeRect(22, 22, 724, 340);
    let s = 190; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillStyle = '#3a2856';
    do { x.font = `${s}px Jua, "Malgun Gothic", sans-serif`; s -= 6; } while (x.measureText(name).width > 620 && s > 40);
    x.fillText(name, 384, 200);
    const tx = new T.CanvasTexture(c); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8;
    const g = new T.Group(), wood = mat('#c98f55'), face = new T.MeshStandardMaterial({ map: tx, roughness: .8, emissive: '#fff', emissiveMap: tx, emissiveIntensity: .16 });
    const b = new T.Mesh(new T.BoxGeometry(1.7, .85, .1), [wood, wood, wood, wood, face, wood]); b.position.y = 1.2; b.castShadow = true; g.add(b);
    for (const d of [-.6, .6]) { const l = new T.Mesh(new T.CylinderGeometry(.05, .06, 1, 16), wood); l.position.set(d, .42, -.02); l.castShadow = true; g.add(l); }
    return g;
  }

  function world() {
    const c = document.createElement('canvas'); c.width = 4; c.height = 256; const x = c.getContext('2d'), gr = x.createLinearGradient(0, 0, 0, 256);
    gr.addColorStop(0, '#c9b8f3'); gr.addColorStop(.42, '#f3cfe6'); gr.addColorStop(.62, '#ffe3cf'); x.fillStyle = gr; x.fillRect(0, 0, 4, 256);
    scene.background = dayBg = new T.CanvasTexture(c); dayBg.colorSpace = T.SRGBColorSpace;
    const c2 = c.cloneNode(), x2 = c2.getContext('2d'), g2 = x2.createLinearGradient(0, 0, 0, 256); g2.addColorStop(0, '#1d1848'); g2.addColorStop(.45, '#4a3f96'); g2.addColorStop(.65, '#8a6fc4'); x2.fillStyle = g2; x2.fillRect(0, 0, 4, 256); nightBg = new T.CanvasTexture(c2); nightBg.colorSpace = T.SRGBColorSpace;
    const dots = (n, f, color, size) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(Array.from({ length: n }, f).flat(), 3)); const p = new T.Points(g, new T.PointsMaterial({ color, size, fog: false, transparent: true, sizeAttenuation: true })); p.visible = false; scene.add(p); return p; }, R = (a, b) => a + Math.random() * (b - a);
    sky = dots(120, () => [R(-32, 32), R(5, 19), -44], '#fff3c4', .26); flies = dots(34, () => [R(-8, 8), R(.3, 3.4), R(-6, 3)], '#ffe27a', .1);
    scene.fog = new T.Fog('#f6d3dc', 14, 46);
    const env = new T.Group(); env.name = 'env';
    pond = new T.Mesh(new T.CircleGeometry(60, 64), mat('#7fbcd6', .35)); pond.rotation.x = -Math.PI / 2; pond.position.y = -.2; pond.receiveShadow = true; env.add(pond);
    [['#8fcfae', -13, -20, 9, 4.2], ['#a9dcc0', 3, -26, 13, 5], ['#7fc4a0', 17, -19, 9, 3.6], ['#b9b0ea', -4, -34, 18, 8]].forEach(([k, X, Z, r, h]) => { const m = ball(mat(k), X, -.4, Z, r, h, 4); m.castShadow = false; env.add(m); });
    const pad = (X, Z, r, cut = .35, rot = 0) => { const s = new T.Shape(); s.moveTo(0, 0); s.absarc(0, 0, r, cut / 2, Math.PI * 2 - cut / 2); s.lineTo(0, 0); const m = new T.Mesh(new T.ExtrudeGeometry(s, { depth: .07, bevelSize: .05, bevelThickness: .04, bevelSegments: 3, curveSegments: 60 }), mat('#5bb582')); m.rotation.set(-Math.PI / 2, 0, rot); m.position.set(X, -.14, Z); m.receiveShadow = m.castShadow = true; env.add(m); };
    pad(0, 0, 2.75, .4, 2.2); pad(-4.4, -2.6, 1.2, .5, .6); pad(4.9, -3.2, 1.5, .5, 2); pad(-6.6, 1.2, 1, .5, 4); pad(5.2, 1.7, .8, .5, 5); pad(-1.8, -6, 1.3, .5, 1);
    const flower = (X, Z, s, a, b) => { const f = new T.Group(); [[8, 1, .2, a], [6, .5, .12, b]].forEach(([n, t, r, k]) => { for (let i = 0; i < n; i++) { const an = i / n * 6.283, q = new T.Group(), m = ball(mat(k), 0, .34, 0, .17, .36, .07); q.add(m); q.rotation.order = 'YXZ'; q.rotation.y = an; q.rotation.x = t; q.position.set(Math.sin(an) * r, 0, Math.cos(an) * r); f.add(q); } }); f.add(ball(mat('#ffd45c'), 0, .16, 0, .15)); f.position.set(X, 0, Z); f.scale.setScalar(s); env.add(f); };
    flower(-4.4, -2.6, 1.1, '#fbb0c8', '#ffd9e4'); flower(4.9, -3.2, 1.3, '#a88be0', '#d9c8fb'); flower(-1.8, -6, 1.2, '#fff1f4', '#fbb0c8');
    for (let i = 0; i < 3; i++) { const r = new T.Mesh(new T.RingGeometry(.97, 1, 90), new T.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: 0 })); r.rotation.x = -Math.PI / 2; r.position.y = -.18; water.push(r); env.add(r); }
    scene.add(env);
  }

  function size() {
    const r = canvas.parentElement.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height);
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(W, H, false);
    const wideView = W > 860; cam.aspect = W / H; cam.fov = wideView ? 30 : Math.min(48, 30 * Math.max(1, 1.25 / cam.aspect));
    if (wideView) cam.setViewOffset(W, H, -W * .15, H * .09, W, H); else cam.clearViewOffset();
    cam.updateProjectionMatrix(); draw();
  }
  function draw() { if (renderer) renderer.render(scene, cam); }

  let last = 0, tJump = -9;
  function frame(ms) {
    requestAnimationFrame(frame); if (!visible || document.hidden) return;
    const t = ms / 1000; const dt = Math.min(.05, t - last); last = t;
    if (jump) { tJump = t; jump = 0; }
    turn += (want - turn) * Math.min(1, dt * 9); hero.rotation.y = Math.sin(turn) * .35;
    if (!still) {
      const j = t - tJump, up = j < .62 ? Math.sin(j / .62 * Math.PI) : 0, land = j >= .62 && j < 1 ? Math.sin((j - .62) / .38 * Math.PI) * .1 : 0, br = Math.sin(t * 2.1) * .012;
      hero.position.y = up * .85; hero.scale.set(1 - br + land - up * .04, 1 + br - land + up * .06, 1 - br + land - up * .04);
      if (dark) { flies.position.set(Math.sin(t * .4) * .4, Math.sin(t * .7) * .25, 0); flies.material.opacity = .65 + Math.sin(t * 3) * .35; }
      water.forEach((r, i) => { const k = ((t * .22 + i / 3) % 1); r.scale.setScalar(2.8 + k * 3.2); r.material.opacity = (1 - k) * .38; });
    }
    draw();
  }

  // 배경 없이 캐릭터만 정사각형으로 찍어 목업에 쓴다.
  function snap() {
    const bg = scene.background, fog = scene.fog, keep = scene.children.filter(c => c.visible && !c.isLight && c !== hero), r = hero.rotation.y, py = hero.position.y, sc = hero.scale.clone();
    keep.forEach(c => c.visible = false); scene.background = scene.fog = null; hero.rotation.y = 0; hero.position.y = 0; hero.scale.setScalar(1);
    const c = new T.PerspectiveCamera(25.5, 1, .1, 50); c.position.set(0, 1.85, 8.6); c.lookAt(0, 1.76, 0);
    renderer.setPixelRatio(1); renderer.setSize(560, 560, false); renderer.render(scene, c); const url = canvas.toDataURL('image/png');
    keep.forEach(k => k.visible = true); scene.background = bg; scene.fog = fog; hero.rotation.y = r; hero.position.y = py; hero.scale.copy(sc); size(); return url;
  }

  function init(cv) {
    canvas = cv; if (!T) throw Error('three.js 없음');
    renderer = new T.WebGLRenderer({ canvas, antialias: true, alpha: true }); renderer.shadowMap.enabled = true; renderer.shadowMap.type = T.PCFSoftShadowMap;
    still = matchMedia('(prefers-reduced-motion:reduce)').matches;
    scene = new T.Scene(); cam = new T.PerspectiveCamera(30, 1, .1, 120); cam.position.set(0, 2.7, 10.6); cam.lookAt(0, 1.3, 0);
    hemi = new T.HemisphereLight('#fff8fb', '#e6d2dc', 1.8); scene.add(hemi); sun = new T.DirectionalLight('#fff0dc', 2.1); sun.position.set(-4.5, 8, 6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 6; sun.shadow.normalBias = .03; Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -4 }); scene.add(sun);
    const rim = new T.DirectionalLight('#d9c2ff', .9); rim.position.set(5, 3, -5); scene.add(rim);
    world(); new ResizeObserver(size).observe(canvas.parentElement); new IntersectionObserver(e => visible = e[0].isIntersecting).observe(canvas);
    let sx = null, sr = 0, moved = 0;
    canvas.addEventListener('pointerdown', e => { sx = e.clientX; sr = want; moved = 0; try { canvas.setPointerCapture(e.pointerId); } catch {} });
    canvas.addEventListener('pointermove', e => { if (sx !== null) { moved = Math.max(moved, Math.abs(e.clientX - sx)); want = sr + (e.clientX - sx) * .011; } });
    const end = e => { if (sx !== null && e.type === 'pointerup' && moved < 6) jump = 1; sx = null; };
    canvas.addEventListener('pointerup', end); canvas.addEventListener('pointercancel', end);
    canvas.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') want -= .4; else if (e.key === 'ArrowRight') want += .4; else if (e.key === ' ' || e.key === 'Enter') jump = 1; else return; e.preventDefault(); });
  }
  function night(on) {
    dark = on; if (!scene) return; scene.background = on ? nightBg : dayBg; scene.fog.color.set(on ? '#5d4fa6' : '#f6d3dc'); hemi.intensity = on ? .75 : 1.8; hemi.color.set(on ? '#a9a0ff' : '#fff8fb'); sun.intensity = on ? .7 : 2.1; pond.material.color.set(on ? '#4d63b4' : '#7fbcd6'); sky.visible = flies.visible = on; tone(); draw();
  }
  const tone = day => hero?.children[0].material.color.set(dark && !day ? '#cfc8f2' : '#fff');
  let began = false;
  function set(o) {
    if (hero) { scene.remove(hero, sign); free(hero); free(sign); }
    hero = build(o); hero.rotation.y = Math.sin(turn) * .35; scene.add(hero);
    sign = makeSign(o.name); sign.scale.setScalar(.9); sign.position.set(2, -.02, .45); sign.rotation.y = -.24; scene.add(sign);
    tone(true); const url = snap(); tone(); draw(); if (!began) { began = true; requestAnimationFrame(frame); } return url;
  }
  return { init, set, ready, paint, night, COLORS, hop: () => { jump = 1; } };
})();
