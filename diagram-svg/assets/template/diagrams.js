// diagrams.js — 새 그림 파일 출발점. 이 파일을 복사해 함수를 고치거나 추가한다.
//   미리보기: assets/template/preview.html 을 브라우저로 연다(같은 폴더의 diagrams.js 를 읽는다).
//   출력 · 검사: node scripts/render.cjs assets/template/diagrams.js out --pdf
// 예제 3장: ① 3단 밴드(여러 주체 + 공통 기반)  ② 시스템 구성(틀 + 부품 + 바깥)  ③ 단계 흐름 + 귀환 루프
(function (root) {
  'use strict';
  const K = root.DiagramKit || require('../diagram-kit.js');
  const { T, B, P, C, F, N, D, W, bx, bc, BB, chips, chipsC, lbl, legend, R } = K;

  // ① 3단 밴드 — 위: 모두가 반드시 쓰는 공통 서비스 / 가운데: 각자 일하는 주체 / 아래: 모두가 참조하는 공통 기준
  function bands() {
    K.setId('ex-bands'); let s = '', w = '';
    const top = bx(20, 8, 1160, 92); s += BB(top, { tone: 's', r: 14 });
    s += N(42, 30, '1') + T(60, 30, '공통 플랫폼 서비스 — 반드시 호출', { a: 'start', fs: 16, b: true, c: 'ta' });
    s += chipsC(600, 52, ['로그인 · SSO', '권한 정책', '결제 게이트웨이', '알림 발송', '감사 로그'], 'a', { fs: 15, h: 36, bold: true, g: 10 });
    // 가운데 틀 4개: 폭 = 내용 양에 비례, 간격 40 → 20 + 170 + 40 + 290 + 40 + 290 + 40 + 290 = 1180
    const FR = [[20, 170, '고객 앱', ['주문', '결제 확인'], 1], [230, 290, '주문 서비스', ['장바구니', '주문 생성', '취소 · 환불', '주문 이력'], 2],
      [560, 290, '물류 서비스', ['재고 확인', '출고 지시', '배송 추적', '반품 회수'], 2], [890, 290, '정산 서비스', ['매출 집계', '수수료', '세금계산서', '지급'], 2]].map(([x, wd, name, items, cols], k) => {
      const f = bx(x, 150, wd, 146); s += F(f.x, f.y, f.w, f.h, name, 'o', { fs: 15 });
      const cw = (wd - 36 - (cols - 1) * 10) / cols;
      items.forEach((t, i) => { const c = i % cols, r = Math.floor(i / cols); s += B(x + 18 + c * (cw + 10), 186 + r * 50, cw, 40, { tone: k === 1 ? 'a' : k === 0 ? 'n' : 's', title: t, fs: 14 }); });
      return f;
    });
    for (let i = 0; i < 3; i++) w += W(FR[i], 'r', FR[i + 1], 'l', { k: 'c', both: true });
    s += N(400, 128, '2') + T(416, 128, '서비스 간 직접 호출 — 이벤트 · API', { a: 'start', fs: 13, c: 'ta', b: true });
    FR.forEach((f) => { w += W(f, 't', top, 'b', { k: 'a', kb: (f.x + f.w / 2 - top.x) / top.w }); });
    s += T(1170, 128, '사용 강제', { a: 'end', fs: 13, c: 'ta', b: true });
    const bot = bx(20, 350, 1160, 104); s += BB(bot, { tone: 'm', r: 14 });
    FR.forEach((f) => { w += W(f, 'b', bot, 't', { k: 'o', dash: true, kb: (f.x + f.w / 2 - bot.x) / bot.w }); });
    s += T(1170, 324, '참조 · 매핑', { a: 'end', fs: 13, c: 'to', b: true });
    s += N(42, 372, '3') + T(60, 372, '공통 데이터 기준 — 용어 · ID · 계약', { a: 'start', fs: 16, b: true, c: 'ta' });
    ['상품 · 주문 개념 모델', '공통 ID 규칙', '이벤트 스키마', '계약 검증 · 버전'].forEach((t, i) => { s += B(40 + i * 284, 394, 268, 46, { tone: 'a', title: t, fs: 15 }); });
    s += T(1170, 478, '서비스는 각자 배포하고, 호출은 공통 서비스로 · 의미는 공통 기준으로', { a: 'end', fs: 14, c: 'ts', b: true });
    return R('ex-bands', s + w, '고객 앱, 주문, 물류, 정산 서비스가 서로 직접 호출하며, 위의 공통 플랫폼 서비스는 반드시 쓰고 아래의 공통 데이터 기준은 참조한다.', 495);
  }

  // ② 시스템 구성 — 큰 틀(소유 범위) 안 부품 + 왼쪽 행위자 + 오른쪽 바깥 시스템
  function unit() {
    K.setId('ex-unit'); let s = '', w = '';
    s += F(150, 20, 760, 500, '주문 서비스 — 이 팀이 소유하는 범위', 'o', { fs: 16 });
    const u = bc(70, 196, 46); s += C(u.cx, u.cy, u.r, '고객', '웹 · 앱', 'n');
    const api = bx(180, 66, 330, 140), ui = bx(180, 223, 330, 64), core = bx(602, 196, 290, 104), own = bx(180, 372, 712, 120);
    s += BB(api, { tone: 's' }) + T(196, 88, '공개 API', { a: 'start', fs: 16, b: true });
    s += chips(196, 104, ['POST /orders', 'GET /orders/:id'], 'a', { fs: 13, h: 28 }) + chips(196, 140, ['PATCH /cancel', 'webhook'], 'm', { fs: 13, h: 28 });
    s += lbl(196, 186, '인증 토큰 필수 · 버전 v2', { a: 'start' });
    s += BB(ui, { tone: 's', title: '주문 화면', sub: '장바구니 · 결제 · 내역' });
    s += BB(core, { tone: 'n', title: '주문 처리 엔진', sub: '검증 · 상태 전이 · 이벤트 발행' });
    s += P(560, 322, 180, 30, '상태 머신 7단계', 'a', { bold: true, fs: 14 });
    s += BB(own, { tone: 'm' }) + T(196, 394, '이 서비스가 가진 것', { a: 'start', fs: 15, b: true });
    s += D(196, 412, 150, 62, 'orders.db', '주문 원본') + D(358, 412, 150, 62, 'schema.json', '주문 모델') + D(520, 412, 150, 62, 'rules.yaml', '취소 · 환불 규칙') + D(682, 412, 150, 62, 'events/', '발행 이벤트');
    const pay = bx(960, 66, 220, 64), log = bx(960, 290, 220, 56), std = bx(960, 384, 220, 60), plat = bx(960, 460, 220, 64);
    s += BB(pay, { tone: 's', title: '결제 대행사', sub: '외부 PG' }) + BB(log, { tone: 's', title: '물류 서비스', sub: '출고 · 배송' });
    s += BB(std, { tone: 'a', title: '공통 데이터 기준', sub: '개념 · ID · 계약' }) + BB(plat, { tone: 'n', title: '공통 플랫폼', sub: '인증 · 권한 · 감사' });
    w += W(u, 'r', api, 'l', { k: 'c', both: true, ka: 0.35, t: '호출', ty: -10 });
    w += W(u, 'r', ui, 'l', { k: 'c', both: true, ka: 0.65, t: '사용', ty: 16 });
    w += W(ui, 'r', core, 'l', { k: 'c', kb: (ui.y + ui.h / 2 - core.y) / core.h, t: '주문 요청' });   // kb 계산 → 수평 직선
    w += W(api, 'r', core, 't', { k: 'c', kb: 0.3 });
    w += W(core, 'b', own, 't', { k: 'c', both: true, kb: (747 - 180) / 712 });
    w += W(core, 'r', pay, 'l', { k: 'c', both: true, ka: 0.2, t: '승인 요청', ty: -10 });
    w += W(core, 'r', log, 'l', { k: 'c', ka: 0.8, t: '출고 이벤트', ty: 16, tx: 4 });
    w += W(own, 'r', std, 'l', { k: 'o', dash: true, ka: 0.35, t: '매핑', ty: -10 }) + W(own, 'r', plat, 'l', { k: 'a', ka: 0.8, t: '사용 강제', ty: 18 });
    s += legend(180, 532, [['c', 0, '호출 · 데이터 흐름'], ['o', 1, '참조 · 매핑'], ['a', 0, '사용 강제']]);
    return R('ex-unit', s + w, '주문 서비스 하나의 구성: 고객이 화면과 API로 요청하면 주문 처리 엔진이 원본 데이터와 규칙을 써서 처리하고, 결제 · 물류와 직접 연결되며, 공통 데이터 기준에 매핑하고 공통 플랫폼을 반드시 쓴다.', 548);
  }

  // ③ 단계 흐름 + 판단 분기 + 귀환 루프
  function flow() {
    K.setId('ex-flow'); let s = '', w = '';
    const u = bc(90, 230, 54); s += C(u.cx, u.cy, u.r, '요청자', '변경 요청', 'n');
    const rq = bx(198, 196, 190, 68); s += BB(rq, { tone: 's', title: '접수', sub: '양식 · 영향 범위 확인' });
    s += `<path d="M520 160 L600 230 L520 300 L440 230 Z" class="bo"/>` + T(520, 230, '공유 계약에\n닿는가?', { fs: 14, b: true, c: 'to', halo: false });
    s += F(640, 70, 320, 96, '빠른 경로', 'c', { fs: 15 });
    const fast = bx(660, 104, 280, 50); s += BB(fast, { tone: 's', title: '담당자 확인 · 바로 반영', fs: 15 });
    s += F(640, 196, 320, 330, '검증 경로 — 계약 변경', 'g', { fs: 15 });
    const E = ['영향받는 소비자 찾기', '호환성 테스트', '소비자 팀 검토', '새 버전 · 이행 기간', '배포 · 공지'].map((t, i) => { const b = bx(660, 230 + i * 58, 280, 42); s += BB(b, { tone: i === 4 ? 'g' : 's', title: t, fs: 15 }); return b; });
    const rs = bx(1000, 250, 170, 80); s += BB(rs, { tone: 'a', title: '반영 완료', sub: '변경 기록 · 알림' });
    w += W(u, 'r', rq, 'l', { k: 'c' }) + W(rq, 'r', [440, 230, -1, 0], '', { k: 'n' });
    w += W([520, 160, 0, -1], '', fast, 'l', { k: 'c', via: [[520, 129]], t: '아니오', tx: -34, ty: 0 });
    w += W([520, 300, 0, 1], '', E[0], 'l', { k: 'g', via: [[520, 340], [600, 340], [600, 251]], t: '예', tx: -26, ty: 14 });
    for (let i = 0; i < 4; i++) w += W(E[i], 'b', E[i + 1], 't', { k: 'g' });
    w += W(fast, 'r', rs, 't', { k: 'c' }) + W(E[4], 'r', rs, 'b', { k: 'g' });
    w += W(rs, 'r', u, 't', { k: 'g', dash: true, via: [[1186, 290], [1186, 40], [90, 40]] });
    s += lbl(600, 28, '쓰다가 생긴 새 요구 → 다음 변경 요청', { c: 'tg', b: true, fs: 15 });
    s += B(20, 380, 400, 140, { tone: 'm' }) + T(40, 404, '판단 기준', { a: 'start', fs: 15, b: true, c: 'ta' });
    s += T(40, 444, '내부 구현 · 화면만 바뀜 → 빠른 경로', { a: 'start', fs: 14, c: 'ts' }) + T(40, 480, 'API · 이벤트 · 공유 데이터 형식\n→ 검증 경로 필수', { a: 'start', fs: 14, c: 'tr', b: true });
    return R('ex-flow', s + w, '변경 요청은 공유 계약에 닿는지에 따라 빠른 경로 또는 검증 경로를 거쳐 반영되고, 쓰는 중 생긴 요구가 다음 요청으로 돌아온다.');
  }

  const ALL = { bands, unit, flow };
  root.DIAGRAMS = ALL;
  if (typeof module !== 'undefined' && module.exports) module.exports = ALL;
})(typeof window !== 'undefined' ? window : globalThis);
