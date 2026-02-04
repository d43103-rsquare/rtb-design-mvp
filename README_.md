# Claude Code + Figma Design System Kit

이 폴더는 Claude Code(또는 다른 LLM 코딩 에이전트)가 **Figma 디자인 시스템을 기반으로**
React 컴포넌트 + Storybook(CSF3) + 토큰(CSS vars)을 **일관되게 생성**하도록 돕는 템플릿/스키마/프롬프트 모음입니다.

## 포함된 것
- `CLAUDE.md`: 프로젝트 전역 규칙(추측 금지, props/variants 규칙, 토큰 연결 규칙)
- `mcp/figma-mcp-workflow.md`: MCP 호출 최소화 워크플로우
- `prompts/`: 단계별 프롬프트(추출 → 생성 → 스토리 → 토큰 → a11y)
- `schemas/`: JSON Schema(컴포넌트 모델, 토큰, 스토리 스펙)
- `templates/`: 코드 스캐폴드 템플릿
- `examples/`: 예시 JSON

## 권장 사용 순서 (MCP + Claude Code)
1. Figma MCP로 `metadata`를 먼저 받아 구조를 파악
2. 대표 Variant 2~3개만 `design_context`로 가져오기
3. `prompts/10_extract_component_model.md`로 **component model(JSON)** 생성
4. 생성된 model을 `prompts/20_generate_react_component.md`에 넣어 컴포넌트 생성
5. `prompts/30_generate_storybook.md`로 스토리 생성
6. 토큰이 필요한 경우 `prompts/40_token_normalize.md`로 tokens 생성/업데이트
7. `prompts/50_a11y_check.md`로 접근성 점검

## 폴더 배치 팁(모듈러/패키지)
모노레포 예시:
```
packages/ui/
  CLAUDE.md (또는 repo 루트)
  src/components/...
  src/tokens/...
```

필요하면 이 킷을 그대로 복사해서 프로젝트 루트에 두고 사용하세요.
