---
name: report-a4-pdf
description: anahub.io "ANA 해커톤 운영 가이드" PDF 스타일의 A4 브로슈어형 보고서를 만든다. 보고서 내용을 JSON(표지 + 구역마다 한 쪽 + 블록)으로 쓰면 표지 · 구역 머리 · 카드 · 표 · 단계 띠 · 간트 · 타임라인 · 시상 · FAQ · 맺음 상자로 디자인된 A4 쪽을 그리고, 쪽마다 PNG 와 PDF 를 만들며 넘침 · 인쇄 안전(그림자 · 반투명 금지) 검사를 한다. "보고서 PDF 만들어", "브로슈어", "운영 가이드", "제안서 PDF", "A4 보고서", "해커톤 안내서 같은 PDF" 같은 요청에 쓴다.
---

# ANA 보고서(A4 브로슈어 PDF) 스킬

anahub.io 해커톤 안내 페이지의 "PDF 받기"가 만드는 운영 가이드와 **같은 디자인 · 같은 CSS** 를 독립 실행판으로 묶은 것이다. 화면을 그대로 인쇄하지 않고, A4 한 장씩 따로 디자인한 쪽을 그린다. 결과물은 A4 PDF, 쪽마다 PNG, 검사 결과(check.json).

## 들어 있는 것

| 경로 | 내용 |
|---|---|
| `assets/report-kit.css` | 색 변수(군청 · zinc) + 표지 · 쪽 머리글/바닥글 · 블록 모양 + 인쇄 안전 규칙 |
| `assets/report.js` | JSON → 쪽 그리기, 블록 30여 종, 아이콘, 넘치는 쪽 자동 축소(최소 84%) |
| `assets/template/report.html` | 새 보고서 시작점(표지 + 3쪽) |
| `examples/hackathon/report.html` | 완성 예제: ANA 해커톤 운영 가이드 10쪽(사이트 PDF와 같은 구성, 그림 `img/`) |
| `scripts/render.cjs` | PDF · 쪽 PNG · 검사 |
| `references/` | **만들기 전에 읽는다** — `blocks.md`(블록 종류와 필드), `design-rules.md`(구성 · 말투 · 인쇄 규칙) |

## 작업 순서

1. **구성 먼저.** 표지 → 개요(목차 포함) → 근거 · 효과 → 흐름 · 일정 → 세부 → 맺음(FAQ + 문의 상자). 구역 하나 = A4 한 쪽. `references/design-rules.md`.
2. **새 파일.** `assets/template/report.html` 을 `assets/` 아래 새 폴더로 복사한다(상대 경로 `../report-kit.css` 가 그대로 맞는다). 다른 곳에 두면 css · js · 로고 경로를 고친다.
3. **JSON 쓰기.** `<script type="application/json" id="report">` 만 고친다. 블록은 `references/blocks.md`, 실제 예는 `examples/hackathon/report.html`. 그림은 html 기준 상대 경로.
4. **찍고 보기 (반드시).**
   ```bash
   node scripts/render.cjs <폴더>/report.html out --png        # 전체 PDF + 쪽 PNG
   node scripts/render.cjs <폴더>/report.html out --only 3,5   # 고친 쪽만 PNG
   ```
   - 콘솔 검사(overflow · shrunk · image · clip · print-unsafe)를 0으로 만든다.
   - 그다음 **PNG 를 직접 연다** — 빈 공간 쏠림, 줄바꿈, 그림 잘림, 글자 크기를 눈으로 확인한다.
5. 고치고 다시 찍기를 반복. 끝나면 `out/report.pdf` 를 넘긴다. `pdfimages -list out/report.pdf` 에는 실제 그림만 나와야 한다.

render.cjs 는 `playwright` 가 필요하다: `npm i -D playwright && npx playwright install chromium` (또는 `playwright-core` + `CHROME=/path/to/chrome`). 글꼴은 Pretendard(CDN) — 인터넷이 없으면 시스템 한글 글꼴로 대신 그린다.

## 꼭 지킬 것 (요약)

- **구역 하나 = 한 쪽.** 84%까지 줄여도 넘치면(overflow) 블록을 줄이거나 구역을 나눈다. 90% 미만 축소(shrunk)도 글을 줄이는 신호.
- 제목 · 블록 제목 · 항목 키워드는 **개조식 명사형**("도입 목표 및 기대효과", "참가 지원"). 질문 · 메시지 문장 제목 금지, 제목에 개수 금지.
- 구역 제목과 부제(lead)가 같은 말을 반복하지 않게. lead 는 범위 · 조건 · 결론.
- **인쇄 안전**: 그림자 · rgba 반투명 · 방사형 그라데이션 · 마스크 · opacity 를 쓰지 않는다(macOS 미리보기에서 회색 사각형). 색을 연하게 하려면 `--bw` `--b100` 같은 불투명 옅은 색을 쓴다.
- 수치 · 이름이 예시면 그 자리에 "예시 · 가상 수치" 라고 밝힌다. 다른 사람의 개인정보 · 글을 넣지 않는다.
- 색은 `report-kit.css` 맨 위 변수만 바꾼다. 주 색 하나만 바꾸려면 `meta.accent`.
