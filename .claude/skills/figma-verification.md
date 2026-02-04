# Figma 디자인 검증 Skill

> Chrome 브라우저 자동화를 활용한 Figma 디자인 시스템 검증 방법

## 언제 사용하나요?

- Figma 디자인 시스템의 토큰 값을 추출할 때
- 컴포넌트 스타일을 Figma와 비교 검증할 때
- Figma MCP API rate limit에 도달했을 때

## 사전 조건

- Chrome 브라우저 + Claude in Chrome 확장 프로그램
- Figma 계정 로그인 상태
- Figma File Key: `HyfIZABmOcZVAIqfBAkgPx`

---

## 브라우저 자동화 도구

### 1. 탭 컨텍스트 확인 (필수 - 항상 먼저 실행)

```
mcp__claude-in-chrome__tabs_context_mcp
- createIfEmpty: true
```

### 2. 페이지 이동

```
mcp__claude-in-chrome__navigate
- url: "https://www.figma.com/design/HyfIZABmOcZVAIqfBAkgPx?node-id={NODE_ID}"
- tabId: {탭ID}
```

### 3. 스크린샷

```
mcp__claude-in-chrome__computer
- action: "screenshot"
- tabId: {탭ID}
```

### 4. 클릭

```
mcp__claude-in-chrome__computer
- action: "left_click" 또는 "double_click"
- coordinate: [x, y]
- tabId: {탭ID}
```

### 5. 스크롤

```
mcp__claude-in-chrome__computer
- action: "scroll"
- coordinate: [x, y]
- scroll_direction: "up" | "down"
- scroll_amount: 1-10
- tabId: {탭ID}
```

### 6. 대기

```
mcp__claude-in-chrome__computer
- action: "wait"
- duration: 2-5 (초)
- tabId: {탭ID}
```

---

## 검증 워크플로우

### Foundation 토큰 검증

```
1. tabs_context_mcp로 탭 확인
2. navigate로 Foundation 페이지 이동
3. wait로 2-3초 대기
4. screenshot으로 캡처
5. 이미지에서 토큰 값 읽기
6. 프로젝트 CSS(src/index.css)와 비교
```

### 컴포넌트 검증

```
1. navigate로 컴포넌트 페이지 이동
2. screenshot으로 현재 상태 확인
3. 사이드바에서 컴포넌트 클릭 (scroll + left_click)
4. double_click으로 내부 요소 선택
5. 오른쪽 패널에서 속성 확인
6. 프로젝트 코드와 비교
```

---

## Node ID 참조표

### Foundation

| 항목 | Node ID |
|------|---------|
| Color | `14-533` |
| Typography | `14-534` |
| Radius | `255-229` |
| Elevation | `103-314` |
| Spacing | `137-483` |

### Components

| 컴포넌트 | Node ID |
|----------|---------|
| Badge | `2494-25480` |
| Button | `2161-41614` |
| Checkbox | `311-5182` |
| Input | `1-47` |
| Progress | `1313-26459` |
| Radio | `311-6684` |
| Select | `283-1285` |
| Tab | `2166-47745` |
| Table | `2166-47745` |
| Textarea | `3310-6495` |
| Toast | `3310-6495` |
| Toggle | `2395-34989` |
| Tooltip | `2395-34989` |

---

## 검증 체크리스트

### CSS 변수 확인

```typescript
// ✅ 올바른 예시
"bg-[var(--primary)]"
"border-[var(--border)]"
"rounded-[var(--radius-md)]"

// ❌ 잘못된 예시
"bg-purple-500"
"border-gray-200"
```

### Figma 스펙 매칭

| 속성 | Figma | 코드 |
|------|-------|------|
| 높이 | Frame Height | `h-{value}` |
| 패딩 | Auto Layout Padding | `px-{value}` |
| Radius | Corner Radius | `rounded-[var(--radius-{size})]` |
| 색상 | Fill | `bg-[var(--color-{name})]` |

---

## 팁

1. **스크린샷 먼저**: 작업 전 항상 현재 상태 확인
2. **대기 시간**: Figma 페이지 로딩에 2-3초 필요
3. **사이드바 활용**: 직접 클릭보다 사이드바에서 레이어 선택이 더 정확
4. **더블 클릭**: 중첩된 요소 선택 시 반복 사용

## 관련 문서

- `FIGMA_DESIGN_SYSTEM_VERIFICATION.md`: 검증 결과 및 잔여 업무
- `CLAUDE.md`: Figma 디자인 시스템 정보