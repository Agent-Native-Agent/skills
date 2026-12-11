# ANA Skills

Agent-Native Agent(ANA)용 Claude Code 스킬 모음.

| 스킬 | 내용 |
|---|---|
| [report-a4-pdf](report-a4-pdf/) | A4 브로슈어형 보고서 PDF — 보고서 내용을 JSON으로 쓰면 표지 · 구역 쪽 · 블록 30여 종으로 디자인된 A4 PDF와 쪽 PNG를 만들고 넘침 · 인쇄 안전을 검사한다. 예제: [ANA 해커톤 운영 가이드](report-a4-pdf/examples/hackathon/report.pdf) |
| [diagram-svg](diagram-svg/) | 발표 · 보고서용 구조 다이어그램 SVG — 모듈 도형 · 점선 묶음 틀 · 변에서 나가는 곡선 연결선 · 번호 표식 · 1200×540 격자 배치의 그림 문법과 키트, 배치 패턴 14가지, 자동 배치 검사(글 넘침 · 겹침 · 선 관통). 예제: [그림 28장 모음](diagram-svg/examples/rnd/gallery.png) |

## 설치

스킬 폴더를 `~/.claude/skills/`(개인) 또는 프로젝트의 `.claude/skills/` 에 복사한다.

```bash
git clone https://github.com/Agent-Native-Agent/skills
cp -r skills/report-a4-pdf ~/.claude/skills/
cp -r skills/diagram-svg ~/.claude/skills/
```

PDF · PNG를 만들려면 playwright 가 필요하다: `npm i -D playwright && npx playwright install chromium`
