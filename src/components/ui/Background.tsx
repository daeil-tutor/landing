/** Background — 앱 카드 (이미지 + 제목 + 별점, Figma: 462:3043) */

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="currentColor" aria-hidden="true">
      <path d="M6 0.5L7.545 4.13L11.5 4.635L8.75 7.32L9.5 11L6 9.135L2.5 11L3.25 7.32L0.5 4.635L4.455 4.13L6 0.5Z" />
    </svg>
  )
}

export interface BackgroundProps {
  imageSrc?: string
  imageAlt?: string
  title?: string
  rating?: number
  className?: string
}

export default function Background({
  imageSrc,
  imageAlt = '',
  title = '앱 제목',
  rating = 0,
  className,
}: BackgroundProps) {
  return (
    <div
      className={className}
      style={{
        width: 143,
        height: 197,
        position: 'relative',
        borderRadius: 'var(--radius-md)',
        flexShrink: 0,
      }}
    >
      {/* 이미지 슬롯 */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 143,
          height: 143,
          borderRadius: 24,
          overflow: 'hidden',
          backgroundColor: 'var(--border-default)',
          boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        }}
      >
        {imageSrc && (
          <img
            src={imageSrc}
            alt={imageAlt}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
      </div>

      {/* 텍스트 영역 */}
      <div
        style={{
          position: 'absolute',
          top: 156,
          left: 0,
          right: 1,
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
        }}
      >
        <p
          style={{
            margin: 0,
            fontFamily: 'var(--font-family-roboto)',
            fontSize: 'var(--font-size-sm)',
            lineHeight: '20px',
            color: 'var(--text-primary)',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {title}
        </p>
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
