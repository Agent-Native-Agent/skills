// diagram-kit.js — 발표용 구조 다이어그램 SVG 키트 (의존성 0, 브라우저 · Node 공용)
//
// "Agent-Native Agent for R&D Management" 발표 그림(site-diagrams.js 의 rnd* 함수)의 그림 문법을 그대로 떼어 낸 것.
// 모든 함수는 SVG 조각 문자열을 돌려주고, 마지막에 S()/R() 가 <svg> 한 장으로 감싼다.
//
//   const K = DiagramKit;              // 브라우저: <script src="diagram-kit.js">  ·  Node: require('./diagram-kit.js')
//   const { T, B, P, C, F, N, D, W, bx, bc, BB, chips, chipsC, lbl, R } = K;
//   K.setId('mydg');                   // 그림마다 고유 id (화살 marker · class 범위)
//   let s = '', w = '';                // s = 도형 · 글, w = 연결선(맨 마지막에 그려 머리가 가리지 않게)
//   const a = bx(40, 60, 240, 80); s += BB(a, { tone: 'a', title: '제목', sub: '부제' });
//   ...
//   const svg = R('mydg', s + w, '그림 설명(aria)');   // 1200×540 캔버스
//
// 좌표 단위는 viewBox px. 글꼴은 감싸는 문서의 font-family 를 따른다(Pretendard 권장).
(function (root) {
  'use strict';

  // ---------- 공통 도구 ----------
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const rd = (n) => Math.round(n * 10) / 10;
  // 글자 폭 추정(px). 한글 · 한자 = 1em, 대문자 0.66em, 좁은 글자 0.3em, 나머지 0.56em. 굵게 +6%.
  function tw(s, fs, bold) {
    let w = 0;
    for (const ch of String(s)) {
      const c = ch.codePointAt(0);
      if (c >= 0x2e80) w += 1.0;
      else if (/[A-Z@#%&]/.test(ch)) w += 0.66;
      else if (/[mwMW]/.test(ch)) w += 0.82;
      else if (/[ilj.,:;'|!\s()\[\]]/.test(ch)) w += 0.3;
      else w += 0.56;
    }
    return w * fs * (bold ? 1.06 : 1);
  }

  let ID = 'd';
  const setId = (id) => { ID = id; };

  // ---------- 글 ----------
  // (x, y) = 글 덩어리의 세로 가운데. '\n' 으로 줄바꿈.
  // o: fs(14) b(굵게) c(색 클래스 t|ts|tw|ta|tg|tr|to|tn|tn2) a(start|middle|end) max(최대 폭 → 13px까지 축소) lh(1.3) halo(기본 true: 배경색 테두리로 선 위에서도 읽힘)
  function T(x, y, s, o = {}) {
    const fs0 = o.fs || 14, lines = String(s).split('\n');
    let fs = fs0;
    if (o.max) {
      const mw = Math.max(...lines.map((l) => tw(l, fs0, o.b)));
      if (mw > o.max) fs = Math.max(13, Math.floor((fs0 * o.max) / mw * 10) / 10);
    }
    const lh = fs * (o.lh || 1.3);
    const y0 = y - ((lines.length - 1) * lh) / 2 + fs * 0.36;
    const anchor = o.a === 'start' ? 'start' : o.a === 'end' ? 'end' : 'middle';
    return `<text x="${rd(x)}" y="${rd(y0)}" class="${o.c || 't'}${o.halo === false ? '' : ' hl'}" font-size="${fs}" text-anchor="${anchor}"${o.b ? ' font-weight="700"' : ''}>` +
      lines.map((l, i) => `<tspan x="${rd(x)}"${i ? ` dy="${rd(lh)}"` : ''}>${esc(l)}</tspan>`).join('') + '</text>';
  }
  // 톤별 제목 · 부제 글색
  const TC = { s: 't', m: 't', a: 'ta', n: 'tn', g: 't', c: 't', r: 't', o: 'to', k: 'tn', x: 't' };
  const SC = { s: 'ts', m: 'ts', a: 'ts', n: 'tn2', g: 'ts', c: 'ts', r: 'ts', o: 'ts', k: 'tn2', x: 'ts' };

  // ---------- 상자(모듈) ----------
  // tone: s(기본 흰 상자) m(옅은 회색 — 배경 · 보조) a(강조 파랑) n(네이비 — 핵심 · 행위 주체) g(초록 — 결과 · 승인)
  //       c(청록 테두리 — 흐름 노드) r(빨강 테두리 — 문제 · 위험) o(금색 — ANA · 제안 · 사람 판단) k(터미널) x(투명)
  // o: tone r(모서리 10) dash title sub fs(15) sfs(13) bold(기본 true) tc sc(글색 덮어쓰기) dy(글 세로 보정)
  function B(x, y, w, h, o = {}) {
    const tone = o.tone || 's';
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 10}" class="b${tone}${o.dash ? ' dsh' : ''}"/>`;
    if (o.title != null) {
      const tf = o.fs || 15, sf = o.sfs || 13;
      const tl = String(o.title).split('\n').length, sl = o.sub ? String(o.sub).split('\n').length : 0;
      const th = tl * tf * 1.28, sh = sl * sf * 1.3, gap = sl ? 5 : 0;
      const top = y + h / 2 - (th + gap + sh) / 2 + (o.dy || 0);
      s += T(x + w / 2, top + th / 2, o.title, { fs: tf, b: o.bold !== false, c: o.tc || TC[tone], max: w - 14, halo: false });
      if (sl) s += T(x + w / 2, top + th + gap + sh / 2, o.sub, { fs: sf, c: o.sc || SC[tone], max: w - 12, halo: false });
    }
    return s;
  }
  // 알약(칩 · 태그 · 원칙 이름표)
  const P = (x, y, w, h, t, tone, o = {}) => B(x, y, w, h, Object.assign({ tone, title: t, r: h / 2, fs: 13, bold: o.bold ?? false }, o));
  // 원(행위자: 사람 · 에이전트 · 외부 주체)
  function C(cx, cy, r, title, sub, tone = 'n') {
    let s = `<circle cx="${cx}" cy="${cy}" r="${r}" class="b${tone}"/>`;
    const tc = TC[tone], sc = SC[tone];
    if (sub) { s += T(cx, cy - 9, title, { fs: 15, b: true, c: tc, max: r * 1.8, halo: false }) + T(cx, cy + 12, sub, { fs: 13, c: sc, max: r * 1.8, halo: false }); }
    else s += T(cx, cy, title, { fs: 15, b: true, c: tc, max: r * 1.8, halo: false });
    return s;
  }
  // 단순 꺾은선 화살표(marker 사용): pts = [[x,y],…], k = n|a|c|g|r|o. 축 · 눈금 같은 보조선에만. 도형 연결은 W().
  function A(pts, o = {}) {
    const k = o.k || 'n';
    const d = 'M' + pts.map((p) => p.join(' ')).join(' L');
    return `<path d="${d}" class="l${k}${o.dash ? ' dsh' : ''}"${o.end === false ? '' : ` marker-end="url(#${ID}-m${k})"`}${o.both ? ` marker-start="url(#${ID}-m${k})"` : ''}/>`;
  }
  // 자유 곡선 화살표(path d 직접)
  function Q(d, o = {}) {
    const k = o.k || 'n';
    return `<path d="${d}" class="l${k}${o.dash ? ' dsh' : ''}" marker-end="url(#${ID}-m${k})"${o.both ? ` marker-start="url(#${ID}-m${k})"` : ''}/>`;
  }
  // 점선 묶음 틀(경계 · 소유 범위) + 왼쪽 위 이름. k: o(금색 = ANA 하나) a(파랑 = 공통 · 제어) c(청록 = 실행 환경) g(초록 = 진화) n(회색 = 기타 · 범위 밖)
  function F(x, y, w, h, label, k = 'o', o = {}) {
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${o.r ?? 14}" class="f${k}"/>`;
    if (label) s += T(x + 14, y + 20, label, { a: 'start', b: true, fs: o.fs || 14, c: o.c || ({ o: 'to', a: 'ta', c: 'ta', g: 'tg', n: 'ts' }[k]), max: o.max });
    return s;
  }
  // 번호 표식 ①②③ (지름 22). k: a(파랑) o(금색) g(초록)
  const N = (x, y, n, k = 'a') => `<circle cx="${x}" cy="${y}" r="11" class="nb${k}"/>` + T(x, y, n, { fs: 13, b: true, c: k === 'o' ? 'tno' : 'tn', halo: false });
  // 파일(모서리 접힌 문서) — 파일 · 산출물 · 설정
  function D(x, y, w, h, title, sub, tone = 's') {
    const f = 12;
    return `<path d="M${x} ${y + 6} Q${x} ${y} ${x + 6} ${y} L${x + w - f} ${y} L${x + w} ${y + f} L${x + w} ${y + h - 6} Q${x + w} ${y + h} ${x + w - 6} ${y + h} L${x + 6} ${y + h} Q${x} ${y + h} ${x} ${y + h - 6} Z" class="b${tone}"/>` +
      `<path d="M${x + w - f} ${y} L${x + w - f} ${y + f} L${x + w} ${y + f}" class="ln0"/>` +
      B(x, y, w, h, { tone: 'x', title, sub, fs: 14 }).replace(/^<rect[^>]*\/>/, '');
  }
  // 체크 상자
  const CB = (x, y, on) => `<rect x="${x}" y="${y}" width="14" height="14" rx="3" class="${on ? 'cbon' : 'cb'}"/>` + (on ? `<path d="M${x + 3} ${y + 7.5} L${x + 6} ${y + 10.5} L${x + 11} ${y + 4}" class="ck"/>` : '');
  // 원통(DB · 저장소)
  function DB(x, y, w, h, title, sub, tone = 'm') {
    const e = Math.min(10, h * 0.18);
    return `<path d="M${x} ${y + e} A${w / 2} ${e} 0 0 1 ${x + w} ${y + e} L${x + w} ${y + h - e} A${w / 2} ${e} 0 0 1 ${x} ${y + h - e} Z" class="b${tone}"/>` +
      `<path d="M${x} ${y + e} A${w / 2} ${e} 0 0 0 ${x + w} ${y + e}" class="ln0"/>` +
      B(x, y + e * 0.6, w, h - e * 0.6, { tone: 'x', title, sub, fs: 14 }).replace(/^<rect[^>]*\/>/, '');
  }

  // ---------- 색 토큰 (인쇄 안전: 반투명 · color-mix · 그림자 없이 섞은 값을 직접 쓴다) ----------
  const THEMES = {
    light: { surface: '#FFFFFF', surface2: '#F0F3F7', text: '#131A24', sub: '#46505E', weak: '#6B7684', weak60: '#A6ADB5', line: '#E3E7EC',
      acc: '#2F6BD8', accWeak: '#E8F0FD', accText: '#1F55B8', cyan: '#35B6E8', navy1: '#122B52', navy2: '#2A5FB8', red: '#E5484D', ok: '#1A9E5B',
      gold: '#94650F', goldBg: '#FBF3E1', onNavySub: '#D0D5DC' },
    dark: { surface: '#161B22', surface2: '#1C222B', text: '#EEF1F5', sub: '#BAC2CD', weak: '#8A94A3', weak60: '#5C646F', line: '#262D38',
      acc: '#5B93F0', accWeak: '#1A2A45', accText: '#8DB5F7', cyan: '#6FD3F7', navy1: '#122B52', navy2: '#2A5FB8', red: '#E5484D', ok: '#1A9E5B',
      gold: '#F2C24A', goldBg: '#302F27', onNavySub: '#D0D5DC' },
  };
  let THEME = 'light';
  const setTheme = (name, over) => { THEME = name; if (over) THEMES[name] = Object.assign({}, THEMES[name] || THEMES.light, over); };
  const vars = (v) => `--dg-surface:${v.surface};--dg-surface2:${v.surface2};--dg-text:${v.text};--dg-sub:${v.sub};--dg-weak:${v.weak};--dg-weak60:${v.weak60};--dg-line:${v.line};` +
    `--dg-acc:${v.acc};--dg-acc-weak:${v.accWeak};--dg-acc-text:${v.accText};--dg-cyan:${v.cyan};--dg-navy1:${v.navy1};--dg-navy2:${v.navy2};--dg-red:${v.red};--dg-ok:${v.ok};` +
    `--dg-gold:${v.gold};--dg-gold-bg:${v.goldBg};--dg-on-navy-sub:${v.onNavySub}`;
  const STYLE = (id) => {
    const c = `.sdg-${id}`;
    return `
${c}{${vars(THEMES[THEME] || THEMES.light)}}
${c} text{font-family:inherit}
${c} .t{fill:var(--dg-text)}${c} .ts{fill:var(--dg-sub)}${c} .tw{fill:var(--dg-weak)}
${c} .ta{fill:var(--dg-acc-text)}${c} .tg{fill:var(--dg-ok)}${c} .tr{fill:var(--dg-red)}${c} .to{fill:var(--dg-gold)}
${c} .tn{fill:#fff}${c} .tn2{fill:var(--dg-on-navy-sub)}${c} .tno{fill:#1b1403}
${c} .hl{paint-order:stroke;stroke:var(--dg-surface);stroke-width:4px;stroke-linejoin:round}
${c} .bs{fill:var(--dg-surface);stroke:var(--dg-weak60);stroke-width:1.5}
${c} .bm{fill:var(--dg-surface2);stroke:var(--dg-line);stroke-width:1.5}
${c} .ba{fill:var(--dg-acc-weak);stroke:var(--dg-acc);stroke-width:2}
${c} .bn{fill:var(--dg-navy1);stroke:var(--dg-cyan);stroke-width:2}
${c} .bg{fill:var(--dg-surface);stroke:var(--dg-ok);stroke-width:2}
${c} .bc{fill:var(--dg-surface);stroke:var(--dg-cyan);stroke-width:2}
${c} .br{fill:var(--dg-surface);stroke:var(--dg-red);stroke-width:2}
${c} .bo{fill:var(--dg-gold-bg);stroke:var(--dg-gold);stroke-width:2}
${c} .bk{fill:var(--dg-navy1);stroke:var(--dg-navy2);stroke-width:1.5}
${c} .bx{fill:none;stroke:none}
${c} .bacc{fill:var(--dg-acc);stroke:none}
${c} .dsh{stroke-dasharray:6 5}
${c} .ln,${c} .ln0{fill:none;stroke:var(--dg-weak);stroke-width:1.6}
${c} .la{fill:none;stroke:var(--dg-acc);stroke-width:2.2}
${c} .lc{fill:none;stroke:var(--dg-cyan);stroke-width:2.4}
${c} .lg{fill:none;stroke:var(--dg-ok);stroke-width:2.4}
${c} .lr{fill:none;stroke:var(--dg-red);stroke-width:2.2}
${c} .lo{fill:none;stroke:var(--dg-gold);stroke-width:2.4}
${c} .fo{fill:none;stroke:var(--dg-gold);stroke-width:1.8;stroke-dasharray:8 6}
${c} .fa{fill:none;stroke:var(--dg-acc);stroke-width:1.6;stroke-dasharray:7 6}
${c} .fc{fill:none;stroke:var(--dg-cyan);stroke-width:1.6;stroke-dasharray:6 5}
${c} .fg{fill:none;stroke:var(--dg-ok);stroke-width:1.6;stroke-dasharray:7 6}
${c} .fn{fill:none;stroke:var(--dg-weak);stroke-width:1.4;stroke-dasharray:6 5}
${c} .nba{fill:var(--dg-acc)}${c} .nbo{fill:var(--dg-gold)}${c} .nbg{fill:var(--dg-ok)}
${c} .mn{fill:var(--dg-weak)}${c} .ma{fill:var(--dg-acc)}${c} .mc{fill:var(--dg-cyan)}${c} .mg{fill:var(--dg-ok)}${c} .mr{fill:var(--dg-red)}${c} .mo{fill:var(--dg-gold)}
${c} .cb{fill:var(--dg-surface);stroke:var(--dg-weak);stroke-width:1.5}${c} .cbon{fill:var(--dg-ok);stroke:var(--dg-ok);stroke-width:1.5}
${c} .ck{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
${c} .bgfill{fill:var(--dg-surface)}
`;
  };
  // 최종 SVG. bg: true 면 바탕을 surface 색으로 칠한다(PNG · 단독 파일용).
  function S(id, w, h, aria, body, o = {}) {
    const mk = ['n', 'a', 'c', 'g', 'r', 'o'].map((k) =>
      `<marker id="${id}-m${k}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0.5 L10 5 L0 9.5 z" class="m${k}"/></marker>`).join('');
    const bg = o.bg ? `<rect x="0" y="0" width="${w}" height="${h}" class="bgfill"/>` : '';
    return `<svg xmlns="http://www.w3.org/2000/svg" class="sdg sdg-${id}" data-dg="${id}" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${esc(aria)}" style="font-family:inherit"><defs>${mk}</defs><style>${STYLE(id)}</style>${bg}${body}</svg>`;
  }

  // ---------- 슬라이드 캔버스 1200×540 ----------
  const RW = 1200, RH = 540;
  const R = (id, body, aria, h, o) => S(id, RW, h || RH, aria, body, o);

  // ---------- 칩 줄 ----------
  const cwid = (arr, fs, bold) => arr.reduce((a, t) => a + Math.ceil(tw(t, fs, bold)) + 26, 0);
  // 왼쪽 정렬 칩 줄. o: h(30) fs(14) g(간격 8) bold cross(취소선 = '없앤 것')
  function chips(x, y, arr, tone, o = {}) {
    const h = o.h || 30, fs = o.fs || 14, g = o.g ?? 8; let s = '', cx = x;
    for (const t of arr) { const w = Math.ceil(tw(t, fs, o.bold)) + 26; s += P(cx, y, w, h, t, tone, { fs, bold: !!o.bold }); if (o.cross) s += `<path d="M${cx + 6} ${y + h / 2} L${cx + w - 6} ${y + h / 2}" class="lr"/>`; cx += w + g; }
    return s;
  }
  // 가운데 정렬 칩 줄(cx = 줄의 가운데)
  const chipsC = (cx, y, arr, tone, o = {}) => chips(cx - (cwid(arr, o.fs || 14, o.bold) + (arr.length - 1) * (o.g ?? 8)) / 2, y, arr, tone, o);
  // 작은 설명 글(13px 보조색)
  const lbl = (x, y, s, o = {}) => T(x, y, s, Object.assign({ fs: 13, c: 'ts' }, o));

  // ---------- 도형 객체 ----------
  const bx = (x, y, w, h) => ({ x, y, w, h });                                   // 사각 영역
  const bc = (cx, cy, r) => ({ x: cx - r, y: cy - r, w: 2 * r, h: 2 * r, cx, cy, r }); // 원 영역
  const BB = (b, o) => B(b.x, b.y, b.w, b.h, o);
  // 변 위의 한 점: side l|r|t|b, k = 변을 따라 0~1(기본 0.5) → [x, y, nx, ny](밖을 향한 법선)
  // 원은 k ≠ 0.5 이면 side 방향에서 ±60° 범위의 각도로 바뀐다.
  function ep(b, side, k = 0.5) {
    if (b.r && k !== 0.5) {
      const base = { r: 0, b: 90, l: 180, t: 270 }[side], ang = (base + (k - 0.5) * 120) * Math.PI / 180;
      const nx = Math.cos(ang), ny = Math.sin(ang); return [b.cx + nx * b.r, b.cy + ny * b.r, nx, ny];
    }
    if (side === 'l') return [b.x, b.y + b.h * k, -1, 0];
    if (side === 'r') return [b.x + b.w, b.y + b.h * k, 1, 0];
    if (side === 't') return [b.x + b.w * k, b.y, 0, -1];
    return [b.x + b.w * k, b.y + b.h, 0, 1];
  }
  const MK = { n: 'ts', a: 'ta', c: 'ta', g: 'tg', r: 'tr', o: 'to' };

  // ---------- 연결선 W ----------
  // a, b = 도형 객체(+ sa/sb 변 l|r|t|b) 또는 [x, y, nx, ny].
  // o: k(색 n|a|c|g|r|o) dash both(양방향) ka kb(변 위 비율) c(곡률 px) via([[x,y]…] 직각 꺾은선 경유점)
  //    t(이름표) tx ty(이름표 위치 보정, 기본 ty -12 = 선 위) ta(정렬) fs(13)
  // 규칙: 마주 보는 두 변의 점이 한 줄(가로 또는 세로)이면 직선, 아니면 3차 곡선(법선 방향으로 dist×0.42 당김).
  //       머리는 길이 11 · 폭 9.2 삼각형을 직접 그리고, 선은 머리 밑동에서 끝난다. 도형 변에서 2px 띄운다.
  function W(a, sa, b, sb, o = {}) {
    const P1 = Array.isArray(a) ? a : ep(a, sa, o.ka ?? 0.5), P2 = Array.isArray(b) ? b : ep(b, sb, o.kb ?? 0.5);
    const g1 = 2, g2 = 2;
    const p1 = [P1[0] + P1[2] * g1, P1[1] + P1[3] * g1], p2 = [P2[0] + P2[2] * g2, P2[1] + P2[3] * g2];
    let d, mid;
    if (o.via) {
      const pts = [p1, ...o.via, p2]; d = 'M' + pts.map((p) => `${rd(p[0])} ${rd(p[1])}`).join(' L');
      const m = o.via[Math.floor((o.via.length - 1) / 2)], n2 = o.via[Math.floor((o.via.length - 1) / 2) + 1] || p2; mid = [(m[0] + n2[0]) / 2, (m[1] + n2[1]) / 2];
    } else {
      const straight = Math.abs(P1[2] + P2[2]) < 1e-6 && Math.abs(P1[3] + P2[3]) < 1e-6 && (P1[2] ? Math.abs(p1[1] - p2[1]) < 0.5 : Math.abs(p1[0] - p2[0]) < 0.5);
      if (straight) { d = `M${rd(p1[0])} ${rd(p1[1])} L${rd(p2[0])} ${rd(p2[1])}`; mid = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2]; }
      else {
        const dist = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), c = o.c ?? Math.max(28, dist * 0.42);
        const c1 = [p1[0] + P1[2] * c, p1[1] + P1[3] * c], c2 = [p2[0] + P2[2] * c, p2[1] + P2[3] * c];
        d = `M${rd(p1[0])} ${rd(p1[1])} C${rd(c1[0])} ${rd(c1[1])} ${rd(c2[0])} ${rd(c2[1])} ${rd(p2[0])} ${rd(p2[1])}`;
        mid = [(p1[0] + 3 * c1[0] + 3 * c2[0] + p2[0]) / 8, (p1[1] + 3 * c1[1] + 3 * c2[1] + p2[1]) / 8];
      }
    }
    const k = o.k || 'n';
    const HL = 11, HW = 4.6;
    const pts2 = d.replace(/[MLC]/g, ' ').trim().split(/\s+/).map(Number), xy = []; for (let i = 0; i < pts2.length; i += 2) xy.push([pts2[i], pts2[i + 1]]);
    const head = (tip, from) => { let dx = tip[0] - from[0], dy = tip[1] - from[1]; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L; const bx0 = tip[0] - dx * HL, by0 = tip[1] - dy * HL;
      return { base: [bx0, by0], poly: `<path d="M${rd(tip[0])} ${rd(tip[1])} L${rd(bx0 - dy * HW)} ${rd(by0 + dx * HW)} L${rd(bx0 + dy * HW)} ${rd(by0 - dx * HW)} Z" class="m${k}"/>` }; };
    let heads = '';
    if (o.end !== false) { const hE = head(xy[xy.length - 1], xy[xy.length - 2]); xy[xy.length - 1] = hE.base; heads = hE.poly; }
    if (o.both) { const hS = head(xy[0], xy[1]); xy[0] = hS.base; heads += hS.poly; }
    const isC = /C/.test(d); d = 'M' + rd(xy[0][0]) + ' ' + rd(xy[0][1]) + (isC ? ' C' + xy.slice(1).map((p) => rd(p[0]) + ' ' + rd(p[1])).join(' ') : xy.slice(1).map((p) => ' L' + rd(p[0]) + ' ' + rd(p[1])).join(''));
    let s = `<path d="${d}" class="l${k}${o.dash ? ' dsh' : ''}" stroke-linejoin="round" data-w="1"/>` + heads;
    if (o.t) s += T(mid[0] + (o.tx || 0), mid[1] + (o.ty ?? -12), o.t, { fs: o.fs || 13, b: true, c: MK[k], a: o.ta });
    return s;
  }

  // ---------- 범례(선 뜻풀이) ----------
  // items = [[k, dash, '글'], …] → 오른쪽 아래 등에 한 줄로. x,y = 왼쪽 시작 · 세로 가운데
  function legend(x, y, items, o = {}) {
    let s = '', cx = x; const fs = o.fs || 12.5;
    for (const [k, dash, t] of items) {
      s += `<path d="M${cx} ${y} L${cx + 26} ${y}" class="l${k}${dash ? ' dsh' : ''}"/><path d="M${cx + 32} ${y} L${cx + 23} ${y - 4.4} L${cx + 23} ${y + 4.4} Z" class="m${k}"/>`;
      s += T(cx + 40, y, t, { a: 'start', fs, c: 'ts' });
      cx += 48 + Math.ceil(tw(t, fs)) + 18;
    }
    return s;
  }

  const K = { MK, esc, rd, tw, setId, setTheme, THEMES, T, B, P, C, A, Q, F, N, D, DB, CB, S, R, RW, RH, cwid, chips, chipsC, lbl, bx, bc, BB, ep, W, legend };
  root.DiagramKit = K;
  if (typeof module !== 'undefined' && module.exports) module.exports = K;
})(typeof window !== 'undefined' ? window : globalThis);
