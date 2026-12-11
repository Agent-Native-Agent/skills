// ANA 보고서 키트 — 보고서 정의(JSON)를 A4 쪽으로 그린다.
// report.html 안의 <script type="application/json" id="report"> 를 읽어 #rpt 에 표지 · 구역 쪽 · 맺음을 만든다.
// 구역 하나 = A4 한 쪽. 글이 넘치면 그 쪽만 조금씩 줄이고(최소 84%), 그래도 넘치면 data-overflow 를 남긴다(render.cjs 가 보고).
// 블록 종류와 필드는 references/blocks.md.
(function () {
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const nn = (k) => String(k + 1).padStart(2, '0');
  const S = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">';
  const ICONS = {
    book: S + '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M9 7h6"/></svg>',
    cloud: S + '<path d="M7 18a5 5 0 1 1 .9-9.9A6 6 0 0 1 19 10a4 4 0 0 1-1 7.9z"/></svg>',
    mentor: S + '<circle cx="9" cy="8" r="3.5"/><path d="M3 20a6 6 0 0 1 12 0"/><path d="m16 11 2 2 4-4"/></svg>',
    window: S + '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M8 4v5"/></svg>',
    share: S + '<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="m8.2 10.9 7.6-3.8M8.2 13.1l7.6 3.8"/></svg>',
    trophy: S + '<path d="M8 21h8M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4"/></svg>',
    medal: S + '<circle cx="12" cy="14" r="6"/><path d="M9 3l3 5 3-5"/><path d="M12 11.5v5"/></svg>',
    heart: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-7.5-4.6-9.6-9.1C.9 8.6 3 5 6.6 5c2 0 3.6 1.1 4.4 2.6h2C13.8 6.1 15.4 5 17.4 5 21 5 23.1 8.6 21.6 11.9 19.5 16.4 12 21 12 21z"/></svg>',
    rocket: S + '<path d="M5 15c-1.5 1.3-2 4-2 6 2 0 4.7-.5 6-2"/><path d="M14 4c3-1 6-1 6-1s0 3-1 6l-6 7-5-5z"/><circle cx="15" cy="9" r="1.5"/></svg>',
    check: S + '<path d="m5 12 5 5 9-10"/></svg>',
    chart: S + '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    shield: S + '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/></svg>',
    users: S + '<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 4 6"/></svg>',
    clock: S + '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    doc: S + '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
    gear: S + '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/></svg>',
  };
  const COLORS = { intro: 'var(--b2)', build: 'var(--tool)', demo: 'var(--loop)', vote: 'var(--rag)', award: 'var(--ink)', ok: 'var(--done)', warn: 'var(--warn)', err: 'var(--err)', main: 'var(--b)', dark: 'var(--b2)' };
  const col = (c) => COLORS[c] || c || 'var(--b)';
  const grid = (n) => `grid-template-columns:repeat(${n},1fr)`;
  const H = (b) => (b.title ? `<h3>${esc(b.title)}</h3>` : '') + (b.lead ? `<p class="bl-lead">${esc(b.lead)}</p>` : '');

  // 블록 하나 → HTML. 새 블록은 여기에 한 줄 추가하고 report-kit.css 에 모양을 더한다.
  const B = {
    text: (b) => `<p class="txt">${esc(b.text)}</p>`,
    cards: (b) => `<div class="g ${b.style === 'top' ? 'tops' : ''}" style="${grid(b.cols || b.items.length)}">${b.items.map((x, k) => `<div class="card${b.style === 'top' ? ' top' : ''}">${b.kicker ? `<span class="k">${esc(b.kicker)} ${nn(k)}</span>` : ''}<b>${esc(x[0])}</b><p>${esc(x[1])}</p>${x[2] ? `<div class="gain"><em>${esc(b.gainLabel || '성과')}</em>${esc(x[2])}</div>` : ''}</div>`).join('')}</div>`,
    pillars: (b) => `<div class="g" style="${grid(b.items.length)};gap:4mm">${b.items.map((x, k) => `<div class="pillar"><div class="big">${nn(k)}</div><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</div>`,
    strip: (b) => `<div class="strip" style="${grid(b.items.length)}">${b.items.map((x) => `<div><i></i><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`,
    goals: (b) => `<div class="goals">${b.items.map((x) => `<div><div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div></div>`).join('')}</div>`,
    bars: (b) => `<div class="eff">${b.items.map((x) => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`,
    callout: (b) => `<div class="fit"><b>${esc(b.head)}</b><ul>${b.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`,
    table: (b) => `<table class="${b.style === 'rules' ? 'rules' : 'dt'}">${b.rows.map((x) => `<tr><th>${esc(x[0])}</th><td>${esc(x[1])}</td></tr>`).join('')}</table>`,
    chevron: (b) => `<div class="chev" style="grid-template-columns:${(b.widths || b.items.map(() => 1)).map((w) => w + 'fr').join(' ')}">${b.items.map((x, i) => `<div style="background:${['var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--b2)', 'var(--ink)'][Math.round(i * 3 / Math.max(1, b.items.length - 1))]}"><i>${nn(i)}</i>${esc(x)}</div>`).join('')}</div>`,
    stages: (b) => `<div class="stg">${b.items.map((x, i) => `<div class="st"><div class="im"><img src="${esc(x.img)}">${x.inset ? `<div class="ins"><img src="${esc(x.inset)}"></div>` : ''}</div>
      <span class="k">STEP ${nn(i)}</span><h4>${esc(x.title)}</h4>${x.sub ? `<div class="sub">${esc(x.sub)}</div>` : ''}<p>${esc(x.text)}</p>${x.say ? `<div class="say"><em>${esc(b.sayLabel || '요청 예시')}</em><span>${esc(x.say)}</span></div>` : ''}</div>`).join('')}</div>${b.caption ? `<p class="cap">${esc(b.caption)}</p>` : ''}`,
    figure: (b) => `<div class="fig"${b.height ? ` style="height:${esc(b.height)}"` : ''}><img src="${esc(b.img)}"></div>${b.caption ? `<p class="cap">${esc(b.caption)}</p>` : ''}`,
    gantt: (b) => { const p = (x) => (x / b.units) * 100; return `<div class="gantt">${b.name ? `<div class="gh"><b>${esc(b.name)}</b><span>${esc(b.desc || '')}</span></div>` : ''}
      <div class="gt">${(b.ticks || []).map(([l, a, c]) => `<span style="left:${p(a)}%;width:${p(c - a)}%">${esc(l)}</span>`).join('')}</div>
      <div class="gb">${b.segs.map(([l, a, c, k]) => `<i style="left:${p(a)}%;width:${p(c - a)}%;background:${col(k)}">${esc(l)}</i>`).join('')}</div>
      <div class="gm">${(b.marks || []).map(([l, x]) => `<span style="left:${p(x)}%">${esc(l)}</span>`).join('')}</div></div>`; },
    schedule: (b) => `<div class="g" style="${grid(b.cols || b.items.length)};gap:5mm">${b.items.map((x) => `<div class="sch"><b>${esc(x.title)}</b><table>${x.rows.map(([t, w]) => `<tr><th>${esc(t)}</th><td>${esc(w)}</td></tr>`).join('')}</table></div>`).join('')}</div>`,
    note: (b) => `<div class="note">${esc(b.text)}</div>`,
    benefits: (b) => `<div class="g ben" style="${grid(b.cols || 3)};gap:4mm">${b.items.map((x) => `<div><span class="ic">${ICONS[x[2]] || ICONS.check}</span><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</div>`,
    checklist: (b) => `<ul class="need">${b.items.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`,
    numbered: (b) => `<ol class="nl">${b.items.map((x) => { const [p, say] = Array.isArray(x) ? x : [x]; return `<li><div>${esc(p)}${say ? `<div class="say"><span>${esc(say)}</span></div>` : ''}</div></li>`; }).join('')}</ol>`,
    flow: (b) => `<div class="jf" style="${grid(b.items.length)}">${b.items.map((x, k) => `<div><i>${nn(k)}</i><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`,
    split: (b) => `<div class="sbar">${b.items.map(([l, v, c]) => `<div style="width:${v}%;background:${col(c)}">${esc(l)} ${v}%</div>`).join('')}</div>${b.note ? `<p class="small">${esc(b.note)}</p>` : ''}`,
    meters: (b) => { const mx = b.max || Math.max(...b.items.map((x) => x[1])); return `<div class="crit">${b.items.map((x) => `<div><div class="t"><span>${esc(x[0])}</span><em>${esc(x[1])}</em></div><div class="bar"><i style="width:${x[1] / mx * 100}%"></i></div><span>${esc(x[2] || '')}</span></div>`).join('')}</div>`; },
    awards: (b) => `<div class="g aw" style="${grid(b.items.length)}">${b.items.map((x, k) => `<div><span class="m" style="background:${col(x[3] || ['main', 'vote', 'err', 'ok'][k % 4])}">${ICONS[x[4] || ['trophy', 'medal', 'heart', 'rocket'][k % 4]]}</span><b>${esc(x[0])}</b><em>${esc(x[1])}</em><span>${esc(x[2])}</span></div>`).join('')}</div>${b.note ? `<p class="small">${esc(b.note)}</p>` : ''}`,
    topcards: (b) => `<div class="g vote" style="${grid(b.cols || b.items.length)};gap:3mm">${b.items.map((x) => `<div><b>${esc(x[0])}</b><span>${esc(x[1])}</span></div>`).join('')}</div>`,
    phases: (b) => `<div class="g ptl" style="${grid(b.items.length)}">${b.items.map(([h, xs], i, a) => `<div><b style="background:${['var(--b100)', 'var(--c1)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--ink)'][Math.round(i * 5 / Math.max(1, a.length - 1))]};${i === 0 ? 'color:var(--b2)' : ''}">${esc(h)}</b><ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div>`,
    timeline: (b) => `<div class="g tl" style="${grid(b.items.length)}">${b.items.map((x) => `<div><em>${esc(x[0])}</em><b>${esc(x[1])}</b><span>${esc(x[2])}</span></div>`).join('')}</div>`,
    chips: (b) => `<div class="kpi">${b.items.map((x) => `<span>${esc(x)}</span>`).join('')}</div>`,
    gallery: (b) => `<div class="g cases" style="${grid(b.cols || 3)}">${b.items.map((x) => `<div><i style="background-image:url('${esc(x[1])}')"></i><b>${esc(x[0])}</b></div>`).join('')}</div>`,
    ranking: (b) => `<ol class="lb">${b.items.map((x, k) => `<li><i>${k + 1}</i><b>${esc(x[0])}</b><em>${esc(x[1])}</em></li>`).join('')}</ol>`,
    stats: (b) => `<div class="g stats" style="${grid(b.items.length)};gap:5mm">${b.items.map((x) => `<div><em>${esc(x[0])}</em><b>${esc(x[1])}</b><span>${esc(x[2] || '')}</span></div>`).join('')}</div>`,
    faq: (b) => `<div class="faq">${b.items.map((x) => `<div><b>${esc(x[0])}</b><p>${esc(x[1])}</p></div>`).join('')}</div>`,
    toc: (b, R) => `<div class="toc">${R.sections.map((s, k) => `<div><i>${nn(k)}</i>${esc(s.label)}<span>${k + 2}</span></div>`).join('')}</div>`,
    back: (b, R) => `<div class="back"><h2>${esc(b.head)}</h2>${b.text ? `<p>${esc(b.text)}</p>` : ''}
      ${b.links ? `<div class="ls" style="${grid(b.links.length)}">${b.links.map((x) => `<div><em>${esc(x[0])}</em><b>${esc(x[1])}</b></div>`).join('')}</div>` : ''}
      <div class="by"><span>${esc(b.by || R.meta.footer || '')}</span>${b.logo ? `<img src="${esc(b.logo)}" alt="">` : ''}</div></div>`,
    cols: (b, R) => `<div class="cols" style="grid-template-columns:${(b.widths || b.cols.map(() => 1)).map((w) => w + 'fr').join(' ')}">${b.cols.map((c) => `<div>${c.map((x) => blk(x, R)).join('')}</div>`).join('')}</div>`,
  };
  const blk = (b, R) => {
    const f = B[b.type]; if (!f) return `<div class="blk note">알 수 없는 블록: ${esc(b.type)}</div>`;
    return `<div class="blk"${b.gap ? ` style="margin-top:${esc(b.gap)}"` : ''}>${b.type === 'cols' || b.type === 'back' ? '' : H(b)}${f(b, R)}</div>`;
  };

  function render(R, root) {
    const M = R.meta || {};
    const T = String(M.title || '').split(/\s+—\s+/);
    const title = T.length > 1 ? `${esc(T[0])}<br><em>${esc(T.slice(1).join(' — '))}</em>` : esc(M.title);
    const art = M.art || [];
    const cover = `<section class="pg cover"><i class="cvline"></i>
      <div class="cv-top"><div class="cvb">${M.logo ? `<img src="${esc(M.logo)}" alt="">` : ''}${esc(M.brand || '')}</div><div class="kick">${esc(M.kicker || '')}</div></div>
      <div class="cv-mid">${M.eyebrow ? `<span class="pill">${esc(M.eyebrow)}</span>` : ''}<h1>${title}</h1>${M.lead ? `<p class="cl">${esc(M.lead)}</p>` : ''}</div>
      ${art.length ? `<div class="cv-art">${art.slice(0, 3).map((s, k) => `<div class="s s${k + 1}"><img src="${esc(s)}"></div>`).join('')}${M.tag ? `<span class="tag">${esc(M.tag)}</span>` : ''}</div>` : ''}
      ${M.stats ? `<div class="cv-stats" style="grid-template-columns:${(M.statWidths || M.stats.map(() => 1)).map((w) => w + 'fr').join(' ')}">${M.stats.map((x) => `<div><em>${esc(x[0])}</em><b>${esc(x[1])}</b><span>${esc(x[2] || '')}</span></div>`).join('')}</div>` : ''}
      <div class="cv-foot"><span>${esc(M.footer || '')}</span><span>${esc(M.year || new Date().getFullYear())}</span></div></section>`;
    const pages = (R.sections || []).map((s, k) => `<section class="pg"><div class="ph"><span><b>${esc(M.brand || '')}</b> &nbsp;${esc(M.header || '')}</span><span>${esc(M.eyebrow || '')}</span></div>
      <div class="pc"><div class="sh"><div class="no">${nn(k)}</div><div><div class="lab">${esc(s.label || '')}</div><h2>${esc(s.title)}</h2></div></div>${s.lead ? `<p class="lead">${esc(s.lead)}</p>` : ''}${(s.blocks || []).map((b) => blk(b, R)).join('')}</div>
      <div class="pf"><span class="n"><i></i>${String(k + 2).padStart(2, '0')}</span><span>${esc(s.label || '')}${M.site ? ' · ' + esc(M.site) : ''}</span></div></section>`).join('');
    root.innerHTML = cover + pages;
    if (M.accent) root.style.setProperty('--b', M.accent);
  }

  // 글이 넘치는 쪽은 그 쪽만 줄인다(최소 84%). 그래도 넘치면 data-overflow(mm) 표시
  function fit(root) {
    root.querySelectorAll('.pg:not(.cover)').forEach((pg) => {
      const pc = pg.querySelector('.pc'); pc.style.zoom = ''; pc.style.width = ''; pg.removeAttribute('data-overflow');
      const lim = () => pg.getBoundingClientRect().bottom - pg.querySelector('.pf').offsetHeight - 4;
      for (let z = 1; z > 0.84 && pc.getBoundingClientRect().bottom > lim(); z -= 0.02) { pc.style.zoom = z.toFixed(2); pc.style.width = (100 / z).toFixed(2) + '%'; }
      const over = pc.getBoundingClientRect().bottom - lim();
      if (over > 0) pg.setAttribute('data-overflow', (over * 25.4 / 96).toFixed(1));
    });
  }

  async function boot() {
    const el = document.getElementById('report'); if (!el) return;
    let R; try { R = JSON.parse(el.textContent); } catch (e) { document.body.innerHTML = `<pre style="color:#c00;padding:20px">보고서 JSON 오류: ${esc(e.message)}</pre>`; document.body.dataset.ready = 'error'; return; }
    let root = document.getElementById('rpt'); if (!root) { root = document.createElement('div'); root.id = 'rpt'; document.body.appendChild(root); }
    render(R, root);
    if (R.meta && R.meta.title) document.title = R.meta.title.replace(/\s+—\s+/, ' — ');
    await Promise.all([document.fonts.ready, ...[...root.querySelectorAll('img')].map((i) => i.complete ? 0 : new Promise((ok) => { i.onload = i.onerror = ok; }))]);
    fit(root);
    document.body.dataset.ready = '1';
  }
  window.ANA_REPORT = { render, fit, blocks: B, icons: ICONS };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
