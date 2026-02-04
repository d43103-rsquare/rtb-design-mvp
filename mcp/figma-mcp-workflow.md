# Figma MCP Workflow (Rate-limit Friendly)

## 목표
MCP 호출 수를 최소화하면서도 정확한 코드 생성에 필요한 컨텍스트를 확보한다.

## 추천 호출 패턴
1) `get_metadata` (가볍게 구조 파악)
- Variant axis(예: size, variant, state)
- 슬롯(leading/trailing icon 등)
- 주요 레이어 이름/계층

2) `get_design_context` (대표 variant만)
- Variant set 전체 1회 (가능하면)
- 대표 variant 2~3개만 추가 호출:
  - default
  - disabled
  - loading (있다면)

3) `get_screenshot` (최후 검증)
- 정렬, 아이콘 baseline, 줄바꿈/ellipsis 등 헷갈릴 때만

## 실전 팁
- 컴포넌트당 MCP 호출 상한 3~5회
- 결과를 JSON으로 저장하여 재사용(`design-context/<Component>.json`)
- 무한 루프/자동 재시도 금지(쿨다운 후 수동 재시도)
