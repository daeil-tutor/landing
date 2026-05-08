/** List — 썸네일 + 제목/설명/별점 컴포넌트 (Figma: 448:2632) */

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M6 0.5L7.545 4.13L11.5 4.635L8.75 7.32L9.5 11L6 9.135L2.5 11L3.25 7.32L0.5 4.635L4.455 4.13L6 0.5Z" />
    </svg>
  )
}

export interface ListProps {
  thumbnailSrc?: string
  thumbnailAlt?: string
  title?: string
  category?: string
  tag?: string
  rating?: number
  className?: string
}

export default function List({
  thumbnailSrc,
  thumbnailAlt = '',
  title = '제목',
  category = '카테고리',
  tag = '태그',
  rating = 0,
  className,
}: ListProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        gap: 'var(--spacing-lg)',
        alignItems: 'flex-start',
        width: '100%',
      }}
    >
      {/* 썸네일 */}
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--background-secondary)',
          overflow: 'hidden',
          flexShrink: 0,
          boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        }}
      >
        {thumbnailSrc && (
          <img
            src={thumbnailSrc}
            alt={thumbnailAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>

      {/* 텍스트 영역 */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          flex: '1 0 0',
          justifyContent: 'center',
          minWidth: 0,
        }}
      >
        {/* 제목 */}
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--font-size-base)',
            fontWeight: 400,
            lineHeight: '24px',
            color: 'var(--text-primary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </p>

        {/* 카테고리 · 태그 */}
        <div
          style={{
            display: 'flex',
            gap: 'var(--spacing-sm)',
            alignItems: 'center',
            height: 20,
            overflow: 'hidden',
            color: 'var(--text-secondary)',
            whiteSpace: 'nowrap',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--font-size-sm)',
              lineHeight: '20px',
            }}
          >
            {category}
          </span>
          <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 12, lineHeight: '16px' }}>
            •
          </span>
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--font-size-sm)',
              lineHeight: '20px',
            }}
          >
            {tag}
          </span>
        </div>

        {/* 별점 */}
        <div
          style={{
            display: 'flex',
            gap: 2,
            alignItems: 'center',
            height: 20,
            color: 'var(--text-secondary)',
          }}
        >
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--font-size-sm)',
              lineHeight: '20px',
              whiteSpace: 'nowrap',
            }}
          >
            {rating.toFixed(1)}
          </span>
          <StarIcon />
        </div>
      </div>
    </div>
  )
}
