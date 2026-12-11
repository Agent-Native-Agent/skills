#!/usr/bin/env node
// render.cjs — 다이어그램 JS 파일을 SVG · PNG · PDF 로 찍고, 배치 검사(check.json)를 만든다.
//
// 사용: node scripts/render.cjs <diagrams.js> [출력 폴더] [--only 이름,이름] [--dark] [--pdf] [--no-png] [--scale 2]
//   <diagrams.js> 는 { 이름: () => '<svg…>' } 를 module.exports 로 내보내거나 window.DIAGRAMS 에 넣는다.
//   (diagram-kit.js 는 자동으로 전역 DiagramKit 으로 먼저 읽힌다.)
//   출력: <폴더>/<이름>.svg(바탕 포함 단독 파일) · <이름>.png(기본 2배) · diagrams.pdf(--pdf, 한 장에 한 그림) · check.json
// 필요: playwright 또는 playwright-core (npm i -D playwright && npx playwright install chromium)
//   CHROME=/path/to/chrome 를 주면 그 브라우저를 쓴다. 글꼴은 Pretendard(CDN) → 없으면 시스템 글꼴.
//
// 검사(자동) — 단서일 뿐, 반드시 PNG 를 눈으로 본다:
//   · canvas        글 · 도형이 캔버스 밖으로 나감                                    [error]
//   · box-overflow  상자 안 글이 상자 테두리 밖으로 나감(안쪽 여백 3px 미만)            [error]
//   · text-overlap  글끼리 겹침                                                       [error]
//   · line-through  연결선이 관계없는 상자 · 원을 관통(양 끝을 품은 상자는 제외)         [error]
//   · line-text     연결선이 상자 안 글을 지나감                                       [warn]
//   · label-edge    떠 있는 이름표가 상자 테두리에 걸침                                 [warn]
//   · shape-overlap 형제 상자끼리 일부만 겹침(포함 관계는 정상)                          [warn]
//   · small-text    12px 미만 글                                                      [warn]
//   · crowded       상자 사이 간격 6px 미만(붙어 보임)                                   [warn]
const path = require('path'), fs = require('fs');
let pw; for (const m of ['playwright', 'playwright-core']) { try { pw = require(m); break; } catch {} }
if (!pw) { console.error('playwright 가 없습니다: npm i -D playwright && npx playwright install chromium'); process.exit(1); }
const args = process.argv.slice(2), flags = new Set(args.filter((a) => a.startsWith('--')));
const val = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : '');
const pos = args.filter((a, i) => !a.startsWith('--') && !['--only', '--scale'].includes(args[i - 1]));
const [file, outDir = 'out'] = pos;
if (!file) { console.error('사용: node render.cjs <diagrams.js> [출력 폴더] [--only a,b] [--dark] [--pdf] [--no-png]'); process.exit(1); }
const only = val('--only') ? new Set(val('--only').split(',')) : null, scale = Number(val('--scale')) || 2;
fs.mkdirSync(outDir, { recursive: true });

const kitPath = path.join(__dirname, '..', 'assets', 'diagram-kit.js');
const K = require(kitPath); globalThis.DiagramKit = K;
if (flags.has('--dark')) K.setTheme('dark');
const mod = require(path.resolve(file));
const all = (mod && Object.keys(mod).length ? mod : globalThis.DIAGRAMS) || {};
const names = Object.keys(all).filter((n) => typeof all[n] === 'function' && (!only || only.has(n)));
if (!names.length) { console.error('그림 함수를 찾지 못했다(module.exports = { 이름: () => svg })'); process.exit(1); }
const svgs = names.map((n) => { try { return all[n](); } catch (e) { console.error(`${n}: ${e.message}`); process.exit(1); } });

const FONT = '"Pretendard Variable",Pretendard,"Noto Sans KR","Noto Sans CJK KR",-apple-system,system-ui,sans-serif';
const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
<style>html,body{margin:0;background:${flags.has('--dark') ? K.THEMES.dark.surface : '#fff'}}body{font-family:${FONT}}.dg{width:1200px;margin:0 0 40px}.dg svg{display:block;width:1200px;height:auto}</style></head><body>
${svgs.map((s, i) => `<div class="dg" id="dg${i}">${s}</div>`).join('\n')}</body></html>`;
const tmp = path.join(outDir, '_render.html'); fs.writeFileSync(tmp, html);

(async () => {
  const b = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  try {
    const p = await b.newPage({ viewport: { width: 1200, height: 800 }, deviceScaleFactor: scale });
    await p.goto('file://' + path.resolve(tmp), { waitUntil: 'networkidle', timeout: 60000 }).catch(() => {});
    await p.evaluate(() => document.fonts.ready);
    const report = await p.evaluate(() => {
      const res = [];
      document.querySelectorAll('.dg').forEach((wrap) => {
        const svg = wrap.querySelector('svg'), name = svg.dataset.dg || wrap.id, out = [];
        const vb = svg.viewBox.baseVal, W0 = vb.width, H0 = vb.height;
        const bb = (el) => { const r = el.getBBox(); return { x: r.x, y: r.y, w: r.width, h: r.height, x2: r.x + r.width, y2: r.y + r.height }; };
        const inside = (a, b, pad = 0) => a.x >= b.x + pad && a.y >= b.y + pad && a.x2 <= b.x2 - pad && a.y2 <= b.y2 - pad;
        const inter = (a, b, sh = 0) => a.x + sh < b.x2 - sh && b.x + sh < a.x2 - sh && a.y + sh < b.y2 - sh && b.y + sh < a.y2 - sh;
        const ptIn = (pt, s, inset) => s.circle ? Math.hypot(pt.x - s.cx, pt.y - s.cy) < s.r - inset : pt.x > s.x + inset && pt.x < s.x2 - inset && pt.y > s.y + inset && pt.y < s.y2 - inset;
        const txt = (el) => el.textContent.trim().slice(0, 28);
        // 도형: class b* (bx 제외) rect · circle · path(파일 · DB)
        const shapes = [...svg.querySelectorAll('rect,circle,path')].filter((el) => /(^|\s)b[smangcrok](\s|$)/.test(el.getAttribute('class') || '')).map((el) => {
          const r = bb(el); const c = el.tagName === 'circle';
          return Object.assign(r, { el, circle: c, cx: c ? +el.getAttribute('cx') : 0, cy: c ? +el.getAttribute('cy') : 0, r: c ? +el.getAttribute('r') : 0, area: r.w * r.h });
        });
        const texts = [...svg.querySelectorAll('text')].map((el) => ({ el, r: bb(el), halo: /\bhl\b/.test(el.getAttribute('class')), fs: parseFloat(el.getAttribute('font-size')) }));
        // 글이 속한 가장 작은 도형(글 가운데점 기준)
        texts.forEach((t) => {
          const c = { x: t.r.x + t.r.w / 2, y: t.r.y + t.r.h / 2 };
          t.host = shapes.filter((s) => ptIn(c, s, 0)).sort((a, b) => a.area - b.area)[0] || null;
        });
        // canvas
        [...texts.map((t) => ({ r: t.r, n: '글 "' + txt(t.el) + '"' })), ...shapes.map((s) => ({ r: s, n: '도형' }))].forEach(({ r, n }) => {
          if (r.x < -0.5 || r.y < -0.5 || r.x2 > W0 + 0.5 || r.y2 > H0 + 0.5) out.push({ kind: 'canvas', level: 'error', msg: `${n} 캔버스 밖 (${Math.round(r.x)},${Math.round(r.y)} ~ ${Math.round(r.x2)},${Math.round(r.y2)} / ${W0}×${H0})` });
        });
        // box-overflow · label-edge · small-text
        texts.forEach((t) => {
          if (t.fs < 12) out.push({ kind: 'small-text', level: 'warn', msg: `${t.fs}px 글 "${txt(t.el)}" — 12px 이상 권장` });
          if (t.host && !t.halo) {
            const s = t.host, pad = s.circle ? 0 : 3;
            const ok = s.circle ? [[t.r.x, t.r.y], [t.r.x2, t.r.y], [t.r.x, t.r.y2], [t.r.x2, t.r.y2]].every(([x, y]) => Math.hypot(x - s.cx, y - s.cy) <= s.r + 2) : inside(t.r, s, pad);
            if (!ok) out.push({ kind: 'box-overflow', level: 'error', msg: `글 "${txt(t.el)}" 이 상자 밖으로 (글 ${Math.round(t.r.w)}×${Math.round(t.r.h)} / 상자 ${Math.round(s.w)}×${Math.round(s.h)})` });
          }
          if (t.halo) shapes.forEach((s) => { if (!s.circle && inter(t.r, s, 1) && !inside(t.r, s, 0) && !inside(s, t.r, 0)) out.push({ kind: 'label-edge', level: 'warn', msg: `이름표 "${txt(t.el)}" 가 상자 테두리에 걸침` }); });
        });
        // text-overlap
        for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) {
          const a = texts[i].r, c = texts[j].r; if (inter(a, c, 1.5)) out.push({ kind: 'text-overlap', level: 'error', msg: `글 겹침: "${txt(texts[i].el)}" ↔ "${txt(texts[j].el)}"` });
        }
        // shape-overlap · crowded (형제 = 서로 포함하지 않는 도형)
        for (let i = 0; i < shapes.length; i++) for (let j = i + 1; j < shapes.length; j++) {
          const a = shapes[i], c = shapes[j]; if (inside(a, c, -0.5) || inside(c, a, -0.5)) continue;
          if (inter(a, c, 0.5)) out.push({ kind: 'shape-overlap', level: 'warn', msg: `도형 일부 겹침 (${Math.round(a.x)},${Math.round(a.y)} ${Math.round(a.w)}×${Math.round(a.h)}) ↔ (${Math.round(c.x)},${Math.round(c.y)} ${Math.round(c.w)}×${Math.round(c.h)})` });
          else {
            const gx = Math.max(a.x - c.x2, c.x - a.x2), gy = Math.max(a.y - c.y2, c.y - a.y2);
            const g = gx < 0 ? gy : gy < 0 ? gx : 99; if (g >= 0 && g < 6) out.push({ kind: 'crowded', level: 'warn', msg: `도형 간격 ${g.toFixed(1)}px (${Math.round(a.x)},${Math.round(a.y)}) ↔ (${Math.round(c.x)},${Math.round(c.y)})` });
          }
        }
        // line-through · line-text: 연결선(data-w) 을 4px 간격으로 따라가며 검사
        svg.querySelectorAll('path[data-w]').forEach((ln) => {
          const L = ln.getTotalLength(); if (L < 12) return;
          const P0 = ln.getPointAtLength(0), P1 = ln.getPointAtLength(L);
          const ends = shapes.filter((s) => ptIn(P0, s, -4) || ptIn(P1, s, -4)); // 끝점 근처 상자와 그 상자를 품은 틀 상자
          const free = shapes.filter((s) => !ends.includes(s) && !ends.some((e) => inside(e, s, -0.5)));
          const hit = new Set(), hitT = new Set();
          for (let d = 6; d < L - 6; d += 4) {
            const pt = ln.getPointAtLength(d);
            free.forEach((s) => { if (ptIn(pt, s, 3)) hit.add(s); });
            texts.forEach((t) => { if (!t.halo && pt.x > t.r.x && pt.x < t.r.x2 && pt.y > t.r.y && pt.y < t.r.y2 && !ends.includes(t.host)) hitT.add(t); });
          }
          const from = `(${Math.round(P0.x)},${Math.round(P0.y)})→(${Math.round(P1.x)},${Math.round(P1.y)})`;
          hit.forEach((s) => out.push({ kind: 'line-through', level: 'error', msg: `선 ${from} 이 도형 (${Math.round(s.x)},${Math.round(s.y)} ${Math.round(s.w)}×${Math.round(s.h)}) 을 관통 — via 로 돌아가거나 ka/kb 로 옮긴다` }));
          hitT.forEach((t) => out.push({ kind: 'line-text', level: 'warn', msg: `선 ${from} 이 글 "${txt(t.el)}" 위를 지남` }));
        });
        res.push({ name, size: `${W0}×${H0}`, issues: out });
      });
      return res;
    });
    // 파일 쓰기
    for (let i = 0; i < names.length; i++) {
      const n = names[i];
      const standalone = svgs[i].replace('<svg ', `<svg font-family='${FONT.replace(/"/g, '')}' `).replace(/(<style>[\s\S]*?<\/style>)/, `$1<rect x="0" y="0" width="100%" height="100%" class="bgfill"/>`);
      fs.writeFileSync(path.join(outDir, n + '.svg'), standalone);
      if (!flags.has('--no-png')) await p.locator(`#dg${i} svg`).screenshot({ path: path.join(outDir, n + '.png') });
    }
    if (flags.has('--pdf')) {
      const vbs = svgs.map((s) => /viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(s)).map((m) => [+m[1], +m[2]]);
      const [w0, h0] = vbs[0];
      await p.addStyleTag({ content: `@page{size:${w0}px ${h0}px;margin:0}.dg{margin:0;page-break-after:always;break-after:page}.dg svg{width:${w0}px}` });
      await p.pdf({ path: path.join(outDir, 'diagrams.pdf'), width: w0 + 'px', height: h0 + 'px', printBackground: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
    }
    fs.writeFileSync(path.join(outDir, 'check.json'), JSON.stringify(report, null, 2));
    fs.unlinkSync(tmp);
    let nErr = 0, nWarn = 0;
    for (const r of report) {
      const e = r.issues.filter((x) => x.level === 'error'), w = r.issues.filter((x) => x.level === 'warn'); nErr += e.length; nWarn += w.length;
      console.log(`${e.length ? '✗' : w.length ? '△' : '✓'} ${r.name} ${r.size}${e.length || w.length ? `  오류 ${e.length} · 경고 ${w.length}` : ''}`);
      for (const x of [...e, ...w].slice(0, flags.has('--all') ? 999 : 8)) console.log(`    [${x.kind}] ${x.msg}`);
    }
    console.log(`\n그림 ${report.length}장 · 오류 ${nErr} · 경고 ${nWarn} → ${path.resolve(outDir)}`);
    process.exitCode = nErr ? 2 : 0;
  } finally { await b.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
