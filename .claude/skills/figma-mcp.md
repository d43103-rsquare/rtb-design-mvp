# Figma MCP 작업 가이드

## 개요

이 스킬은 Figma MCP 도구를 사용하여 디자인 시스템 검증, 컴포넌트 분석, 코드-디자인 일치 확인 작업을 수행할 때 사용합니다.

## 프로젝트 정보

- **Figma File Key**: `HyfIZABmOcZVAIqfBAkgPx`
- **디자인 시스템**: Modulor (V 0.5.0)
- **Node ID 참조**: `CLAUDE.md` 파일의 Component/Foundation/Pattern Node IDs 테이블

## 사용 가능한 MCP 도구

### 1. get_screenshot
컴포넌트의 스크린샷을 가져옵니다.

```typescript
mcp__figma__get_screenshot({
  fileKey: "HyfIZABmOcZVAIqfBAkgPx",
  nodeId: "<node-id>",  // 예: "1-46", "311-5182"
  clientLanguages: "typescript",
  clientFrameworks: "react"
})
```

**용도**: 컴포넌트 시각적 확인, 디자인 스펙 파악

### 2. get_design_context
컴포넌트의 상세 디자인 컨텍스트(CSS, 구조)를 가져옵니다.

```typescript
mcp__figma__get_design_context({
  fileKey: "HyfIZABmOcZVAIqfBAkgPx",
  nodeId: "<node-id>",
  clientLanguages: "typescript",
  clientFrameworks: "react"
})
```

**용도**: CSS 속성 추출, 코드 구현 시 참조

### 3. get_metadata
컴포넌트의 메타데이터(노드 구조, 자식 요소)를 가져옵니다.

```typescript
mcp__figma__get_metadata({
  fileKey: "HyfIZABmOcZVAIqfBAkgPx",
  nodeId: "<node-id>",
  clientLanguages: "typescript",
  clientFrameworks: "react"
})
```

**용도**: 페이지 구조 파악, 하위 컴포넌트 node-id 찾기

## Rate Limit 관리 (중요!)

### 제한 사항

| 플랜 | 제한 |
|-----|------|
| Free | ~30 requests/min |
| Professional | ~120 requests/min |

### 필수 규칙

1. **순차적 호출**: 병렬 호출 금지, 한 번에 1-2개씩만 호출
2. **호출 간격**: 최소 3-5초 간격 유지
3. **배치 처리**: 많은 컴포넌트 검증 시 5개 단위로 나눠서 처리
4. **대기 시간**: Rate limit 도달 시 1-2분 대기 후 재시도

### 호출 패턴

```
❌ 금지: 4개 이상 병렬 호출
mcp__figma__get_screenshot(...) // 동시에 4개 호출 → Rate Limit!

✅ 권장: 순차적 호출
mcp__figma__get_screenshot(...) // 1개 호출
// 3-5초 대기
mcp__figma__get_screenshot(...) // 다음 호출
```

## 작업 워크플로우

### 1. 컴포넌트 검증 워크플로우

```
1. CLAUDE.md에서 node-id 확인
2. get_screenshot으로 시각적 확인 (1개씩)
3. 3-5초 대기
4. get_design_context로 CSS 스펙 추출
5. 코드 파일과 비교
6. 불일치 사항 기록
```

### 2. Node ID 찾기 워크플로우

사용자가 Figma URL을 제공하면:

```
URL: https://figma.com/design/HyfIZABmOcZVAIqfBAkgPx/...?node-id=XXX-YYY

추출: node-id = "XXX:YYY" 또는 "XXX-YYY"
```

### 3. 디자인-코드 비교 체크리스트

| 검증 항목 | Figma | 코드 |
|----------|-------|------|
| 크기 변형 (size) | lg, default, sm | variants.size |
| 상태 (state) | default, hover, active, disabled | CSS pseudo-classes |
| 색상 | Figma 색상값 | CSS 변수 |
| 간격 | padding, margin | Tailwind classes |
| 반경 | border-radius | --radius-* 변수 |
| 그림자 | box-shadow | --shadow-* 변수 |

## 에러 처리

### Rate Limit 에러

```
MCP error -32002: You've hit your rate limit
```

**대응**:
1. 1-2분 대기
2. 호출 간격을 5초로 늘려서 재시도
3. 사용자에게 Figma URL 직접 요청 (node-id 추출용)

### Invalid Node ID 에러

```
The node ID provided was invalid
```

**대응**:
1. node-id 형식 확인 (XXX-YYY 또는 XXX:YYY)
2. CLAUDE.md의 node-id 테이블 참조
3. 사용자에게 Figma URL 요청

## 결과 문서화

### CLAUDE.md 업데이트 형식

```markdown
| Component | node-id | 비고 |
|-----------|---------|------|
| Button | `1-46` | ✓ 검증됨 (4크기, 9변형) |
| Input | `1-47` | ⚠️ Small 크기 누락 |
```

### 검증 상태 표시

- `✓ 검증됨` - Figma와 코드 일치
- `⚠️` - 부분 불일치 (상세 내용 기록)
- `❌` - 미구현 또는 큰 불일치

## 참고 파일 위치

| 파일 | 경로 |
|-----|------|
| 디자인 토큰 | `src/index.css` |
| UI 컴포넌트 | `src/components/ui/*.tsx` |
| 스토리북 | `src/stories/**/*.stories.tsx` |
| 프로젝트 설정 | `CLAUDE.md` |
