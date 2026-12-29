[![한국어](https://img.shields.io/badge/lang-한국어-blue)](README.md) [![English](https://img.shields.io/badge/lang-English-lightgrey)](README.en.md)

# SPT-UserModIntel

SPT(Single Player Tarkov)용 **다른 사람이 만든 모드**를 직접 풀어 보고 정리한 분석문 모음입니다.
모드가 실제로 무엇을 하는지, 장점과 단점, 다른 모드와 같이 써도 되는지를 일반 사용자도 읽을 수 있게 씁니다.

- 분석은 모드 DLL을 디컴파일해서 코드와 설정 설명을 직접 확인한 결과입니다.
- FPS 같은 수치는 따로 측정했다고 적힌 경우에만 측정한 값입니다.
- 각 보고서는 한국어·영어 전환 버튼이 있는 웹페이지입니다.

## 보고서 목록

아래 두 분석은 SPT 4.1 때 쓴 것입니다. SPT 5.0에서는 동작과 결론이 다를 수 있습니다.

| 날짜 | 모드 | 게임 빌드 | 한 줄 결론 |
|---|---|---|---|
| 2026-11-29 | [COMET 1.2.0](https://danyhappy564-cmyk.github.io/SPT-UserModIntel/reports/2026-11-29-COMET/#ko) | SPT 4.1.6 (공식 SAIN 4.5.1) | zzap 전술을 공식 SAIN용 별도 모드로 옮기고 기능을 더함. PMC·플레이어 스캐브만, SAIN zzap과 함께 사용 불가 |
| 2026-11-07 | [FuckThisCulling 0.4.1 · Fuck These Optics 0.3.2](https://danyhappy564-cmyk.github.io/SPT-UserModIntel/reports/2026-11-07-FuckThisCulling-FuckTheseOptics/#ko) | SPT 4.1 (EFT 0.16.9.40743) | 둘 다 그리기만 바꾸는 모드. SAIN과 함께 사용 가능, Fuck These Optics는 PiP-Disabler와 함께 쓰지 말 것 |

## zzap 모드 변경 기록 (오리지널 · 변형 · 포팅)

오리지널 9개, 변형 15개, 포팅 19개(총 43개)를 탭으로 나누고, 새 판이 나온 모드(UPDATE)와 공식판이 나와 뺀 모드(DELETED)는 탭을 따로 두어 날짜별 변경점, 강화한 점, 설명서·게임 안 언어(한국어만/영어만/둘 다), SPT 5.0판 유무를 모은 페이지입니다(한/영 전환, 휴대폰용).
요청이 있을 때만 갱신합니다 — 기준일은 페이지 맨 위에 적혀 있습니다.

| 페이지 | 용도 |
|---|---|
| [다운로드 링크 포함](https://danyhappy564-cmyk.github.io/SPT-UserModIntel/mods/#ko) | 깃허브·디스코드용 — 모드마다 릴리즈·원작 링크 |
| [다운로드 링크 없음](https://danyhappy564-cmyk.github.io/SPT-UserModIntel/mods/arca.html#ko) | 아카라이브 채널용 — 외부 링크 없이 내용만 |

