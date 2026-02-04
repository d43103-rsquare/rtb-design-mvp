# Claude Code Project Rules (Design System)

## 0) 목표
- Figma 디자인 시스템을 기준으로 React 컴포넌트 + Storybook을 생성한다.
- **Figma 컨텍스트에 없는 것은 추측하지 않는다.**
- 모호한 부분은 질문 대신 `TODO:`로 남긴다(추가 정보 필요).

## 1) 기술 스택 기본값 (필요시 프로젝트에 맞게 수정)
- React + TypeScript
- Storybook: CSF3
- Styling: (기본) Tailwind + CSS variables
  - 프로젝트가 CSS Modules / styled-components라면, 생성 시 일관되게 사용

## 2) 핵심 원칙
- Variants는 props로 모델링한다.
- 디자인 토큰은 CSS var로 연결한다. (예: `var(--ds-color-bg-primary)`)
- 상태(hover/pressed)는
  - (권장) Storybook에서 pseudo-state addon 또는 decorators로 표현
  - 코드에서는 상태별 class/attr을 제공하되, 불필요한 상태 props는 만들지 않는다.

## 3) 산출물 규칙
- 컴포넌트 폴더 구조:
  - `Component.tsx`
  - `Component.types.ts`
  - `Component.stories.tsx`
  - `index.ts`
- props 타입은 명시적으로 export 한다.
- className 병합은 안전하게 처리한다(예: `clsx` 등).
- 아이콘 only 버튼 등은 `aria-label` 필수.

## 4) 금지사항
- 디자인에 없는 임의 애니메이션/그림자/여백 추가 금지
- 임의의 색상 하드코딩 금지(토큰으로 연결)
- 근거 없는 breakpoint/반응형 추가 금지

## 5) 출력 품질 체크
- 타입 에러 없어야 함
- Storybook에서 variants grid 제공
- 접근성 기본 준수(키보드 포커스, aria)
