/** Card — 이미지 + List 정보 카드 컴포넌트 (Figma: 448:2661) */

import type { ReactNode } from 'react'
import List, { type ListProps } from './List'

export interface CardProps extends ListProps {
  imageSrc?: string
  imageAlt?: string
  /** 커스텀 이미지 슬롯 — 제공 시 imageSrc 대신 렌더링 */
  imageSlot?: ReactNode
  className?: string
}

export default function Card({
  imageSrc,
  imageAlt = '',
  imageSlot,
  className,
  ...listProps
}: CardProps) {
  return (
    <div
      className={className}
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--spacing-xl)',
        alignItems: 'flex-start',
        width: '100%',
      }}
    >
      {/* 이미지 슬롯 (234px 고정 높이) */}
      <div
        style={{
          width: '100%',
          height: 234,
          borderRadius: 'var(--radius-md)',
          overflow: 'hidden',
          flexShrink: 0,
          backgroundColor: 'var(--background-secondary)',
        }}
      >
        {imageSlot ?? (
          imageSrc && (
            <img
              src={imageSrc}
              alt={imageAlt}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          )
        )}
      </div>

      {/* 콘텐츠 정보 */}
      <List {...listProps} />
    </div>
  )
}
