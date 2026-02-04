# 10) Extract Component Model (JSON)

입력:
- Figma `metadata` 결과
- Figma `design_context` 결과 (대표 variant 2~3개)

출력:
- `component model` JSON (schemas/component-model.schema.json 준수)

요구사항:
1) componentName, description
2) props:
   - variant 축을 props로: union 타입으로 values 명시
   - boolean flags(fullWidth 등) 명시
   - slots(leadingIcon/trailingIcon 등) 명시
3) tokensUsed:
   - colors/typography/spacing/radius/shadow 등, 가능한 경우 변수명 그대로
4) layoutRules:
   - flex/grid, gap, padding, minHeight 등
5) constraints:
   - 금지 조합, 필수 조합(예: iconOnly => ariaLabelRequired)

주의:
- 없는 값은 만들지 말고 TODO로 남겨.
- props 이름은 React 관례(camelCase)로.
- variant 값은 가능한 Figma 명칭을 보존하되, 코드 친화적으로 변환해.
