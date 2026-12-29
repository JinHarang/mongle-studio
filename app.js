{
const $ = i => document.getElementById(i), all = s => [...document.querySelectorAll(s)], won = n => n + '만 원', KEY = 'mongle-maker-1';
const ANIMAL = [['frog', '개구리'], ['bear', '곰'], ['rabbit', '토끼'], ['cat', '고양이']];
const COLOR = [['mint', '민트'], ['butter', '버터'], ['peach', '복숭아'], ['sky', '하늘'], ['lilac', '라일락'], ['milk', '우유']];
const HAT = [['lotus', '연꽃'], ['chef', '요리사'], ['beret', '베레모'], ['crown', '왕관'], ['sprout', '새싹'], ['none', '없음']];
const SW = { mint: '#a5e3bd', butter: '#ffd777', peach: '#ffb095', sky: '#9accf4', lilac: '#c6aef2', milk: '#fff0dc' };
const BG = { mint: '#ffd9e4', butter: '#c9b8f3', peach: '#bfe3ee', sky: '#ffe2a8', lilac: '#c6ecd4', milk: '#f7b7a3' };
// 가격은 만 원 단위. inc: 상품에 이미 들어 있는 추가 항목 번호
const PLAN = [['로고 기본', 30, ['로고 시안 3종', '수정 2회', 'PNG·SVG 파일', '한 가지 색 버전'], []], ['브랜드 세트', 70, ['로고 기본 구성', '전용 캐릭터 1종', 'SNS 프로필 이미지', '인쇄·자수용 버전', '수정 3회'], []], ['홍보 패키지', 120, ['브랜드 세트 구성', '굿즈 예시 이미지 4종', '15초 홍보 영상 1편', '수정 4회'], [0, 2]]];
const ADD = [['15초 홍보 영상', 35], ['카드뉴스 영상', 25], ['굿즈 예시 이미지 4종', 25], ['캐릭터 이벤트 하루', 120], ['AI 도구 설치와 교육', 50]];
const GOODS = [['clock', '탁상시계'], ['tumbler', '텀블러'], ['note', '노트'], ['cushion', '쿠션']];

const chips = (box, name, list, on) => $(box).innerHTML = list.map(([k, t]) => `<label title="${t}"><input type="radio" name="${name}" id="${name}-${k}" value="${k}" ${k === on ? 'checked' : ''} ${name === 'color' ? `aria-label="${t}"` : ''}><span ${name === 'color' ? `class="sw" style="--c:${SW[k]}"><i></i>` : `>${t}`}</span></label>`).join('');
chips('fAnimal', 'animal', ANIMAL, 'frog'); chips('fColor', 'color', COLOR, 'mint'); chips('fHat', 'hat', HAT, 'lotus');
$('goods').innerHTML = GOODS.map(g => `<figure><div><img src="img/${g[0]}.webp" alt="몽글이 ${g[1]} 예시 이미지" loading="lazy" width="640" height="640"></div><figcaption>${g[1]}</figcaption></figure>`).join('');
$('fBase').innerHTML = PLAN.map((p, i) => `<label><input type="radio" name="base" id="base-${i}" value="${i}" ${i === 1 ? 'checked' : ''}><strong>${p[0]}</strong><em>${won(p[1])}</em><span>${p[2].join(', ')}</span></label>`).join('') + '<label class="none"><input type="radio" name="base" id="base-3" value="3">선택 안 함</label>';
$('fAdd').innerHTML = ADD.map((a, i) => `<label class="opt"><input type="checkbox" id="add-${i}">${a[0]}<b id="addp-${i}"></b></label>`).join('');

const pick = n => document.querySelector(`[name=${n}]:checked`).value, label = (l, k) => l.find(x => x[0] === k)[1];
const inputs = () => all('#maker input,#order input,#memo');
try { const s = JSON.parse(localStorage.getItem(KEY)); if (s?.shop === '달몽이') s.shop = '몽글이'; if (s) inputs().forEach(e => { if (!(e.id in s)) return; if (/radio|checkbox/.test(e.type)) e.checked = s[e.id] === true; else e.value = String(s[e.id]); }); for (const [n, d] of [['animal', 'frog'], ['color', 'mint'], ['hat', 'lotus'], ['base', '1']]) if (!document.querySelector(`[name=${n}]:checked`)) $(`${n}-${d}`).checked = true; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(Object.fromEntries(inputs().map(e => [e.id, /radio|checkbox/.test(e.type) ? e.checked : e.value])))); } catch {} };

let live = false;
try { Maker.init($('cv')); live = true; } catch (e) { console.warn(e); $('cv').hidden = true; $('cv').style.display = 'none'; $('fallback').hidden = false; }

const shop = () => $('shop').value.trim() || '우리 가게';
function character() {
  const o = { animal: pick('animal'), color: pick('color'), hat: pick('hat'), name: shop() }, src = live ? Maker.set(o) : 'img/mongle.webp';
  all('image[data-c]').forEach(i => i.setAttribute('href', src)); $('me').src = $('swimmer').src = src; $('stampName').textContent = o.name;
  all('[data-f=bg]').forEach(r => r.setAttribute('fill', BG[o.color]));
  all('text[data-n]').forEach(t => { t.textContent = o.name; t.style.fontSize = t.dataset.max + 'px'; const w = t.getComputedTextLength(); t.style.fontSize = Math.min(t.dataset.max, t.dataset.max * t.dataset.w / (w || 1)) + 'px'; });
  $('awn').innerHTML = Array.from({ length: 12 }, (_, i) => `<path d="M${50 + i * 45} 152h45v34a22.5 22.5 0 0 1-45 0z" fill="${i % 2 ? '#fffaf0' : o.color === 'milk' ? '#f7b7a3' : SW[o.color]}"/>`).join('');
}
function quote() {
  const b = +pick('base'), p = PLAN[b], inc = p ? p[3] : [];
  ADD.forEach((a, i) => { const has = inc.includes(i); $('add-' + i).disabled = has; $('addp-' + i).textContent = has ? '상품에 포함' : '+' + won(a[1]); });
  const adds = ADD.filter((_, i) => $('add-' + i).checked && !inc.includes(i)), items = [...(p ? [p] : []), ...adds], sum = items.reduce((n, x) => n + x[1], 0);
  $('total').textContent = sum ? won(sum) : '항목을 골라 주세요'; $('copy').disabled = !sum;
  const on = i => $('add-' + i).checked, alt = PLAN[2][1] + ADD.reduce((n, a, i) => n + (on(i) && !PLAN[2][3].includes(i) ? a[1] : 0), 0), cheaper = b < 2 && alt < sum;
  $('tip').hidden = !cheaper; if (cheaper) $('tipText').textContent = `홍보 패키지로 바꾸면 ${won(sum - alt)} 덜 듭니다.`;
  const hero = `${label(COLOR, pick('color'))}색 ${label(ANIMAL, pick('animal'))}, ${pick('hat') === 'none' ? '머리 장식 없음' : label(HAT, pick('hat')) + ' 장식'}`;
  const rows = [['가게 이름', shop()], ['캐릭터', hero], ...items.map(x => [x[0], won(x[1])])];
  $('slip').replaceChildren(...rows.map(([k, v]) => { const d = document.createElement('div'), t = document.createElement('dt'), e = document.createElement('dd'); t.textContent = k; e.textContent = v; d.append(t, e); return d; }));
  $('barSum').textContent = sum ? won(sum) : '비었어요'; $('stamp').classList.remove('on'); $('msg').hidden = true;
  $('msg').value = `[제작 문의]\n가게 이름: ${shop()}\n만든 캐릭터: ${hero}\n선택: ${items.map(x => x[0]).join(', ') || '없음'}\n예상 금액: ${sum ? won(sum) + ' (부가세 별도)' : '없음'}\n업종과 느낌: ${$('memo').value.trim() || '(미입력)'}`;
  $('ok').textContent = '';
}
let timer;
$('maker').addEventListener('submit', e => e.preventDefault());
$('maker').addEventListener('input', e => { clearTimeout(timer); timer = setTimeout(() => { character(); if (e.target.type === 'radio' && live) Maker.hop(); }, e.target.id === 'shop' ? 160 : 0); quote(); save(); });
$('order').addEventListener('input', () => { quote(); save(); });
$('rand').addEventListener('click', () => { for (const [n, l] of [['animal', ANIMAL], ['color', COLOR], ['hat', HAT]]) { const o = l.filter(x => x[0] !== pick(n)), e = $(`${n}-${o[Math.random() * o.length | 0][0]}`); e.checked = true; e.dispatchEvent(new Event('input', { bubbles: true })); } });
$('swap').addEventListener('click', () => { const e = $('base-2'); e.checked = true; e.dispatchEvent(new Event('input', { bubbles: true })); e.focus(); });
$('copy').addEventListener('click', async () => { $('stamp').classList.add('on'); try { await navigator.clipboard.writeText($('msg').value); $('ok').textContent = '문의 내용을 복사했습니다.'; } catch { $('msg').hidden = false; $('msg').select(); $('ok').textContent = '자동 복사가 막혀 있습니다. 아래 글을 복사해 주세요.'; } });
// 물길 메뉴: 스크롤한 만큼 내 캐릭터가 헤엄친다
const links = all('.way a'), stops = links.map(l => document.querySelector(l.getAttribute('href')));
const swim = () => { const y = innerHeight * .4, t = stops.map(s => s.getBoundingClientRect().top - y); let i = 0; const Z = stops.length - 1; while (i < Z && t[i + 1] <= 0) i++; const p = i < Z ? i + Math.min(1, Math.max(0, -t[i] / (t[i + 1] - t[i]))) : Z; $('swim').style.setProperty('--p', p.toFixed(3)); links.forEach((l, k) => k === i ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')); };
addEventListener('scroll', swim, { passive: true }); addEventListener('resize', swim); swim();
all('.bub').forEach((b, k) => b.innerHTML = Array.from({ length: 9 }, (_, i) => { const s = 12 + (i * 17 + k * 9) % 34; return `<i style="left:${[1, 96, 3, 94, 0, 97, 47, 95, 2][i]}%;width:${s}px;height:${s}px;animation-duration:${13 + i * 7 % 9}s;animation-delay:-${i * 3.1}s"></i>`; }).join(''));
const start = () => { character(); quote(); nightReady(); };
// 구역마다 표지판에 앉아 있는 친구들
const friends = () => all('[data-host]').forEach(i => { const [animal, color, hat] = i.dataset.host.split(' '); i.src = Maker.paint({ animal, color, hat }).toDataURL('image/webp', .9); });
Maker.ready().then(friends).catch(e => console.warn(e)).then(start);
document.fonts.load('40px Jua', '가나다' + shop()).then(character).catch(() => {});
}
