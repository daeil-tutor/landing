/** /page 경로 — 전체 페이지 레이아웃 (Figma: 452:2896) */

import { useState } from 'react'
import Header from '../components/ui/Header'
import Banner from '../components/ui/Banner'
import Listitem from '../components/ui/Listitem'
import Background from '../components/ui/Background'
import Card from '../components/ui/Card'

const ICONS = {
  search: '/images/showcase/icon-search.svg',
  info:   '/images/showcase/icon-info.svg',
  user:   '/images/showcase/icon-user.svg',
}

const FILTERS = [
  { label: 'Windows', icon: '/images/showcase/icon-windows.svg' },
  { label: 'XR',      icon: '/images/showcase/icon-xr.svg'      },
  { label: 'Laptop',  icon: '/images/showcase/icon-05.svg'       },
  { label: 'Tablet',  icon: '/images/showcase/icon-03.svg'       },
  { label: 'Desktop', icon: '/images/showcase/icon-06.svg'       },
]

const BANNER_ITEMS = [
  { src: '/images/showcase/banner-char-1.png', alt: '대일' },
  { src: '/images/showcase/banner-char-2.png', alt: '피튜' },
  { src: '/images/showcase/banner-char-3.png', alt: '비비' },
  { src: '/images/showcase/banner-char-4.png', alt: '시원' },
]

const TEAM_CARDS = [
  { imageSrc: '/images/showcase/page-bg-1.png', title: '피튜',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-2.png', title: '시원',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-3.png', title: '뜨이',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-4.png', title: '비비',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-5.png', title: '시원',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-6.png', title: '비비',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-7.png', title: '뜨이',  rating: 5.0 },
  { imageSrc: '/images/showcase/page-bg-8.png', title: '피튜',  rating: 5.0 },
]

const CARDS = [
  {
    imageSrc:     '/images/showcase/page-card-1.png',
    thumbnailSrc: '/images/showcase/page-thumb-1.png',
    title:    '버섯',
    category: '버섯!',
    tag:      '입엇!',
    rating:   3.7,
  },
  {
    imageSrc:     '/images/showcase/page-card-2.png',
    thumbnailSrc: '/images/showcase/page-thumb-2.png',
    title:    '토마토오오오오',
    category: '버섯!',
    tag:      '입엇!',
    rating:   3.7,
  },
  {
    imageSrc:     '/images/showcase/page-card-3.png',
    thumbnailSrc: '/images/showcase/page-thumb-3.png',
    title:    '토마토',
    category: '버섯!',
    tag:      '입엇!',
    rating:   3.7,
  },
]

export default function Page() {
  const [activeFilter, setActiveFilter] = useState(0)

  return (
    <div
      style={{
        minHeight: '100vh',
        backgroundColor: 'var(--text-secondary-1)',
        minWidth: 1284,
      }}
    >
      {/* ── 헤더 ── */}
      <Header
        variant="web"
        logoText="Logo 영역"
        searchIconSrc={ICONS.search}
        infoIconSrc={ICONS.info}
        userIconSrc={ICONS.user}
        tabs={['게임', '앱', '영화/TV', '도서', '키즈']}
        defaultActiveTab={0}
      />

      {/* ── 본문 ── */}
      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          /* 상하 패딩 64px = spacing-2xl × 2 */
          paddingBlock: 'calc(var(--spacing-2xl) * 2)',
        }}
      >
        <div
          style={{
            width: 1284,
            display: 'flex',
            flexDirection: 'column',
            /* 섹션 간격 59px — 디자인 고정값 (토큰 없음) */
            gap: 59,
          }}
        >
          {/* ── 섹션 1: 필터 + 배너 ── */}
          <section
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--spacing-xl)',
            }}
          >
            {/* 플랫폼 필터 리스트 */}
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
              {FILTERS.map((f, i) => (
                <Listitem
                  key={f.label}
                  label={f.label}
                  state={i === activeFilter ? 'on' : 'off'}
                  icon={f.icon}
                  onClick={() => setActiveFilter(i)}
                />
              ))}
            </div>

            {/* 배너 */}
            <Banner
              title="배너에 텍스트 들어가는데"
              subtitle="그냥 우리 이미지 쓸게요!"
              description="피그마 피디아 실습 클래스"
              items={BANNER_ITEMS}
            />
          </section>

          {/* ── 섹션 2: Figma pedia 팀 ── */}
          <section
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--spacing-xl)',
              alignItems: 'center',
            }}
          >
            {/* 섹션 헤더 */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 'var(--spacing-sm)',
                width: '100%',
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-family-pretendard)',
                  fontSize: 'var(--font-size-heading-md)',
                  fontWeight: 'var(--font-weight-medium)',
                  lineHeight: 'var(--line-height-heading-md)',
                  color: 'var(--text-primary)',
                }}
              >
                Figma pedia 팀
              </h2>
              <p
                style={{
                  margin: 0,
                  fontFamily: 'var(--font-family-pretendard)',
                  fontSize: 12,
                  lineHeight: '16px',
                  color: 'var(--text-secondary)',
                }}
              >
                피그마 피디아 팀을 소개합니다!
              </p>
            </div>

            {/* 팀원 카드 (8개 — 143×197px, 20px 간격 → 1284px 딱 맞음) */}
            <div
              style={{
                display: 'flex',
                gap: 20,
                alignItems: 'center',
                width: '100%',
              }}
            >
              {TEAM_CARDS.map((card, i) => (
                <Background
                  key={i}
                  imageSrc={card.imageSrc}
                  title={card.title}
                  rating={card.rating}
                />
              ))}
            </div>
          </section>

          {/* ── 섹션 3: 카드 3개 ── */}
          <section>
            <div
              style={{
                display: 'flex',
                gap: 'var(--spacing-lg)',
                alignItems: 'flex-start',
              }}
            >
              {CARDS.map((card, i) => (
                <div key={i} style={{ flex: '1 0 0', minWidth: 0 }}>
                  <Card
                    imageSrc={card.imageSrc}
                    thumbnailSrc={card.thumbnailSrc}
                    title={card.title}
                    category={card.category}
                    tag={card.tag}
                    rating={card.rating}
                  />
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
