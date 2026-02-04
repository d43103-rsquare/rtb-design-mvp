# 20) Generate React Component

입력:
- component model JSON (schemas/component-model.schema.json)

출력:
- `src/components/<Component>/Component.tsx`
- `src/components/<Component>/Component.types.ts`
- `src/components/<Component>/index.ts`

구현 규칙:
- className 결합 지원
- 토큰은 CSS var로만 참조
- variants는 함수/맵으로 class를 결정(예: `getButtonClasses(model, props)`)
- icon 슬롯은 `ReactNode`로 받고, iconOnly면 `aria-label` 강제
- 디자인에 없는 기능(링크, 로딩 스피너 모양 등)은 TODO

추가:
- Storybook은 다음 프롬프트에서 생성하니 여기서는 만들지 말 것
