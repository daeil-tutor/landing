/** Icon — 아이콘 컴포넌트 (Figma: 462:3153) */

export type IconName = 'search' | 'info' | 'user' | 'star' |
  '01' | '02' | '03' | '04' | '05' | '06' | '07'

const SIZE_MAP: Record<IconName, number> = {
  search: 48,
  info: 48,
  user: 48,
  star: 12,
  '01': 16,
  '02': 16,
  '03': 16,
  '04': 16,
  '05': 16,
  '06': 16,
  '07': 16,
}

export interface IconProps {
  name: IconName
  src: string
  alt?: string
  className?: string
}

export default function Icon({ name, src, alt = '', className }: IconProps) {
  const size = SIZE_MAP[name]
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: size,
        height: size,
        flexShrink: 0,
      }}
    >
      {/* Figma에서 벡터 에셋이 Y축 반전 저장됨 → scaleY(-1)로 보정 */}
      <img
        src={src}
        alt={alt}
        style={{ width: '100%', height: '100%', objectFit: 'contain', transform: 'scaleY(-1)' }}
      />
    </div>
  )
}
