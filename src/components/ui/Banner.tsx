/** Banner — 다크 배경 프로모션 배너 (Figma: 462:2978) */

export interface BannerItem {
  src: string
  alt?: string
}

export interface BannerProps {
  /** 배너 첫 번째 줄 제목 */
  title?: string
  /** 배너 두 번째 줄 제목 */
  subtitle?: string
  /** 배너 설명 텍스트 */
  description?: string
  /** 우측 캐릭터 이미지 목록 (권장: 85×85px, 최대 4개) */
  items?: BannerItem[]
  className?: string
}

export default function Banner({
  title = '배너에 텍스트 들어가는데',
  subtitle = '그냥 우리 이미지 쓸게요!',
  description = '피그마 피디아 실습 클래스',
  items = [],
  className,
}: BannerProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'flex-end',
        justifyContent: 'center',
        gap: 10,
        /* 수평 패딩 64px = spacing-2xl × 2 (토큰 없음) */
        padding: `var(--spacing-2xl) calc(var(--spacing-2xl) * 2)`,
        backgroundColor: 'var(--neutral-variant-1)',
        borderRadius: 'var(--radius-lg)',
        overflow: 'hidden',
        width: '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* 텍스트 영역 */}
      <div
        style={{
          flex: '1 0 0',
          display: 'flex',
          flexDirection: 'column',
          gap: 17,
          color: 'var(--text-secondary-1)',
          minWidth: 0,
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-family-pretendard)',
              fontSize: 'var(--font-size-display-xl)',
              fontWeight: 'var(--font-weight-bold)',
              lineHeight: 'var(--line-height-display-xl)',
              whiteSpace: 'nowrap',
            }}
          >
            {title}
          </p>
          <p
            style={{
              margin: 0,
              fontFamily: 'var(--font-family-pretendard)',
              fontSize: 'var(--font-size-display-xl)',
              fontWeight: 'var(--font-weight-bold)',
              lineHeight: 'var(--line-height-display-xl)',
              whiteSpace: 'nowrap',
            }}
          >
            {subtitle}
          </p>
        </div>
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-family-pretendard)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 400,
            lineHeight: '36px',
          }}
        >
          {description}
        </p>
      </div>

      {/* 캐릭터 이미지 목록 */}
      {items.length > 0 && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            height: 85,
            flexShrink: 0,
          }}
        >
          {items.map((item, i) => (
            <div
              key={i}
              style={{ width: 85, height: 85, position: 'relative', flexShrink: 0 }}
            >
              <img
                src={item.src}
                alt={item.alt ?? ''}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
