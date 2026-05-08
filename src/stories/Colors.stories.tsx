import type { Meta, StoryObj } from '@storybook/react'

const PRIMITIVES = [
  { name: '--primitive-black',    label: 'Black' },
  { name: '--primitive-gray-950', label: 'Gray 950' },
  { name: '--primitive-gray-900', label: 'Gray 900' },
  { name: '--primitive-gray-600', label: 'Gray 600' },
  { name: '--primitive-gray-500', label: 'Gray 500' },
  { name: '--primitive-gray-400', label: 'Gray 400' },
  { name: '--primitive-gray-200', label: 'Gray 200' },
  { name: '--primitive-white',    label: 'White' },
  { name: '--primitive-green-50',  label: 'Green 50' },
  { name: '--primitive-green-400', label: 'Green 400' },
  { name: '--primitive-green-500', label: 'Green 500' },
  { name: '--primitive-green-700', label: 'Green 700' },
  { name: '--primitive-blue-200',  label: 'Blue 200' },
  { name: '--primitive-blue-300',  label: 'Blue 300' },
  { name: '--primitive-blue-400',  label: 'Blue 400' },
  { name: '--primitive-blue-600',  label: 'Blue 600' },
  { name: '--primitive-red-600',   label: 'Red 600' },
]

const SEMANTICS: { group: string; tokens: { name: string; label: string }[] }[] = [
  {
    group: 'neutral',
    tokens: [
      { name: '--neutral-variant',   label: 'variant' },
      { name: '--neutral-variant-1', label: 'variant-1' },
      { name: '--neutral-variant-2', label: 'variant-2' },
      { name: '--neutral-variant-3', label: 'variant-3' },
    ],
  },
  {
    group: 'border',
    tokens: [
      { name: '--border-default',   label: 'default' },
      { name: '--border-default-1', label: 'default-1' },
      { name: '--border-default-2', label: 'default-2' },
      { name: '--border-default-3', label: 'default-3' },
    ],
  },
  {
    group: 'background',
    tokens: [
      { name: '--background-primary',   label: 'primary' },
      { name: '--background-secondary', label: 'secondary' },
    ],
  },
  {
    group: 'text',
    tokens: [
      { name: '--text-primary',     label: 'primary' },
      { name: '--text-secondary',   label: 'secondary' },
      { name: '--text-secondary-1', label: 'secondary-1' },
      { name: '--text-secondary-2', label: 'secondary-2' },
      { name: '--text-secondary-3', label: 'secondary-3' },
    ],
  },
  {
    group: 'accent',
    tokens: [
      { name: '--accent-primary',   label: 'primary' },
      { name: '--accent-primary-1', label: 'primary-1' },
    ],
  },
]

function Swatch({ name, label }: { name: string; label: string }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div
        style={{
          width: 80,
          height: 56,
          borderRadius: 'var(--radius-md)',
          backgroundColor: `var(${name})`,
          border: '1px solid var(--border-default-1)',
          boxSizing: 'border-box',
        }}
      />
      <div>
        <p style={{
          margin: 0,
          fontFamily: 'var(--font-family-roboto)',
          fontSize: 11,
          fontWeight: 'var(--font-weight-medium)',
          color: 'var(--text-primary)',
          lineHeight: '16px',
        }}>
          {label}
        </p>
        <p style={{
          margin: 0,
          fontFamily: 'monospace',
          fontSize: 10,
          color: 'var(--text-secondary)',
          lineHeight: '14px',
          wordBreak: 'break-all',
        }}>
          {name}
        </p>
      </div>
    </div>
  )
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      margin: '0 0 16px',
      fontFamily: 'var(--font-family-pretendard)',
      fontSize: 'var(--font-size-heading-md)',
      fontWeight: 'var(--font-weight-semibold)',
      color: 'var(--text-primary)',
      lineHeight: '28px',
    }}>
      {children}
    </h2>
  )
}

function ColorPalette() {
  return (
    <div style={{ padding: 32, backgroundColor: 'var(--background-primary)', minHeight: '100vh' }}>
      {/* Primitives */}
      <section style={{ marginBottom: 48 }}>
        <SectionTitle>Primitive Colors</SectionTitle>
        <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
          원시 색상값. 직접 사용 금지 — Semantic 변수를 통해 참조할 것.
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
          {PRIMITIVES.map((t) => <Swatch key={t.name} {...t} />)}
        </div>
      </section>

      {/* Semantics */}
      <section>
        <SectionTitle>Semantic Colors</SectionTitle>
        <p style={{ margin: '0 0 24px', fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
          컴포넌트에서 사용하는 의미 기반 색상 변수.
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {SEMANTICS.map(({ group, tokens }) => (
            <div key={group}>
              <h3 style={{
                margin: '0 0 12px',
                fontFamily: 'var(--font-family-roboto)',
                fontSize: 'var(--font-size-sm)',
                fontWeight: 'var(--font-weight-medium)',
                color: 'var(--text-secondary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
              }}>
                {group}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16 }}>
                {tokens.map((t) => <Swatch key={t.name} {...t} />)}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const meta = {
  title: 'Tokens/Colors',
  component: ColorPalette,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof ColorPalette>

export default meta
type Story = StoryObj<typeof meta>

export const Palette: Story = {}
