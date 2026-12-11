#!/usr/bin/env node
// render.cjs — report.html 을 A4 PDF 로 찍고, 쪽마다 검토용 PNG 와 배치 · 인쇄 검사(check.json)를 만든다.
//
// 사용: node scripts/render.cjs <report.html> [출력 폴더] [--png] [--only 2,4-5]
//   출력: <폴더>/report.pdf , <폴더>/page-01.png …(--png 또는 --only), <폴더>/check.json
// 필요: playwright 또는 playwright-core (npm i -D playwright && npx playwright install chromium)
//   CHROME=/path/to/chrome 를 주면 그 브라우저를 쓴다(playwright-core 만 있을 때).
//
// 검사(자동):
//   · overflow       본문이 바닥글까지 넘침(84%까지 줄여도) — 블록을 줄이거나 구역을 나눈다
//   · shrunk         글이 많아 그 쪽을 줄였음(90% 미만이면 경고) — 글자가 작아진다
//   · image          그림을 못 읽음(경로 오류)
//   · clip           글이 자기 칸 밖으로 잘림(한 줄 고정 칸)
//   · print-unsafe   그림자 · 반투명 색 · 방사형 그라데이션 · 마스크 — 일부 PDF 뷰어에서 회색 사각형이 된다
// 검사는 단서일 뿐 — 반드시 PNG 를 눈으로 본다.
const path = require('path'), fs = require('fs');
let pw; for (const m of ['playwright', 'playwright-core']) { try { pw = require(m); break; } catch {} }
if (!pw) { console.error('playwright 가 없습니다: npm i -D playwright && npx playwright install chromium'); process.exit(1); }
const args = process.argv.slice(2), flags = new Set(args.filter((a) => a.startsWith('--')));
const onlyArg = args.includes('--only') ? args[args.indexOf('--only') + 1] : '';
const pos = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--only');
const [file, outDir = 'out'] = pos;
if (!file) { console.error('사용: node render.cjs <report.html> [출력 폴더] [--png] [--only 2,4-5]'); process.exit(1); }
const only = onlyArg ? new Set(onlyArg.split(',').flatMap((r) => { const [a, b] = r.split('-').map(Number); return b ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a]; })) : null;
fs.mkdirSync(outDir, { recursive: true });
const url = /^https?:/.test(file) ? file : 'file://' + path.resolve(file);

(async () => {
  const b = await pw.chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  try {
    const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 2 });
    const errs = []; p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
    await p.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await p.waitForSelector('body[data-ready]', { timeout: 30000 });
    if (await p.evaluate(() => document.body.dataset.ready === 'error')) throw new Error(await p.evaluate(() => document.body.innerText));
    const report = await p.evaluate(() => {
      const out = [], pages = [...document.querySelectorAll('#rpt .pg')];
      const alpha = (c) => { const m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return 1; const v = m[1].split(/[,\s/]+/).filter(Boolean); return v.length > 3 ? parseFloat(v[3]) : 1; };
      pages.forEach((pg, i) => {
        const no = i + 1, pc = pg.querySelector('.pc');
        if (pg.dataset.overflow) out.push({ page: no, kind: 'overflow', msg: `본문이 ${pg.dataset.overflow}mm 넘침 — 블록을 줄이거나 구역을 나눈다` });
        const z = pc && parseFloat(pc.style.zoom || 1); if (z && z < 0.9) out.push({ page: no, kind: 'shrunk', msg: `글이 많아 ${Math.round(z * 100)}%로 줄였다 — 글을 줄이면 더 읽기 좋다` });
        pg.querySelectorAll('img').forEach((im) => { if (!im.naturalWidth) out.push({ page: no, kind: 'image', msg: `그림을 못 읽음: ${im.getAttribute('src')}` }); });
        pg.querySelectorAll('*').forEach((el) => {
          const cs = getComputedStyle(el, null);
          if (cs.whiteSpace === 'nowrap' && el.scrollWidth > el.clientWidth + 2 && cs.textOverflow !== 'ellipsis' && el.children.length === 0 && el.clientWidth > 0) out.push({ page: no, kind: 'clip', msg: `글이 칸 밖으로: "${el.textContent.trim().slice(0, 30)}"` });
          for (const ps of [null, '::before', '::after']) {
            const s = ps ? getComputedStyle(el, ps) : cs; if (ps && (s.content === 'none' || s.content === 'normal')) continue;
            const bad = [];
            if (/radial-gradient|rgba\(|hsla\(/.test(s.backgroundImage)) bad.push('그라데이션 ' + s.backgroundImage.slice(0, 40));
            if (s.backgroundColor !== 'rgba(0, 0, 0, 0)' && alpha(s.backgroundColor) < 1) bad.push('반투명 배경 ' + s.backgroundColor);
            if (s.boxShadow && s.boxShadow !== 'none') bad.push('그림자');
            if (parseFloat(s.opacity) < 1) bad.push('opacity ' + s.opacity);
            if (bad.length) out.push({ page: no, kind: 'print-unsafe', msg: `${el.tagName.toLowerCase()}.${el.className}${ps || ''}: ${bad.join(', ')}` });
          }
        });
      });
      return { pages: pages.length, issues: out };
    });
    // 쪽마다 PNG
    if (flags.has('--png') || only) {
      const pgs = await p.$$('#rpt .pg');
      for (let i = 0; i < pgs.length; i++) { if (only && !only.has(i + 1)) continue; await pgs[i].screenshot({ path: path.join(outDir, `page-${String(i + 1).padStart(2, '0')}.png`) }); }
    }
    await p.emulateMedia({ media: 'print' });
    await p.evaluate(() => window.ANA_REPORT.fit(document.getElementById('rpt')));
    await p.waitForTimeout(300);
    const pdf = path.join(outDir, 'report.pdf');
    await p.pdf({ path: pdf, preferCSSPageSize: true, printBackground: true, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
    report.errors = errs;
    fs.writeFileSync(path.join(outDir, 'check.json'), JSON.stringify(report, null, 2));
    const by = {}; report.issues.forEach((x) => { by[x.kind] = (by[x.kind] || 0) + 1; });
    console.log(`${report.pages}쪽 → ${pdf}`);
    console.log('검사:', Object.keys(by).length ? JSON.stringify(by) : '문제 없음');
    report.issues.slice(0, 30).forEach((x) => console.log(`  ${String(x.page).padStart(2)}쪽 ${x.kind}: ${x.msg}`));
    if (errs.length) console.log('페이지 오류:', errs.slice(0, 5).join(' | '));
  } finally { await b.close(); }
})().catch((e) => { console.error(e.message); process.exit(1); });
