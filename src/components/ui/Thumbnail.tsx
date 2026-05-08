/** Thumbnail — 64×64 앱 아이콘 썸네일 (3가지 배경, Figma: 448:2280) */

export type ThumbnailVariant = '1' | '2' | '3'

const BG_COLORS: Record<ThumbnailVariant, string> = {
  '1': 'var(--background-secondary)',
  '2': 'var(--accent-primary)',
  '3': 'var(--accent-primary-1)',
}

export interface ThumbnailProps {
  /** 표시할 이미지 URL */
  src?: string
  alt?: string
  /** 배경 색상 변형 */
  variant?: ThumbnailVariant
  size?: number
  className?: string
}

export default function Thumbnail({
  src,
  alt = '',
  variant = '1',
  size = 64,
  className,
}: ThumbnailProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: 'var(--radius-lg)',
        backgroundColor: BG_COLORS[variant],
        overflow: 'hidden',
        flexShrink: 0,
        position: 'relative',
        boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
      }}
    >
      {src && (
        <img
          src={src}
          alt={alt}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      )}
    </div>
  )
}
