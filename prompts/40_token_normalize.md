# 40) Normalize Design Tokens

입력:
- Figma 토큰/Variables/Styles 컨텍스트
- (가능하면) token 네이밍 규칙

출력:
- tokens JSON (schemas/design-tokens.schema.json)
- CSS vars 파일(`src/tokens/tokens.css`) 또는 TS theme(`src/tokens/tokens.ts`)

규칙:
- 색상/타이포/스페이싱/라디우스/쉐도우 분리
- 이름은 `--ds-<category>-<name>` 형태 권장
- 단위:
  - spacing: rem
  - radius: px 또는 rem (프로젝트 룰 따름)
  - font-size: rem

주의:
- 값이 불명확하면 TODO
