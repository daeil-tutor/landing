/** ImageCard — 143×143 정사각형 이미지 갤러리 아이템 (Figma: 462:3030) */

export interface ImageCardProps {
  src: string
  alt?: string
  size?: number
  className?: string
}

export default function ImageCard({ src, alt = '', size = 143, className }: ImageCardProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        backgroundColor: 'var(--border-default)',
        flexShrink: 0,
        boxShadow: '0 1px 2px 0 rgba(60,64,67,0.3), 0 1px 3px 1px rgba(60,64,67,0.15)',
        position: 'relative',
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />
    </div>
  )
}
