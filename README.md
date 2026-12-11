# ANA Skills

Agent-Native Agent(ANA)용 Claude Code 스킬 모음.

| 스킬 | 내용 |
|---|---|
| [report-a4-pdf](report-a4-pdf/) | A4 브로슈어형 보고서 PDF — 보고서 내용을 JSON으로 쓰면 표지 · 구역 쪽 · 블록 30여 종으로 디자인된 A4 PDF와 쪽 PNG를 만들고 넘침 · 인쇄 안전을 검사한다. |
| [diagram-svg](diagram-svg/) | 발표 · 보고서용 구조 다이어그램 SVG — 모듈 도형 · 점선 묶음 틀 · 변에서 나가는 곡선 연결선 · 번호 표식 · 1200×540 격자 배치의 그림 문법과 키트, 배치 패턴 14가지, 자동 배치 검사(글 넘침 · 겹침 · 선 관통). |

---

## report-a4-pdf — A4 브로슈어형 보고서 PDF

보고서 내용을 JSON(구역 · 블록)으로 적으면 표지와 구역별 쪽이 디자인된 A4 PDF가 나온다. 카드 · 단계 · 일정표 · 간트 · 체크리스트 · 순위 · FAQ 등 블록 30여 종, 쪽 넘침 자동 축소, 인쇄 안전 검사 포함.

![report-a4-pdf 예시 — ANA 해커톤 운영 가이드 10쪽](docs/report-a4-pdf.jpg)

<details>
<summary>표지 · 개요 · 전체 흐름 쪽 크게 보기</summary>

![report-a4-pdf 표지와 본문 쪽](docs/report-a4-pdf-pages.jpg)

</details>

예제 PDF: [ANA 해커톤 운영 가이드](report-a4-pdf/examples/hackathon/report.pdf) · 사용법: [report-a4-pdf/SKILL.md](report-a4-pdf/SKILL.md)

---

## diagram-svg — 구조 다이어그램 SVG

복잡한 아키텍처 · 흐름 · 계층 · 개념 관계도를 선이 엉키지 않고 한 격자에 맞게 그린다. 발표 "Agent-Native Agent for R&D Management" 의 그림 28장을 원본 코드째 예제로 담았다.

**전체 구조 — 3단 밴드(공통 서비스 / 업무별 ANA / 공통 의미 기준)**

![diagram-svg 예시 — 연합형 Agent-Native 연구관리 전체 구조](docs/diagram-big.jpg)

**하나의 시스템 구성 — 소유 범위 틀 + 내부 부품 + 바깥 연결**

![diagram-svg 예시 — 하나의 ANA 구성](docs/diagram-anaunit.jpg)

<details>
<summary>예시 더 보기 — 런타임 · 의미 모델 계층 · 개념 관계도 · 시퀀스</summary>

![런타임 구조](docs/diagram-runtime.jpg)
![세 층 의미 모델](docs/diagram-layers.jpg)
![연구과제 중심 개념 관계도](docs/diagram-concepts.jpg)
![GPU 자원 요청 시퀀스](docs/diagram-gpu.jpg)

</details>

<details>
<summary>템플릿 3장 — 새 그림의 출발점</summary>

![템플릿 — 3단 밴드](docs/diagram-template-bands.jpg)
![템플릿 — 시스템 구성](docs/diagram-template-unit.jpg)
![템플릿 — 판단 분기와 귀환 루프](docs/diagram-template-flow.jpg)

</details>

28장 전체: [gallery.png](diagram-svg/examples/rnd/gallery.png) · 사용법: [diagram-svg/SKILL.md](diagram-svg/SKILL.md)

---

## 설치

스킬 폴더를 `~/.claude/skills/`(개인) 또는 프로젝트의 `.claude/skills/` 에 복사한다.

```bash
git clone https://github.com/Agent-Native-Agent/skills
cp -r skills/report-a4-pdf ~/.claude/skills/
cp -r skills/diagram-svg ~/.claude/skills/
```

PDF · PNG를 만들려면 playwright 가 필요하다: `npm i -D playwright && npx playwright install chromium`
