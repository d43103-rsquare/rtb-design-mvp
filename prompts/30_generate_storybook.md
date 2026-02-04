# 30) Generate Storybook (CSF3)

입력:
- component model JSON
- 생성된 컴포넌트 코드 경로

출력:
- `src/components/<Component>/Component.stories.tsx`

요구사항:
1) Default 스토리 1개
2) Variants Grid 스토리:
   - variant 축 조합을 가능한 범위에서 표 형태로 보여주기
3) Sizes 스토리(있는 경우)
4) States 스토리:
   - disabled는 실제 props로
   - hover/pressed가 디자인에만 존재하면 pseudo-state 방식 안내 주석
5) iconOnly 조합이 있으면 `aria-label` 포함

주의:
- 무한 조합(axes가 많음)이면 주요 축 2개까지만 그리드로, 나머지는 controls로 제공
