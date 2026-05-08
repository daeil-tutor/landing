/** Header — 앱 헤더 (mobile/web 2가지 variant, Figma: 462:3690) */

import Tablist from './Tablist'

export type HeaderVariant = 'mobile' | 'web'

export interface HeaderProps {
  variant?: HeaderVariant
  logoText?: string
  searchIconSrc?: string
  infoIconSrc?: string
  userIconSrc?: string
  tabs?: string[]
  defaultActiveTab?: number
  onTabChange?: (index: number, label: string) => void
  className?: string
}

export default function Header({
  variant = 'mobile',
  logoText = 'Logo 영역',
  searchIconSrc,
  infoIconSrc,
  userIconSrc,
  tabs,
  defaultActiveTab,
  onTabChange,
  className,
}: HeaderProps) {
  const isMobile = variant === 'mobile'

  return (
    <div
      className={className}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: 28,
        paddingBlock: 8,
        backgroundColor: 'var(--text-secondary-1)',
        width: isMobile ? 375 : '100%',
        boxSizing: 'border-box',
      }}
    >
      {/* 좌측: 로고 (+ 웹에서는 탭) */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              fontFamily: 'var(--font-family-roboto)',
              fontSize: 'var(--font-size-body-md)',
              fontWeight: 'var(--font-weight-bold)',
              lineHeight: '28px',
              color: 'var(--text-secondary)',
              whiteSpace: 'nowrap',
            }}
          >
            {logoText}
          </span>
        </div>
        {/* 웹 전용: 탭 리스트 */}
        {!isMobile && (
          <Tablist
            tabs={tabs}
            defaultActiveIndex={defaultActiveTab}
            onTabChange={onTabChange}
          />
        )}
      </div>

      {/* 우측: 아이콘 */}
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {[
          { src: searchIconSrc, alt: '검색',    size: 24, flip: true },
          { src: infoIconSrc,   alt: '고객센터', size: 24, flip: true },
          { src: userIconSrc,   alt: '사용자',   size: 29, flip: false },
        ].map(({ src, alt, size, flip }) =>
          src ? (
            <div
              key={alt}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: 48,
                height: 48,
                flexShrink: 0,
              }}
            >
              {/* Figma에서 검색/고객센터 아이콘은 Y축 반전 저장됨 → scaleY(-1)로 보정 */}
              <img src={src} alt={alt} style={{ width: size, height: size, objectFit: 'contain', ...(flip && { transform: 'scaleY(-1)' }) }} />
            </div>
          ) : (
            <div
              key={alt}
              style={{
                width: 48,
                height: 48,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <div
                style={{
                  width: size,
                  height: size,
                  borderRadius: 'var(--radius-full)',
                  backgroundColor: 'var(--border-default-1)',
                }}
              />
            </div>
          )
        )}
      </div>
    </div>
  )
}
