/** Tablist — 수평 탭 네비게이션 (Figma: 462:3643) */

import { useState } from 'react'

export interface TablistProps {
  tabs?: string[]
  defaultActiveIndex?: number
  onTabChange?: (index: number, label: string) => void
  className?: string
}

const DEFAULT_TABS = ['게임', '앱', '영화/TV', '도서', '키즈']

export default function Tablist({
  tabs = DEFAULT_TABS,
  defaultActiveIndex = 0,
  onTabChange,
  className,
}: TablistProps) {
  const [activeIndex, setActiveIndex] = useState(defaultActiveIndex)

  function handleClick(index: number) {
    setActiveIndex(index)
    onTabChange?.(index, tabs[index])
  }

  return (
    <div
      className={className}
      role="tablist"
      style={{ display: 'flex', alignItems: 'center' }}
    >
      {tabs.map((label, index) => {
        const isActive = index === activeIndex
        return (
          <button
            key={label}
            role="tab"
            aria-selected={isActive}
            onClick={() => handleClick(index)}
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
              color: isActive ? 'var(--text-secondary-3)' : 'var(--text-secondary)',
              whiteSpace: 'nowrap',
              flexShrink: 0,
            }}
          >
            {label}
            {/* 활성 탭 하단 인디케이터 */}
            {isActive && (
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
      })}
    </div>
  )
}
