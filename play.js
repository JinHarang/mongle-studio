// 그림책, 밤 풍경, 돋보기, 영상 창, 말 걸기, 구역 이동
{
const $ = i => document.getElementById(i), all = s => [...document.querySelectorAll(s)], calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const who = (x, y, s) => `<image data-c x="${x}" y="${y}" width="${s}" height="${s}"/>`, name = (x, y, m, w, c = '#3a2856') => `<text data-n data-max="${m}" data-w="${w}" x="${x}" y="${y}" fill="${c}"></text>`;
const PAGES = [
  ['연못에 새 친구가 태어났어요', '#make', '다시 꾸미기', who(330, 70, 370)],
  ['간판도 멋지게 걸었어요', '#hang', '간판 보러 가기', name(500, 102, 74, 640, '#fff6e4') + who(262, 254, 190)],
  ['굿즈로도 변신했어요', '#samples', '굿즈 구경하기', who(142, 208, 176) + who(456, 188, 190) + who(748, 194, 176)],
  ['텔레비전에도 나왔어요', '#samples', '영상 보러 가기', who(338, 170, 226)],
  ['모두 놀러 오세요!', '#ask', '행사 알아보기', who(345, 140, 310) + `<rect x="330" y="426" width="340" height="62" rx="31" fill="#fffaf0"/>` + name(500, 458, 40, 300)]
];
// 그림책: 끌거나 누르거나 단추로 넘긴다
const book = $('pages'); let at = 0;
book.innerHTML = PAGES.map((p, i) => `<div class="leaf" style="z-index:${PAGES.length - i}"><svg viewBox="0 0 1000 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="img/p/page${i + 1}.webp" width="1000" height="500"/>${p[3]}</svg></div>`).join('');
const leaves = [...book.children];
const show = () => { leaves.forEach((l, i) => { l.style.transform = ''; l.classList.toggle('gone', i < at); l.classList.toggle('next', i === at + 1); }); $('bookLine').textContent = PAGES[at][0]; $('bookNo').textContent = `${at + 1} / ${PAGES.length}`; $('bookGo').textContent = PAGES[at][2]; $('bookGo').href = PAGES[at][1]; };
const turn = d => { at = (at + d + PAGES.length) % PAGES.length; show(); };
$('bookPrev').onclick = () => turn(-1); $('bookNext').onclick = () => turn(1);
let sx = null, dx = 0, w = 1;
book.addEventListener('pointerdown', e => { sx = e.clientX; dx = 0; w = book.clientWidth; try { book.setPointerCapture(e.pointerId); } catch {} });
book.addEventListener('pointermove', e => { if (sx === null) return; dx = e.clientX - sx; const go = dx < 0, l = leaves[go ? at : at - 1]; if (!l || go && at === PAGES.length - 1) return; l.classList.add('hold'); l.style.transform = `rotateY(${go ? Math.max(-180, dx / w * 200) : Math.min(0, -180 + dx / w * 200)}deg)`; });
const drop = e => { if (sx === null) return; leaves.forEach(l => l.classList.remove('hold')); const tap = Math.abs(dx) < 6; sx = null; if (e.type === 'pointercancel') return show(); if (tap) turn(e.clientX < book.getBoundingClientRect().left + w * .3 ? -1 : 1); else if (dx < -w * .16 && at < PAGES.length - 1) turn(1); else if (dx > w * .16 && at) turn(-1); else show(); };
book.addEventListener('pointerup', drop); book.addEventListener('pointercancel', drop);
book.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') turn(-1); else if (e.key === 'ArrowRight') turn(1); else return; e.preventDefault(); });
show();

// 밤 풍경
const night = on => { document.body.classList.toggle('night', on); $('night').setAttribute('aria-pressed', on); $('night').textContent = on ? '낮 풍경 보기' : '밤 풍경 보기'; try { window.Maker.night(on); } catch {} try { localStorage.setItem('mongle-night', on ? 1 : 0); } catch {} };
$('night').onclick = () => night(!document.body.classList.contains('night'));
window.nightReady = () => { try { if (localStorage.getItem('mongle-night') === '1') night(true); } catch {} };

// 말 걸기: 도착하면 인사하고, 누르면 폴짝 뛰며 다음 말을 한다
const TALK = { book: ['주인공은 바로 나!', '책장을 끌어 보세요.', '끝까지 보면 잔치가 열려요.'], hang: ['간판이 참 잘 어울려요.', '이름을 바꾸면 여기도 바뀌어요.', '갓 구운 로고 나왔습니다!'], samples: ['내가 나온 영상이에요.', '돋보기로 크게 볼 수 있어요.', '조개도 눌러 보세요.'], order: ['고르면 바로 적어 드려요.', '보물 상자도 열어 보세요.', '도장은 내가 찍을래요.'], ask: ['행사장에도 갈 수 있어요.', '거북이는 자는 중이에요. 쉿!'], ai: ['반복되는 일은 맡겨 주세요.', '카드뉴스도 만들 수 있어요.'] };
all('.host').forEach(b => { const L = TALK[b.dataset.talk], p = b.nextElementSibling; let n = 0, t; const say = () => { p.textContent = L[n++ % L.length]; p.hidden = false; clearTimeout(t); t = setTimeout(() => p.hidden = true, 3600); if (!calm) b.animate([{ transform: 'none' }, { transform: 'scale(1.08,.88)', offset: .15 }, { transform: 'translateY(-34px) scale(.96,1.05)', offset: .45 }, { transform: 'scale(1.07,.9)', offset: .8 }, { transform: 'none' }], 620); }; b.onclick = e => { say(); if (e.detail) burst(e.clientX, e.clientY); }; new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { o.disconnect(); say(); } }, { threshold: .9 }).observe(b); });
const HELLO = ['저를 눌러 보세요', '폴짝!', '색도 바꿔 볼래요?', '모자가 잘 어울리나요?', '아래로 같이 헤엄쳐요']; let hi = 0;
$('cv').addEventListener('pointerup', () => $('hello').textContent = HELLO[++hi % HELLO.length]);
document.addEventListener('click', e => { if (e.detail && e.target.closest('#copy,#rand,#swap,#night,.pic,.go')) burst(e.clientX, e.clientY); });

// 돋보기: 샘플 그림을 두 배 반으로 본다
const lens = $('lens'), area = $('samples'), Z = 2.5; let mag = false;
$('zoom').onclick = () => { mag = !mag; $('zoom').setAttribute('aria-pressed', mag); $('zoom').textContent = mag ? '돋보기 끄기' : '돋보기 켜기'; area.classList.toggle('mag', mag); lens.hidden = true; };
const look = e => { if (!mag) return; const i = document.elementsFromPoint(e.clientX, e.clientY).find(n => n.tagName === 'IMG' && n.closest('.goods,.logos,.pic')); lens.hidden = !i; if (!i) return; const r = i.getBoundingClientRect(), f = getComputedStyle(i).objectFit, k = (f === 'cover' ? Math.max : Math.min)(r.width / i.naturalWidth, r.height / i.naturalHeight), W = i.naturalWidth * k, H = i.naturalHeight * k, x = e.clientX - r.left - (r.width - W) / 2, y = e.clientY - r.top - (r.height - H) / 2, R = lens.offsetWidth / 2; lens.style.left = e.clientX + 'px'; lens.style.top = e.clientY - (e.pointerType === 'touch' ? 90 : 0) + 'px'; lens.style.backgroundImage = `url("${i.currentSrc || i.src}")`; lens.style.backgroundSize = `${W * Z}px ${H * Z}px`; lens.style.backgroundPosition = `${R - x * Z - 5}px ${R - y * Z - 5}px`; };
area.addEventListener('pointermove', look); area.addEventListener('pointerdown', look); area.addEventListener('pointerleave', () => lens.hidden = true);

// 영상 창
const D = $('player'), V = $('screen'), pics = all('.pic'); let v = 0;
const open = i => { v = (i + pics.length) % pics.length; const p = pics[v]; V.src = p.dataset.src; V.poster = p.querySelector('img').src; $('vTitle').textContent = p.dataset.title; if (!D.open) D.showModal(); V.play().catch(() => {}); };
pics.forEach((p, i) => p.onclick = () => { if (!mag) open(i); }); $('vPrev').onclick = () => open(v - 1); $('vNext').onclick = () => open(v + 1); $('vClose').onclick = () => D.close();
D.addEventListener('close', () => { V.pause(); V.removeAttribute('src'); V.load(); }); D.addEventListener('click', e => { if (e.target === D) D.close(); });

// 이전, 다음 구역
const step = d => { const L = all('.way a'), i = L.findIndex(a => a.hasAttribute('aria-current')); L[Math.min(L.length - 1, Math.max(0, i + d))].click(); };
$('prev').onclick = () => step(-1); $('next').onclick = () => step(1);
}
