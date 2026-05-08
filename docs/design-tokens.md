# 디자인 토큰 매핑 테이블

> Figma 변수명 ↔ CSS custom property 매핑.
> Claude Code가 Figma 디자인 구현 시 이 문서를 참조합니다.
> 토큰 추가/변경 시 이 문서도 업데이트하세요.

**출처 Figma 파일:** `NY8jwcHn0UWN864pc8fBgj` (세미나)  
**마지막 동기화:** 2026-05-06

## 네이밍 규칙

Figma `/` → CSS `-` 변환. 예: `background/primary` → `--background-primary`

---

## 색상 — Primitive (원시값, 직접 사용 금지)

| CSS Property | 값 | 설명 |
|---|---|---|
| `--primitive-black` | `#000000` | 완전 검정 |
| `--primitive-gray-950` | `#181818` | 거의 검정 |
| `--primitive-gray-900` | `#202124` | 진한 회색 |
| `--primitive-gray-600` | `#5f6368` | 중간 회색 |
| `--primitive-gray-500` | `#696969` | 중간 회색 |
| `--primitive-gray-400` | `#989898` | 연한 중간 회색 |
| `--primitive-gray-200` | `#dadce0` | 연한 회색 |
| `--primitive-white` | `#ffffff` | 흰색 |
| `--primitive-green-50` | `#e6f3ef` | 아주 연한 그린 |
| `--primitive-green-400` | `#6c9464` | 차분한 그린 |
| `--primitive-green-500` | `#01875f` | 중간 그린 |
| `--primitive-green-700` | `#056449` | 진한 그린 |
| `--primitive-blue-200` | `#c1d4de` | 연한 블루-그레이 |
| `--primitive-blue-300` | `#68b0c3` | 소프트 블루 |
| `--primitive-blue-400` | `#638cb4` | 중간 블루 |
| `--primitive-blue-600` | `#0179ca` | 강한 블루 |
| `--primitive-red-600` | `#c71c56` | 다크 핑크-레드 |

---

## 색상 — Semantic (Figma 변수 → CSS)

### neutral (중립)

| Figma 변수명 | CSS Property | Primitive 참조 | 값 |
|---|---|---|---|
| `neutral/variant` | `--neutral-variant` | `--primitive-gray-400` | `#989898` |
| `neutral/variant-1` | `--neutral-variant-1` | `--primitive-gray-950` | `#181818` |
| `neutral/variant-2` | `--neutral-variant-2` | `--primitive-black` | `#000000` |
| `neutral/variant-3` | `--neutral-variant-3` | `--primitive-gray-500` | `#696969` |

### border (테두리)

| Figma 변수명 | CSS Property | Primitive 참조 | 값 |
|---|---|---|---|
| `border/default` | `--border-default` | `--primitive-blue-400` | `#638cb4` |
| `border/default-1` | `--border-default-1` | `--primitive-gray-200` | `#dadce0` |
| `border/default-2` | `--border-default-2` | `--primitive-blue-600` | `#0179ca` |
| `border/default-3` | `--border-default-3` | `--primitive-red-600` | `#c71c56` |

### background (배경)

| Figma 변수명 | CSS Property | Primitive 참조 | 값 |
|---|---|---|---|
| `background/primary` | `--background-primary` | `--primitive-green-50` | `#e6f3ef` |
| `background/secondary` | `--background-secondary` | `--primitive-blue-200` | `#c1d4de` |

### text (텍스트)

| Figma 변수명 | CSS Property | Primitive 참조 | 값 |
|---|---|---|---|
| `text/primary` | `--text-primary` | `--primitive-gray-900` | `#202124` |
| `text/secondary` | `--text-secondary` | `--primitive-gray-600` | `#5f6368` |
| `text/secondary-1` | `--text-secondary-1` | `--primitive-white` | `#ffffff` |
| `text/secondary-2` | `--text-secondary-2` | `--primitive-green-700` | `#056449` |
| `text/secondary-3` | `--text-secondary-3` | `--primitive-green-500` | `#01875f` |

### accent (강조)

| Figma 변수명 | CSS Property | Primitive 참조 | 값 |
|---|---|---|---|
| `accent/primary` | `--accent-primary` | `--primitive-green-400` | `#6c9464` |
| `accent/primary-1` | `--accent-primary-1` | `--primitive-blue-300` | `#68b0c3` |

---

## 스페이싱

| Figma 변수명 | CSS Property | 값 |
|---|---|---|
| `spacing/xs` | `--spacing-xs` | `4px` |
| `spacing/sm` | `--spacing-sm` | `8px` |
| `spacing/md` | `--spacing-md` | `12px` |
| `spacing/lg` | `--spacing-lg` | `16px` |
| `spacing/xl` | `--spacing-xl` | `24px` |
| `spacing/2xl` | `--spacing-2xl` | `32px` |

---

## 타이포그래피 (Figma Typography 변수 기반)

| Figma 변수명 | CSS Properties | 패밀리 | 크기 | 굵기 | 줄높이 |
|---|---|---|---|---|---|
| `Typography/heading/Medium_22` | `--font-size-heading-md` / `--line-height-heading-md` | Pretendard | 22px | 500 | 28px |
| `Typography/heading/Bold_24` | `--font-size-heading-lg` / `--line-height-heading-lg` | Pretendard | 24px | 700 | 1.4 |
| `Typography/body/Bold_15.6` | `--font-size-body-md` / `--line-height-body-md` | Roboto | 15.6px | 700 | 28px |
| `Typography/display/Bold_32` | `--font-size-display-xl` / `--line-height-display-xl` | Pretendard | 32px | 700 | 1.4 |

**폰트 패밀리 변수:**
- `--font-family-pretendard` → `'Pretendard', sans-serif`
- `--font-family-roboto` → `'Roboto', sans-serif`

---

## Claude용 사용 규칙

1. Figma MCP가 hex 색상 반환 → 이 테이블에서 찾아서 `var(--semantic-*)` 사용 (primitive 직접 참조 금지)
2. Figma가 스페이싱 숫자 반환 → `var(--spacing-*)` 매핑
3. Figma가 폰트 크기 반환 → `var(--font-size-*)` 매핑
4. 테이블에 없는 값 → 새 변수 만들지 말고 `/* ⚠️ 누락된 토큰 */` 플래그
