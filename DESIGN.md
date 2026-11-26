---
version: alpha
name: gilgob
description: 지식의 관계와 성장 신호를 정밀하고 차분하게 보여주는 한국어 Knowledge Garden
colors:
  canvas: "#f6f8fb"
  surface: "#ffffff"
  ink: "#0d1b36"
  muted: "#65708a"
  line: "#dce3ec"
  primary: "#1d63ff"
  signal: "#37c998"
  danger: "#c43d4b"
typography:
  display-max:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "5.5rem"
    fontWeight: 650
    lineHeight: 0.98
    letterSpacing: "-0.04em"
  headline-max:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "3.5rem"
    fontWeight: 620
    lineHeight: 1.08
    letterSpacing: "-0.045em"
  title:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 650
    lineHeight: 1.25
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-reading:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  metadata-label:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1.4
    letterSpacing: "0.08em"
  metadata-data:
    fontFamily: "ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 650
    lineHeight: 1.4
    letterSpacing: "0.04em"
  tag-link:
    fontFamily: "Geist Mono, ui-monospace, SFMono-Regular, Consolas, monospace"
    fontSize: "0.78rem"
    fontWeight: 700
    lineHeight: 1.4
  tag-meta:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "0.76rem"
    fontWeight: 400
    lineHeight: 1.4
  control:
    fontFamily: "Geist Variable, Pretendard, Noto Sans KR, Apple SD Gothic Neo, system-ui, sans-serif"
    fontSize: "0.925rem"
    fontWeight: 650
    lineHeight: 1
rounded:
  compact: "0.45rem"
  control: "0.65rem"
  surface: "12px"
  dialog: "1rem"
  full: "999px"
spacing:
  xxs: "0.25rem"
  xs: "0.5rem"
  sm: "0.75rem"
  md: "1rem"
  lg: "1.5rem"
  xl: "2rem"
  section-sm: "5rem"
  section-lg: "7.5rem"
  section-xl: "10rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.surface}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
    height: "2.75rem"
  button-secondary:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.control}"
    rounded: "{rounded.control}"
    padding: "0.7rem 1rem"
    height: "2.75rem"
  input-standard:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.compact}"
    padding: "0.55rem 0.7rem"
    height: "2.75rem"
  card-content:
    backgroundColor: "color-mix(in srgb, var(--surface) 72%, transparent)"
    textColor: "{colors.ink}"
    rounded: "0px"
    padding: "2.25rem"
  tag-link:
    backgroundColor: "transparent"
    textColor: "{colors.primary}"
    typography: "{typography.tag-link}"
    rounded: "0px"
  tag-meta:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    typography: "{typography.tag-meta}"
    rounded: "0px"
---

# Design System: gilgob

## Overview

**Creative North Star: "연결의 관측소"**

gilgob은 지식 조각을 전시하는 선반이 아니라, 개념·탐구·프로젝트·학습 기록 사이의 관계를 관찰하는 조용한 관측소다. 넓은 여백, 정밀한 선, 절제된 블루와 작은 생장 신호가 정보의 구조를 드러내며, 장식보다 연결과 읽기 흐름을 우선한다.

화면은 정밀하고 차분하며 연결된 인상을 유지한다. 큰 제목과 작은 모노스페이스 메타데이터의 대비로 관측 범위를 전환하고, 카드·목록·그래프는 동일한 잉크와 선 체계를 공유한다. 과장되고 번쩍이는 테크 대시보드처럼 보이는 효과, 불필요한 광택, 상시 부유하는 패널은 이 세계에 속하지 않는다.

**Key Characteristics:**

- 밝고 서늘한 캔버스 위에 선명한 심해 잉크를 배치한다.
- 관측소 블루는 탐색과 상호작용, 생장 신호는 상태와 연결의 징후에만 쓴다.
- 큰 산세리프 제목과 작은 모노스페이스 메타데이터로 정보의 축척을 구분한다.
- 평면을 기본으로 삼고, 구조는 1px 경계선·색면·여백으로 만든다.
- 원형 노드, 궤도, 신호점은 지식 연결을 암시하는 반복 모티프다.

## Colors

팔레트는 밝은 청회색 바탕, 짙은 남청색 잉크, 하나의 전기적 블루와 작은 녹색 신호로 구성된다.

### Primary

- **관측소 블루** (`primary`): 링크, 현재 상태, 주요 행동, 그래프 연결과 포커스 외곽선에 사용한다. 넓은 면적의 장식색이 아니라 사용자의 다음 탐색 지점을 명확히 표시하는 색이다.

### Secondary

- **생장 신호** (`signal`): 새 활동, 진행 상태, 연결 노드처럼 긍정적이고 살아 있는 신호에 제한한다. 브랜드 강조색이나 일반 버튼색으로 확장하지 않는다.

### Tertiary

- **위험 신호** (`danger`): 오류, 경고, 복구가 필요한 상태에만 사용한다.

### Neutral

- **관측 캔버스** (`canvas`): 전체 페이지와 낮은 위계의 입력 배경을 만든다.
- **백색 표면** (`surface`): 읽기 표면, 메뉴, 대화상자와 높은 대비가 필요한 패널에 사용한다.
- **심해 잉크** (`ink`): 본문, 제목, 핵심 수치와 어두운 강조 면의 기준색이다.
- **안개 메타** (`muted`): 보조 설명, 날짜, 캡션과 비활성 정보를 낮춘다.
- **좌표선** (`line`): 카드 경계, 구분선, 입력 외곽선과 표 구조를 만든다.

### Named Rules

**The Signal Scarcity Rule.** 생장 신호는 화면의 작은 점과 상태 표시에만 나타난다. 희소성이 살아 있다는 의미를 만든다.

**The Blue Means Navigation Rule.** 관측소 블루는 이동, 선택, 포커스 또는 직접 조작 가능한 상태를 우선해서 표시한다.

## Typography

**Display Font:** Geist Variable, 한국어 폴백으로 Pretendard·Noto Sans KR

**Body Font:** Geist Variable, 한국어 폴백으로 Pretendard·Noto Sans KR

**Label/Mono Font:** 분류 레이블에는 Geist Mono 우선 스택, 수치·인덱스·운영 데이터에는 시스템 모노스페이스 스택

**Character:** 하나의 현대적 산세리프 가족이 제목과 본문을 연결하고, 모노스페이스가 분류·날짜·수치에 관측 장비 같은 정밀함을 더한다. 위계는 서체를 늘리기보다 크기, 굵기, 자간의 대비로 만든다.

### Hierarchy

- **Display** (650, `clamp(3rem, 6vw, 5.5rem)`, 0.98): 홈과 주요 인덱스의 첫 제목. `display-max`는 유동식의 상한이며 고정 크기가 아니다.
- **Headline** (620, `clamp(2rem, 4vw, 3.5rem)`, 1.08): 섹션 전환과 주요 행동 영역의 제목. `headline-max`는 유동식의 상한이며 고정 크기가 아니다.
- **Title** (650, 최대 1.75rem, 1.25): 카드 제목과 패널 제목. 짧고 빠르게 훑히도록 한다.
- **Body** (400, 1rem, 1.6): 인터페이스 설명과 일반 본문.
- **Reading Body** (400, 1rem, 1.75): 긴 지식 문서. 읽기 열은 최대 760px로 제한한다.
- **Metadata Label** (700, 0.75rem, 0.08em): `Geist Mono` 우선 스택을 쓰는 분류와 짧은 상태 레이블. 영문 상태 표기에서는 대문자를 사용할 수 있다.
- **Metadata Data** (650, 0.75rem, 0.04em): 시스템 모노스페이스를 쓰는 수치, 날짜, 인덱스와 운영 데이터. `Geist Mono`를 사용할 수 없는 임의의 대체재가 아니라 별도 역할이다.
- **Tag Link** (700, 0.78rem, 1.4): `Geist Mono` 우선 스택과 관측소 블루를 쓰는 탐색 가능한 주제 링크.
- **Tag Meta** (400, 0.76rem, 1.4): 본문 산세리프와 안개 메타 색상을 쓰는 수동적인 분류 정보.

### Named Rules

**The Scale Contrast Rule.** 큰 제목과 작은 메타데이터 사이의 대비를 분명히 하고, 중간 크기 위계를 불필요하게 늘리지 않는다.

**The Korean Legibility Rule.** 한국어 제목은 음수 자간을 사용하되 글자가 충돌하지 않게 하고, 긴 본문은 1.75 행간과 제한된 읽기 폭을 지킨다.

**The No New Eyebrow Rule.** 현재 콘텐츠 인덱스와 읽기 화면의 눈썹 문구는 기존 화면을 보존하기 위한 예외다. 새 화면이나 새 섹션에는 눈썹 문구를 생성 규칙으로 적용하지 않고 제목 자체로 위계를 만든다.

## Layout

기본 컨테이너는 화면 너비에서 3rem을 뺀 값과 1280px 중 작은 값을 사용한다. 데스크톱의 복합 화면은 12열 그리드 또는 명시적인 비율 그리드로 구성하고, 읽기 화면은 760px 본문 열과 보조 문맥·목차 열을 분리한다. 기본 섹션 전환은 `section-sm`에서 `section-lg`까지 `clamp()`로 유동화해 5–7.5rem 범위에서 호흡한다. 그래프·스킬처럼 장면 전환이 큰 화면은 `section-xl`의 10rem 상한을 사용할 수 있고, 컴팩트 인덱스의 진입 여백은 로컬 예외로 4rem까지 줄일 수 있다. 컴포넌트 내부는 0.25rem부터 2rem까지 반복되는 간격을 사용한다.

64rem 이하에서는 읽기 보조 열과 복합 필터를 단일 열로 전환한다. 52rem 이하에서는 데스크톱 내비게이션을 모바일 메뉴로 교체하고 홈의 2열 히어로를 한 열로 바꾼다. 45rem 이하에서는 카드 목록과 대화상자처럼 핵심 콘텐츠를 한 열 또는 전체 화면으로 전환한다. 가장 작은 31rem 전후에서는 제목 줄바꿈과 검색 보조 정보를 단순화한다.

**The Reading Column Rule.** 긴 문장은 최대 760px 안에서 읽히며, 주변 탐색 정보가 본문 폭을 침범하지 않는다.

**The Collapse With Purpose Rule.** 반응형 전환은 단순 축소가 아니라 보조 열 숨김, 한 열 재배치, 전체 화면 대화상자로 작업 방식을 바꾼다.

## Elevation & Depth

깊이는 평면 우선이다. 일반 카드와 목록은 그림자 없이 백색·반투명 표면, 1px 좌표선, 여백 차이로 위계를 만든다. 그림자는 드롭다운, 모바일 메뉴, 검색 대화상자처럼 현재 문맥 위에 실제로 떠야 하는 요소와 홈 검색 진입점에만 사용한다. 신호점의 얇은 확산 링은 고도 표현이 아니라 상태 인지 장치다.

### Shadow Vocabulary

- **홈 검색 부유:** `0 1.25rem 3.5rem color-mix(in srgb, var(--ink) 8%, transparent)` — 홈의 주요 검색 진입점에만 사용한다.
- **메뉴 부유:** `0 1rem 2.5rem color-mix(in srgb, var(--ink) 14%, transparent)` — 드롭다운 메뉴처럼 기준 표면과 분리되어야 할 때 사용한다.
- **모바일 패널 부유:** `0 1.25rem 3rem color-mix(in srgb, var(--ink) 18%, transparent)` — 배경 위에 열린 모바일 내비게이션 패널에 사용한다.
- **모달 부유:** `0 2.5rem 7rem color-mix(in srgb, var(--ink) 26%, transparent)` — 화면 전체의 초점을 가져오는 검색 대화상자에 사용한다.

### Named Rules

**The Flat-By-Default Rule.** 정적인 콘텐츠 표면에는 그림자를 추가하지 않는다. 떠 있는 문맥이 실제로 존재할 때만 고도를 사용한다.

## Shapes

기본 표면은 부드럽지만 기하학적인 12px 모서리를 사용한다. 버튼은 0.65rem, 작은 입력과 필터는 0.45rem으로 더 단단하게 조인다. 카드 목록은 서로 맞닿는 좌표 격자를 만들 때 모서리를 제거하고, 독립 패널만 둥글게 처리한다. 완전한 원은 신호점, 그래프 노드, 궤도와 아이콘 배경에만 사용하며 일반 컨테이너를 알약 형태로 만들지 않는다.

**The Radius Hierarchy Rule.** 작은 조작부에서 독립 표면으로 갈수록 반지름을 키우되, 하나의 컴포넌트 안에서는 같은 단계의 모서리를 유지한다.

**The Circle Means Signal Rule.** 완전한 원은 상태, 노드, 궤도 또는 아이콘처럼 연결을 암시하는 요소에 예약한다.

## Components

컴포넌트는 정밀하고 절제되어야 한다. 색보다 선, 상태 변화, 짧은 이동으로 반응을 전달한다.

### Buttons

- **Shape:** 0.65rem의 단정한 곡률과 최소 2.75rem 높이.
- **Primary:** 관측소 블루 배경, 백색 텍스트, 0.7rem × 1rem 패딩. 화면의 명확한 주요 행동이나 오류 복구에 사용한다.
- **Secondary:** 백색 표면, 심해 잉크 텍스트, 1px 좌표선. 기본 상태에서도 외곽선으로 조작 가능성을 드러낸다.
- **Hover / Focus:** 호버에서 경계색과 텍스트를 블루 쪽으로 이동하고 최대 1px만 들어 올린다. 키보드 포커스는 3px 관측소 블루 외곽선과 3px 간격을 유지한다.

### Chips

- **Tag Link:** 다른 문서나 필터 결과로 이동하는 태그는 배경과 테두리 없이 관측소 블루로 표시한다. 링크임을 밑줄과 호버·포커스 상태로 확인할 수 있어야 한다.
- **Tag Meta:** 홈의 프로젝트·학습 태그처럼 수동적인 메타데이터는 배경과 테두리 없이 안개 메타 색상으로 낮춘다. 탐색할 수 없는 태그를 블루로 표시하지 않는다.
- **Filter Chip:** 필터처럼 직접 조작하는 칩은 1px 좌표선과 낮은 캔버스 배경을 사용할 수 있다.
- **State:** 선택 상태는 블루 텍스트 또는 옅은 블루 색면으로 나타내며, 생장 신호를 선택색으로 사용하지 않는다.

### Cards / Containers

- **Corner Style:** 연결된 콘텐츠 목록은 사각 격자, 독립 패널은 12px 모서리.
- **Background:** 캔버스 위의 반투명 백색 또는 백색 표면.
- **Shadow Strategy:** 정적 카드에는 그림자가 없다. 호버는 백색화와 최대 2px 이동으로 반응한다.
- **Border:** 좌표선 색상의 1px 경계.
- **Internal Padding:** 밀도에 따라 약 1.4–2.25rem의 유동형 패딩.

### Inputs / Fields

- **Style:** 백색 표면, 심해 잉크, 1px 좌표선, 0.45rem 모서리, 최소 2.75rem 높이.
- **Focus:** 전역 3px 포커스 외곽선을 유지한다. 검색 대화상자의 핵심 필드는 블루 경계와 매우 옅은 확산 링을 함께 사용한다.
- **Error / Disabled:** 오류는 위험 신호를 사용하고, 비활성 정보는 안개 메타로 낮추되 텍스트를 숨기지 않는다.

### Navigation

데스크톱 내비게이션은 작은 중간 굵기의 텍스트와 충분한 수평 간격을 사용한다. 기본 상태는 안개 메타, 호버·현재 상태는 심해 잉크이며 아래에서 1px 블루 선이 펼쳐진다. 52rem 이하에서는 전체 데스크톱 메뉴를 숨기고 2.75rem 정사각형 트리거와 우측 패널로 대체한다.

### Search

홈 검색 진입점은 넓은 백색 패널, 원형 블루 아이콘 영역, 키보드 힌트로 구성되는 대표 컴포넌트다. 검색 대화상자는 데스크톱에서 중앙 부유 패널, 45rem 이하에서 경계와 그림자를 제거한 전체 화면 작업 공간이 된다.

## Do's and Don'ts

### Do:

- **Do** 관측소 블루를 링크, 선택, 포커스와 주요 행동에 일관되게 사용한다.
- **Do** 생장 신호를 작은 상태점과 연결 징후에만 사용한다.
- **Do** 정적 콘텐츠의 깊이를 1px 선, 색면, 여백과 타이포그래피 위계로 만든다.
- **Do** 긴 한국어 본문을 760px 이내, 1.75 행간으로 유지한다.
- **Do** 모든 상호작용에 명확한 호버와 키보드 포커스 상태를 제공하고 `prefers-reduced-motion`을 존중한다.
- **Do** 기존 화면의 눈썹 문구는 호환성 예외로만 유지한다.

### Don't:

- **Don't** 과장된 네온, 글로우, 다중 그라디언트로 테크 대시보드처럼 꾸미지 않는다.
- **Don't** 모든 카드에 그림자를 넣거나 정적 표면을 상시 떠 있게 만들지 않는다.
- **Don't** 생장 신호를 일반 강조색, 장식 배경 또는 위험 상태에 사용하지 않는다.
- **Don't** 본문, 카드, 내비게이션마다 다른 반지름 체계를 임의로 만들지 않는다.
- **Don't** 작은 화면에서 데스크톱 구성을 단순히 축소하지 않는다. 보조 정보를 접고 핵심 작업을 한 열로 재구성한다.
- **Don't** 새 화면이나 새 섹션의 제목 위에 눈썹 문구를 추가하지 않는다.
