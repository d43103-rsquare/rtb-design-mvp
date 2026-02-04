# Figma Design System Verification Log

## Overview
- **Figma File**: Modulor Design System (V 0.5.0)
- **File Key**: `HyfIZABmOcZVAIqfBAkgPx`
- **Verification Date**: 2026-01-18
- **Status**: In Progress

---

## Component Verification Status

| Component | Status | Discrepancies | Last Verified |
|-----------|--------|---------------|---------------|
| Badge | ✅ Fixed | Size/Padding updated | 2026-01-18 |
| Button | ✅ Verified | All specs match | 2026-01-18 |
| Input | ✅ Verified | All specs match | 2026-01-18 |
| Checkbox | ⚠️ Discrepancy | Size mismatch (impl larger) | 2026-01-18 |
| Select | ✅ Verified | Height matches (48/40px) | 2026-01-18 |
| Radio | ⚠️ Discrepancy | Large size not in Figma | 2026-01-18 |
| Toggle | ⚠️ Discrepancy | Sizes larger than Figma | 2026-01-18 |
| Progress Bar | ⚠️ Discrepancy | Figma has 1 size (6px), impl has 3 | 2026-01-18 |
| Form Label | ⏳ Pending | - | - |
| Text Area | 🔍 Reviewing | - | 2026-01-18 |
| Table | 🔍 Reviewing | - | 2026-01-18 |
| Tooltip | 🔍 Reviewing | - | 2026-01-18 |
| Tab | 🔍 Reviewing | - | 2026-01-18 |
| Breadcrumb | ⏳ Pending | - | - |
| Pagination | ⏳ Pending | - | - |
| Dropdown Menu | ⏳ Pending | - | - |
| Skeleton | ⏳ Pending | - | - |
| Spinner | 🔍 Reviewing | - | 2026-01-18 |

---

## Detailed Verification Records

### Badge
- **Node ID**: `2494-25480`
- **Status**: ✅ Fixed
- **Verified**: 2026-01-18

#### Figma Specifications
| Size | Horizontal Padding | Vertical Padding | Font Size |
|------|-------------------|------------------|-----------|
| Large | Space-350 (14px) | Space-150 (6px) | 14px |
| Medium | Space-250 (10px) | Space-125 (4px) | 14px |
| Small | Space-200 (8px) | Space-50 (2px) | 12px |

#### Changes Made
```typescript
// Before
lg: "px-3 py-1 text-sm gap-1.5"
default: "px-2.5 py-0.5 text-xs gap-1"
sm: "px-2 py-0.5 text-xs gap-1"

// After
lg: "px-3.5 py-1.5 text-sm gap-1.5"
default: "px-2.5 py-1 text-sm gap-1"
sm: "px-2 py-0.5 text-xs gap-1"
```

---

### Button
- **Node ID**: `2161-41614`
- **Status**: ✅ Verified - All specs match
- **Verified**: 2026-01-18

#### Figma Specifications (Verified)

| Size | Height | Padding (Text) | Padding (Icon Left) | Gap | Icon Size |
|------|--------|----------------|---------------------|-----|-----------|
| Large | 48px | 16px | 12px | 8px | 24px |
| Medium | 38px | 16px | 12px | 6px | 20px |
| Small | 32px | 12px | 8px | 6px | 18px |
| XSmall | 24px | 12px | 8px | 6px | 16px |

#### Current Implementation

| Size | Height | Padding | Gap | Font Size | Border Radius |
|------|--------|---------|-----|-----------|--------------|
| lg (Large) | 48px (h-12) | 16px (px-4) | 8px (gap-2) | base (16px) | var(--radius-md) |
| default (Medium) | 38px (h-[38px]) | 16px (px-4) | 6px (gap-1.5) | sm (14px) | var(--radius-md) |
| sm (Small) | 32px (h-8) | 12px (px-3) | 6px (gap-1.5) | sm (14px) | var(--radius-sm) |
| xs (XSmall) | 24px (h-6) | 12px (px-3) | 6px (gap-1.5) | xs (12px) | var(--radius-sm) |

#### Verification Results
- [x] Height values match ✅
- [x] Padding values match ✅
- [x] Gap/spacing values match ✅
- [x] Icon sizes defined in Figma (24/20/18/16px)

#### Icon Button Variants

| Size | Width | Height | Border Radius |
|------|-------|--------|--------------|
| icon-lg | 48px | 48px | var(--radius-md) |
| icon-md | 38px | 38px | var(--radius-md) |
| icon-sm | 32px | 32px | var(--radius-sm) |
| icon-xs | 24px | 24px | var(--radius-sm) |

#### Variants
- default (Primary/CTA)
- outline (Primary border)
- secondary (Secondary filled)
- secondary-outline
- tertiary (Text only)
- destructive
- destructive-outline
- ghost
- link

---

### Input
- **Node ID**: `1-47`
- **Status**: ✅ Verified
- **Verified**: 2026-01-18

#### Figma Specifications (Verified)

| Size | Height | Padding H | Padding V | Font Size |
|------|--------|-----------|-----------|-----------|
| Large | 48px | 16px | 12px | 16px (base) |
| Medium | 40px | 12px | 8px | 14px (sm) |

#### Current Implementation

| Size | Height | Padding V | Padding H | Font Size |
|------|--------|-----------|-----------|-----------|
| lg (Large) | 48px (h-12) | 12px (py-3) | 16px (px-4) | base (16px) |
| default (Medium) | 40px (h-10) | 8px (py-2) | 12px (px-3) | sm (14px) |

#### Verification Results
- [x] Height values match ✅ (Large: 48px, Medium: 40px)
- [x] Padding values match ✅
- [x] Font sizes match ✅
- [x] Border radius uses var(--radius-md) ✅

#### Properties
- Border Radius: var(--radius-md)
- Border: 1px solid var(--input)
- Placeholder: var(--muted-foreground)

#### Variants
- default: normal border
- error: destructive border

**Note**: Input sizes follow Button pattern - Large (48px) is consistent with Button Large.

---

### Checkbox
- **Node ID**: `311-5182`
- **Status**: ⚠️ Discrepancy Found
- **Verified**: 2026-01-18

#### Figma Specifications

| Size | Width/Height |
|------|-------------|
| Large | 20px |
| Medium | 18px |
| Small | 14px |

#### Current Implementation

| Size | Width/Height | Icon Size |
|------|-------------|-----------|
| lg (Large) | 24px | 16px |
| default (Medium) | 20px | 12px |
| sm (Small) | 16px | 10px |

#### Discrepancy Analysis

| Size | Figma | Implementation | Difference |
|------|-------|----------------|------------|
| Large | 20px | 24px | ⚠️ +4px larger |
| Medium | 18px | 20px | ⚠️ +2px larger |
| Small | 14px | 16px | ⚠️ +2px larger |

#### Properties
- Border Radius: var(--radius-sm)
- Checked Background: var(--primary)
- Invalid Background: var(--destructive)

#### Verification Results
- [ ] Size values match - ⚠️ MISMATCH (Implementation is larger)
- [ ] Icon sizes match - Needs verification
- [ ] Border radius matches
- [ ] Colors match

#### Recommended Changes
```typescript
// Current
lg: "h-6 w-6",      // 24px
default: "h-5 w-5", // 20px
sm: "h-4 w-4",      // 16px

// Should be (per Figma)
lg: "h-5 w-5",      // 20px
default: "h-[18px] w-[18px]", // 18px
sm: "h-3.5 w-3.5",  // 14px
```

---

### Select
- **Node ID**: `283-1285`
- **Status**: ✅ Verified
- **Verified**: 2026-01-18

#### Figma Specifications (Verified)

| Size | Height | Width |
|------|--------|-------|
| Large | 48px | 240px (Fixed) |
| Medium | 40px | Follows Input pattern |

**Note**: Select follows same height scale as Input component.

#### Current Implementation (SelectTrigger)

| Size | Height | Padding H | Font Size |
|------|--------|-----------|-----------|
| lg (Large) | 48px (h-12) | 16px (px-4) | base (16px) |
| default (Medium) | 40px (h-10) | 12px (px-3) | sm (14px) |
| sm (Small) | 32px (h-8) | 12px (px-3) | sm (14px) |

#### Properties
- Border Radius: var(--radius-md)
- Border: 1px solid var(--input)
- Chevron Icon: rotates 180° when open

#### Verification Results
- [x] Large height matches ✅ (48px)
- [x] Medium height matches ✅ (40px, follows Input pattern)
- [x] Follows Input component sizing convention

---

### Radio
- **Node ID**: `311-6684`
- **Status**: ⚠️ Discrepancy Found
- **Verified**: 2026-01-18

#### Figma Specifications

| Size | Component Height | Notes |
|------|-----------------|-------|
| Medium | 24px | SZE=Medium, 65px width with label |
| Small | 24px | SZE=Small, 55px width with label |

**Note**: Figma Radio component only has **Small** and **Medium** sizes. **Large** size does not exist in Figma.

#### Current Implementation

| Size | Width/Height | Indicator Size |
|------|-------------|----------------|
| lg (Large) | 24px | 14px |
| default (Medium) | 20px | 10px |
| sm (Small) | 16px | 8px |

#### Discrepancy Analysis

| Size | Figma | Implementation | Issue |
|------|-------|----------------|-------|
| Large | ❌ Not in Figma | 24px | ⚠️ Extra size in implementation |
| Medium | 24px (component) | 20px | Component height differs from circle size |
| Small | 24px (component) | 16px | Component height differs from circle size |

**Key Finding**: The implementation has 3 sizes (Large, Medium, Small) but Figma only defines 2 sizes (Medium, Small). The Large size should be removed from implementation or confirmed with design team.

#### Properties
- Shape: Circular (rounded-full)
- Selected Color: var(--primary)
- Invalid Color: var(--destructive)

#### Recommended Actions
1. Confirm with design team if Large Radio is needed
2. If not needed, deprecate lg size variant
3. Align Medium/Small circle sizes with Checkbox pattern if applicable

---

### Toggle (Switch)
- **Node ID**: `2395-34989`
- **Status**: ⚠️ Discrepancy Found
- **Verified**: 2026-01-18

#### Figma Specifications

| Size | Track Width | Track Height | Thumb Size |
|------|-------------|--------------|------------|
| Small (sm) | 32px | 18px | 14px |
| Medium (md) | 40px | 22px | 18px |

**Note**: Figma Toggle has only **Small** and **Medium** sizes (same as current implementation).

#### Current Implementation

| Size | Track Width | Track Height | Thumb Size |
|------|-------------|--------------|------------|
| sm (Small) | 36px (w-9) | 20px (h-5) | 16px (h-4 w-4) |
| default (Medium) | 44px (w-11) | 24px (h-6) | 20px (h-5 w-5) |

#### Discrepancy Analysis

| Size | Dimension | Figma | Implementation | Difference |
|------|-----------|-------|----------------|------------|
| Small | Track Width | 32px | 36px | ⚠️ +4px |
| Small | Track Height | 18px | 20px | ⚠️ +2px |
| Small | Thumb | 14px | 16px | ⚠️ +2px |
| Medium | Track Width | 40px | 44px | ⚠️ +4px |
| Medium | Track Height | 22px | 24px | ⚠️ +2px |
| Medium | Thumb | 18px | 20px | ⚠️ +2px |

**Key Finding**: Implementation is consistently larger than Figma specs by +4px width, +2px height, and +2px thumb size across all sizes.

#### Properties
- Shape: Pill (rounded-full)
- Off Background: var(--muted)
- On Background: var(--primary)
- Thumb Color: white

#### Verification Results
- [ ] Size values match - ⚠️ MISMATCH (Implementation is larger)
- [ ] Thumb sizes match - ⚠️ MISMATCH (Implementation is larger)
- [x] Colors match ✅ (fg/toggle/default used)

#### Recommended Changes
```typescript
// Current
default: "h-6 w-11",  // 24px × 44px
sm: "h-5 w-9",        // 20px × 36px

// Thumb current
default: "h-5 w-5",   // 20px
sm: "h-4 w-4",        // 16px

// Should be (per Figma)
default: "h-[22px] w-10",  // 22px × 40px
sm: "h-[18px] w-8",        // 18px × 32px

// Thumb should be
default: "h-[18px] w-[18px]",  // 18px
sm: "h-3.5 w-3.5",             // 14px
```

---

### Textarea
- **Node ID**: `3310-6495`
- **Status**: 🔍 Reviewing
- **Verified**: 2026-01-18

#### Current Implementation

| Size | Min Height | Padding | Font Size |
|------|-----------|---------|-----------|
| lg (Large) | 120px | py-3 px-4 (12px, 16px) | base (16px) |
| default (Medium) | 80px | py-2 px-3 (8px, 12px) | sm (14px) |

#### Properties
- Border Radius: var(--radius-md)
- Border: 1px solid var(--input)
- Resize: vertical
- Placeholder: var(--muted-foreground)

#### Variants
- default: normal border
- error: destructive border

#### Figma Specification (To Be Verified)
- [ ] Min height values match
- [ ] Padding values match
- [ ] Font sizes match
- [ ] Border radius matches

---

### Table
- **Node ID**: `2166-47745`
- **Status**: 🔍 Reviewing
- **Verified**: 2026-01-18

#### Current Implementation

| Size | Header Height | Row Height | Font Size |
|------|--------------|------------|-----------|
| lg (Large) | - | - | base (16px) |
| default (Medium) | h-12 | h-12 | sm (14px) |
| sm (Small) | - | - | xs (12px) |

#### Properties
- TableHeader: bg-muted/50
- TableRow: border-b, hover:bg-muted/50
- TableCell: px-4 py-4 align-middle

#### Figma Specification (To Be Verified)
- [ ] Row height values match
- [ ] Padding values match
- [ ] Font sizes match
- [ ] Header styling matches

---

### Progress Bar
- **Node ID**: `1313-26459`
- **Status**: ⚠️ Discrepancy Found
- **Verified**: 2026-01-18

#### Figma Specifications

| Size | Height | Border Radius |
|------|--------|---------------|
| Default (only) | 6px | Full (pill) |

**Note**: Figma Progress Bar has only **one size (6px)**. The Guidelines section states "Size & Placement (1가지 제공)" meaning only 1 type is provided.

#### Current Implementation

| Size | Height |
|------|--------|
| lg (Large) | 12px (h-3) |
| default (Medium) | 8px (h-2) |
| sm (Small) | 4px (h-1) |

#### Discrepancy Analysis

| Aspect | Figma | Implementation | Issue |
|--------|-------|----------------|-------|
| Sizes | 1 (6px) | 3 (4px, 8px, 12px) | ⚠️ Extra sizes in implementation |
| Height | 6px | N/A (no exact match) | ⚠️ No 6px option exists |

**Key Finding**: Figma defines only a single Progress Bar height of 6px, while implementation offers 3 sizes (4px, 8px, 12px). None match the Figma spec exactly.

#### Properties
- Border Radius: rounded-full (pill shape) ✅
- Background: var(--secondary)
- Indicator: var(--primary)

#### Verification Results
- [ ] Height values match - ⚠️ MISMATCH (Figma: 6px only)
- [x] Border radius matches ✅ (rounded-full)
- [x] Colors match ✅ (primary indicator)

#### Recommended Changes
```typescript
// Option 1: Add Figma-matching size
default: "h-1.5",  // 6px (Figma spec)

// Option 2: Keep existing sizes but add 6px
md: "h-1.5",       // 6px (new, matches Figma)
lg: "h-3",         // 12px (existing)
default: "h-2",    // 8px (existing)
sm: "h-1",         // 4px (existing)
```

---

### Tabs
- **Node ID**: `2166-47745`
- **Status**: 🔍 Reviewing
- **Verified**: 2026-01-18

#### Current Implementation

| Element | Height | Padding | Font Size |
|---------|--------|---------|-----------|
| TabsList | 40px (h-10) | p-1 | - |
| TabsTrigger | - | px-3 py-1.5 | sm (14px) |

#### Properties
- TabsList: bg-muted, rounded-md
- TabsTrigger Active: bg-background, text-foreground, shadow-sm
- TabsTrigger Inactive: text-muted-foreground

#### Figma Specification (To Be Verified)
- [ ] Height values match
- [ ] Padding values match
- [ ] Active/inactive styling matches

---

### Tooltip
- **Node ID**: `2395-34989`
- **Status**: 🔍 Reviewing
- **Verified**: 2026-01-18

#### Current Implementation
- Padding: px-3 py-1.5 (12px, 6px)
- Font Size: xs (12px)
- Background: bg-gray-900 (dark)
- Text Color: text-gray-50 (light)
- Border Radius: rounded-md
- Animation: fade-in-0 zoom-in-95

#### Figma Specification (To Be Verified)
- [ ] Padding values match
- [ ] Font size matches
- [ ] Colors match
- [ ] Border radius matches

---

### Spinner
- **Node ID**: `1121-2788`
- **Status**: 🔍 Reviewing
- **Verified**: 2026-01-18

#### Current Implementation

| Size | Width/Height |
|------|-------------|
| sm (Small) | 16px (h-4 w-4) |
| default (Medium) | 24px (h-6 w-6) |
| lg (Large) | 32px (h-8 w-8) |
| xl (XLarge) | 48px (h-12 w-12) |

#### Properties
- Animation: spin (CSS animation)
- Default Color: var(--primary)
- Shape: Circular with partial arc

#### Figma Specification (To Be Verified)
- [ ] Size values match
- [ ] Animation style matches
- [ ] Color matches

---

## CSS Variables Reference

### Colors
- Primary: `--primary`, `--primary-hover`, `--primary-700`, `--primary-foreground`
- Secondary: `--secondary`, `--secondary-hover`, `--secondary-foreground`
- Destructive: `--destructive`, `--destructive-foreground`
- Neutral: `--foreground`, `--muted-foreground`, `--muted`, `--accent`
- UI: `--border`, `--input`, `--ring`, `--popover`

### Dimensions
- Border Radius: `--radius-md` (8px), `--radius-sm` (4px)

---

## Summary: Size Consistency

### Form Controls

| Component | Small | Medium | Large |
|-----------|-------|--------|-------|
| Button | h-8 (32px), text-sm | h-[38px], text-sm | h-12 (48px), text-base |
| Input | N/A | h-10 (40px), text-sm | h-12 (48px), text-base |
| Select | h-8 (32px), text-sm | h-10 (40px), text-sm | h-12 (48px), text-base |
| Textarea | N/A | min-h-[80px], text-sm | min-h-[120px], text-base |

### Selection Controls

| Component | Small | Medium | Large | Notes |
|-----------|-------|--------|-------|-------|
| Checkbox | 16px (impl) / 14px (Figma) | 20px (impl) / 18px (Figma) | 24px (impl) / 20px (Figma) | ⚠️ Impl larger |
| Radio | 16px | 20px | 24px (not in Figma) | ⚠️ Large N/A in Figma |
| Toggle | 20×36px (impl) / 18×32px (Figma) | 24×44px (impl) / 22×40px (Figma) | N/A | ⚠️ Impl larger |

### Feedback & Display

| Component | Small | Medium | Large | XLarge | Notes |
|-----------|-------|--------|-------|--------|-------|
| Progress | h-1 (4px) | h-2 (8px) | h-3 (12px) | N/A | ⚠️ Figma has only 6px |
| Spinner | h-4 (16px) | h-6 (24px) | h-8 (32px) | h-12 (48px) |

### Navigation & Layout

| Component | Properties |
|-----------|-----------|
| Tabs | TabsList: h-10, TabsTrigger: px-3 py-1.5, text-sm |
| Table | Row: h-12, Cell: px-4 py-4 |
| Tooltip | px-3 py-1.5, text-xs |

---

## Pending Verification Tasks

### High Priority (Form Components)
1. [ ] Verify Button specs against Figma (Node: 2161-41614)
2. [ ] Verify Input specs against Figma (Node: 1-47)
3. [ ] Verify Select specs against Figma (Node: 283-1285)
4. [ ] Verify Textarea specs against Figma (Node: 3310-6495)

### Medium Priority (Selection Controls)
5. [ ] Verify Checkbox specs against Figma (Node: 311-5182)
6. [ ] Verify Radio specs against Figma (Node: 311-6684)
7. [ ] Verify Toggle specs against Figma (Node: 2395-34989)

### Lower Priority (Display Components)
8. [ ] Verify Progress Bar specs against Figma (Node: 1313-26459)
9. [ ] Verify Tabs specs against Figma (Node: 2166-47745)
10. [ ] Verify Table specs against Figma (Node: 2166-47745)
11. [ ] Verify Tooltip specs against Figma (Node: 2395-34989)
12. [ ] Verify Spinner specs against Figma (Node: 1121-2788)

### Not Yet Documented
13. [ ] Document and verify Form Label (Node: 3251-42455)
14. [ ] Document and verify Breadcrumb (Node: 2161-41614)
15. [ ] Document and verify Pagination (Node: 2562-3384)
16. [ ] Document and verify Dropdown Menu (Node: 278-657)
17. [ ] Document and verify Skeleton (Node: 3426-7407)
