/** Item — 85×85 캐릭터 아이템 (Figma: 448:2287) */

export interface ItemProps {
  src: string
  alt?: string
  size?: number
  className?: string
}

export default function Item({ src, alt = '', size = 85, className }: ItemProps) {
  return (
    <div
      className={className}
      style={{
        width: size,
        height: size,
        position: 'relative',
        flexShrink: 0,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}
