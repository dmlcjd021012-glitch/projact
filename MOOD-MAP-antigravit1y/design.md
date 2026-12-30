# MOOD MAP — Design System

> 재사용 가능한 모바일 UI 디자인 규칙. S00, S01 시작·질문(C안), S02(A안) 확정 후 구현 기준 명세. S03~S09는 적용 전 명세.
> 기준: 확정 디자인 방향성, PRD.md, structure.md, reference.md 및 이후 대화에서 수정한 와이어프레임 요구사항.
> **[확정]** 사용자 지정 방향·요구사항 / **[기존 제안]** 앞서 제안한 디자인 값 / **[신규 제안]** 이번에 정의한 값(검토 필요).
> 기존 PRD와 structure에는 최대 3개 선택이 남아 있으나 최신 사용자 요청인 문항당 단일 선택(0/1, 1/1)을 우선한다. 결과 화면 ID는 S02(S01-02)로 표기한다. PRD 및 structure 원본은 수정하지 않는다.

## 1. Design Principles

| 원칙 | 적용 규칙 | 상태 |
|---|---|---|
| Dreamy Editorial Minimalism | 몽환적 캐릭터와 정제된 타이포그래피, 제한된 컬러 | 확정 |
| 명확한 행동 | 주요 CTA와 선택 상태를 강조하고 텍스트·체크로 함께 구분 | 확정 |
| 콘텐츠 우선 | 전시 이미지와 방문 정보 중심, 장식은 브랜드 화면에 집중 | 확정 방향 |
| 추천 신뢰 | 행사별 추천 이유 및 일치 MOOD 태그 강조 | 확정 |
| 탐색 연속성 | 지도·필터·선택 상태와 이전 응답 유지 | 확정 |
| 방문 결정 | 기간·예약·현장 입장·후기 정보의 위계 유지 | 확정 |
| 접근성 | 일반 텍스트 대비 4.5:1 이상 목표, 터치 영역 최소 44px, 색만으로 상태 구분 금지 | 신규 제안(터치 44px는 기존 제안) |

## 2. Color

| 역할 | HEX | 용도 | 상태 |
|---|---|---|---|
| Primary | #883E4A | 주요 CTA, 활성 탭 | 기존 제안 |
| Secondary / Text | #102442 | 제목, 본문, 아이콘 | 기존 제안 |
| Accent | #F87060 | 마커, 포인트 (S01 선택 테두리는 Primary) | 기존 제안 |
| Background / Surface | #FFFFFF | 기본 배경, 카드 | 기존 제안 |
| Text muted | #526074 | 보조 정보 | 신규 제안 |
| Border | #DED5D8 | 카드 경계, 구분선 | 신규 제안 |
| Surface soft | #F9F2F3 | 태그, 보조 배경 | 신규 제안 |
| Disabled surface | #E9E5E6 | 비활성 버튼 | 신규 제안 |
| Disabled text | #777078 | 비활성 문구 | 신규 제안 |
| Selected surface | #FCE9E7 | 선택 태그·문항 안내 배경 (S01 선택지 라벨에는 사용하지 않음) | 신규 제안 |
| Strong border | #883E4A | 입력 경계·포커스·선택 보조 | 신규 제안(기존 컬러 재사용) |

브랜드 원색 4종은 확정 팔레트이며 역할 배분은 기존 제안이다. 추가 색상은 중립색 및 기존 브랜드 계열의 보조색으로만 사용한다. 코랄 위 작은 흰색 텍스트는 피하고 네이비 텍스트를 사용한다. 주요 버튼은 로즈 배경과 흰색 글자. 그라데이션은 브랜드 화면에 제한한다. S00은 네이비 8% → 로즈 52% → 화이트 100% (145deg), 배경 채도 70%로 확정한다. 코랄은 S00 배경에서만 제외하며 공통 Accent는 유지한다. S02 A안은 단색 배경을 사용한다. 텍스트가 겹치는 영역은 단색 면 또는 대비가 확보된 영역을 사용한다.

## 3. Typography

브랜드: Playfair Display Italic / UI: Pretendard (기존 제안). 실제 폰트 로딩 실패 시 serif / sans-serif 대체. 크기·굵기는 기존 제안, 행간과 자간은 신규 제안.

| 스타일 | 크기 | 행간 | 굵기 | 자간 | 용도 |
|---|---:|---:|---:|---:|---|
| Display | 32px | 40px | 700 | -0.5px | 브랜드·결과 강조 |
| H1 | 24px | 32px | 700 | -0.4px | 화면 제목 |
| Question | 20px | 28px | 700 | -0.4px | S01 질문 제목 (최신 수정) |
| H2 | 20px | 28px | 600 | -0.3px | 섹션 제목, 결과 유형 |
| Body | 16px | 24px | 400 | 0px | 본문 |
| Body small | 14px | 20px | 400 | 0px | 카드 설명, 보조 정보 |
| Caption | 12px | 18px | 400 | 0px | 기간, 거리, 상태 |
| Button | 16px | 24px | 600 | 0px | CTA (신규 제안) |
| Label | 14px | 20px | 600 | 0px | 탭, 칩 (신규 제안) |

## 4. Layout & Grid

| 항목 | 규칙 | 상태 |
|---|---|---|
| 기준 프레임 | 390 × 844px | 기존 제안 |
| 좌우 여백 | 20px, 명목 콘텐츠 폭 350px | 기존 제안 / 폭은 계산값 |
| 그리드 | 4열, gutter 12px, 열 78.5px | 신규 제안 |
| 질문 이미지 | 2열, gap 12px, 각 169px 폭 | 확정 2열 / 치수 신규 |
| 헤더 | 높이 56px, 좌우 20px | 신규 제안 |
| 하단 내비게이션 | 높이 64px + 기기 safe area | 신규 제안 |
| 고정 CTA 영역 | 상하 12px, 좌우 20px + 하단 safe area | 신규 제안 |
| 반응형 | 화면 폭에 따라 유동 그리드, 세로 스크롤; 고정 요소와 콘텐츠 겹침 방지 | 신규 제안 |

## 5. Spacing

기존 제안: 4 / 8 / 12 / 16 / 24 / 32 / 48px. 신규 적용 규칙: 아이콘-텍스트 8px, 카드 내부 16px, 제목-본문 8px, 카드 간 16px, 섹션 간 24px, 주요 그룹 간 32px, 브랜드 화면 큰 여백 48px.

## 6. Border & Radius

| 토큰 | 값 | 용도 | 상태 |
|---|---:|---|---|
| Border default | 1px | 카드·구분선 | 신규 제안 |
| Border selected | 2px | 선택·포커스 | 신규 제안 |
| Radius small | 8px | 썸네일·배지 | 신규 제안 |
| Radius medium | 12px | 이미지 선택 카드 | 신규 제안 |
| Radius card | 16px | 행사·결과 카드 | 기존 제안 |
| Radius button | 28px | 높이 56px CTA | 기존 제안 |
| Radius sheet | 24px | 미리보기 상단 모서리 | 신규 제안 |
| Radius pill | 999px | 칩·태그 | 기존 제안 |

## 7. Shadow

최소화 원칙 유지. 신규 제안: Level 0 = none (기본 카드), Level 1 = 0px 2px 8px #10244214 (필요한 카드 계층), Level 2 = 0px 8px 24px #1024421F (지도 미리보기). HEX 8자리 마지막 두 자리는 알파값. 기본 화면에는 그림자 대신 경계선을 우선한다.

## 8. Components

아래 치수는 별도 표시가 없는 경우 신규 제안이며, 기존 UX 구조를 바꾸지 않는다. 높이는 텍스트 확대 시 늘어날 수 있는 최소 높이로 적용한다.

| 컴포넌트 | 크기·여백 | 스타일 및 상태 |
|---|---|---|
| Primary CTA | 높이 56px(기존), 폭 100%, 좌우 padding 20px | 로즈/화이트, radius 28px(기존), 16px semibold; 비활성은 disabled 토큰 |
| Secondary CTA | 높이 48px, padding 16px | 화이트, 로즈 글자·1px 테두리, radius 24px |
| 이전/닫기/저장 아이콘 버튼 | 터치 44 × 44px, 아이콘 24px | 네이비, 저장 시 채움+접근성 상태명 |
| 질문 진행률 | 트랙 높이 6px, 문항 수와 gap 12px | 연한 배경, 로즈 채움, 03/10 텍스트 14px; 10문항 기준 |
| 질문 선택 카드 | 169 × 169px 명목 기준, gap 12px, radius 12px | 기본 1px 경계, 선택 2px 로즈 경계+24px 체크; 전체 클릭, 단일 선택 |
| 선택 개수 | 12px/18px, 카드 그룹과 gap 8px | 0/1 또는 1/1; 미선택 시 다음 비활성 |
| 취향 결과 카드 | 폭 350px, padding 16px, gap 12px, 이미지 104 × 104px | [확정 A안] 가로형, 왼쪽 캐릭터·오른쪽 유형/설명, 하단 태그, soft 배경, radius 16px, 그림자 없음; 하단 CTA 별도 |
| 추천/탐색/저장 탭 | 높이 44px, 3등분, gap 4px | 활성 로즈/화이트, 비활성 soft/네이비, 고정 위치 유지 |
| 필터 칩 | 최소 높이 36px, 좌우 12px, gap 8px, 터치 영역 44px | 기본 soft/네이비, 선택 로즈/화이트; 복수 선택 태그와 단일 행사 종류 구분 |
| 일치 MOOD 태그 | 높이 24px, 좌우 8px, gap 4px | selected surface/로즈, 일치 여부 텍스트 또는 체크; 일반 태그는 중립색 |
| 행사 카드 | 폭 350px, 이미지 350 × 197px, 본문 padding 16px, gap 8px | radius 16px, 1px 경계, 제목 16px semibold, 기간·거리 12px, 추천 이유 14px; 상세 직접 진입 |
| 거리순 리스트 | 썸네일 72 × 72px, gap 12px, 상하 padding 12px | 제목 16px, 거리·태그 12px, 1px 구분선 |
| 지도 마커 | 시각 크기 32 × 32px, 터치 44px | 기본 로즈, 선택 네이비+외곽선; 내 위치와 형태 구분 |
| 지도 미리보기 | 폭 100%, padding 16px, 이미지 16:9, gap 12px | 상단 radius 24px, Level 2, 닫기 44px, 상세 CTA; 기존 지도 상태 유지 |
| 방문 정보 행 | 최소 높이 40px, gap 12px, 상하 8px | 항목 14px muted, 값 14px navy; 공식 정보와 후기 구분 |
| 예약·길찾기 | 2열 gap 8px, 높이 48px | 예약 primary, 길찾기 secondary; 공식 링크 있을 때 예약 노출, 종료 시 제한 |
| 후기 카드 | padding 16px, gap 8px, radius 16px | 방문일 12px, 혼잡도·대기·입장 등 14px; 방문 사진 2열 gap 8px |
| 상태 배지 | 높이 24px, 좌우 8px, radius 8px | 종료 임박 코랄/네이비, 종료 중립 배경/네이비; D-7 등 텍스트 명시 |
| 하단 내비게이션 | 높이 64px, 4등분, 아이콘 24px, 라벨 12px, gap 4px | 홈/지도/저장/MY, 활성 로즈+채움 또는 강조 라벨 |
| 빈 상태 | padding 24px, 캐릭터 120 × 120px, gap 12px | 제목 16px, 설명 14px, 필요한 기존 CTA만 제공 |
| 알림 설정 스위치 | 트랙 48 × 28px, 손잡이 24px, 터치 44px 이상 | 활성 로즈, 비활성 중립; 켜짐/꺼짐 상태명 |
| 로딩 | 기존 카드와 동일 크기의 스켈레톤 | soft 배경, 로딩 문구, 과도한 애니메이션 제외 |

## 9. Image & Icon

- [확정 방향] 기존 버섯 캐릭터의 형태·비율·이목구비 유지, 브랜드 팔레트 기반 몽환적 질감. 선명도 60%는 시각적 목표이며 정량 이미지 필터값으로 확정하지 않는다.
- [확정] 스플래시 캐릭터 폭 240px, 시작 안내 200px, 결과 카드 104px. [신규 제안] 빈 상태 120px. 비율 유지(object-fit: contain).
- [수정 반영] 질문 이미지 4:3 (가로형), 행사 대표 16:9, 목록 썸네일 1:1, 후기 사진 1:1. object-fit: cover; 공간 핵심 요소가 잘리지 않도록 확인. 실제 공간 이미지는 과도한 브랜드 색상 보정 금지.
- [신규 제안] 라운드 아웃라인 아이콘 기본 24px, 인라인 16px, 선 굵기 1.75px, round cap/join. 장식 아이콘은 접근성 트리에서 제외하고 기능 아이콘에는 이름 제공.
- [확정 방향] 이미지·후기 미등록 상태를 명확히 표시. 미확정 행사 정보나 취향 유형을 실제 데이터처럼 생성하지 않는다.

## 10. CSS Design Tokens

아래는 공통 토큰 명세이다. S00 전용 토큰을 추가했으며, 기존 공통 CSS 파일은 이번 수정에서 변경하지 않는다. S01은 확정 C안, S02는 확정 A안을 기준으로 한다.

```css
:root {
  --color-primary: #883E4A;
  --color-secondary: #102442;
  --color-accent: #F87060;
  --color-bg: #FFFFFF;
  --color-surface: #FFFFFF;
  --color-text: #102442;
  --color-text-muted: #526074;
  --color-border: #DED5D8;
  --color-border-strong: #883E4A;
  --color-surface-soft: #F9F2F3;
  --color-disabled-bg: #E9E5E6;
  --color-disabled-text: #777078;
  --color-selected-bg: #FCE9E7;
  --color-on-primary: #FFFFFF;
  --gradient-brand: linear-gradient(135deg, #102442 0%, #883E4A 35%, #F87060 70%, #FFFFFF 100%);
  --gradient-splash: linear-gradient(145deg, #102442 8%, #883E4A 52%, #FFFFFF 100%);
  --splash-background-saturation: 70%;
  --font-brand: 'Playfair Display', serif;
  --font-ui: 'Pretendard', sans-serif;
  --font-display: 32px; --line-display: 40px; --tracking-display: -0.5px;
  --font-h1: 24px; --line-h1: 32px; --tracking-h1: -0.4px;
  --font-h2: 20px; --line-h2: 28px; --tracking-h2: -0.3px;
  --font-question: 20px; --line-question: 28px;
  --font-body: 16px; --line-body: 24px;
  --font-small: 14px; --line-small: 20px;
  --font-caption: 12px; --line-caption: 18px;
  --weight-regular: 400; --weight-semibold: 600; --weight-bold: 700;
  --space-4: 4px; --space-8: 8px; --space-12: 12px;
  --space-16: 16px; --space-24: 24px; --space-32: 32px; --space-48: 48px;
  --frame-width: 390px; --frame-height: 844px;
  --page-padding: 20px; --grid-gap: 12px; --grid-columns: 4;
  --border-width: 1px; --border-selected: 2px;
  --radius-sm: 8px; --radius-md: 12px; --radius-card: 16px;
  --radius-sheet: 24px; --radius-button: 28px; --radius-pill: 999px;
  --shadow-0: none;
  --shadow-1: 0px 2px 8px #10244214;
  --shadow-2: 0px 8px 24px #1024421F;
  --touch-min: 44px; --icon-md: 24px; --icon-sm: 16px; --icon-stroke: 1.75px;
  --header-height: 56px; --nav-height: 64px;
  --button-height: 56px; --button-secondary-height: 48px;
  --chip-height: 36px; --badge-height: 24px; --tab-height: 44px;
  --progress-height: 6px; --marker-size: 32px;
  --thumb-size: 72px; --result-image-size: 104px;
  --character-splash: 240px; --character-intro: 200px; --character-empty: 120px;
  --ratio-choice: 4 / 3; --ratio-event: 16 / 9;
  --switch-width: 48px; --switch-height: 28px; --switch-thumb: 24px;
  --safe-bottom: env(safe-area-inset-bottom, 0px);
}
```

## 11. 화면별 적용 범위

| 화면 | 주요 컴포넌트 |
|---|---|
| S00 스플래시 (확정) | 브랜드 로고, 소개 문구, 캐릭터, 장식; CTA 없음 |
| S01 취향 찾기 — 시작 (확정) | 브랜드 로고, 캐릭터, 시작 CTA, 10문항·이어하기 안내 |
| S01 취향 찾기 — 질문 (C안 확정) | 진행률, 2열 단일 선택 카드, 선택 개수, 이전·다음 |
| S02 취향 결과 (A안 확정) | 가로형 결과 카드, 유형·설명·태그, 맞춤 추천 CTA |
| S03 맞춤 추천 | 고정 메뉴탭, 태그 필터, 행사 카드, 추천 이유, 저장 |
| S04 지도 탐색 | 위치, 행사 종류·MOOD 필터, 마커, 거리순 리스트, 직선거리 안내 |
| S05 공간 미리보기 | 지도 상태 유지, 미리보기 카드, 상세 CTA |
| S06 행사 상세 | 대표 이미지, 방문 정보, 예약·길찾기, 저장, 후기 |
| S07 방문 후기 | 구조화 후기, 방문 사진, 빈 상태 |
| S08 저장 | 행사 카드, 종류 필터, 종료 임박 배지, 저장 해제 |
| S09 MY | 취향 프로필, 취향 수정, 관심 지역, 알림 설정 |

## 12. 검토 및 미확정 사항

- 신규 토큰 및 컴포넌트 치수는 실제 모바일 화면에서 검증 후 확정한다. 색상 대비·텍스트 확대·터치 영역도 구현 후 검증한다.
- 질문별 이미지와 결과 유형명·설명·태그·산출 기준은 미확정. 후기 및 사진 등록 UI는 MVP 범위 확정 전 추가하지 않는다.
- 질문 소요 시간은 검증되지 않았으므로 고정 문구로 확정하지 않는다. 실제 지도·예약·PUSH 연동은 별도 구현 범위다.
- 기존 UX 구조와 와이어프레임, index.html, PRD, structure는 변경하지 않았다. style.css는 C안 선택지 라벨 배경만 제거했다.

## 13. S01 최종 확정 — C. Soft Mood

[확정] C안의 선택지별 라벨 강조 박스를 제거한다. 이미지의 선택 테두리와 체크, 선택 개수, 기존 여백 및 텍스트 색상은 유지한다. A/B 비교 시안은 변경하지 않으며 이후 화면 제작 기준은 C안이다.

### 구현 대조 및 재사용 규칙

| 요소 / 클래스 | 기존 명세와 실제 구현 비교 | 확정 구현 규칙 |
|---|---|---|
| `.phone`, `.screen-content` | 390 × 844px 명목 프레임, 실제 1px 외곽선과 좌우 20px padding | 내부 콘텐츠 최대 348px, 2열 이미지 최대 168px; 상하 24px, 세로 스크롤 |
| `.soft .intro`, `.total` | 안내 카드와 문항 배지는 기존 명세에 세부값 없음 | 안내 배경 #F9F2F3, padding 16px, radius 16px, 하단 24px; 배지 #FCE9E7, padding 4px 8px, radius 999px |
| `.progress-row`, `.track`, `.fill` | 기존 규칙과 일치; 현재 01/10 정적 예시 | 높이 6px, 간격 12px, 하단 24px, 채움 #883E4A, 현재 10% |
| `.question`, `.selection-head` | 질문 크기 최신 수정 | 질문 20px/28px, 자간 -0.4px, 하단 8px; 안내 및 개수 12px/18px, 간격 8px |
| `.choices`, `.choice`, `.photo` | Accent 선택 테두리 설명과 실제 Primary 사용이 달랐음 | 2열 gap 12px, 이미지 4:3 (가로형), radius 12px, 기본 1px #DED5D8, 선택 2px #883E4A, object-fit cover |
| `.check` | 실제 구현은 로즈 원형 체크 | 24px, 상단·우측 8px, #883E4A 배경, 흰색 체크, 선택 시에만 표시 |
| `.soft .choice-name` | 기존 C안은 기본 및 선택 라벨 배경 박스 사용 | 배경 없음, 14px/20px, 600, padding 4px 8px, 상단 margin 4px; 선택 글자 #883E4A, 기본 #102442 |
| `.footer`, `.btn`, `.prev`, `.next` | 이전 버튼 실제 좌우 padding 20px (기존 일반 보조 CTA 16px와 다름) | footer 상하 12px, 좌우 20px, gap 8px, 상단 1px 경계; 이전 48px/radius 24px, 다음 56px/radius 28px 및 남은 폭 채움; 버튼 16px/24px, 600 |
| 그림자 및 폰트 | S01 그림자 미사용; 외부 폰트 로딩 선언 없음 | 그림자 없음, Pretendard 지정 및 sans-serif 대체; 실제 폰트 설치 여부 미검증 |

### 재사용 CSS (기존 토큰 사용)

```css
.soft .choice-name {
  background: none;
  padding: var(--space-4) var(--space-8);
  margin-top: var(--space-4);
}
.soft .choice[aria-pressed=true] .choice-name {
  color: var(--color-primary);
}
```

새 토큰은 추가하지 않는다. 기존 토큰을 재사용하며, 선택지 라벨에 selected-bg를 적용하지 않는다. HTML은 5개 선택지와 1개 선택 상태를 정적으로 표현한다. 실제 응답 저장, 문항 이동, 미선택 상태 전환은 구현되지 않았다. CSS 파일 연결 및 브라우저 렌더링은 별도 확인이 필요하다.


## 14. S00 최종 확정 — Splash

- [확정] 390 × 844px, 중앙 정렬, MOOD MAP / Playfair Display Italic, 소개 문구: 내 취향이 이끄는 전시 · 팝업 탐색.
- [확정] 네이비 → 로즈 → 화이트 그라데이션. 배경 및 언덕에만 `saturate(70%)` 적용. 캐릭터와 텍스트의 채도는 변경하지 않는다. 코랄 공통 토큰은 유지한다.
- [확정] HUSHROOM 원본 형태와 비율 유지, 폭 240px, Translucent · Gradient · Glow. 타원형 궤도, 반짝임, 둥근 언덕 유지. CTA 없음.
- 구현 기준: `s00-splash/style.css`의 145deg, 8% / 52% / 100% 정지점. 자동 전환은 미구현.

## 15. S02 최종 확정 — A. Mood Profile

| 요소 | 확정 A안 구현 기준 |
|---|---|
| 화면 | 화이트, 390 × 844px 명목 프레임, 좌우 20px, 그림자 없음 |
| 헤더 | MOOD MAP 로즈 이탤릭 24px, 완료 배지, 제목 24px/32px, 안내 16px/24px |
| 결과 카드 | #F9F2F3, 1px #DED5D8 경계, radius 16px, padding 16px |
| 프로필 | 가로형, gap 12px, 왼쪽 HUSHROOM 104 × 104px (contain), 오른쪽 유형명 20px/28px 및 설명 14px/20px |
| 태그 | 카드 하단, 상단 여백 16px, gap 6px, 화이트 배경·로즈 글자, 12px/18px, radius 999px, padding 4px 9px |
| 산출 기준 안내 | 카드 아래 별도 영역, 상단 여백 24px, 상단 경계 및 padding 20px, 설명 14px/20px |
| CTA | 맞춤 추천 보기, 로즈 배경·화이트 글자, 높이 최소 56px, radius 28px, 16px/600, 오른쪽 화살표 |

[확정] A안만 후속 화면의 구현 기준으로 사용한다. B/C안은 비교 시안이며 채택하지 않는다. 기존 HUSHROOM 캐릭터 시트와 S01의 Soft Mood 스타일을 유지한다.

[미확정] 고요한 감각 수집가, #미니멀, #차분한, #감각적인 및 설명은 정적 예시이다. 실제 유형명·태그·산출 기준은 추후 정의하며, 맞춤 추천 연결 및 결과 계산은 미구현 상태이다.

## 16. 변경 범위

이번 개정은 design.md에 확정 사항을 반영한 것이다. 기존 HTML/CSS, PRD, structure 및 비교 시안 파일은 수정하지 않았다. 실제 브라우저 렌더링 및 접근성 검증은 별도 진행이 필요하다.


## S03 / S04 / S06 / S09 확정 업데이트
- S03: 중앙 정렬 Hug Contents 탭, 좌우 패딩 22px, gap 24px, 높이 36px.
- S04, S06, S09: 화면 배경 #FFFFFF (#ffff), 보조 컴포넌트 색상 유지.
- S04, S09 입력창: 높이 44px, radius 999px.
- S06: 길찾기/예약 페이지 양쪽 정렬, 높이 36px, padding 8px 10px.
- S05, S07, S08: 기존 검토용 시안 유지.


## S04 최종 확정 — A. Soft Editorial

- 상태: 사용자 승인 완료. 이전 S04 디자인 및 B/C 비교안보다 이 규칙을 우선한다.
- 배경 #FFFFFF, Primary #883E4A, Text #102442, Soft Rose #F9F2F3. 그림자 없음.
- 모바일 기준 390 × 844px, 좌우 20px (360px 이하 16px), 콘텐츠 세로 스크롤.
- 검색창 44px / radius 999px. 필터 캡슐 시각 높이 36px, 영역 44px.
- 지도 높이 156px, 이미지 radius 12px. 행사 리스트 이미지 112 × 84px (4:3), 간격 12px.
- 하단 내비게이션 64px. CSS 변수와 공통 클래스 사용.
- 기존 정보 구조 유지. 정적 예시이며 JavaScript 및 기능 구현 제외.
- S00~S03 유지. S05~S09는 재설계 예정이며 이번 변경 대상이 아니다.
- 구현: approved/s04.html, approved/s04.css, approved/s04-assets/. wireframe.html은 기존 moodmap.html의 복사본에서 S04 레이아웃만 갱신.

## 최종 통합 승인 기준 (이전 검토용 규칙보다 우선)

| 화면 | 확정 구조 및 규칙 |
|---|---|
| S00–S03 | 스플래시, S01 홈(최신 승인), 질문 C, 결과 A, 추천 |
| S04 | A Soft Editorial: 지도 156px, 112×84 이미지 리스트 |
| S05 | B Compact: 지도 250px, 바텀시트 상단 24px, 패딩 12px, 간격 8px, 이미지 높이 148px |
| S06 | A Soft Editorial: 16:9 대표 이미지, Soft Rose 방문 안내, 양쪽 정렬 36px 액션, 하단 저장 CTA |
| S07 | C Visit Journey: 도착 → 예약 및 대기 → 입장 및 관람, 자유 후기 및 하단 2열 사진 |
| S08 | C Visit Calendar: 좌측 종료일, 우측 행사 카드, 전체/전시/팝업, 저장 해제 및 상세 보기 |
| S09 | C Mood Identity: 중앙 104px 캐릭터, 세로 프로필, 독립 관심 태그, 관심 지역·알림 2열 |

공통: 화이트 배경(스플래시/온보딩 예외), 로즈 #883E4A, 네이비 #102442, Soft Rose #F9F2F3, 기준 390×844, 좌우 20px, 이미지 12px, 카드 16px, 주요 CTA 56px. 기존 승인 시안의 화면별 CSS를 범위 분리하여 style.css로 통합하고 공통 브랜드 색상 토큰을 공유한다. 에셋은 해시 기준 중복 제거. 화면별 콘텐츠와 상태는 정적 예시이며 실제 기능은 미구현.


## 최종 승인 업데이트 — S01 홈 및 공통 하단 내비게이션

이 절은 이전 시작 화면 및 내비게이션 규칙보다 우선한다.

| 항목 | 확정 규칙 |
|---|---|
| S01 화면명 | 홈(Home), 기존 시작 화면 대체 |
| 홈 콘텐츠 | MOOD MAP 헤더, 알림 아이콘, 취향 찾기 카드와 HUSHROOM, 시작하기 CTA, 인기 전시·팝업 배너, 추천 테마 |
| 시작하기 CTA | 높이 44px, radius 28px, 로즈 배경; 동작은 이번 범위 제외 |
| 적용 화면 | S01 홈, S04 지도, S08 저장, S09 MY |
| 공통 컴포넌트 | 홈 / 지도 / 저장 / MY, 4등분, 높이 64px, 하단 위치 유지 |
| 아이콘 및 라벨 | 라인 아이콘 24×24px, 선 1.5px, 라벨 12px, gap 4px |
| 색상 | 활성 #883E4A, 비활성 #526074, 배경 #FFFFFF, 경계 #DED5D8 |
| 활성 표시 | 로즈 아이콘·굵은 라벨·상단 2px 표시선, 단일 활성 탭 |
| 모션 | 콘텐츠 Soft Fade 180ms ease-out, opacity 0→1, 지연 없음; 내비게이션 제외 |
| 탭 피드백 | 색상 전환 120ms ease-out; 동일 탭 재선택 시 유지 |
| 접근성 | 키보드 포커스 표시, aria-current, prefers-reduced-motion 시 모션 생략 |

현재 index.html은 공통 내비게이션과 화면별 iframe을 사용한다. 다른 화면 콘텐츠는 유지한다. 승인 후 브라우저 재검증은 아직 수행하지 않았다.


## [반응형] 현재 CSS 기준

아래 값은 index.html의 iframe 내부 CSS에서 확인한 기존 선언이다. 이유는 선언의 역할을 설명한 것이며 브라우저 실측이나 최초 설계 의도 확인은 아니다. 일부 보드/갤러리 규칙은 시안용이며 통합 화면에서 해당 요소가 없거나 후속 CSS에 의해 덮어써질 수 있다.

| 기존 조건 | 화면 | 선언의 역할 |
|---|---|---|
| max-width: 359px | S01 홈 | 콘텐츠 여백, 제목 크기, 히어로 패딩 조절 |
| max-width: 360px | S04, S05, S06, S07, S08, S09 및 공통 | 여백, 태그 패딩, 썸네일, 정보 열 및 설정 카드 조절; 일부 화면 스크롤과 버튼 최대 너비 |
| max-width: 389px | S00 | 스플래시 비율 유지 |
| max-width: 420px | S02 | 갤러리 여백 및 프레임 모서리 조절 |
| max-width: 430px | S06, S07, S09 | 보드 여백과 프레임 크기 조절 |
| max-width: 450px | S05 | 갤러리 여백, 소개 영역 및 프레임 높이 조절 |
| max-width: 480px | S01 홈, S08 | 보드 여백, 저장 화면 캡션 및 프레임 조절 |
| max-width: 499px | S03 | 작은 화면 프레임 높이 조절 |
| min-width: 500px | S03 | 넓은 화면의 외부 여백 및 프레임 테두리 설정 |
| max-width: 700px | S01 질문 | 시안 그리드 1열 및 프레임 조절 |
| max-width: 900px | S05 | 시안 갤러리 열 배치 조절 |
| max-width: 1000px | S01 홈/질문, S08, S09 | 시안 보드 및 그리드 열 배치 조절 |

S04 `.chips` 및 S08 `.filters`의 가운데 정렬과 자동 줄바꿈은 폭에 관계없이 적용하는 Flexbox 규칙이며 신규 breakpoint를 사용하지 않는다. 실제 화면에서의 유효한 경계값과 결과 없음 상태는 브라우저 QA 미확인이다. 기존 디자인 토큰 및 기능 코드는 변경하지 않는다.
