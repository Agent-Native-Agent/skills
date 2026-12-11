# diagram-kit.js API

```js
const K = globalThis.DiagramKit || require('./assets/diagram-kit.js');
```
모든 그리기 함수는 **SVG 조각 문자열**을 돌려준다. 좌표는 viewBox px. 색 클래스는 `grammar.md`.

## 시작 · 끝

| 함수 | 설명 |
|---|---|
| `K.setId(id)` | 그림마다 **고유 id** 지정(marker id · 스타일 범위). 한 문서에 그림 여러 장이면 반드시 다르게. |
| `K.setTheme('light'|'dark', 덮어쓸토큰?)` | 색 테마. 덮어쓰기 예: `K.setTheme('light', { acc: '#1E43A0', accWeak: '#E8EDF8', accText: '#1E43A0' })` → 브랜드 색 교체. 이후 만드는 SVG 부터 적용. |
| `R(id, body, aria, h=540, o)` | 1200×h 캔버스 SVG. `o.bg: true` 면 바탕색 사각형 포함(단독 파일용). |
| `S(id, w, h, aria, body, o)` | 임의 크기 캔버스 SVG. |
| `K.THEMES` | 토큰 표(surface, surface2, text, sub, weak, weak60, line, acc, accWeak, accText, cyan, navy1, navy2, red, ok, gold, goldBg, onNavySub). |

## 도형

| 함수 | 인자 | 비고 |
|---|---|---|
| `bx(x, y, w, h)` | 사각 영역 객체 | W 의 끝점 대상 |
| `bc(cx, cy, r)` | 원 영역 객체 | |
| `B(x, y, w, h, o)` | o: `tone` `r`(10) `dash` `title` `sub` `fs`(15) `sfs`(13) `bold`(true) `tc` `sc` `dy` | 제목 · 부제 자동 세로 가운데, 폭 넘치면 13px 까지 축소 |
| `BB(box, o)` | B 와 같고 상자 객체를 받음 | |
| `P(x, y, w, h, 글, tone, o)` | 알약(r = h/2, fs 13, bold false) | o 로 fs · bold 덮어쓰기 |
| `C(cx, cy, r, 제목, 부제, tone='n')` | 원(행위자) | 글 폭 r×1.8 까지 |
| `F(x, y, w, h, 이름, k='o', o)` | 점선 틀 + 왼쪽 위 이름. o: `fs`(14) `r`(14) `c` `max` | k: o a c g n |
| `N(x, y, '1', k='a')` | 번호 원(r 11) | k: a o g |
| `D(x, y, w, h, 제목, 부제, tone='s')` | 모서리 접힌 문서 | 제목 14px |
| `DB(x, y, w, h, 제목, 부제, tone='m')` | 원통 저장소 | |
| `CB(x, y, on)` | 14×14 체크 상자 | |

## 글

| 함수 | 인자 |
|---|---|
| `T(x, y, 글, o)` | (x, y) = 글 덩어리의 세로 가운데. o: `fs`(14) `b` `c`(t ts tw ta tg tr to tn tn2) `a`(start middle end) `max`(최대 폭) `lh`(1.3) `halo`(true) |
| `lbl(x, y, 글, o)` | T + 기본 fs 13, c 'ts' |
| `chips(x, y, 배열, tone, o)` | 왼쪽 정렬 알약 줄. o: `h`(30) `fs`(14) `g`(8) `bold` `cross`(취소선) |
| `chipsC(cx, y, 배열, tone, o)` | 가운데 정렬 알약 줄 |
| `K.cwid(배열, fs, bold)` | 알약 줄 폭(간격 제외) 계산 |
| `K.tw(글, fs, bold)` | 글 폭 추정(Pretendard 기준) |

## 연결

| 함수 | 인자 |
|---|---|
| `W(a, sa, b, sb, o)` | 도형 연결 화살. o: `k`(n a c g r o) `dash` `both` `end`(false = 머리 없음) `ka` `kb` `c`(곡률) `via` `t` `tx` `ty`(−12) `ta` `fs`(13). 자세히는 connectors.md |
| `ep(box, side, k)` | 변 위 점 `[x, y, nx, ny]` — 사용자 정의 경로 계산용 |
| `A(점배열, o)` | 꺾은선 화살(marker). o: `k` `dash` `both` `end` |
| `Q(d, o)` | path d 문자열 화살 |
| `legend(x, y, [[k, dash, 글], …], o)` | 선 범례 한 줄 |
| `K.MK[k]` | 선 색 k → 글색 클래스(이름표를 직접 쓸 때) |

## 직접 쓰는 SVG 클래스 (SVG 조각을 손으로 쓸 때)

- 채움 도형: `bs bm ba bn bg bc br bo bk bx bacc` (+ `dsh` 점선 테두리)
- 선: `ln`(회) `la lc lg lr lo` (+ `dsh`) — `fill:none` 포함
- 틀: `fo fa fc fg fn`
- 머리 · 표식 채움: `mn ma mc mg mr mo`, 번호 `nba nbo nbg`
- 글: `t ts tw ta tg tr to tn tn2 tno` (+ `hl` = 배경 테두리)

예 — 마름모 · 취소선 · 수명선:
```js
s += `<path d="M520 160 L600 230 L520 300 L440 230 Z" class="bo"/>`;
s += `<path d="M836 ${y + 20} L1144 ${y + 20}" class="lr"/>`;
s += `<path d="M${x} 52 L${x} 482" class="ln dsh"/>`;
```

## 다국어

예제처럼 문자열 표를 언어별로 두고 `pick(L, lang)` 으로 고른다(원본 site-diagrams.js 방식):
```js
const L_X = { ko: { title: '공통 서비스' }, en: { title: 'Shared services' } };
const pick = (D, lang) => Object.assign({}, D.ko, D[lang] || {});
function myDiagram(lang) { const t = pick(L_X, lang); … }
```
영어는 한글보다 폭이 1.2~1.5 배 → `max` 를 반드시 주고, 렌더 검사로 확인한다.
