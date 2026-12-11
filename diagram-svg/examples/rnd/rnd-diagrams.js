// rnd-diagrams.js — "Agent-Native Agent for R&D Management" 발표의 구조 다이어그램 29장 원본 코드
// diagram-kit.js 위에서 그대로 돈다. 새 그림을 만들 때 가장 비슷한 함수를 찾아 복사해 고치는 것이 출발점이다.
// 목록과 각 그림의 배치 패턴은 references/patterns.md 를 본다.
(function (root) {
  'use strict';
  const K = root.DiagramKit || (typeof require !== 'undefined' ? require('../../assets/diagram-kit.js') : null);
  const { MK, rd, tw, T, B, P, C, A, Q, F, N, D, CB, R, chips, chipsC, lbl, bx, bc, BB, ep, W } = K;
  function rndBig() {
    K.setId('rbig'); let s = '', w = '';
    const top = bx(20, 8, 1160, 92); s += BB(top, { tone: 's', r: 14 });
    s += N(42, 30, '3') + T(60, 30, '공통 기능 서비스 — 호출 · 사용 강제 (업무 로직 · 원본 · 중계 없음)', { a: 'start', fs: 16, b: true, c: 'ta' });
    s += chipsC(600, 52, ['인증 · SSO', '권한 정책', '감사 로그', '공통 ID 발급', '이벤트 전달', '비밀값 관리', 'AI 모델 게이트웨이'], 'a', { fs: 15, h: 36, bold: true, g: 10 });
    const FR = [[20, 170, '경영진 ANA', ['전략 · 투자', '우선순위 · 승인'], 1], [230, 290, '6대 연구 분야 ANA', ['위성영상', '전력', '우주전파', 'AI에이전트', 'AI자율랩', '국방'], 2], [560, 290, '연구관리 ANA', ['기획 · 과제 등록', '계획 · 진척', '연구비 · 자원 조정', '위험 · 변경 · 성과'], 2], [890, 290, '연구지원 업무 ANA', ['재무 · 회계', '인사 · 인력', '구매 · 자산', '성과 · IP', '보안', '인프라 · GPU'], 2]].map(([x, wd, name, items, cols], k) => {
      const f = bx(x, 150, wd, 196); s += F(f.x, f.y, f.w, f.h, name, 'o', { fs: 15 });
      const cw = (wd - 36 - (cols - 1) * 10) / cols;
      items.forEach((t, i) => { const c = i % cols, r = Math.floor(i / cols); s += B(x + 18 + c * (cw + 10), 186 + r * 50, cw, 40, { tone: k === 2 ? 'a' : k === 0 ? 'n' : 's', title: t, fs: 14 }); });
      return f;
    });
    for (let i = 0; i < 3; i++) w += W(FR[i], 'r', FR[i + 1], 'l', { k: 'c', both: true });
    s += N(400, 128, '4') + T(416, 128, '직접 업무 연계 — 중앙을 거치지 않음', { a: 'start', fs: 13, c: 'ta', b: true });
    FR.forEach((f) => { w += W(f, 't', top, 'b', { k: 'a', ka: 0.5, kb: (f.x + f.w / 2 - 20) / 1160 }); });
    s += T(1170, 128, '사용 강제', { a: 'end', fs: 13, c: 'ta', b: true });
    s += N(546, 168, '1') + T(530, 168, '업무별 실행 단위', { a: 'end', fs: 12.5, c: 'to', b: true });
    s += N(866, 168, '5', 'g') + T(850, 168, '자율 진화', { a: 'end', fs: 12.5, c: 'tg', b: true });
    const bot = bx(20, 400, 1160, 104); s += BB(bot, { tone: 'm', r: 14 });
    FR.forEach((f) => { w += W(f, 'b', bot, 't', { k: 'o', dash: true, kb: (f.x + f.w / 2 - 20) / 1160 }); });
    s += T(1170, 372, '참조 · 매핑', { a: 'end', fs: 13, c: 'to', b: true });
    s += N(42, 422, '2') + T(60, 422, '공통 의미 기준 (공통 온톨로지 · Level 2) — 의미와 연결 규약의 공유', { a: 'start', fs: 16, b: true, c: 'ta' });
    ['공통 개념 · 관계 모델', '공통 ID · 데이터 계약', 'ANA · 기능 카탈로그', '매핑 · 버전 · 규약 검증'].forEach((t, i) => { s += B(40 + i * 284, 444, 268, 46, { tone: 'a', title: t, fs: 15 }); });
    s += N(700, 528, '6') + T(1170, 528, '도입: 연구 분야 · 연구관리 · 지원 기능의 실제 연계부터 단계적 확대', { a: 'end', fs: 13, c: 'ts', b: true });
    return R('rbig', s + w, '발표 전체 구조: 경영진, 6대 연구 분야, 연구관리, 연구지원 업무 ANA가 각자 실행하며 서로 직접 연계한다. 위의 공통 기능 서비스(인증·권한·감사·ID·이벤트·비밀값·AI 모델 게이트웨이)는 반드시 호출해 쓰고, 아래의 공통 의미 기준(공통 온톨로지)은 참조·매핑한다.', 545);
  }

  // 2 · ANA 한 개의 구성(네 원칙)
  function rndAnaUnit() {
    K.setId('runit'); let s = '', w = '';
    s += F(150, 20, 760, 500, '하나의 ANA — 예: 연구관리 ANA', 'o', { fs: 16 });
    const u = bc(70, 196, 46); s += C(u.cx, u.cy, u.r, '사용자', '연구관리 담당자', 'n');
    const dash = bx(180, 66, 330, 140), chat = bx(180, 223, 330, 64), ag = bx(602, 210, 290, 90), own = bx(180, 372, 712, 120);
    s += BB(dash, { tone: 's' }) + T(196, 88, '대시보드', { a: 'start', fs: 16, b: true });
    s += chips(196, 104, ['PRD', 'Work', 'Knowledge'], 'a', { fs: 13, h: 28 }) + chips(196, 140, ['Requests', 'Evolve', 'Update'], 'm', { fs: 13, h: 28 });
    s += lbl(196, 186, '연구 포트폴리오 · 업무함 · 관리 화면', { a: 'start' });
    s += BB(chat, { tone: 's', title: '채팅', sub: '화면 항목을 칩으로 붙여 요청' });
    s += P(530, 70, 186, 30, 'Watch + Converse', 'a', { bold: true, fs: 14 });
    s += BB(ag, { tone: 'n', title: '코딩 에이전트 = 런타임', sub: 'Claude Code · Codex · tmux' });
    s += P(560, 322, 180, 30, 'Agent as Runtime', 'a', { bold: true, fs: 14 });
    s += BB(own, { tone: 'm' }) + T(196, 394, '이 ANA가 소유하는 것', { a: 'start', fs: 15, b: true });
    s += D(196, 412, 150, 62, 'work-graph.json', '업무 데이터') + D(358, 412, 150, 62, 'work-ontology.js', '로컬 의미 모델') + D(520, 412, 150, 62, 'skills/', '스킬 · 업무 규칙') + D(682, 412, 150, 62, 'dashboard-api.js', '기능 · API');
    s += P(704, 380, 178, 26, 'Own Your Harness', 'a', { bold: true, fs: 13 });
    const csm = bx(960, 384, 220, 60), oth = bx(960, 290, 220, 56), svc = bx(960, 460, 220, 64);
    s += BB(csm, { tone: 'a', title: '공통 온톨로지', sub: '개념 · ID · 계약' }) + BB(oth, { tone: 's', title: '다른 ANA', sub: '재무 · 인프라 · 연구' }) + BB(svc, { tone: 'n', title: '공통 기능 서비스', sub: '인증 · 권한 · 감사 · 비밀값' });
    w += W(u, 'r', dash, 'l', { k: 'c', both: true, ka: 0.35, t: '보기', ty: -10 });
    w += W(u, 'r', chat, 'l', { k: 'c', both: true, ka: 0.65, t: '대화', ty: 16 });
    w += W(chat, 'r', ag, 'l', { k: 'c', t: '지시' });
    w += W(ag, 't', dash, 'r', { k: 'c', ka: 0.4, via: [[718, 136]], t: '결과 · 제안 카드', ty: -10 });
    w += W(ag, 'b', own, 't', { k: 'c', both: true, ka: 0.5, kb: (747 - 180) / 712 });
    w += W(ag, 'r', dash, 't', { k: 'g', ka: 0.3, via: [[936, 237], [936, 48], [345, 48]] });
    s += lbl(950, 140, 'Evolve · Update', { c: 'tg', b: true, a: 'start' }) + lbl(950, 160, '앱 · PRD 변경', { c: 'tg', a: 'start' });
    s += P(950, 186, 150, 30, 'Use = Build', 'g', { bold: true, fs: 14 });
    w += W(ag, 'r', oth, 'l', { k: 'c', both: true, ka: 0.75, t: 'API + 공통 토큰', ty: -10, tx: 6 });
    w += W(own, 'r', csm, 'l', { k: 'o', dash: true, ka: 0.35, t: '매핑', ty: -10 }) + W(own, 'r', svc, 'l', { k: 'a', ka: 0.8, t: '사용 강제', ty: 18 });
    return R('runit', s + w, '하나의 ANA: 사용자가 대시보드를 보고 채팅으로 요청하면 코딩 에이전트가 런타임으로 실행하고, 업무 데이터·로컬 의미 모델·스킬·API를 소유하며, Evolve로 앱과 PRD를 바꾸고, 공통 의미체계와 매핑해 다른 ANA와 연결된다.');
  }

  // 3 · 런타임 구조
  function rndRuntime() {
    K.setId('rrt'); let s = '', w = '';
    s += F(20, 30, 330, 420, '브라우저 — Watch + Converse', 'c', { fs: 15 });
    const dash = bx(44, 70, 282, 150), chat = bx(44, 240, 282, 90), prop = bx(44, 350, 282, 76);
    s += BB(dash, { tone: 's', title: '대시보드', sub: 'PRD · Work · Knowledge\nRequests · Evolve · Update' });
    s += BB(chat, { tone: 's', title: '채팅', sub: 'Claude Code · Codex 기록으로 표시' });
    s += BB(prop, { tone: 'o', title: '제안 카드', sub: '전 / 후 비교 · 승인' });
    s += F(430, 30, 330, 420, 'ANA 서버 — channel-core.js', 'o', { fs: 15 });
    const core = bx(454, 70, 282, 90), inj = bx(454, 190, 282, 70), mir = bx(454, 280, 282, 70), diff = bx(454, 370, 282, 56);
    s += BB(core, { tone: 'a', title: '한 파일 런타임', sub: '의존성 0 · 기존 서비스에 마운트' });
    s += BB(inj, { tone: 's', title: 'tmux 주입', sub: 'paste-buffer + Enter' });
    s += BB(mir, { tone: 's', title: '화면 미러 · 원장', sub: 'capture-pane 300ms · 세션별' });
    s += BB(diff, { tone: 'g', title: 'diff 적용 · version 증가' });
    s += F(840, 30, 340, 420, '코딩 에이전트 = 백엔드', 'n', { fs: 15 });
    const ag = bc(1010, 165, 66), code = bx(864, 280, 292, 64), log = bx(864, 362, 292, 64);
    s += C(ag.cx, ag.cy, ag.r, '코딩 에이전트', 'tmux 세션', 'n');
    s += BB(code, { tone: 'm', title: '코드 · 데이터 · 스킬', sub: '앱 자체를 다시 씀' }) + BB(log, { tone: 'm', title: '에이전트 기록 JSONL', sub: '응답 · 도구 실행 · 모델 · 한도' });
    w += W(chat, 'r', inj, 'l', { k: 'c', ka: 0.3, t: 'POST /api/chat', ty: -14 });
    w += W(inj, 'r', ag, 'l', { k: 'c', ka: 0.5, kb: 0.4 });
    w += W(ag, 'l', mir, 'r', { k: 'n', ka: 0.22, kb: 0.4, t: 'capture-pane', ty: 18, tx: 10 });
    w += W(log, 'l', mir, 'r', { k: 'n', dash: true, kb: 0.8 });
    w += W(ag, 'b', code, 't', { k: 'o', dash: true });
    w += W(mir, 'l', chat, 'r', { k: 'n', kb: 0.75, t: 'SSE /api/stream', ty: 18 });
    w += W(prop, 'r', diff, 'l', { k: 'g', ka: 0.6, t: '승인' });
    w += W(diff, 'b', dash, 'l', { k: 'g', via: [[595, 472], [30, 472], [30, 145]] });
    s += lbl(312, 488, '모든 기기 재동기화 — PR · 배포 단계 없음', { c: 'tg', b: true });
    s += T(600, 524, '브리지 · MCP 없이 화면 · 대화 · 코드가 한 루프 — 사용 = 제작', { fs: 15, b: true, c: 'ta' });
    return R('rrt', s + w, 'ANA 런타임: 브라우저 채팅이 POST /api/chat으로 서버에 가고, 서버가 tmux에 주입해 코딩 에이전트가 실행한다. capture-pane과 에이전트 기록으로 SSE를 통해 화면에 돌아오고, 제안 카드를 승인하면 diff가 적용되어 모든 기기가 동기화된다.');
  }

  // 4 · 기존 방식의 한계
  function rndProblem() {
    K.setId('rpb'); let s = '', w = '';
    s += F(20, 20, 560, 330, '통합시스템 중심', 'n', { fs: 16 });
    const sys = bx(170, 188, 260, 56), db = bx(210, 272, 180, 44);
    ['연구부서', '연구관리', '지원부서'].forEach((t, i) => { const c = bc(130 + i * 170, 92, 38); s += C(c.cx, c.cy, c.r, t, null, 'n'); w += W(c, 'b', sys, 't', { k: 'n', kb: [0.2, 0.5, 0.8][i] }); });
    s += BB(sys, { tone: 'm', title: '통합 업무시스템', fs: 16 }) + BB(db, { tone: 'm', title: '통합 DB', fs: 15 });
    w += W(sys, 'b', db, 't', { k: 'n' });
    s += P(40, 286, 150, 30, '중앙 변경 부담', 'r', { bold: true }) + P(410, 286, 150, 30, '공통 데이터 · 절차', 'g', { bold: true });
    s += F(620, 20, 560, 330, '독립 ANA만 운영', 'o', { fs: 16 });
    const dbs = [];
    ['연구부서', '연구관리', '지원부서'].forEach((t, i) => {
      const x = 720 + i * 180, c = bc(x, 92, 38), an = bx(x - 66, 168, 132, 46), d2 = bx(x - 50, 242, 100, 40);
      s += C(c.cx, c.cy, c.r, t, null, 'n') + BB(an, { tone: 'o', title: 'ANA ' + 'ABC'[i], fs: 15 }) + BB(d2, { tone: 'm', title: 'DB ' + 'ABC'[i], fs: 14 });
      w += W(c, 'b', an, 't', { k: 'c' }) + W(an, 'b', d2, 't', { k: 'n' }); dbs.push(d2);
    });
    s += `<path d="M${dbs[0].x + dbs[0].w + 4} 262 L${dbs[1].x - 4} 262 M${dbs[1].x + dbs[1].w + 4} 262 L${dbs[2].x - 4} 262" class="lr dsh"/>` + T(810, 262, '✕', { fs: 18, b: true, c: 'tr' }) + T(990, 262, '✕', { fs: 18, b: true, c: 'tr' });
    s += P(820, 300, 160, 30, '연결 기준 부족', 'r', { bold: true }) + P(640, 300, 150, 30, '개별 발전 가능', 'g', { bold: true });
    s += B(20, 376, 1160, 92, { tone: 's', r: 14 });
    s += T(40, 398, '같은 말, 다른 의미 — API가 연결되어도 관리 판단 오류', { a: 'start', fs: 15, b: true, c: 'tr' });
    s += B(40, 416, 450, 40, { tone: 'c', title: '연구 ANA의 "완료" = 실험 실행 완료', fs: 15 });
    s += T(530, 436, '≠', { fs: 30, b: true, c: 'tr' });
    s += B(570, 416, 470, 40, { tone: 'o', title: '연구관리 ANA의 "완료" = 마일스톤 승인', fs: 15, tc: 'to' });
    s += T(600, 512, '필요: ANA의 독립적 발전 유지 + 조직 공통의 의미와 연결 기준', { fs: 17, b: true, c: 'ta' });
    return R('rpb', s + w, '기존 방식의 한계: 통합시스템은 중앙 변경 부담이 크고, 독립 ANA만 쓰면 연결 기준이 부족해 같은 "완료"를 다르게 해석한다.');
  }

  // 5 · 해결 과제 P-01~P-09
  function rndIssues() {
    K.setId('riss'); let s = '', w = '';
    const G = [['식별 · 의미', 'a', [['P-01', '대상 식별 불일치', '같은 과제를 다른 대상으로 처리'], ['P-02', '개념 · 관계 의미 불일치', '실험 완료 = 목표 달성으로 해석'], ['P-07', '분산 데이터 집계 오류', '복수 분야 · 재원 과제 중복 집계']]],
      ['연결 · 결합', 'c', [['P-03', '데이터 · 기능 단절', '재무 · 인사 · 구매 기능 발견 곤란'], ['P-04', '연구수행 · 관리 단절', '지연 · 자원 부족이 관리로 미연결'], ['P-05', '변경으로 인한 강한 결합', '내부 DB 변경이 타 ANA 수정 유발']]],
      ['책임 · 신뢰 · 진화', 'o', [['P-06', '원본 · 결정 책임 혼선', '연구관리 ANA가 회계 원본 수정'], ['P-08', '보안 · 신뢰 부족', '권한 없는 국방 · 인사 정보 접근'], ['P-09', '진화 과정의 규약 이탈', '코딩 에이전트의 임의 API · 의미']]]];
    const fr = G.map(([g, tone, items], k) => {
      const f = bx(20 + k * 393, 20, 375, 400); s += F(f.x, f.y, f.w, f.h, g, tone, { fs: 16 });
      items.forEach(([id, t, ex], i) => {
        const y = 62 + i * 118, x = f.x; s += B(x + 16, y, 343, 104, { tone: 's' });
        s += P(x + 30, y + 14, 64, 28, id, tone, { bold: true }) + T(x + 106, y + 28, t, { a: 'start', fs: 16, b: true, max: 240, halo: false });
        s += T(x + 30, y + 72, ex, { a: 'start', fs: 14, c: 'ts', max: 315, halo: false });
      });
      return f;
    });
    const goal = bx(170, 456, 860, 62); s += BB(goal, { tone: 'a', title: '목표 — 내부 구조 통일이 아니라, 공유 경계의 의미 · 식별 · 책임 · 교환 규약의 일관성', fs: 17 });
    fr.forEach((f, i) => { w += W(f, 'b', goal, 't', { k: 'a', kb: [0.15, 0.5, 0.85][i] }); });
    return R('riss', s + w, '해결 과제 아홉 가지를 식별·의미, 연결·결합, 책임·신뢰·진화 세 묶음으로 정리하고, 목표는 공유 경계의 일관성이다.');
  }

  // 6 · Level 0~4
  function rndLevels() {
    K.setId('rlv'); let s = '';
    const L = [['Level 0', '공통 식별자\n연결 API'], ['Level 1', '용어 사전\n데이터 스키마'], ['Level 2', '개념 · 관계 모델\n모듈 · 매핑 · 계약'], ['Level 3', 'RDF/OWL\n지식그래프'], ['Level 4', '형식 추론\n규칙 처리']];
    L.forEach(([n, d], i) => {
      const h = 120 + i * 50, x = 20 + i * 150, y = 400 - h, on = i === 2;
      s += B(x, y, 138, h, { tone: on ? 'a' : i < 2 ? 'm' : 's', r: 10 });
      s += T(x + 69, y + 26, n, { fs: 17, b: true, c: on ? 'ta' : 't', halo: false });
      s += T(x + 69, y + 72, d, { fs: 14, c: 'ts', halo: false, max: 128 });
    });
    s += P(332, 136, 106, 32, 'Level 2 선택', 'a', { bold: true, fs: 15 });
    s += A([[30, 420], [750, 420]], { k: 'n' }) + lbl(390, 440, '형식화 · 추론 수준 — 순차 발전 필수 아님', { b: true });
    s += B(20, 462, 740, 60, { tone: 's' }) + T(36, 480, 'Level 2 최소 구성', { a: 'start', fs: 14, b: true, c: 'ta' });
    s += chips(36, 490, ['개념 · 관계', '공통 ID', '코어 + 모듈 + 프로파일', '로컬 매핑', '교환 규약 · 검증', '카탈로그', '운영 규칙'], 'a', { fs: 13, h: 26, g: 6 });
    s += F(800, 20, 380, 502, 'Level 2에서 요구하지 않는 것', 'n', { fs: 16 });
    ['중앙 통합 업무 DB', '전사 공통 물리 테이블', 'RDF/OWL 변환', '그래프 DB · SPARQL', '범용 추론 엔진', '전사 단일 에이전트 실행기', '중앙 오케스트레이터'].forEach((t, i) => {
      const y = 60 + i * 52; s += B(824, y, 332, 40, { tone: 'm', title: t, fs: 15, bold: false }); s += `<path d="M836 ${y + 20} L1144 ${y + 20}" class="lr"/>`;
    });
    s += B(824, 428, 332, 76, { tone: 'g', title: 'Git + Markdown + YAML/JSON', sub: '사람이 읽고 기계가 검증하는\n경량 공통 의미체계(CSM)' });
    return R('rlv', s, '의미 연계 수준 Level 0~4 중 Level 2를 선택하고, 중앙 통합 DB·RDF/OWL·그래프 DB·추론 엔진·중앙 오케스트레이터는 요구하지 않는다.');
  }

  // 7 · 연합형 아키텍처의 세 영역
  function rndArch() {
    K.setId('rarch'); let s = '', w = '';
    const f1 = bx(20, 16, 850, 150), f2 = bx(20, 196, 850, 150), f3 = bx(20, 376, 850, 150);
    s += F(f1.x, f1.y, f1.w, f1.h, '업무 실행 영역 — 업무 수행 · 원본 관리 · 내부 기능 개선', 'o', { fs: 15 });
    const ex = [['경영진 ANA', 'n', '전략 · 승인'], ['연구 분야 ANA ×6', 's', '실험 · 기술 원본'], ['연구관리 ANA', 'a', '계획 · 조정 · 검토'], ['연구지원 ANA', 's', '재무 · 인사 · 인프라']].map(([t, tone, sub], i) => { const b = bx(40 + i * 215, 58, 165, 84); s += BB(b, { tone, title: t, sub, fs: 16 }); return b; });
    for (let i = 0; i < 3; i++) w += W(ex[i], 'r', ex[i + 1], 'l', { k: 'c', both: true });
    s += F(f2.x, f2.y, f2.w, f2.h, '의미 · 연결 제어 영역 — 정의 · 배포 · 발견 · 호환성', 'a', { fs: 15 });
    ['의미 모델 저장소', '프로파일 · 매핑', 'ID 규칙', '레지스트리', '검증 · 정책'].forEach((t, i) => { s += B(40 + i * 164, 240, 152, 84, { tone: 'a', title: t, fs: 15 }); });
    s += F(f3.x, f3.y, f3.w, f3.h, '정보 조회 영역 — 출처가 있는 현황 조합', 'c', { fs: 15 });
    ['연합 조회', '허용된 메타데이터 인덱스', '연구관리 화면'].forEach((t, i) => { s += B(40 + i * 274, 420, 260, 84, { tone: 's', title: t, sub: ['원본은 각 ANA에', '권한 범위 안에서만', '연구관리 ANA의 화면 · 출처 표시'][i], fs: 16 }); });
    w += W(f1, 'b', f2, 't', { k: 'o', dash: true, both: true, t: '참조 · 등록', ty: 0, tx: 12, ta: 'start' });
    w += W(f2, 'b', f3, 't', { k: 'a', dash: true, t: '규칙 · 권한', ty: 0, tx: 12, ta: 'start' });
    s += F(920, 16, 260, 510, '설계 원칙', 'n', { fs: 16 });
    ['공유 경계만 표준화', '책임 시스템 우선', '직접 연결 가능', '버전 고정', '점진적 공개', '실패의 가시성', '권한 최소화'].forEach((t, i) => { s += B(940, 56 + i * 66, 220, 52, { tone: 'm', title: t, fs: 15 }); });
    return R('rarch', s + w, '연합형 연구관리 아키텍처의 세 논리 영역: 업무 실행, 의미·연결 제어, 정보 조회와 일곱 가지 설계 원칙.');
  }

  // 8 · 세 층 의미 모델
  function rndLayers() {
    K.setId('rlay'); let s = '', w = '';
    const core = bx(20, 16, 1160, 96); s += BB(core, { tone: 'n', r: 14 });
    s += T(40, 40, '공통 코어 — 모든 업무 영역이 같은 의미로 쓰는 개념', { a: 'start', fs: 16, b: true, c: 'tn', halo: false });
    s += chipsC(600, 62, ['Person', 'OrganizationUnit', 'ANAInstance', 'ResearchProject', 'ResearchField', 'SourceReference'], 'a', { fs: 15, h: 34, bold: true });
    const M = [['research-execution', '실험 · 실행 · 자산'], ['research-resource', '자원 요청 · 할당'], ['research-workforce', '참여 · 투입'], ['research-outcome', '성과 · 근거 · 공개'], ['research-planning', '계획 · 마일스톤 · 변경'], ['research-finance', '예산 · 지출 · 정산'], ['governance', '승인 · 정책 · 감사']];
    const mb = M.map(([m, d], i) => { const b = bx(20 + i * 167, 148, 157, 78); s += BB(b, { tone: 's', title: m, sub: d, fs: 14, sfs: 13 }); return b; });
    s += T(600, 130, '참조 · 확장 ↓', { fs: 13, b: true, c: 'ts' });
    const pro = [[60, '전력 ANA 프로파일', ['core', 'execution', 'resource'], '전력 확장 (power:*)', [0, 1]], [640, '연구관리 ANA 프로파일', ['core', 'planning', 'finance 조회'], '관리 지표 확장 (mgmt:*)', [4, 5]]];
    pro.forEach(([x, t, cs, ext, link]) => {
      const f = bx(x, 300, 500, 220); s += F(f.x, f.y, f.w, f.h, t, 'o', { fs: 16 });
      s += chips(x + 20, 340, cs, 'a', { fs: 14, h: 32, bold: true });
      s += B(x + 20, 390, 460, 56, { tone: 'm', title: '채택 모듈 · 버전 고정 · 공개 대상 · 로컬 매핑 · 책임', fs: 14, bold: false });
      s += B(x + 20, 456, 220, 48, { tone: 's', dash: true, title: ext, fs: 14 });
      s += T(x + 260, 480, '별도 네임스페이스\n반복되면 공통 편입 제안', { a: 'start', fs: 13, c: 'ts' });
      link.forEach((i, j) => { w += W(mb[i], 'b', f, 't', { k: 'o', dash: true, kb: j ? 0.65 : 0.35 }); });
    });
    s += lbl(1180, 266, 'ANA별 필요한 모듈과 버전만 선택', { c: 'to', b: true, fs: 14, a: 'end' });
    return R('rlay', s + w, '세 층 의미 모델: 공통 코어, 업무별 모듈 일곱 개, ANA별 프로파일과 로컬 확장.');
  }

  // 9 · 연구과제 중심 개념 관계도
  function rndConcepts() {
    K.setId('rcon'); let s = '', w = '';
    const n = (x, y, t, tone = 's', wd = 170) => { const b = bx(x - wd / 2, y - 22, wd, 44); s += BB(b, { tone, title: t, fs: 15 }); return b; };
    const rp = bx(460, 210, 250, 64); s += BB(rp, { tone: 'n', title: 'ResearchProject', sub: '연구과제 — 관리 단위' });
    const fld = n(110, 50, 'ResearchField', 'm', 180), top = n(110, 130, 'ResearchTopic', 'm', 180), org = n(110, 210, 'OrganizationUnit', 'm', 180), pa = n(110, 290, 'PersonnelAssignment', 'm', 200);
    const fp = n(110, 410, 'FundingProject', 'm', 180), fa = n(330, 410, 'FundingAllocation', 's', 160), ba = n(520, 410, 'BudgetAllocation', 'g'), exd = n(520, 500, 'Expenditure', 'g');
    const rr = n(720, 410, 'ResourceRequest', 'o'), al = n(720, 500, 'Allocation', 'o');
    const pv = n(820, 50, 'PlanVersion', 'a'), obj = n(1100, 50, 'Objective', 'a'), cr = n(1100, 130, 'ChangeRequest', 'a'), dec = n(1100, 210, 'Decision', 'a');
    const wp = n(900, 242, 'WorkPackage', 'a'), ms = n(1100, 320, 'Milestone', 'a');
    const run = n(900, 360, 'ResearchRun', 'c'), ev = n(1100, 420, 'EvaluationResult', 'c'), evd = n(1100, 500, 'Evidence', 'c'), av = n(900, 480, 'AssetVersion', 'c');
    w += W(fld, 'r', rp, 'l', { kb: 0.14, t: 'primaryField 1 · relatedField 0..N', ty: -10, tx: -30 });
    w += W(top, 'r', rp, 'l', { kb: 0.38, t: 'addressesTopic', ty: -8, tx: -20 });
    w += W(org, 'r', rp, 'l', { kb: 0.62, t: 'accountableUnit 1', ty: -8, tx: -20 });
    w += W(pa, 'r', rp, 'l', { kb: 0.86, t: 'assignedToProject', ty: 14, tx: -10 });
    w += W(fp, 'r', fa, 'l', {});
    w += W(fa, 't', rp, 'b', { kb: 0.12 });
    w += W(ba, 't', rp, 'b', { kb: 0.24, t: 'allocatesToProject', tx: 70, ty: 6, k: 'g' });
    w += W(exd, 't', ba, 'b', { k: 'g', t: 'chargedTo', tx: 40, ty: 0 });
    w += W(rp, 't', pv, 'l', { k: 'a', ka: 0.8, t: 'hasPlanVersion', tx: -30, ty: 0 });
    w += W(pv, 'r', obj, 'l', { k: 'a' });
    w += W(cr, 'l', pv, 'b', { k: 'a', t: 'changesPlan', ty: 12, tx: 10 });
    w += W(dec, 't', cr, 'b', { k: 'a', t: 'decides', tx: 34, ty: 0 });
    w += W(rp, 'r', wp, 'l', { k: 'a' });
    w += W(wp, 'r', ms, 'l', { k: 'a', t: 'targetsMilestone', ty: -14, tx: 10 });
    w += W(run, 't', wp, 'b', { k: 'c', t: 'runFor', tx: 28, ty: 0 });
    w += W(run, 'r', ev, 'l', { k: 'c', t: 'produces', ty: -12, tx: 4 });
    w += W(ev, 'b', evd, 't', { k: 'c' });
    w += W(evd, 'r', ms, 'r', { k: 'g', via: [[1194, 500], [1194, 320]] }) + lbl(1188, 370, 'supports', { a: 'end', b: true, c: 'tg' });
    w += W(run, 'b', av, 't', { k: 'c', t: 'usesVersion', tx: 46, ty: 0 });
    w += W(rr, 't', wp, 'b', { k: 'o', kb: 0.15, t: 'requestedFor', tx: -40, ty: 0 });
    w += W(al, 't', rr, 'b', { k: 'o', t: 'fulfillsRequest', tx: 56, ty: 0 });
    return R('rcon', s + w, '연구과제 중심 개념 관계도: ResearchProject를 중심으로 분야·주제·책임 조직·참여 배정, 재원·예산·지출, 계획·업무·마일스톤, 실행·평가·근거, 자원 요청·할당이 이어진다.');
  }

  // 10 · 단계별 기록과 상태 축
  function rndStates() {
    K.setId('rst'); let s = '', w = '';
    const C7 = [['신청', 'ResourceRequest', '전력 ANA', 'requested', 'c'], ['검토 · 승인', 'Approval · Decision', '지정 승인권자', 'approved', 'a'], ['할당', 'Allocation', '인프라 ANA', 'allocated', 'o'], ['사용', 'UsageRecord', '인프라 ANA', 'consumed', 'o'], ['비용 확정', 'Expenditure', '재무 ANA', 'posted', 'g'], ['기술 평가', 'EvaluationResult', '연구 · 평가 ANA', 'succeeded', 'c'], ['관리 검토', 'Milestone', '연구관리 · 검토자', 'accepted', 'a']];
    const hb = C7.map(([st, rec, who, val, tone], i) => {
      const x = 20 + i * 168, h = bx(x, 40, 140, 54); s += BB(h, { tone: tone === 'a' ? 'a' : 's', title: st, fs: 17 });
      s += B(x, 112, 146, 160, { tone: 'm' });
      s += T(x + 73, 140, '기록', { fs: 12, c: 'tw', halo: false }) + T(x + 73, 162, rec, { fs: 14, b: true, max: 138, halo: false });
      s += T(x + 73, 196, '책임', { fs: 12, c: 'tw', halo: false }) + T(x + 73, 218, who, { fs: 14, max: 138, halo: false });
      s += P(x + 13, 236, 120, 26, val, tone, { fs: 13, bold: true });
      return h;
    });
    for (let i = 0; i < 6; i++) w += W(hb[i], 'r', hb[i + 1], 'l', { k: 'n' });
    [['승인 ≠ 할당', 1, 2], ['할당 ≠ 사용 · 지출', 3, 4], ['실행 성공 ≠ 목표 달성', 5, 6]].forEach(([t, a, b]) => {
      const xa = 20 + a * 168 + 73, xb = 20 + b * 168 + 73;
      s += `<path d="M${xa} 280 L${xa} 300 L${xb} 300 L${xb} 280" class="lr dsh"/>`; s += P((xa + xb) / 2 - 100, 312, 200, 30, t, 'r', { bold: true });
    });
    s += B(20, 376, 1160, 146, { tone: 's', r: 14 }) + T(40, 400, '의미 축별 공통 상태', { a: 'start', fs: 15, b: true, c: 'ta' });
    const ax = [['과제 수명주기', 'proposed / active / suspended / closed'], ['연구 실행', 'queued / running / succeeded / failed'], ['가설 판단', 'untested / supported /\nrefuted / inconclusive'], ['관리 마일스톤', 'planned / due / submitted / accepted'], ['자원 요청', 'requested / under_review / approved'], ['실제 지출', 'posted / reversed']];
    ax.forEach(([a, v], i) => { const x = 40 + (i % 3) * 380, y = 428 + Math.floor(i / 3) * 46; s += T(x, y + 14, a, { a: 'start', fs: 14, b: true, halo: false }) + T(x + 112, y + 14, v, { a: 'start', fs: 13, c: 'ts', max: 256, halo: false }); });
    return R('rst', s + w, '자원 요청에서 관리 검토까지 일곱 단계는 각기 다른 기록과 책임자를 가지며, 승인·할당·사용·지출·실행 성공·목표 달성은 서로 독립된 사실이다.');
  }

  // 11 · 원본 · 공유 레코드 · 조회용 데이터
  function rndOwner() {
    K.setId('rown'); let s = '', w = '';
    const sf = bx(20, 20, 360, 410), mf = bx(460, 20, 330, 410), qf = bx(870, 20, 310, 410);
    s += F(sf.x, sf.y, sf.w, sf.h, '원본 데이터 — 책임 ANA', 'o', { fs: 16 });
    [['재무 ANA', '예산 · 지출 · 회계 원장'], ['인사 ANA', '인력 · 소속 · 참여 기록'], ['인프라 ANA', 'GPU 할당 · 사용 기록'], ['분야별 연구 ANA', '실험 로그 · 모델 · 데이터']].forEach(([a, b], i) => { s += B(40, 60 + i * 90, 320, 74, { tone: 's', title: a, sub: b, fs: 16 }); });
    s += F(mf.x, mf.y, mf.w, mf.h, '공유 레코드 — 공통 의미 모델', 'a', { fs: 16 });
    s += B(480, 60, 290, 126, { tone: 'a', title: 'ResearchResourceRequested', sub: 'eventId · projectId · workPackageId\nsemanticModelVersion 0.1.0\naccessScope', fs: 15 });
    s += chips(480, 202, ['원본 위치', '버전', '책임자'], 'a', { fs: 14, h: 30 }) + chips(480, 240, ['공개 범위', '기준 시각'], 'a', { fs: 14, h: 30 });
    s += B(480, 330, 290, 84, { tone: 'm', title: '필요한 항목만', sub: '전체 복사 불필요 · 조회 / 주기 수집은\n비용 · 최신성 · 민감도로 결정', fs: 15 });
    s += F(qf.x, qf.y, qf.w, qf.h, '조회용 데이터 — 연구관리 ANA', 'c', { fs: 16 });
    const q1 = bx(890, 60, 270, 120), q2 = bx(890, 200, 270, 70);
    s += BB(q1, { tone: 's', title: '현황 · 집계 · 분석', sub: '원본에서 재구성 가능\n변경 권한의 원천 아님' }) + BB(q2, { tone: 's', title: '기준 시각 · 출처 표시' });
    w += W(sf, 'r', mf, 'l', { k: 'o', ka: 0.3, kb: 0.3, t: '공개 결정 항목', ty: -10 });
    w += W(mf, 'r', qf, 'l', { k: 'c', ka: 0.3, kb: 0.3 });
    w += W(q2, 'b', sf, 'r', { k: 'g', kb: 0.72, via: [[1025, 300], [382, 300]].map((p, i) => i ? [384, 300] : p) });
    s += T(625, 314, '승인된 API로 변경 요청', { fs: 14, b: true, c: 'tg' });
    w += W(qf, 'b', sf, 'b', { k: 'r', dash: true, c: 46, t: '✕ 원본 DB 직접 수정 금지', ty: 4, fs: 14 });
    s += T(20, 516, '구분해서 표시', { a: 'start', fs: 15, b: true, c: 'ta' }) + chips(140, 500, ['누락', '미확인', '접근 제한', '오래된 정보', '값 0'], 'm', { fs: 14, h: 32 });
    s += T(1180, 516, '불완전한 값을 정상으로 표시하지 않음', { a: 'end', fs: 15, b: true, c: 'tr' });
    return R('rown', s + w, '원본 데이터는 책임 ANA가 갖고, 공개하기로 한 항목만 공통 의미 모델의 공유 레코드가 되며, 연구관리 ANA는 이를 조합한 조회용 데이터를 만든다. 원본 수정은 승인된 API로만 요청한다.');
  }

  // 12 · 공통 ID 매핑
  function rndIds() {
    K.setId('rid'); let s = '', w = '';
    const c = bx(410, 190, 380, 110); s += BB(c, { tone: 'n', title: '불변 전역 ID', sub: 'urn:aif:demo:project:001\n시스템 간 같은 대상 참조', fs: 18 });
    const mk = (x, y, a, b) => { const o = bx(x - 130, y - 36, 260, 72); s += BB(o, { tone: 'o', title: a, sub: b, fs: 16, tc: 'to' }); return o; };
    const pw = mk(150, 70, 'Power ANA', '로컬 ID  PWR-17'), mg = mk(600, 54, '연구관리 ANA', '업무 표시번호  27001 (연도+순번)'), fi = mk(1050, 70, '재무 ANA', '로컬 과제 코드');
    const inf = mk(150, 420, '인프라 ANA', 'allocationId  (할당마다 별도)'), hr = mk(1050, 420, '인사 ANA', 'PersonnelAssignment 키');
    w += W(pw, 'r', c, 'l', { k: 'o', dash: true, both: true, kb: 0.25 }) + W(fi, 'l', c, 'r', { k: 'o', dash: true, both: true, kb: 0.25 });
    w += W(mg, 'b', c, 't', { k: 'o', dash: true, both: true });
    w += W(inf, 'r', c, 'l', { k: 'o', dash: true, both: true, kb: 0.75 }) + W(hr, 'l', c, 'r', { k: 'o', dash: true, both: true, kb: 0.75 });
    const rg = bx(430, 340, 340, 110); s += BB(rg, { tone: 's', r: 12 }) + T(600, 362, 'ID Mapping Registry', { fs: 16, b: true, c: 'ta' });
    s += T(600, 400, '원천 시스템 · 로컬 ID · 대응 전역 ID\n확인 근거 · 확인자', { fs: 14, c: 'ts' });
    w += W(c, 'b', rg, 't', { k: 'a', both: true });
    s += chipsC(600, 470, ['내용 버전 ID  …plan:001-v1', '이벤트 ID — 중복 수신 식별', '요청 ID — 부서 간 처리 추적'], 'a', { fs: 14, h: 32 });
    s += T(600, 524, '이름 · 이메일 · 가변 업무번호만으로 같은 대상 자동 판단 금지 — ID는 권한을 주는 비밀값 아님', { fs: 15, b: true, c: 'tr' });
    return R('rid', s + w, '공통 ID 매핑: 불변 전역 ID를 중심으로 각 ANA의 로컬 ID와 업무 표시번호를 ID Mapping Registry에 근거와 함께 기록한다.');
  }

  // 13 · 개발 컨텍스트와 AGENTS.md
  function rndContext() {
    K.setId('rctx'); let s = '', w = '';
    const repo = bx(20, 20, 380, 500); s += F(repo.x, repo.y, repo.w, repo.h, '공통 의미 모델 저장소 (Git)', 'a', { fs: 16 });
    [['AGENTS.md', '공통 개발 규칙'], ['model/', '개념 · 관계 YAML'], ['vocabularies/', '분야 · 상태 · 단위 코드'], ['ana-manifest.yaml', '채택 버전 · 원본 책임'], ['contracts/', 'API · 이벤트 계약'], ['mappings/', '로컬 ↔ 공통 매핑 · 반례'], ['tests/', '호환성 · 영향 검증']].forEach(([f, d], i) => { s += D(40, 56 + i * 65, 340, 54, f, d); });
    const ag = bc(560, 230, 76); s += C(ag.cx, ag.cy, ag.r, '코딩 에이전트', '버전 · 해시 고정', 'n');
    const lc = bx(722, 100, 200, 70), vf = bx(960, 100, 220, 70), dp = bx(960, 210, 220, 64);
    s += BB(lc, { tone: 's', title: '로컬 기능 변경', sub: '화면 · 스킬 · 매핑' }) + BB(vf, { tone: 'g', title: '검증', sub: '스키마 · ID · 매핑 · 권한' }) + BB(dp, { tone: 'a', title: '승인 · 버전 배포' });
    w += W(repo, 'r', ag, 'l', { k: 'o', dash: true, ka: 0.42, t: '필요한 범위만', ty: -12 });
    w += W(ag, 't', lc, 'l', { k: 'c' });
    w += W(lc, 'r', vf, 'l', { k: 'c' }) + W(vf, 'b', dp, 't', { k: 'g' });
    s += T(560, 352, '규칙 문서 ≠ 통제 수단\n권한 검사 · 테스트 ·\n배포 정책으로 강제', { fs: 13, c: 'tr', b: true });
    s += F(640, 310, 540, 210, 'AGENTS.md 핵심 규칙', 'o', { fs: 15 });
    [['먼저 확인', 'manifest · 공통 ID 참조'], ['의미 보존', '공통 개념 재정의 금지'], ['원본 존중', '타 ANA 원본은 API로'], ['계약 관리', '호환성 깨지면 새 버전'], ['상태 구분', '확인 전 성공 표시 금지'], ['공통 서비스', '인증 · 비밀값 · 모델 호출']].forEach(([a, b], i) => { const x = 656 + (i % 2) * 262, y = 344 + Math.floor(i / 2) * 56; s += B(x, y, 250, 48, { tone: 's', title: a, sub: b, fs: 14, sfs: 12.5 }); });
    return R('rctx', s + w, '코딩 에이전트는 Git의 공통 의미 모델 저장소에서 필요한 범위만 읽고, 로컬 기능을 바꾼 뒤 검증·승인·버전 배포를 거친다. AGENTS.md 규칙은 권한 검사와 테스트로 강제한다.');
  }

  // 13a · 공통 기능 서비스 구성
  function rndSvc() {
    K.setId('rsvc'); let s = '', w = '';
    const A4 = ['연구 분야 ANA', '연구관리 ANA', '재무 ANA', '인프라 ANA'].map((t, i) => { const b = bx(50 + i * 290, 10, 210, 52); s += BB(b, { tone: i === 1 ? 'a' : 'o', title: t, fs: 16, tc: i === 1 ? undefined : 'to' }); return b; });
    for (let i = 0; i < 3; i++) w += W(A4[i], 'r', A4[i + 1], 'l', { k: 'c', both: true });
    s += T(590, 90, '직접 업무 호출 — 공통 토큰 첨부', { fs: 13, b: true, c: 'ta' });
    const fr = bx(20, 120, 1160, 296); s += F(fr.x, fr.y, fr.w, fr.h, '공통 기능 서비스 — 모든 ANA가 호출해 쓰는 기능 (책임 조직이 운영)', 'n', { fs: 16 });
    A4.forEach((a) => { w += W(a, 'b', fr, 't', { k: 'a', kb: (a.x + a.w / 2 - 20) / 1160 }); });
    const SV = [['인증 · SSO', '사람 · ANA 신원 확인, 토큰 발급', '로그인 · ANA 간 호출에 공통 토큰', 'n'], ['권한 정책', '분야 · 민감도별 접근 판단', '원본 공개 전 AccessScope 확인', 'n'], ['감사 로그', '누가 무엇을 읽고 바꿨는지 기록', '공유 경계 호출은 자동 기록', 'n'], ['공통 ID 발급 · 매핑', '과제 · 사람 · 조직 전역 ID', '새 과제는 직접 만들지 않고 발급', 'a'],
      ['이벤트 전달', '이벤트 발행 · 구독, 중복 방지', '정해진 형식의 이벤트만 발행', 'a'], ['비밀값 관리', 'API 키 · 접속 정보 보관', '코드 · 컨텍스트에 비밀값 금지', 'a'], ['AI 모델 게이트웨이', '모델 호출 경로 · 사용량 · 비용', '민감 데이터 차단, 직접 호출 금지', 'a'], ['알림 · 승인 흐름', '승인 요청 전달 · 결과 기록', '지정 승인권자 결정을 공통 흐름으로', 's']];
    SV.forEach(([t, d, u, tone], i) => {
      const x = 40 + (i % 4) * 282, y = 156 + Math.floor(i / 4) * 126;
      s += B(x, y, 270, 112, { tone: 's' }) + B(x, y, 270, 36, { tone, title: t, fs: 15, r: 10 });
      s += T(x + 14, y + 58, d, { a: 'start', fs: 13.5, max: 246, halo: false }) + T(x + 14, y + 88, '→ ' + u, { a: 'start', fs: 13, c: 'ta', b: true, max: 246, halo: false });
    });
    s += B(20, 432, 570, 92, { tone: 'g', r: 12 }) + T(40, 454, '공통 서비스가 하는 것', { a: 'start', fs: 15, b: true, c: 'tg' });
    s += T(40, 488, '토큰 확인 · 권한 판단 · 기록 · ID 발급 · 전달 · 보관', { a: 'start', fs: 14, halo: false }) + T(40, 510, '서비스마다 책임 조직(보안 · 인프라 · 연구관리)', { a: 'start', fs: 13, c: 'ts', halo: false });
    s += B(610, 432, 570, 92, { tone: 'r', r: 12 }) + T(630, 454, '하지 않는 것', { a: 'start', fs: 15, b: true, c: 'tr' });
    s += T(630, 488, '업무 판단 · 업무 원본 보관 · ANA 간 호출 중계', { a: 'start', fs: 14, halo: false }) + T(630, 510, '의미 연계 수준(Level 0~4)과 별개의 축', { a: 'start', fs: 13, c: 'ts', halo: false });
    return R('rsvc', s + w, '공통 기능 서비스: 인증·SSO, 권한 정책, 감사 로그, 공통 ID 발급·매핑, 이벤트 전달, 비밀값 관리, AI 모델 게이트웨이, 알림·승인 흐름을 모든 ANA가 호출해 쓴다. 업무 판단·업무 원본·ANA 간 호출 중계는 하지 않는다.');
  }

  // 13b · 공통 서비스 사용 강제 — 다섯 겹
  function rndEnforce() {
    K.setId('renf'); let s = '', w = '';
    const st = bx(470, 4, 260, 44); s += BB(st, { tone: 'n', title: '새 ANA · 기능 변경 (코딩 에이전트)', fs: 15 });
    const L = [['1', '기본 탑재', 'ANA Base · 스킬에 공통 인증 · 감사 연동, ana-update로 갱신', '처음부터 공통 서비스 사용', 'm'], ['2', '개발 규칙', 'AGENTS.md — 인증 · 권한 · 비밀값 · 모델 호출은 공통 서비스만', '직접 구현 시도', 'm'],
      ['3', '검증 (CI)', '자체 로그인 · 코드 속 비밀값 · 타 ANA DB 직접 접속 · 모델 직접 호출 검사', '규칙 위반 변경 → 배포 실패', 'a'], ['4', '실행 통제', '공유 API는 공통 토큰 없는 호출 거부, 네트워크 · 게이트웨이가 우회 경로 차단', '토큰 없는 호출 · 우회 통신', 'a'],
      ['5', '카탈로그 등록 조건', '공통 인증 · 권한 · 감사 사용이 확인된 기능만 공유 기능으로 등록', '미확인 기능의 공유', 'a']];
    const bars = L.map(([n, t, d, blk, tone], i) => {
      const b = bx(200, 66 + i * 82, 800, 64); s += BB(b, { tone: tone === 'a' ? 'a' : 'm' });
      s += N(226, b.y + 32, n, tone === 'a' ? 'a' : 'o') + T(250, b.y + 22, t, { a: 'start', fs: 16, b: true, halo: false }) + T(250, b.y + 46, d, { a: 'start', fs: 13, c: 'ts', max: 520, halo: false });
      s += P(790, b.y + 17, 196, 30, '막음: ' + blk, tone === 'a' ? 'r' : 's', { fs: 12.5, bold: tone === 'a' });
      return b;
    });
    w += W(st, 'b', bars[0], 't', { k: 'n' });
    for (let i = 0; i < 4; i++) w += W(bars[i], 'b', bars[i + 1], 't', { k: 'n' });
    const en = bx(430, 488, 340, 46); s += BB(en, { tone: 'g', title: '공유 환경 배포 · 다른 ANA 호출', fs: 15 });
    w += W(bars[4], 'b', en, 't', { k: 'g' });
    s += `<path d="M180 70 L172 70 L172 212 L180 212" class="ln"/>` + T(160, 141, '기본값 ·\n안내', { a: 'end', fs: 14, b: true, c: 'ts' });
    s += `<path d="M180 234 L172 234 L172 458 L180 458" class="la"/>` + T(160, 346, '실제\n강제', { a: 'end', fs: 16, b: true, c: 'ta' });
    s += B(1020, 66, 160, 392, { tone: 's', r: 12 }) + T(1100, 96, '원칙', { fs: 15, b: true, c: 'ta' });
    s += T(1100, 200, '규칙 문서 ≠\n통제 수단', { fs: 14, b: true, c: 'tr' }) + T(1100, 320, '검증 · 실행 ·\n등록 단계에서\n실제로 막음', { fs: 14, c: 'ts' });
    return R('renf', s + w, '공통 서비스 사용 강제 다섯 겹: 기본 탑재, 개발 규칙(AGENTS.md)은 기본값과 안내이고, 검증(CI), 실행 통제(토큰 없는 호출 거부, 우회 경로 차단), 카탈로그 등록 조건이 실제로 막는다.');
  }

  // 14 · GPU 200시간 요청 시퀀스
  function rndGpu() {
    K.setId('rgpu'); let s = '', w = '';
    const X = [120, 420, 720, 1040], NM = [['연구자 · 전력 ANA', 'c'], ['연구관리 ANA', 'a'], ['재무 ANA', 'g'], ['인프라 ANA', 'o']];
    NM.forEach(([t, tone], i) => { s += B(X[i] - 110, 8, 220, 42, { tone, title: t, fs: 16, tc: tone === 'o' ? 'to' : undefined }); s += `<path d="M${X[i]} 52 L${X[i]} 482" class="ln dsh"/>`; });
    const M = [[0, 1, '자원 요청 — 목적 · 200 GPU-hour', 'c'], [1, 2, '예산 확인', 'a'], [2, 1, '가용액 · 기준일 (예약 아님)', 'g'], [1, 3, '자원 가용성 조회', 'a'], [3, 1, 'GPU 유형 · 가용 기간', 'o'], [1, 1, '지정 승인권자 검토 · 결정', 'r'], [1, 3, '승인된 할당 요청', 'a'], [3, 1, '실제 할당 — 120 우선, 잔여 80 대기', 'o'], [1, 0, '처리 결과', 'a'], [0, 1, '실행 · 성과 근거', 'c'], [3, 2, '사용량 · 비용 근거', 'o'], [2, 1, '확정 집행 내역', 'g']];
    M.forEach(([a, b, t, k], i) => {
      const y = 76 + i * 35;
      if (a === b) { s += B(X[a] - 150, y - 15, 300, 30, { tone: 'r', title: t, fs: 14 }) + N(X[a] - 168, y, String(i + 1)); return; }
      const d = b > a ? 1 : -1;
      w += W([X[a], y, d, 0], '', [X[b], y, -d, 0], '', { k });
      s += N(Math.min(X[a], X[b]) + 22, y - 12, String(i + 1)) + T((X[a] + X[b]) / 2 + 16, y - 12, t, { fs: 14, b: true, c: MK[k], max: Math.abs(X[b] - X[a]) - 64 });
    });
    s += B(20, 492, 1160, 44, { tone: 'm', r: 10 }) + T(40, 514, '공통 기능 서비스', { a: 'start', fs: 14, b: true, c: 'ta' }) + T(180, 514, '모든 호출: 공통 토큰 확인 · 권한 판단 · 감사 기록   |   이벤트: 공통 이벤트 전달   |   과제 ID: 공통 ID 서비스', { a: 'start', fs: 13.5, c: 'ts', max: 990 });
    return R('rgpu', s + w, '전력 연구의 GPU 200시간 요청: 연구관리 ANA가 재무에 예산, 인프라에 가용성을 확인하고, 승인권자 결정 뒤 인프라가 120을 먼저 할당하며, 사용량과 확정 집행은 인프라와 재무가 원본으로 기록한다.', 540);
  }

  // 15 · 계획 변경과 성과 재사용
  function rndChange() {
    K.setId('rchg'); let s = '', w = '';
    s += F(20, 16, 1160, 240, '계획 변경 — 승인본 보존, 새 버전 생성', 'a', { fs: 16 });
    const A1 = [['우주전파 ANA', '일정 지연 감지', 'c'], ['ChangeRequest', '영향 업무 · 근거 · 대안', 's'], ['연구관리 ANA', '승인 PlanVersion v1 기준 영향 분석', 'a'], ['재무 · 인사 · 인프라', '필요 협의', 's'], ['지정 승인권자', '승인 · 반려 · 보류', 'n']].map(([a, b, tone], i) => { const o = bx(40 + i * 226, 56, 196, 84); s += BB(o, { tone, title: a, sub: b, fs: 15 }); return o; });
    for (let i = 0; i < 4; i++) w += W(A1[i], 'r', A1[i + 1], 'l', { k: 'a' });
    const v2 = bx(A1[4].x + A1[4].w / 2 - 130, 182, 260, 52); s += BB(v2, { tone: 'g', title: 'PlanVersion v2 (승인)', fs: 15 }) + B(v2.x - 300, 182, 280, 52, { tone: 'm', title: 'v1 승인본 보존 · 미승인으로 대체 금지', fs: 13 });
    w += W(A1[4], 'b', v2, 't', { k: 'g' });
    s += F(20, 280, 1160, 244, '성과 재사용 — 공개 · 채택 · 사용의 구분', 'c', { fs: 16 });
    const B2 = [[40, 230, 'AI에이전트 ANA', '분석 워크플로 v1.2 공개', 'c'], [320, 220, '위성영상 ANA', '검토 · 채택 결정 + 근거', 's'], [590, 220, '연구 실행', '사용한 AssetVersion 기록', 's'], [860, 300, '연구관리 ANA', '의존성 · 일정 · 성과 관계\n변경 · 철회 시 영향 후보', 'a']].map(([x, wd, a, b, tone]) => { const o = bx(x, 320, wd, 84); s += BB(o, { tone, title: a, sub: b }); return o; });
    for (let i = 0; i < 3; i++) w += W(B2[i], 'r', B2[i + 1], 'l', { k: 'c' });
    const df = bx(320, 440, 220, 64), nt = bx(590, 447, 570, 50);
    s += BB(df, { tone: 'r', title: '국방 ANA 재사용', sub: '보안 등급 · 반출 조건 확인' }) + BB(nt, { tone: 'm', title: '조건 미충족 → 기능 · 자산 미제공, 중앙 검색에서도 권한 밖 결과 미반환', fs: 14 });
    w += W(B2[0], 'b', df, 'l', { k: 'r', dash: true }) + W(df, 'r', nt, 'l', { k: 'r' });
    return R('rchg', s + w, '계획 변경은 ChangeRequest와 영향 분석, 승인권자 결정으로 새 PlanVersion을 만들고 기존 승인본을 보존한다. 성과 재사용은 공개·채택·실제 사용을 구분하고, 국방 분야는 보안 조건을 먼저 확인한다.');
  }

  // 16 · 운영 루프와 진화 루프
  function rndLoops() {
    K.setId('rloop'); let s = '', w = '';
    const u = bc(90, 230, 54); s += C(u.cx, u.cy, u.r, '사용자', '업무 목표', 'n');
    const an = bx(198, 196, 190, 68); s += BB(an, { tone: 's', title: 'ANA', sub: '화면 · 맥락 · 요청 확인' });
    const dm = { x: 440, y: 160, w: 160, h: 140 };
    s += `<path d="M520 160 L600 230 L520 300 L440 230 Z" class="bo"/>` + T(520, 230, '기존 기능으로\n가능한가?', { fs: 14, b: true, c: 'to', halo: false });
    s += F(640, 70, 320, 96, '운영 루프', 'c', { fs: 15 });
    const op = bx(660, 96, 280, 54); s += BB(op, { tone: 's', title: 'API · 스킬 · 도구 실행', fs: 16 });
    s += F(640, 196, 320, 330, '진화 루프 — 코딩 에이전트', 'g', { fs: 15 });
    const E = ['공통 의미체계 · 규약 확인', '필요한 모듈 · 기능 발견', '로컬 기능 · 매핑 변경 제안', '내부 및 공유 경계 검증', '필요한 승인 · 버전 배포'].map((t, i) => { const b = bx(660, 230 + i * 58, 280, 42); s += BB(b, { tone: i === 4 ? 'g' : 's', title: t, fs: 15 }); return b; });
    const rs = bx(1000, 250, 170, 80); s += BB(rs, { tone: 'a', title: '결과 · 근거', sub: '후속 업무 표시' });
    w += W(u, 'r', an, 'l', { k: 'c' }) + W(an, 'r', [440, 230, -1, 0], '', { k: 'n' });
    w += W([520, 160, 0, -1], '', op, 'l', { k: 'c', via: [[520, 123]], t: '예', tx: -26, ty: 0 });
    w += W([520, 300, 0, 1], '', E[0], 'l', { k: 'g', via: [[520, 340], [600, 340], [600, 251]], t: '아니오', tx: -40, ty: 14 });
    for (let i = 0; i < 4; i++) w += W(E[i], 'b', E[i + 1], 't', { k: 'g' });
    w += W(op, 'r', rs, 't', { k: 'c' }) + W(E[4], 'r', rs, 'b', { k: 'g' });
    w += W(rs, 'r', u, 't', { k: 'g', dash: true, via: [[1186, 290], [1186, 40], [90, 40]] });
    s += lbl(600, 28, '사용 중 새 요구 → 다음 개선', { c: 'tg', b: true, fs: 15 });
    s += B(20, 380, 400, 140, { tone: 'm' }) + T(40, 404, '승인 범위', { a: 'start', fs: 15, b: true, c: 'ta' });
    s += T(40, 444, '개인 · 부서 안 가역적 변경 → 담당자 처리', { a: 'start', fs: 14, c: 'ts' }) + T(40, 480, '공유 계약 · 민감 데이터 · 실행 권한\n→ 추가 검증 · 승인', { a: 'start', fs: 14, c: 'tr', b: true });
    return R('rloop', s + w, '운영 루프는 검증된 기능을 실행하고, 진화 루프는 코딩 에이전트가 공통 의미체계를 확인해 로컬 기능을 바꾸고 검증·승인·배포한 뒤 다시 결과를 보인다.');
  }

  // 17 · 변경 범위별 관리
  function rndScope() {
    K.setId('rscp'); let s = '';
    const L = [['자유 변경', '개인 화면 · 정렬 · 필터\n대시보드', 'g'], ['로컬 검증', '로컬 데이터 · 스킬 · 절차\n로컬 개념(네임스페이스)', 'c'], ['계약 검증', '공유 기능의\n내부 구현', 'a'], ['카탈로그 등록', '신규 공유 기능\n책임 · 권한 · 명세 · 검증', 'o'], ['협의 · 릴리스', '공유 계약 · 공통 개념 변경\n영향 분석 · 새 버전', 'r']];
    L.forEach(([t, d, tone], i) => {
      const x = 20 + i * 234, h = 150 + i * 40, y = 380 - h;
      s += B(x, y, 218, h, { tone });
      s += T(x + 109, y + 30, t, { fs: 18, b: true, c: { g: 'tg', c: 'ta', a: 'ta', o: 'to', r: 'tr' }[tone], halo: false });
      s += T(x + 109, y + 84, d, { fs: 14, c: 'ts', halo: false, max: 200 });
    });
    s += A([[40, 402], [1160, 402]], { k: 'a' }) + lbl(600, 420, '중앙 관여 · 검증 수준 증가 — 공유 경계에 닿을 때부터', { b: true, c: 'ta', fs: 15 });
    s += B(20, 446, 1160, 76, { tone: 's', r: 12 }) + T(40, 468, '예: 연구비 집행률 대시보드', { a: 'start', fs: 15, b: true });
    s += chips(40, 482, ['로컬 계산 코드 — 자유', '재무 ANA의 BudgetAllocation · Expenditure 참조', '공식 공개 — 기간 · 금액 기준 · 역분개를 재무와 합의'], 'm', { fs: 14, h: 30 });
    return R('rscp', s, '변경 범위가 공유 경계에 가까울수록 검증과 승인 수준이 높아진다: 자유 변경, 로컬 검증, 계약 검증, 카탈로그 등록, 협의·릴리스.');
  }

  // 18 · 연구관리 ANA의 기능과 연결
  function rndMgmt() {
    K.setId('rmg'); let s = '', w = '';
    const fr = bx(330, 20, 540, 330); s += F(fr.x, fr.y, fr.w, fr.h, '연구관리 ANA', 'o', { fs: 16 });
    [['연구 포트폴리오', '6대 분야 · 단계 · 진척'], ['과제 상세', '목표 · 일정 · 근거'], ['연구비 · 자원 조정', '예산 · GPU · 경합'], ['진척 · 위험 · 변경', '지연 후보 · 변경 요청'], ['조정 · 검토 업무함', '대기 · 마감 · 연계 실패'], ['경영 보고', '우선순위 · 리스크 안건']].forEach(([a, b], i) => { const x = 350 + (i % 2) * 256, y = 56 + Math.floor(i / 2) * 96; s += B(x, y, 244, 82, { tone: i === 4 ? 'a' : 's', title: a, sub: b, fs: 16 }); });
    [[120, 97, '분야별 연구 ANA', '실행 · 근거', 'c'], [120, 193, '재무 ANA', '예산 · 집행', 'g'], [120, 289, '인사 ANA', '참여 · 배정', 's'], [1080, 97, '인프라 ANA', 'GPU · 서버', 'o'], [1080, 193, '성과 · IP ANA', '논문 · 특허 검토', 's'], [1080, 289, '경영진 ANA', '보고 · 결정', 'n']].forEach(([x, y, a, b, tone]) => {
      const o = bx(x - 100, y - 36, 200, 72); s += BB(o, { tone, title: a, sub: b, fs: 15, tc: tone === 'o' ? 'to' : undefined });
      w += x < 600 ? W(o, 'r', fr, 'l', { k: 'c', both: true, kb: (y - 20) / 330 }) : W(o, 'l', fr, 'r', { k: 'c', both: true, kb: (y - 20) / 330 });
    });
    s += T(20, 388, '담당자 요청 → ANA 처리', { a: 'start', fs: 15, b: true, c: 'ta' });
    [['"GPU가 부족할 연구는?"', '실험계획 · 요청 · 가용량 비교, 미확인 표시'], ['"이 연구 일정 변경 영향은?"', '예산 · 인력 · 의존성 확인, 변경 요청 초안'], ['"중복 연구 · 특허 후보는?"', '유사성 비교, IP 검토 요청 초안'], ['"이 분석을 다음부터 자동으로"', '화면 · 스킬 변경 제안 → 검증 후 적용']].forEach(([q, a], i) => {
      const x = 20 + (i % 2) * 590, y = 404 + Math.floor(i / 2) * 62, qb = bx(x, y, 270, 50); s += BB(qb, { tone: 'a', title: q, fs: 15 });
      w += W(qb, 'r', [x + 300, y + 25, -1, 0], '', { k: 'a' }); s += T(x + 306, y + 25, a, { a: 'start', fs: 14, c: 'ts', max: 270 });
    });
    return R('rmg', s + w, '연구관리 ANA의 여섯 기능은 연구·재무·인사·인프라·성과·경영진 ANA와 공개 인터페이스로 연결되고, 담당자의 자연어 요청을 근거 있는 처리와 기능 개선으로 잇는다.');
  }

  // 19 · 중앙과 각 ANA의 역할
  function rndCentral() {
    K.setId('rcen'); let s = '', w = '';
    s += F(20, 12, 560, 316, '중앙 — 기준 관리 · 공통 기능 서비스 운영', 'a', { fs: 16 });
    s += F(620, 12, 560, 316, '각 ANA — 실행 · 원본 · 업무 판단', 'o', { fs: 16 });
    [['공통 개념 · 관계 · 분류', '도메인 지식 · 연구방법', 'a'], ['ID 규칙 · 필요한 매핑', '내부 DB · 로컬 키 · 원본', 'a'], ['모듈 · 계약 · 릴리스 버전', '화면 · 코드 · 스킬', 'a'], ['공개 기능 · 책임 · 접근 경로', '기능 구현 · 업무 권한 집행', 'a'], ['공통 기능 서비스 운영 — 인증 · 권한 · 감사 · ID', '공통 서비스 호출 (직접 구현 금지)', 'n']].forEach(([a2, b2, tone], i) => {
      const y = 48 + i * 54, l = bx(40, y, 500, 44), r = bx(660, y, 500, 44); s += BB(l, { tone, title: a2, fs: 15 }) + BB(r, { tone: 's', title: b2, fs: 15 });
      w += W(l, 'r', r, 'l', { k: i === 4 ? 'a' : 'n', dash: i !== 4, both: i !== 4 });
    });
    s += T(600, 350, '최소 구현 → 필요할 때 확장', { fs: 16, b: true, c: 'ta' });
    [['Semantic Model', 'Git의 YAML · Markdown'], ['ANA Registry', '책임자 · 주소 · 상태'], ['Capability Registry', '공개 기능 명세 파일'], ['ID 서비스', '발급 · 매핑 테이블'], ['Validation Toolkit', '검증 코드 · 테스트'], ['인증 · 권한', '공통 SSO · 정책'], ['감사 · 이벤트', '접근 로그 · 전달']].forEach(([a2, b2], i) => { s += B(20 + i * 167, 368, 157, 76, { tone: i >= 5 || i === 3 ? 'a' : 'm', title: a2, sub: b2, fs: 14, sfs: 13 }); });
    s += A([[40, 458], [1160, 458]], { k: 'n', dash: true });
    s += chipsC(600, 468, ['모듈 검색 · 릴리스 API', '등록 · 권한 API', '이벤트 기반 인덱싱', 'CI 계약 검증', '중앙 정책 · 감사 검색'], 's', { fs: 14, h: 30 });
    s += T(600, 526, '중앙 · 공통 서비스는 업무 판단 · 업무 원본 · ANA 간 호출 중계를 하지 않음', { fs: 15, b: true, c: 'tr' });
    return R('rcen', s + w, '중앙은 공통 개념·ID 규칙·계약 버전·공개 기능 목록을 관리하고 인증·권한·감사·ID 같은 공통 기능 서비스를 운영한다. 각 ANA는 도메인 지식·내부 DB·화면·기능 구현과 업무 판단을 맡고 공통 서비스를 호출한다.');
  }

  // 20 · 도입 로드맵과 인수 기준
  function rndRoadmap() {
    K.setId('rrm'); let s = '';
    const St = [['0', '업무 합의', '과제 ID · 원본 ·\n승인권자 · 공개 범위'], ['1', '공통 모델 · 서비스', '코어 · 과제 · 계획 · 자원\n+ 공통 인증 · 감사 연동'], ['2', '1차 연계', '연구관리 + 전력 +\n재무 · 인프라'], ['3', '관리 화면', '근거 · 예산 · 요청 ·\n출처 · 기준 시각'], ['4', '자율 변경 실험', '내부 변경에도\n소비 ANA 유지'], ['5', '확대', '다른 분야 · 인사 ·\n구매 · 성과 · 보안']];
    St.forEach(([n, t, d], i) => {
      const x = 20 + i * 195, wd = 188;
      s += `<path d="M${x} 30 L${x + wd - 22} 30 L${x + wd} 70 L${x + wd - 22} 110 L${x} 110 L${x + 22} 70 Z" class="${i === 2 ? 'ba' : i < 2 ? 'bm' : 'bs'}"/>`;
      s += T(x + wd / 2 + 4, 70, n + '. ' + t, { fs: 16, b: true, c: i === 2 ? 'ta' : 't', halo: false, max: 140 });
      s += T(x + wd / 2, 152, d, { fs: 14, c: 'ts', max: 180 });
    });
    s += B(20, 248, 570, 274, { tone: 's', r: 14 }) + T(40, 272, '필수 인수 기준', { a: 'start', fs: 16, b: true, c: 'ta' });
    [['동일 대상 연결', '같은 전역 과제 ID 참조'], ['의미 구분', '실행 완료 ≠ 관리 승인'], ['독립 변경', '공개 매핑 유지 시 연계 유지'], ['신규 ANA 연결', '카탈로그로 발견 · 호출'], ['소유권', '원본 변경은 책임 서비스에서'], ['재전송 · 장애', '중복 할당 · 집행 없음'], ['보안', '권한 밖 접근 · 검색 차단'], ['연구관리 효용', '재입력 감소 · 출처 확인']].forEach(([a, b], i) => { const x = 40 + (i % 2) * 272, y = 292 + Math.floor(i / 2) * 56; s += B(x, y, 258, 46, { tone: 'm', title: a, sub: b, fs: 14, sfs: 12.5 }); });
    s += B(610, 248, 570, 274, { tone: 's', r: 14 }) + T(630, 272, '성과 측정 — 적용 전후 같은 범위 비교', { a: 'start', fs: 16, b: true, c: 'tg' });
    [['신규 ANA 연계 비용', '첫 연계 작업 시간'], ['변경 영향 범위', '함께 고친 소비 시스템 수'], ['중복 입력', '수작업 재입력 횟수'], ['요청 추적성', '신청 → 집행 근거 비율'], ['데이터 연결 품질', '미확인 매핑 · 누락 빈도'], ['관리 정보 최신성', '원본 → 화면 반영 지연'], ['자율 개선 속도', '신규 기능 검증 · 배포 시간'], ['접근 통제', '차단 · 감사 가능성']].forEach(([a, b], i) => { const x = 630 + (i % 2) * 272, y = 292 + Math.floor(i / 2) * 56; s += B(x, y, 258, 46, { tone: 'g', title: a, sub: b, fs: 14, sfs: 12.5 }); });
    return R('rrm', s, '도입 로드맵 0~5단계, 필수 인수 기준 여덟 가지, 적용 전후 성과 측정 항목 여덟 가지.');
  }

  // 21 · 세 방식 비교
  function rndCompare() {
    K.setId('rcmp'); let s = '';
    [['통합시스템 중심', 'n'], ['독립 ANA만 운영', 's'], ['Level 2 연합형 ANA', 'a']].forEach(([t, tone], i) => { s += B(250 + i * 312, 14, 300, 50, { tone, title: t, fs: 17 }); });
    s += `<rect x="868" y="8" width="312" height="526" rx="14" class="fa"/>`;
    [['업무 환경', '하나의 시스템을 여러 부서가 사용', '각자 필요한 시스템 독립 구축', '각 부서의 독립 시스템 유지'], ['데이터', '통합 원본 DB', '각각 관리 · 의미가 달라질 수 있음', '책임 원본 + 공통 ID · 공유 모델'], ['기능 확장', '중앙 시스템 수정 중심', '담당자가 자율 개선', '자체 개선 + 공유 계약 검증'], ['부서 간 소통', '중앙 업무 로직에 의존', '별도 연결 작업 필요', '공통 의미 · 카탈로그 · 인터페이스'], ['연구관리', '공통 시스템 내 등록 · 보고', '개별 보고 · 취합 부담', '근거 기반 연합 조회 · 조정'], ['변경 부담', '영향 범위 확대', '타 시스템 연계 단절 위험', '공유 경계 중심 변경 관리']].forEach(([k, a, b, c], i) => {
      const y = 78 + i * 76; s += B(20, y, 220, 64, { tone: 'm', title: k, fs: 16 });
      [a, b, c].forEach((t, j) => { s += B(250 + j * 312, y, 300, 64, { tone: j === 2 ? 'a' : 's', title: t, fs: 15, bold: j === 2 }); });
    });
    return R('rcmp', s, '통합시스템 중심, 독립 ANA만 운영, Level 2 연합형 ANA를 업무 환경·데이터·기능 확장·소통·연구관리·변경 부담으로 비교한다.');
  }

  // 22 · 한계와 적용 조건
  function rndLimits() {
    K.setId('rlim'); let s = '', w = '';
    const c = bx(460, 200, 280, 120); s += BB(c, { tone: 'a', title: 'Level 2', sub: '합의된 의미의 기준 +\n구조 · 관계 · 일부 규칙 검증', fs: 22 });
    [[20, 20, '사람의 검토', ['도메인 지식의 타당성', '애매한 동일 대상 판단', '연구목표 적합성 · 복잡한 결정'], 'o', 'l', 0.25, 'r'], [800, 20, '운영 비용', ['계약 유지 · 검증 비용', '최신성 · 권한 전파', '중복 처리 · 부분 실패 복구'], 'r', 'r', 0.25, 'l'], [20, 330, '선택적 확장 — Level 3 · 4', ['기관 간 정형 지식모델 연계', '개념 계층 · 논리 추론', '복잡한 관계 탐색 → 그래프 저장소'], 'g', 'l', 0.75, 'r'], [800, 330, '시행 전 확정 사항', ['실제 편제 · 과제 ID 발급 책임', '연구정보 공개 분류 · 승인 정책', '기존 시스템 인터페이스 · 인프라'], 'c', 'r', 0.75, 'l']].forEach(([x, y, t, items, tone, sc, kc, sf]) => {
      const f = bx(x, y, 380, 190); s += F(f.x, f.y, f.w, f.h, t, tone === 'r' ? 'n' : tone, { fs: 16, c: tone === 'r' ? 'tr' : undefined });
      items.forEach((it, i) => { s += B(x + 20, y + 44 + i * 46, 340, 38, { tone: 's', title: it, fs: 15, bold: false }); });
      w += W(c, sc, f, sf, { k: tone === 'g' ? 'g' : tone === 'r' ? 'r' : tone === 'c' ? 'c' : 'o', dash: true, ka: kc });
    });
    s += T(600, 530, '느슨한 결합 ≠ 결합 제거 — 공개 인터페이스와 의미 계약은 필수', { fs: 16, b: true, c: 'ta' });
    return R('rlim', s + w, 'Level 2의 한계와 적용 조건: 사람의 검토가 남는 영역, 운영 비용, Level 3·4로의 선택적 확장, 시행 전 확정 사항.');
  }

  // 23 · 결론 — ANA는 각자 진화하고, 공통 온톨로지와 공통 기능 서비스로 연결된다
  function rndMessage() {
    K.setId('rmsg'); let s = '', w = '';
    s += T(600, 26, 'ANA는 각자 진화하고,', { fs: 20, b: true, c: 'ts' }) + T(600, 62, '공통 온톨로지와 공통 기능 서비스로 연결된다', { fs: 27, b: true, c: 'ta' });
    const on = bx(420, 96, 360, 76), sv = bx(420, 182, 360, 76);
    s += BB(on, { tone: 'n', r: 14, title: '공통 온톨로지', sub: '개념 · 관계 · 공통 ID · 교환 계약 — 참조 · 매핑', fs: 20 });
    s += BB(sv, { tone: 'a', r: 14, title: '공통 기능 서비스', sub: '인증 · 권한 · 감사 · ID · 이벤트 · 비밀값 — 사용 강제', fs: 20 });
    const L = [['연구 분야 ANA', '위성영상 · 전력 · 국방 …'], ['연구관리 ANA', '계획 · 조정 · 검토'], ['재무 ANA', '예산 · 지출 원본']], Rt = [['인프라 ANA', 'GPU · 서버 할당'], ['인사 ANA', '참여 · 배정'], ['경영진 ANA', '전략 · 우선순위']];
    [L, Rt].forEach((col, side) => col.forEach(([t, d], i) => {
      const o = bx(side ? 920 : 40, 96 + i * 116, 240, 84), hi = i === 1 && !side; s += BB(o, { tone: hi ? 'a' : 'o', title: t, sub: d + '\n로컬 온톨로지', fs: 16, tc: hi ? undefined : 'to' });
      const sd = side ? 'l' : 'r', hd = side ? 'r' : 'l';
      w += W(o, sd, on, hd, { k: 'o', dash: true, both: true, ka: 0.3, kb: [0.3, 0.6, 0.85][i] });
      w += W(o, sd, sv, hd, { k: 'a', ka: 0.7, kb: [0.2, 0.5, 0.8][i] });
    }));
    [['ANA', 'a', '업무마다 스스로 진화하는 실행 단위 — 사용 = 제작'], ['공통 온톨로지', 'n', '의미 · 식별 · 책임 · 교환 규약의 공통 기준'], ['공통 기능 서비스', 'a', '인증 · 권한 · 감사 · ID를 서비스로 제공, 사용 강제'], ['연구관리 ANA', 'g', '두 공통 위에서 연구 · 지원 · 경영 업무 조정']].forEach(([k, tone, t], i) => {
      const y = 284 + i * 44; s += B(392, y, 416, 38, { tone: 's' }) + P(400, y + 6, 130, 26, k, tone === 'n' ? 'a' : tone, { bold: true, fs: 13 }) + T(538, y + 19, t, { a: 'start', fs: 13, max: 262, halo: false });
    });
    s += B(100, 470, 1000, 58, { tone: 'a', r: 16, title: '의미는 공통 온톨로지로, 기능은 공통 서비스로 — 업무는 분산하고 연결 규약은 공유한다', fs: 19 });
    return R('rmsg', s + w, '결론: ANA는 업무마다 각자 진화하고, 로컬 온톨로지를 공통 온톨로지에 매핑하며, 인증·권한·감사·ID 같은 공통 기능 서비스를 반드시 사용해 서로 연결된다. 연구관리 ANA는 그 위에서 연구·지원·경영 업무를 조정한다.');
  }

  // 활용사례 · 개인비서 — 전체 구조(채널 → 수집 → 엔진 → AI 판단 → 검증 · 전달 → 사용자)
  function rndBiseoArch() {
    K.setId('rbsa'); let s = '', w = '';
    const pan = (x, y, wd, h, n, t) => { s += B(x, y, wd, h, { tone: 'm', r: 14 }) + N(x + 20, y + 21, n) + T(x + 38, y + 21, t, { a: 'start', fs: 15, b: true, halo: false }); };
    pan(10, 10, 146, 514, '1', '외부 채널'); pan(186, 10, 164, 514, '2', '수집'); pan(390, 10, 240, 514, '3', '엔진 — 판단 없음'); pan(664, 10, 526, 312, '4', 'AI 판단'); pan(664, 340, 526, 184, '5', '검증 · 전달');
    const cy = [];
    [['Gmail', '메일', 'gmail-source.py', '2분 · 변경분만'], ['Slack', '메시지', 'slack-source.js', '5분'], ['Google 캘린더', '일정', 'sources.js', '5분 · 어제~60일'], ['카카오톡', '전용 ANA가 전달', 'A2A 수신', '1:1 즉시\n단체방 30분'], ['프로필 요청함', '다른 ANA', 'A2A 조회', '1분']].forEach(([a, b, c, d], i) => {
      const y = 56 + i * 94, l = bx(22, y, 122, 72), r = bx(198, y, 140, 72); cy.push(y + 36);
      s += BB(l, { tone: 's', title: a, sub: b }) + BB(r, { tone: 's', title: c, sub: d, fs: 14 });
      w += W(l, 'r', r, 'l', { k: 'n' }); s += `<path d="M339 ${y + 36} L364 ${y + 36}" class="ln"/>`;
    });
    s += `<path d="M364 ${cy[0]} L364 ${cy[4]}" class="ln"/>`;
    const led = bx(404, 56, 212, 72), que = bx(404, 162, 212, 84), sch = bx(404, 294, 100, 80), rt = bx(516, 294, 100, 80), ctx = bx(404, 426, 212, 80);
    s += BB(led, { tone: 'a', title: 'SQLite 장부', sub: 'events · jobs · messages' }) + BB(que, { tone: 'a', title: '작업 큐', sub: 'triage · reply · digest · recheck\nbrief · reminder' }) + BB(sch, { tone: 'a', title: '스케줄러', sub: '2초마다\n대화 · 감시' }) + BB(rt, { tone: 's', title: '동선 계산', sub: '카카오\n길찾기' }) + BB(ctx, { tone: 's', title: '맥락 조립', sub: '대화 · 기록 발췌\n업무 원장 · A2A' });
    w += W([364, cy[0], 1, 0], '', led, 'l', { k: 'n' }) + W(led, 'b', que, 't', { k: 'c' });
    w += W(que, 'b', sch, 't', { k: 'c', ka: 50 / 212 }) + W(que, 'b', rt, 't', { k: 'n', ka: 162 / 212, t: 'brief만', tx: 28, ty: 0 });
    w += W(sch, 'b', ctx, 't', { k: 'c', kb: 50 / 212 }) + W(rt, 'b', ctx, 't', { k: 'n', kb: 162 / 212 });
    s += F(822, 42, 358, 268, 'DeepAgents 런타임', 'o');
    const ro = bx(678, 84, 120, 62), cl = bx(836, 84, 130, 62), tl = bx(1034, 84, 134, 62), src = bx(1034, 186, 134, 46), mw = bx(836, 182, 100, 50), js = bx(900, 258, 268, 42);
    s += BB(ro, { tone: 's', title: '모델 라우터', sub: '모델 · 추론 지정' }) + BB(cl, { tone: 'n', title: 'Claude 모델', sub: 'Haiku · Sonnet 5.5' }) + BB(tl, { tone: 's', title: '읽기 전용 도구', sub: '메일 · 일정 · 웹' }) + BB(src, { tone: 's', title: '업무 원본' }) + BB(mw, { tone: 's', title: '미들웨어', sub: '요약 · 캐시', fs: 14 }) + BB(js, { tone: 'o', title: 'JSON 응답 — speak · facts · quote', fs: 14 });
    s += '<path d="M886 148 L886 180" class="ln dsh"/>' + lbl(880, 164, '감쌈', { a: 'end' });
    w += W(ctx, 'r', ro, 'l', { k: 'c', via: [[647, 466], [647, 115]] }) + W(ro, 'r', cl, 'l', { k: 'c' });
    w += W(cl, 'r', tl, 'l', { k: 'c', ka: 0.28, kb: 0.28, t: '호출', ty: -11 }) + W(tl, 'l', cl, 'r', { k: 'n', dash: true, ka: 0.74, kb: 0.74, t: '결과', ty: 14 });
    w += W(tl, 'b', src, 't', { k: 'n', both: true }) + W(cl, 'b', js, 't', { k: 'c', ka: 117 / 130, kb: 53 / 268, t: '완료', tx: 20, ty: 0 });
    w += W(js, 'l', ro, 'b', { k: 'o', dash: true, via: [[738, 279]] }); s += lbl(742, 297, '재검토 → Sonnet 1회', { c: 'to', b: true });
    const bat = bx(678, 388, 116, 56), ch = bx(872, 388, 106, 56), ver = bx(1034, 388, 142, 56), me = bx(865, 474, 120, 42);
    s += BB(bat, { tone: 's', dash: true, title: '묶음 대기', sub: '일상 소식' }) + BB(ch, { tone: 'a', title: '채팅 메시지', sub: '주제별' }) + BB(ver, { tone: 'g', title: '서버 검증', sub: '인용 · 중복 · 마감' }) + BB(me, { tone: 'n', title: '사용자' }) + N(848, 495, '6');
    w += W(js, 'b', ver, 't', { k: 'c', ka: 205 / 268 }) + W(ver, 'l', ch, 'r', { k: 'c', t: '즉시', ty: -11 }) + W(ver, 't', bat, 't', { k: 'n', dash: true, ka: 0.14, kb: 0.9, via: [[1053.9, 370], [782.4, 370]], t: '일상 소식은 묶음', ty: -11 });
    w += W(bat, 'r', ch, 'l', { k: 'n', t: '9·13·18시', ty: -11 }) + W(ch, 'b', me, 't', { k: 'c', t: '푸시는 필요할 때만', tx: 66, ty: 0 });
    w += W(me, 'b', sch, 'l', { k: 'a', dash: true, via: [[925, 536], [378, 536], [378, 334]] }); s += lbl(678, 510, '질문 → 대화 레인', { c: 'ta', b: true, a: 'start' });
    return R('rbsa', s + w, '개인비서 전체 구조: 다섯 채널을 읽어 SQLite 장부와 작업 큐에 쌓고, 스케줄러가 맥락을 조립해 DeepAgents 런타임에 판단을 맡긴다. 응답은 서버 검증을 통과해야 즉시 또는 묶음으로 전달되며, 사용자의 질문은 대화 레인으로 돌아온다.', 546);
  }

  // 활용사례 · 개인비서 — 에이전트 실행 구조(DeepAgents)
  function rndBiseoAgent() {
    K.setId('rbsg'); let s = '', w = '';
    const job = bx(40, 8, 260, 58), ro = bx(400, 8, 260, 58), mk = bx(760, 8, 400, 58), fr = bx(40, 106, 1120, 324);
    s += BB(job, { tone: 'a', title: '엔진의 작업 전달', sub: 'reply · triage · brief · digest', fs: 16 }) + BB(ro, { tone: 's', title: '모델 라우터', sub: '모델 · 추론 · 호출 한도', fs: 16 }) + BB(mk, { tone: 'o', title: '에이전트 생성', sub: 'createDeepAgent() · 작업마다 새로 생성', fs: 16 });
    s += F(fr.x, fr.y, fr.w, fr.h, 'DeepAgents 에이전트 (Tyri)', 'o', { fs: 16 }) + T(1144, 126, 'deepagents → LangChain createAgent → LangGraph', { a: 'end', fs: 13, c: 'ts' });
    const ml = bx(60, 142, 340, 276); s += BB(ml, { tone: 'm' });
    [['시스템 지침', '모드별 4종'], ['가상 파일', '메모리 전용'], ['하위 에이전트', '끔'], ['대화 요약', '길면 자동'], ['도구 호출 정리', '끊긴 호출 보정'], ['할 일 목록', 'write_todos'], ['프롬프트 캐시', 'Anthropic']].forEach(([a, b], i) => {
      const y = 150 + i * 34, off = i === 2; s += B(70, y, 320, 29, { tone: off ? 'm' : 's', r: 8 }) + T(84, y + 14.5, a, { a: 'start', fs: 14, b: true, c: off ? 'tw' : 't', halo: false }) + T(376, y + 14.5, b, { a: 'end', fs: 13, c: off ? 'tw' : 'ts', halo: false });
    });
    s += T(230, 403, '미들웨어 — 위에서부터 모델 호출을 감쌈', { fs: 13, c: 'ts', halo: false });
    const cl = bx(500, 150, 220, 76), tl = bx(890, 150, 240, 76), js = bx(500, 316, 220, 76), src = bx(890, 316, 240, 76), ck = bx(500, 468, 220, 60), bk = bx(890, 468, 240, 60);
    s += BB(cl, { tone: 'n', title: 'Claude 노드', sub: 'Haiku · Sonnet 5.5', fs: 17, sfs: 14 }) + BB(tl, { tone: 'a', title: '도구 노드', sub: '읽기 도구 14개\n+ 할 일 · 가상 파일', fs: 16 }) + BB(js, { tone: 'o', title: 'JSON 응답', sub: 'response.schema.json', fs: 16 }) + BB(src, { tone: 's', title: '업무 원본', sub: 'readEvidence() 경유\nGmail · Slack · Drive · 웹', fs: 16 }) + BB(ck, { tone: 'g', title: '형식 검사', sub: 'speak · importance · 길이', fs: 16 }) + BB(bk, { tone: 'a', title: '엔진으로 반환', sub: '서버 검증 → 알림 · 답변', fs: 16 });
    w += W(job, 'r', ro, 'l', { k: 'c' }) + W(ro, 'r', mk, 'l', { k: 'c' }) + W(mk, 'b', fr, 't', { k: 'c', kb: 920 / 1120 });
    w += W(ml, 'r', cl, 'l', { k: 'n', ka: 46 / 276, t: '감쌈' });
    w += W(cl, 'r', tl, 'l', { k: 'c', ka: 0.28, kb: 0.28, t: '도구 호출' }) + W(tl, 'l', cl, 'r', { k: 'n', dash: true, ka: 0.74, kb: 0.74, t: '결과', ty: 15 });
    s += P(727, 252, 156, 30, '반복 최대 32단계', 'a', { bold: true, fs: 14 });
    w += W(cl, 'b', js, 't', { k: 'c', t: '부를 도구 없음', tx: -56, ty: 0 }) + W(tl, 'b', src, 't', { k: 'c', ka: 0.3, kb: 0.3, t: '조회', tx: -22, ty: 0 }) + W(src, 't', tl, 'b', { k: 'n', dash: true, ka: 0.7, kb: 0.7, t: '근거', tx: 22, ty: 0 });
    w += W(js, 'b', ck, 't', { k: 'c' }) + W(ck, 'r', bk, 'l', { k: 'c', t: '통과' });
    w += W(ck, 'l', ro, 'b', { k: 'o', dash: true, via: [[18, 498], [18, 86], [530, 86]] }); s += T(40, 518, '재검토 필요(needsReview) → 상위 모델로 1회 재판단', { a: 'start', fs: 14, b: true, c: 'to' });
    return R('rbsg', s + w, '개인비서 에이전트 실행 구조: 엔진이 전달한 작업마다 모델을 정하고 DeepAgents 에이전트를 만든다. 일곱 미들웨어가 감싼 Claude 노드가 읽기 도구를 최대 32단계 반복 호출해 근거를 모으고 JSON으로 답하며, 형식 검사 뒤 엔진으로 반환하거나 상위 모델로 한 번 다시 판단한다.');
  }

  // 활용사례 · 개인비서 — 2단: 왼쪽 전체 구조 | 오른쪽 에이전트 실행 구조(왼쪽 DeepAgents 상자의 확대)
  function rndBiseoSplit() {
    K.setId('rbsp'); let s = '', w = '';
    s += T(8, 12, '전체 구조', { a: 'start', fs: 18, b: true, c: 'ta' }) + T(622, 12, '에이전트 실행 구조', { a: 'start', fs: 18, b: true, c: 'ta' }) + '<path d="M597 4 L597 536" class="ln0" stroke-opacity=".45"/>';
    // ---- 왼쪽 ----
    const pan = (y, h, n, t) => { const b = bx(8, y, 552, h); s += BB(b, { tone: 'm', r: 12 }) + N(26, y + h / 2, n) + T(42, y + h / 2, t, { a: 'start', fs: 14, b: true, halo: false }); return b; };
    pan(34, 54, '1', '외부 채널'); const p2 = pan(110, 54, '2', '수집 주기'); pan(192, 72, '3', '엔진'); pan(290, 72, '4', 'AI 판단'); pan(392, 78, '5', '검증·전달'); pan(490, 46, '6', '사용자');
    [['Gmail', '2분'], ['Slack', '5분'], ['캘린더', '5분'], ['카카오톡', '즉시·30분'], ['요청함', '1분']].forEach(([a, b], i) => { const x = 122 + i * 87, u = bx(x, 42, 80, 38), d = bx(x, 118, 80, 38); s += BB(u, { tone: 's', title: a, fs: 14 }) + BB(d, { tone: 's', title: b, fs: 14, bold: false }); w += W(u, 'b', d, 't', { k: 'n' }); });
    const E = [['장부', 'SQLite'], ['작업 큐', '답장 · 예약'], ['스케줄러', '2초마다'], ['맥락 조립', '기록 · 동선']].map(([a, b], i) => { const o = bx(122 + i * 112, 202, 92, 52); s += BB(o, { tone: 'a', title: a, sub: b }); return o; });
    for (let i = 0; i < 3; i++) w += W(E[i], 'r', E[i + 1], 'l', { k: 'c' });
    w += W(p2, 'b', E[0], 't', { k: 'c', ka: 160 / 552 });
    const js = bx(122, 300, 110, 52), run = bx(260, 300, 150, 52), ro = bx(438, 300, 112, 52), ver = bx(122, 418, 110, 44), bat = bx(270, 418, 110, 44), ch = bx(438, 418, 112, 44), me = bx(438, 496, 112, 34);
    s += BB(js, { tone: 's', title: 'JSON 응답', sub: '근거 · 인용' }) + BB(run, { tone: 'o', title: 'DeepAgents', sub: '오른쪽 상세' }) + BB(ro, { tone: 's', title: '모델 라우터', sub: '모델 지정' });
    s += BB(ver, { tone: 'g', title: '서버 검증', sub: '중복 · 마감', fs: 14 }) + BB(bat, { tone: 's', dash: true, title: '묶음 대기', sub: '9 · 13 · 18시', fs: 14 }) + BB(ch, { tone: 'a', title: '채팅 · 푸시', fs: 15 }) + BB(me, { tone: 'n', title: '확인 · 질문' });
    w += W(E[3], 'b', ro, 't', { k: 'c', kb: 66 / 112 }) + W(ro, 'l', run, 'r', { k: 'c' }) + W(run, 'l', js, 'r', { k: 'c' }) + W(js, 'b', ver, 't', { k: 'c' });
    w += W(ver, 'r', bat, 'l', { k: 'n' }) + W(bat, 'r', ch, 'l', { k: 'n' }) + W(ver, 't', ch, 't', { k: 'c', ka: 0.8, kb: 0.3, via: [[210, 404], [471.6, 404]], t: '즉시', ty: 0 }) + W(ch, 'b', me, 't', { k: 'c' });
    w += W(me, 'r', E[2], 't', { k: 'a', dash: true, via: [[574, 513], [574, 178], [392, 178]], t: '질문', ty: 0 });
    // ---- 오른쪽 ----
    const job = bx(624, 34, 150, 48), r2 = bx(822, 34, 150, 48), mk = bx(1024, 34, 160, 48), fr = bx(640, 120, 544, 310);
    s += BB(job, { tone: 'a', title: '작업 전달', sub: '답장 · 분류 · 브리핑' }) + BB(r2, { tone: 's', title: '모델 라우터', sub: '모델 · 추론 · 한도' }) + BB(mk, { tone: 'o', title: '에이전트 생성', sub: '작업마다 새로' }) + F(fr.x, fr.y, fr.w, fr.h, 'DeepAgents 에이전트 (Tyri)', 'o', { fs: 15 });
    const ml = bx(652, 154, 150, 264); s += BB(ml, { tone: 'm' });
    ['시스템 지침', '가상 파일', '하위 에이전트 — 끔', '대화 요약', '도구 호출 정리', '할 일 목록', '프롬프트 캐시'].forEach((t, i) => { s += B(660, 162 + i * 32, 134, 27, { tone: i === 2 ? 'm' : 's', r: 7, title: t, fs: 13.5, bold: i !== 2, tc: i === 2 ? 'tw' : 't' }); });
    s += T(727, 402, '미들웨어', { fs: 14, b: true, c: 'ts', halo: false });
    const cl = bx(858, 154, 130, 60), tl = bx(1042, 154, 130, 60), jo = bx(858, 320, 130, 60), src = bx(1042, 320, 130, 60), ck = bx(858, 470, 130, 52), bk = bx(1042, 470, 130, 52);
    s += BB(cl, { tone: 'n', title: 'Claude', sub: 'Haiku · Sonnet 5.5', fs: 16 }) + BB(tl, { tone: 'a', title: '도구 노드', sub: '읽기 도구 14개' }) + BB(jo, { tone: 'o', title: 'JSON 응답', sub: '스키마 고정' }) + BB(src, { tone: 's', title: '업무 원본', sub: '메일 · Slack · 웹' }) + BB(ck, { tone: 'g', title: '형식 검사', sub: '중요도 · 길이' }) + BB(bk, { tone: 'a', title: '엔진으로 반환', sub: '서버 검증으로' });
    s += P(950, 251, 136, 30, '최대 32단계 반복', 'a', { bold: true, fs: 13.5 });
    w += W(job, 'r', r2, 'l', { k: 'c' }) + W(r2, 'r', mk, 'l', { k: 'c' }) + W(mk, 'b', fr, 't', { k: 'c', kb: 464 / 544 }) + W(ml, 'r', cl, 'l', { k: 'n', ka: 30 / 264, t: '감쌈' });
    w += W(cl, 'r', tl, 'l', { k: 'c', ka: 0.28, kb: 0.28, t: '호출', ty: -11 }) + W(tl, 'l', cl, 'r', { k: 'n', dash: true, ka: 0.74, kb: 0.74, t: '결과', ty: 15 });
    w += W(cl, 'b', jo, 't', { k: 'c', t: '조회 완료', tx: -36, ty: 0 }) + W(tl, 'b', src, 't', { k: 'c', both: true, t: '근거', tx: 22, ty: 0 }) + W(jo, 'b', ck, 't', { k: 'c' }) + W(ck, 'r', bk, 'l', { k: 'c', t: '통과' });
    w += W(ck, 'l', r2, 'b', { k: 'o', dash: true, via: [[622, 496], [622, 101], [897, 101]] }); s += T(636, 516, '재검토 → 상위 모델로 1회', { a: 'start', fs: 14, b: true, c: 'to' });
    return R('rbsp', s + w, '개인비서 설계. 왼쪽 전체 구조: 다섯 채널을 주기적으로 수집해 엔진의 장부와 작업 큐에 쌓고, DeepAgents가 판단한 결과를 서버가 검증해 즉시 또는 묶음으로 전달하며, 사용자의 질문은 스케줄러로 돌아온다. 오른쪽 에이전트 실행 구조: 작업마다 만든 에이전트에서 Claude가 읽기 도구를 최대 32단계 반복 호출하고 JSON으로 답한 뒤 형식 검사를 거친다.');
  }

  const ALL = { rndBig, rndAnaUnit, rndRuntime, rndProblem, rndIssues, rndLevels, rndArch, rndLayers, rndConcepts, rndStates, rndOwner, rndIds, rndContext, rndSvc, rndEnforce, rndGpu, rndChange, rndLoops, rndScope, rndMgmt, rndCentral, rndRoadmap, rndCompare, rndLimits, rndMessage, rndBiseoArch, rndBiseoAgent, rndBiseoSplit };
  root.RND_DIAGRAMS = ALL;
  if (typeof module !== 'undefined' && module.exports) module.exports = ALL;
})(typeof window !== 'undefined' ? window : globalThis);
