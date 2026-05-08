import type { Meta, StoryObj } from '@storybook/react'

const FONT_SIZES = [
  { name: '--font-size-body-md',   label: 'body-md',    px: '15.6px', usage: 'Typography/body/Bold' },
  { name: '--font-size-sm',        label: 'sm',         px: '14px',   usage: '설명, 보조 텍스트' },
  { name: '--font-size-base',      label: 'base',       px: '16px',   usage: '본문, 기본 텍스트' },
  { name: '--font-size-heading-md', label: 'heading-md', px: '22px',  usage: 'Typography/heading/Medium_22' },
  { name: '--font-size-heading-lg', label: 'heading-lg', px: '24px',  usage: 'Typography/heading/Bold_24' },
  { name: '--font-size-display-xl', label: 'display-xl', px: '32px',  usage: 'Typography/display/Bold_32' },
]

const FONT_WEIGHTS = [
  { name: '--font-weight-medium',   label: 'medium',   value: '500' },
  { name: '--font-weight-semibold', label: 'semibold', value: '600' },
  { name: '--font-weight-bold',     label: 'bold',     value: '700' },
]

const FONT_FAMILIES = [
  { name: '--font-family-pretendard', label: 'Pretendard', usage: '제목, 배너, 한국어 헤딩' },
  { name: '--font-family-roboto',     label: 'Roboto',     usage: '본문, UI 레이블, 탭' },
  { name: '--font-family-sans',       label: 'Inter (sans)', usage: '기본 fallback' },
]

function TypographyShowcase() {
  return (
    <div style={{ padding: 32, backgroundColor: 'var(--background-primary)', minHeight: '100vh' }}>
      {/* Font Families */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Font Families
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          {FONT_FAMILIES.map(({ name, label, usage }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'baseline', gap: 16, borderBottom: '1px solid var(--border-default-1)', paddingBottom: 16 }}>
              <span style={{ fontFamily: `var(${name})`, fontSize: 'var(--font-size-heading-lg)', color: 'var(--text-primary)', minWidth: 240 }}>
                {label} — 가나다 ABC
              </span>
              <div>
                <code style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                  {name}
                </code>
                <span style={{ marginLeft: 8, fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>{usage}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Font Sizes */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Font Sizes
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {FONT_SIZES.map(({ name, px, usage }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16, padding: '8px 0', borderBottom: '1px solid var(--border-default-1)' }}>
              <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: `var(${name})`, color: 'var(--text-primary)', minWidth: 260, lineHeight: 1.4 }}>
                가나다라마바사 Aa Bb
              </span>
              <code style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap' }}>
                {name}
              </code>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{px}</span>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{usage}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Font Weights */}
      <section>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Font Weights
        </h2>
        <div style={{ display: 'flex', gap: 24 }}>
          {FONT_WEIGHTS.map(({ name, label, value }) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-heading-md)', fontWeight: `var(${name})` as React.CSSProperties['fontWeight'], color: 'var(--text-primary)' }}>
                {label}
              </span>
              <code style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                {name}
              </code>
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>weight: {value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const meta = {
  title: 'Tokens/Typography',
  component: TypographyShowcase,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof TypographyShowcase>

export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = {}
