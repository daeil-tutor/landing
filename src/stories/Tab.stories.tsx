import type { Meta, StoryObj } from '@storybook/react'
import Tab from '../components/ui/Tab'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Tab',
  component: Tab,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    state: { control: 'radio', options: ['on', 'off'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Tab>

export default meta
type Story = StoryObj<typeof meta>

export const On: Story = {
  args: { label: '게임', state: 'on' },
  render: (args) => (
    <WithCode code={`<Tab label="${args.label}" state="on" />`}>
      <div style={{ backgroundColor: 'var(--text-secondary-1)', padding: '0 8px' }}>
        <Tab {...args} />
      </div>
    </WithCode>
  ),
}

export const Off: Story = {
  args: { label: '게임', state: 'off' },
  render: (args) => (
    <WithCode code={`<Tab label="${args.label}" state="off" />`}>
      <div style={{ backgroundColor: 'var(--text-secondary-1)', padding: '0 8px' }}>
        <Tab {...args} />
      </div>
    </WithCode>
  ),
}

export const AllStates: Story = {
  render: () => (
    <WithCode
      code={`// On 상태
<Tab label="게임" state="on" />

// Off 상태
<Tab label="앱" state="off" />`}
    >
      <div style={{
        display: 'flex',
        backgroundColor: 'var(--text-secondary-1)',
        padding: '0 8px',
        borderBottom: '1px solid var(--border-default-1)',
      }}>
        {(['게임', '앱', '영화/TV', '도서', '키즈'] as const).map((label, i) => (
          <Tab key={label} label={label} state={i === 0 ? 'on' : 'off'} />
        ))}
      </div>
    </WithCode>
  ),
}
