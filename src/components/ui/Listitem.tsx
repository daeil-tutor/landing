/** Listitem — 상태 뱃지 (on/off 두 가지 상태, Figma: 448:2157) */

export type ListitemState = 'on' | 'off'

export interface ListitemProps {
  label?: string
  state?: ListitemState
  /** 16×16 아이콘 URL */
  icon?: string
  iconAlt?: string
  className?: string
  onClick?: () => void
}

export default function Listitem({
  label = 'Windows',
  state = 'on',
  icon,
  iconAlt = '',
  className,
  onClick,
}: ListitemProps) {
  const isOn = state === 'on'

  return (
    <div
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') onClick()
            }
          : undefined
      }
      className={className}
      style={{
        display: 'inline-flex',
        gap: 4,
        alignItems: 'center',
        justifyContent: 'center',
        paddingBlock: 7,
        paddingInline: 'var(--spacing-lg)',
        borderRadius: 'var(--radius-full)',
        backgroundColor: isOn ? 'var(--background-primary)' : 'var(--text-secondary-1)',
        border: isOn ? 'none' : '1px solid var(--border-default-1)',
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
      }}
    >
      {icon && (
        /* Figma에서 벡터 아이콘은 Y축 반전 저장됨 → scaleY(-1) 보정 */
        <img
          src={icon}
          alt={iconAlt}
          aria-hidden="true"
          style={{ width: 16, height: 16, flexShrink: 0, transform: 'scaleY(-1)' }}
        />
      )}
      <span
        style={{
          fontFamily: 'var(--font-family-roboto)',
          fontSize: 'var(--font-size-sm)',
          fontWeight: 'var(--font-weight-medium)',
          lineHeight: '18px',
          color: isOn ? 'var(--text-secondary-2)' : 'var(--text-secondary)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  )
}
