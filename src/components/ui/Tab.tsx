/** Tab — 단일 탭 아이템 (on/off 상태, Figma: 462:3622/3621) */

export type TabState = 'on' | 'off'

export interface TabProps {
  label?: string
  state?: TabState
  onClick?: () => void
  className?: string
}

export default function Tab({ label = 'Label', state = 'on', onClick, className }: TabProps) {
  const isOn = state === 'on'
  return (
    <button
      role="tab"
      aria-selected={isOn}
      onClick={onClick}
      className={className}
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'flex-start',
        height: 64,
        paddingTop: 24,
        paddingInline: 'var(--spacing-lg)',
        background: 'none',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-family-roboto)',
        fontSize: 'var(--font-size-sm)',
        fontWeight: 'var(--font-weight-medium)',
        lineHeight: '18px',
        color: isOn ? 'var(--text-secondary-3)' : 'var(--text-secondary)',
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      {label}
      {isOn && (
        <span
          aria-hidden="true"
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translateX(-50%)',
            height: 3,
            width: 24,
            borderRadius: 'var(--radius-sm) var(--radius-sm) 0 0',
            backgroundColor: 'var(--text-secondary-3)',
          }}
        />
      )}
    </button>
  )
}
