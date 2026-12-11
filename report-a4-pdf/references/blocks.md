# 보고서 JSON

```json
{
 "meta": { ... },
 "sections": [ { "label": "개요", "title": "구역 제목", "lead": "부제(선택)", "blocks": [ {블록}, ... ] } ]
}
```

## meta (표지 · 머리글)
| 필드 | 뜻 |
|---|---|
| `brand`, `logo` | 표지 왼쪽 위 이름 · 로고, 머리글 왼쪽 굵은 글 |
| `kicker` | 표지 오른쪽 위 작은 대문자 줄 |
| `header` | 머리글의 보고서 이름 |
| `eyebrow` | 표지 알약 + 머리글 오른쪽 |
| `title` | 표지 제목. `"앞 — 뒤"` 면 뒤가 파란 둘째 줄 |
| `lead` | 표지 소개 문단 |
| `art` | 표지 캡처 그림 1~3장(겹쳐 놓임), `tag` 그 위 파란 알약 |
| `stats` | `[[라벨, 큰 값, 설명], …]` 표지 아래 칸, `statWidths` 칸 비율 |
| `footer`, `site`, `year` | 표지 아래줄 · 바닥글 사이트 · 연도 |
| `accent` | 주 색 바꾸기(예 `"#0F766E"`) |

## 블록 공통
`type`(필수), `title`(블록 제목, 파란 막대), `lead`(제목 밑 한 줄), `gap`(위 간격, 예 `"4mm"`).
항목 배열은 대부분 `[제목, 설명]` 쌍이다.

| type | 필드 | 모양 |
|---|---|---|
| `text` | `text` | 회색 문단 |
| `pillars` | `items:[[h,p]]` | 큰 번호 01 02 03 기둥 카드 |
| `cards` | `items:[[h,p,성과?]]`, `cols`, `kicker`("STEP"·"ROLE" → STEP 01), `style:"top"`(위 파란 띠), `gainLabel` | 카드 격자. 셋째 값이 있으면 파란 "성과" 상자 |
| `strip` | `items:[[h,p]]` | 이어 붙인 칸(트랙 · 분류) |
| `goals` | `items:[[h,p]]` | 파란 번호 원 목록 |
| `bars` | `items:[[h,p]]` | 왼쪽 굵은 선 회색 항목(효과 · 근거) |
| `callout` | `head`, `items:[문장]` | 옅은 파란 강조 상자 + 점 목록 |
| `table` | `rows:[[h,p]]`, `style:"rules"`(회색 머리칸) | 2열 표 |
| `chevron` | `items:[단계]`, `widths` | 화살 모양 단계 띠(밝음 → 진함) |
| `stages` | `items:[{img, inset?, title, sub, text, say?}]`, `caption`, `sayLabel` | 2×2 캡처 + STEP 설명 + 말풍선 |
| `figure` | `img`, `caption`, `height` | 그림 한 장 |
| `gantt` | `name`, `desc`, `units`, `ticks:[[라벨,시작,끝]]`, `segs:[[라벨,시작,끝,색]]`, `marks:[[라벨,위치]]` | 기간 막대. 색: intro build demo vote award ok warn err main dark 또는 CSS 색 |
| `schedule` | `items:[{title, rows:[[때,할 일]]}]`, `cols` | 시간표 상자 |
| `note` | `text` | 노란 주의 상자 |
| `benefits` | `items:[[h,p,아이콘]]`, `cols` | 아이콘 카드. 아이콘: book cloud mentor window share trophy medal heart rocket check chart shield users clock doc gear |
| `checklist` | `items:[문장]` | ✓ 목록 |
| `numbered` | `items:[문장 또는 [문장, 말풍선]]` | 01 02 번호 목록 |
| `flow` | `items:[[h,p]]` | 이어지는 칸, 마지막 칸 파란 강조 |
| `split` | `items:[[라벨, %, 색]]`, `note` | 비율 막대 |
| `meters` | `items:[[h, 점수, 설명]]`, `max` | 배점 막대 |
| `awards` | `items:[[이름, 수, 설명, 색?, 아이콘?]]`, `note` | 메달 카드(첫 칸 강조) |
| `topcards` | `items:[[h,p]]`, `cols` | 위 파란 선 회색 카드 |
| `phases` | `items:[[시점, [할 일…]]]` | 시점별 체크리스트 칸(D-21 … D-Day) |
| `timeline` | `items:[[때, h, p]]` | 가로 시간 축 |
| `chips` | `items:[글]` | 알약 칩 |
| `gallery` | `items:[[제목, 그림]]`, `cols` | 그림 카드 |
| `ranking` | `items:[[제목, 값]]` | 순위 목록 |
| `stats` | `items:[[라벨, 값, 설명]]` | 큰 숫자 칸 |
| `faq` | `items:[[질문, 답]]` | 2단 Q&A |
| `toc` | — | 구역 목차(자동 쪽 번호) |
| `back` | `head`, `text`, `links:[[라벨, 주소]]`, `by`, `logo` | 맺음 상자 |
| `cols` | `cols:[[블록…],[블록…]]`, `widths` | 여러 단. 각 단 안에 블록을 쌓는다 |

새 블록이 필요하면 `assets/report.js` 의 `B` 에 함수 하나, `report-kit.css` 에 모양을 더한다(인쇄 안전 규칙 지키기).
