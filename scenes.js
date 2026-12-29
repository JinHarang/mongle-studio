// 구역마다의 배경 그림과, 누르면 움직이는 소품. 모두 이 페이지를 위해 새로 그렸다.
{
const SIZE = {"cloud":[190,107],"cattail":[118,208],"weedG":[130,170],"weedT":[130,170],"weedP":[130,170],"mushR":[100,100],"mushY":[100,100],"mushL":[100,100],"mushP":[100,100],"snail":[180,132],"lotusP":[150,167],"lotusL":[150,167],"pad":[190,70],"tadpole":[110,60],"fishY":[130,90],"fishP":[130,90],"fishM":[130,90],"stoneL":[130,75],"stoneM":[130,75],"stoneP":[130,75],"stoneB":[130,75],"stoneD":[130,75],"shell":[150,141],"shellO":[150,141],"log":[290,121],"chest":[180,163],"chestO":[180,163],"boat":[330,274],"crateP":[120,123],"crateY":[120,123],"lampY":[92,123],"lampP":[92,123],"lampM":[92,123],"flagP":[52,55],"flagY":[52,55],"flagB":[52,55],"flagM":[52,55],"turtle":[260,151],"turtleO":[260,151],"balloonP":[90,135],"balloonY":[90,135],"starY":[34,34],"starL":[34,34]};
// 천 인형 재질의 소품 그림(img/p). data-toy: 눌렀을 때의 움직임 (hop 폴짝, spin 빙글, swim 헤엄쳐 다녀오기, sway 흔들, open 열고 닫기, glow 켜고 끄기)
const pic = (n, up, cls = '') => { const [w, h] = SIZE[n]; return `<image ${cls && `class="${cls}"`} href="img/p/${n}.webp" x="${-w / 2}" y="${up ? 0 : -h}" width="${w}" height="${h}"/>`; };
const wrap = (x, y, s, art, toy, cls = '') => `<g transform="translate(${x} ${y}) scale(${s})"><g class="toy ${cls}" ${toy ? `data-toy="${toy}"` : ''}>${art}</g></g>`;
const put = (n, x, y, s = 1, toy = 'hop', cls = '') => wrap(x, y, s, toy === 'open' ? pic(n, 0, 'shut') + pic(n + 'O', 0, 'open') : pic(n, cls.includes('hang')), toy, cls);
const lit = (n, x, y, s, c, hang) => { const id = 'g' + c.slice(1); return wrap(x, y, s, `<radialGradient id="${id}"><stop stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient><circle class="halo" cy="${hang ? 56 : -108}" r="${hang ? 104 : 150}" fill="url(#${id})" pointer-events="none"/>` + pic(n, hang), 'glow', hang ? 'hang' : ''); };
const hill = n => `<image href="img/p/${n}.webp" width="1440" height="380"/>`;
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const flags = (x0, x1, y, dip, n) => `<path d="M${x0} ${y}Q${(x0 + x1) / 2} ${y + dip * 2} ${x1} ${y}" fill="none" stroke="#cdbfff" stroke-width="5" stroke-linecap="round"/>` + many(n, i => { const t = (i + .5) / n; return put('flag' + 'PYBM'[i % 4], x0 + (x1 - x0) * t, y + dip * 4 * t * (1 - t) - 3, 1, 'sway', 'hang'); });

const LAND = {
  meadow: {
    top: put('cloud', 1130, 170, 1, 'swim') + put('cloud', 1010, 285, .62, 'swim') + put('cloud', 1330, 290, .7, 'swim'),
    ground: put('cattail', 70, 262, .95, 'sway') + put('cattail', 170, 262, .7, 'sway') + hill('meadow0') + put('cattail', 1370, 285, 1.05, 'sway') + put('cattail', 1272, 278, .75, 'sway') + hill('meadow1') + put('mushR', 330, 322, 1.15) + put('mushY', 424, 336, .8) + put('snail', 1120, 330, .95, 'swim') + put('pad', 710, 362, 1.1, 'sway') + lit('lotusP', 710, 345, .72, '#ffb3d0')
  },
  shore: {
    top: put('pad', 1310, 70, 1.5, 'sway') + put('pad', 1110, 52, .95, 'sway') + put('tadpole', 1010, 170, 1, 'swim', 'float') + put('tadpole', 1110, 245, .8, 'swim', 'float') + put('tadpole', 1000, 300, .62, 'swim', 'float') + put('fishY', 1240, 195, 1, 'swim', 'float') + put('fishP', 1350, 280, .72, 'swim', 'float'),
    ground: hill('shore0') + put('weedG', 80, 318, 1.15, 'sway') + put('weedG', 1350, 318, 1.2, 'sway') + put('weedT', 1235, 312, .8, 'sway') + hill('shore1') + put('snail', 260, 338, 1, 'swim') + put('stoneL', 490, 348, 1.05) + put('stoneM', 580, 356, .75) + put('shell', 1000, 348, .95, 'open') + put('stoneP', 1120, 356, .85)
  },
  grove: {
    top: put('fishY', 990, 250, .9, 'swim', 'float') + put('fishM', 1090, 320, .7, 'swim', 'float'),
    ground: many(6, i => put('weedT', [40, 130, 230, 1180, 1290, 1390][i], 310, [1.3, 1, .75, .85, 1.15, 1.4][i], 'sway')) + hill('grove1') + put('shell', 420, 348, 1.1, 'open') + put('stoneB', 612, 356, .95) + put('log', 860, 352, .95) + put('snail', 1130, 346, .9, 'swim')
  },
  market: {
    top: flags(900, 1470, 40, 34, 8) + lit('lampP', 1040, 112, 1, '#ff9dc0', 1) + lit('lampM', 1200, 124, 1.1, '#9ff0c4', 1) + lit('lampY', 1355, 100, 1, '#ffd35c', 1),
    ground: hill('market0') + put('boat', 300, 345, .95, 'sway') + hill('market1') + put('crateP', 600, 352, 1) + put('crateY', 712, 358, .88) + put('chest', 1080, 356, 1.05, 'open') + put('weedP', 1280, 356, 1.05, 'sway')
  },
  night: {
    top: many(16, i => put(i % 2 ? 'starY' : 'starL', 60 + i * 89 % 1400, 40 + i * 131 % 330, .6 + i % 3 * .3, 'spin', 'twinkle')),
    ground: hill('night0') + lit('lotusP', 200, 290, .95, '#ffb3d0') + lit('lotusP', 1250, 275, 1.05, '#ffb3d0') + lit('lotusL', 1070, 288, .75, '#cdbfff') + hill('night1') + put('stoneD', 460, 342, 1.05) + put('turtle', 760, 348, 1, 'open') + put('mushL', 960, 352, .95) + put('mushP', 1036, 360, .68)
  }
};
document.querySelectorAll('[data-land]').forEach(s => {
  const L = LAND[s.dataset.land], d = document.createElement('div'); d.className = 'land'; d.setAttribute('aria-hidden', 'true');
  d.innerHTML = `<svg class="top" viewBox="0 0 1440 420" preserveAspectRatio="xMaxYMin slice">${L.top}</svg><svg class="ground" viewBox="0 0 1440 380" preserveAspectRatio="xMidYMax slice">${L.ground}</svg>`;
  s.prepend(d);
});

const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
// 누른 자리에서 물방울과 별이 튄다
window.burst = (x, y, n = 8) => { if (calm) return; for (let i = 0; i < n; i++) { const e = document.createElement('i'), a = i / n * 6.283 + Math.random(), r = 40 + Math.random() * 46; e.className = 'bit' + (i % 2 ? ' star' : ''); e.style.cssText = `left:${x}px;top:${y}px;--c:${['#ffd35c', '#ff9dbf', '#a8e0bd', '#fffaf0'][i % 4]}`; document.body.append(e); e.animate([{ transform: 'translate(-50%,-50%) scale(.3)' }, { transform: `translate(calc(-50% + ${Math.cos(a) * r}px),calc(-50% + ${Math.sin(a) * r}px)) scale(1)`, opacity: 1, offset: .55 }, { transform: `translate(calc(-50% + ${Math.cos(a) * r * 1.2}px),calc(-50% + ${Math.sin(a) * r + 34}px)) scale(.2)`, opacity: 0 }], { duration: 650 + Math.random() * 250, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = () => e.remove(); } };
const MOVE = {
  hop: [{ transform: 'none' }, { transform: 'scale(1.12,.84)', offset: .15 }, { transform: 'translateY(-56px) scale(.95,1.08)', offset: .45 }, { transform: 'scale(1.1,.88)', offset: .78 }, { transform: 'none' }],
  spin: [{ transform: 'none' }, { transform: 'rotate(360deg) scale(1.7)', offset: .6 }, { transform: 'rotate(360deg)' }],
  sway: [{ transform: 'none' }, { transform: 'rotate(11deg)' }, { transform: 'rotate(-9deg)' }, { transform: 'rotate(5deg)' }, { transform: 'none' }],
  swim: [{ transform: 'none' }, { transform: 'translate(190px,-24px)', opacity: 1, offset: .4 }, { transform: 'translate(320px,-40px)', opacity: 0, offset: .52 }, { transform: 'translate(-260px,10px)', opacity: 0, offset: .54 }, { transform: 'translate(-120px,8px)', opacity: 1, offset: .75 }, { transform: 'none' }]
};
const play = (t, k) => { if (!calm && MOVE[k] && !t.dataset.busy) { t.dataset.busy = 1; const a = t.animate(MOVE[k], { duration: k === 'swim' ? 2600 : k === 'sway' ? 1300 : 700, easing: 'ease-in-out' }); a.onfinish = a.oncancel = () => delete t.dataset.busy; } };
document.addEventListener('click', e => {
  if (e.target.closest('button,a,input,label,textarea,video,summary,.board,.book,dialog')) return;
  const t = document.elementsFromPoint(e.clientX, e.clientY).map(n => n.closest?.('.toy[data-toy]')).find(Boolean); if (!t) return;
  const k = t.dataset.toy; t.classList.toggle('on'); play(t, k === 'open' || k === 'glow' ? 'hop' : k); burst(e.clientX, e.clientY);
});
document.addEventListener('pointerover', e => { const t = e.pointerType === 'mouse' && e.target.closest?.('.toy[data-toy=sway]'); if (t) play(t, 'sway'); });
// 마우스를 따라 떠 있는 소품이 조금 움직인다
if (!calm) addEventListener('pointermove', e => { if (e.pointerType === 'mouse') document.documentElement.style.setProperty('--mx', (e.clientX / innerWidth - .5).toFixed(3)); }, { passive: true });
}
