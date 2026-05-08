import type { Meta, StoryObj } from '@storybook/react'
import Tablist from '../components/ui/Tablist'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Tablist',
  component: Tablist,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    defaultActiveIndex: { control: { type: 'number', min: 0, max: 4 } },
  },
} satisfies Meta<typeof Tablist>

export default meta
type Story = StoryObj<typeof meta>

const DEFAULT_TABS = ['게임', '앱', '영화/TV', '도서', '키즈']

export const Default: Story = {
  args: { tabs: DEFAULT_TABS, defaultActiveIndex: 0 },
  render: (args) => (
    <WithCode code={`<Tablist
  tabs={['게임', '앱', '영화/TV', '도서', '키즈']}
  defaultActiveIndex={0}
  onTabChange={(index, label) => console.log(index, label)}
/>`}>
      <div style={{ backgroundColor: 'var(--text-secondary-1)', borderBottom: '1px solid var(--border-default-1)' }}>
        <Tablist {...args} />
      </div>
    </WithCode>
  ),
}

export const SecondTabActive: Story = {
  args: { tabs: DEFAULT_TABS, defaultActiveIndex: 2 },
  render: (args) => (
    <WithCode code={`<Tablist defaultActiveIndex={2} />`}>
      <div style={{ backgroundColor: 'var(--text-secondary-1)', borderBottom: '1px solid var(--border-default-1)' }}>
        <Tablist {...args} />
      </div>
    </WithCode>
  ),
}

export const CustomTabs: Story = {
  args: { tabs: ['홈', '추천', '카테고리', '내 앱'], defaultActiveIndex: 1 },
  render: (args) => (
    <WithCode code={`<Tablist
  tabs={['홈', '추천', '카테고리', '내 앱']}
  defaultActiveIndex={1}
/>`}>
      <div style={{ backgroundColor: 'var(--text-secondary-1)', borderBottom: '1px solid var(--border-default-1)' }}>
        <Tablist {...args} />
      </div>
    </WithCode>
  ),
}
