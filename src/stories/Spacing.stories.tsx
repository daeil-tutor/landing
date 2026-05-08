import type { Meta, StoryObj } from '@storybook/react'

const SPACINGS = [
  { name: '--spacing-xs',  label: 'xs',  px: '4px' },
  { name: '--spacing-sm',  label: 'sm',  px: '8px' },
  { name: '--spacing-md',  label: 'md',  px: '12px' },
  { name: '--spacing-lg',  label: 'lg',  px: '16px' },
  { name: '--spacing-xl',  label: 'xl',  px: '24px' },
  { name: '--spacing-2xl', label: '2xl', px: '32px' },
]

const RADII = [
  { name: '--radius-sm',   label: 'sm',   px: '4px' },
  { name: '--radius-md',   label: 'md',   px: '8px' },
  { name: '--radius-lg',   label: 'lg',   px: '12px' },
  { name: '--radius-full', label: 'full', px: '9999px' },
]

const SHADOWS = [
  { name: '--shadow-sm', label: 'sm', value: '0 1px 2px 0 rgb(0 0 0 / 0.05)' },
  { name: '--shadow-md', label: 'md', value: '0 4px 6px -1px rgb(0 0 0 / 0.1)' },
]

function SpacingShowcase() {
  return (
    <div style={{ padding: 32, backgroundColor: 'var(--background-primary)', minHeight: '100vh' }}>
      {/* Spacing */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Spacing Scale
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {SPACINGS.map(({ name, px }) => (
            <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <div style={{ width: `var(${name})`, height: 20, backgroundColor: 'var(--accent-primary)', borderRadius: 2, flexShrink: 0 }} />
              <code style={{ fontFamily: 'monospace', fontSize: 12, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 8px', borderRadius: 'var(--radius-sm)', whiteSpace: 'nowrap' }}>
                {name}
              </code>
              <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>
                {px}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Border Radius */}
      <section style={{ marginBottom: 48 }}>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Border Radius
        </h2>
        <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap', alignItems: 'flex-end' }}>
          {RADII.map(({ name, px }) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
              <div style={{
                width: 64,
                height: 64,
                backgroundColor: 'var(--accent-primary)',
                borderRadius: `var(${name})`,
              }} />
              <code style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                {name}
              </code>
              <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 11, color: 'var(--text-secondary)' }}>{px}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Shadows */}
      <section>
        <h2 style={{ margin: '0 0 16px', fontFamily: 'var(--font-family-pretendard)', fontSize: 'var(--font-size-heading-md)', fontWeight: 'var(--font-weight-semibold)', color: 'var(--text-primary)' }}>
          Shadows
        </h2>
        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {SHADOWS.map(({ name, value }) => (
            <div key={name} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{
                width: 96,
                height: 96,
                backgroundColor: 'var(--text-secondary-1)',
                borderRadius: 'var(--radius-md)',
                boxShadow: `var(${name})`,
              }} />
              <code style={{ fontFamily: 'monospace', fontSize: 11, color: 'var(--accent-primary)', backgroundColor: 'var(--background-secondary)', padding: '2px 6px', borderRadius: 'var(--radius-sm)' }}>
                {name}
              </code>
              <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 10, color: 'var(--text-secondary)', maxWidth: 120, lineHeight: '14px' }}>{value}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const meta = {
  title: 'Tokens/Spacing',
  component: SpacingShowcase,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof SpacingShowcase>

export default meta
type Story = StoryObj<typeof meta>

export const Scale: Story = {}
