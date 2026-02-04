# RTB Design Exporter - Project Instructions

## 목표

- Figma 디자인 시스템을 기준으로 React 컴포넌트 + Storybook을 생성한다.
- **Figma 컨텍스트에 없는 것은 추측하지 않는다.**
- 모호한 부분은 질문 대신 `TODO:`로 남긴다(추가 정보 필요).

## Tech Stack

- React 19 + TypeScript + Vite
- shadcn/ui (new-york style)
- Tailwind CSS (CSS Variables)
- Lucide Icons
- Storybook: CSF3

## 핵심 원칙

- **shadcn/ui 기반 컴포넌트 생성**: 모든 컴포넌트는 shadcn/ui 패턴을 따라 구현한다.
- **CSS Variables 필수 사용**: 디자인 토큰은 반드시 CSS Variables로 정의하고 사용한다.
- **계층별 스타일 분리**:
  - Foundations: 색상, 타이포그래피, spacing 등 기본 토큰 정의
  - Components: foundations를 활용한 컴포넌트별 스타일 정의
- Variants는 props로 모델링한다.
- 디자인 토큰은 CSS var로 연결한다. (예: `var(--ds-color-bg-primary)`)
- 상태(hover/pressed)는
  - (권장) Storybook에서 pseudo-state addon 또는 decorators로 표현
  - 코드에서는 상태별 class/attr을 제공하되, 불필요한 상태 props는 만들지 않는다.

## Figma Design System - Modulor (V 0.5.0)

### Figma File Key

```
HyfIZABmOcZVAIqfBAkgPx
```

### Component Node IDs

| Component         | node-id      | 비고                                 |
| ----------------- | ------------ | ------------------------------------ |
| Badge             | `2494-25480` | ✓ 검증됨 (8색상, 3크기, 2형태)       |
| Blanket           | `157-645`    | ✓ 검증됨                             |
| Breadcrumb        | `2161-41614` | ✓ 검증됨                             |
| Button            | `1-46`       | ✓ 검증됨 (4크기, 9변형, 아이콘버튼)  |
| Button Group      | `244-675`    | ✓ 검증됨                             |
| Checkbox          | `311-5182`   | ✓ 검증됨                             |
| Combo Box         | `3469-42912` | ✓ 검증됨                             |
| Date Picker       | `278-657`    | ✓ 검증됨                             |
| Dropdown Menu     | `331-984`    | ✓ 검증됨                             |
| File              | `1312-26172` | ✓ 검증됨                             |
| Form Label        | `3251-42455` | ✓ 검증됨                             |
| Input             | `1-47`       | ✓ 검증됨 (3크기: lg/default/sm 일치) |
| Option List       | `4500-51936` | ✓ 검증됨                             |
| Pagination        | `2562-3384`  | ✓ 검증됨                             |
| Process Overlay   | `3898-16765` | ✓ 검증됨                             |
| Progress Bar      | `1313-26459` | ✓ 검증됨                             |
| Radio             | `311-6684`   | ✓ 검증됨                             |
| Radio Groups      | `3812-70410` | ✓ 검증됨                             |
| Searchable Select | `4804-2768`  | ✓ 검증됨                             |
| Section Message   | `3426-7407`  | ✓ 검증됨                             |
| Select            | `283-1285`   | ✓ 검증됨 (3크기 일치)                |
| Skeleton          | `1007-7085`  | ✓ 검증됨                             |
| Spinner           | `1121-2788`  | ✓ 검증됨                             |
| Supporting Text   | `383-9602`   | ✓ 검증됨                             |
| Tab               | `2166-47745` | ✓ 검증됨                             |
| Table             | `2166-47745` | Tab과 동일 페이지                    |
| Text Area         | `3310-6495`  | ✓ 검증됨                             |
| Toast             | `417-22435`  | ✓ 검증됨                             |
| Toggle            | `2395-34989` | ✓ 검증됨                             |
| Tooltips          | `2395-34989` | Toggle과 동일 페이지                 |

### Foundation Node IDs

| Foundation   | node-id      | 비고                               |
| ------------ | ------------ | ---------------------------------- |
| Color        | `14-533`     | ✓ 검증됨                           |
| Typography   | `14-534`     | ✓ 검증됨                           |
| Icon         | `255-229`    | ✓ 검증됨 (MUI Icons 카테고리 목록) |
| Radius       | `103-314`    | ✓ 검증됨                           |
| Elevation    | `115-7531`   | ✓ 검증됨                           |
| Spacing      | `137-483`    | ✓ 검증됨                           |
| Service Icon | `2075-43185` | ✓ 검증됨                           |

### Pattern Node IDs

| Pattern            | node-id      | 비고     |
| ------------------ | ------------ | -------- |
| Error Page         | `3712-5869`  | ✓ 검증됨 |
| Filter             | `2460-8475`  | ✓ 검증됨 |
| Footer             | `4267-36863` | ✓ 검증됨 |
| Header Navigations | `461-9094`   | ✓ 검증됨 |
| Modal              | `1284-4170`  | ✓ 검증됨 |
| Section Header     | `2161-41343` | ✓ 검증됨 |
| Side Navigations   | `2129-23177` | ✓ 검증됨 |
| Side Panel         | `2294-25600` | ✓ 검증됨 |

### Figma MCP Usage

```typescript
// Get design context for a component
mcp__figma__get_design_context({
  fileKey: "HyfIZABmOcZVAIqfBAkgPx",
  nodeId: "<node-id>",
  clientLanguages: "typescript",
  clientFrameworks: "react",
});

// Get screenshot
mcp__figma__get_screenshot({
  fileKey: "HyfIZABmOcZVAIqfBAkgPx",
  nodeId: "<node-id>",
  clientLanguages: "typescript",
  clientFrameworks: "react",
});
```

### Figma MCP Rate Limit 가이드

Figma API는 계정 플랜에 따라 rate limit이 적용됩니다.

| 플랜                    | 제한              |
| ----------------------- | ----------------- |
| Free                    | ~30 requests/min  |
| Professional            | ~120 requests/min |
| Organization/Enterprise | 더 높은 한도      |

**Rate Limit 방지 전략:**

```
❌ 피해야 할 방식: 병렬로 여러 요청 동시 호출
✅ 권장 방식: 요청 간 3-5초 간격 유지
```

- 요청 간 **3-5초 간격** 유지 (분당 ~12-20개 요청)
- 병렬 호출 대신 **순차적 호출** 사용
- Rate limit 도달 시 **1-2분 대기** 후 재시도
- 한 번에 많은 컴포넌트 검증 시 **배치 단위로 나눠서** 처리

## Project Structure

```
src/
  components/
    ui/          # shadcn/ui components
  lib/
    utils.ts     # Utility functions (cn helper)
  hooks/         # Custom React hooks
```

## 산출물 규칙

- 컴포넌트 폴더 구조:
  - `Component.tsx`
  - `Component.types.ts`
  - `Component.stories.tsx`
  - `index.ts`
- props 타입은 명시적으로 export 한다.
- className 병합은 `cn()` 유틸리티로 안전하게 처리한다.
- 아이콘 only 버튼 등은 `aria-label` 필수.

## Coding Conventions

- Use TypeScript strict mode
- Use `cn()` utility for className merging
- Follow shadcn/ui component patterns
- Use CSS variables for theming

## 금지사항

- 디자인에 없는 임의 애니메이션/그림자/여백 추가 금지
- 임의의 색상 하드코딩 금지(토큰으로 연결)
- 근거 없는 breakpoint/반응형 추가 금지

## 출력 품질 체크

- 타입 에러 없어야 함
- Storybook에서 variants grid 제공
- 접근성 기본 준수(키보드 포커스, aria)
