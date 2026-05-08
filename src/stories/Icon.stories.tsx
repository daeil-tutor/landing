import type { Meta, StoryObj } from '@storybook/react'
import Icon from '../components/ui/Icon'
import { WithCode } from './_CodeBlock'

const ICON_CATALOG: { name: Parameters<typeof Icon>[0]['name']; src: string; label: string }[] = [
  { name: '02',     src: '/images/showcase/icon-02.svg',     label: '모바일' },
  { name: '03',     src: '/images/showcase/icon-03.svg',     label: '태블릿' },
  { name: '04',     src: '/images/showcase/icon-04.svg',     label: '데스크탑' },
  { name: '05',     src: '/images/showcase/icon-05.svg',     label: '노트북' },
  { name: '06',     src: '/images/showcase/icon-06.svg',     label: '워치' },
  { name: '07',     src: '/images/showcase/icon-07.svg',     label: '기타' },
  { name: 'search', src: '/images/showcase/icon-search.svg', label: '검색' },
  { name: 'info',   src: '/images/showcase/icon-info.svg',   label: '고객센터' },
  { name: 'user',   src: '/images/showcase/icon-user.svg',   label: '사용자' },
]

const meta = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    name: { control: 'select', options: ICON_CATALOG.map(i => i.name) },
  },
} satisfies Meta<typeof Icon>

export default meta
type Story = StoryObj<typeof meta>

export const Single: Story = {
  args: { name: 'search', src: '/images/showcase/icon-search.svg' },
  render: (args) => (
    <WithCode code={`<Icon name="${args.name}" src="/images/showcase/icon-${args.name}.svg" />`}>
      <div style={{ padding: 16, backgroundColor: 'var(--background-primary)', borderRadius: 'var(--radius-md)' }}>
        <Icon {...args} />
      </div>
    </WithCode>
  ),
}

export const AllIcons: Story = {
  args: { name: 'search', src: '/images/showcase/icon-search.svg' },
  render: () => (
    <WithCode code={`// 16px 소형 아이콘 (02–07)
<Icon name="02" src="/images/showcase/icon-02.svg" />

// 48px 버튼 아이콘 (search, info, user)
<Icon name="search" src="/images/showcase/icon-search.svg" />`}>
      <div style={{
        padding: 24,
        backgroundColor: 'var(--background-primary)',
        borderRadius: 'var(--radius-md)',
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}>
        {/* 소형 아이콘 */}
        <div>
          <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
            소형 아이콘 (16px)
          </p>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
            {ICON_CATALOG.filter(i => ['02','03','04','05','06','07'].includes(i.name)).map(({ name, src, label }) => (
              <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <Icon name={name} src={src} />
                <span style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'var(--font-family-roboto)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
        {/* 대형 아이콘 */}
        <div>
          <p style={{ margin: '0 0 12px', fontFamily: 'var(--font-family-roboto)', fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>
            버튼 아이콘 (48px)
          </p>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            {ICON_CATALOG.filter(i => ['search','info','user'].includes(i.name)).map(({ name, src, label }) => (
              <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                <Icon name={name} src={src} />
                <span style={{ fontSize: 10, color: 'var(--text-secondary)', fontFamily: 'var(--font-family-roboto)' }}>{label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </WithCode>
  ),
}
