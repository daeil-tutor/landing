import type { Meta, StoryObj } from '@storybook/react'
import Listitem from '../components/ui/Listitem'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Listitem',
  component: Listitem,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    state: { control: 'radio', options: ['on', 'off'] },
    label: { control: 'text' },
  },
} satisfies Meta<typeof Listitem>

export default meta
type Story = StoryObj<typeof meta>

export const StateOn: Story = {
  args: {
    label: 'Windows',
    state: 'on',
    icon: '/images/showcase/listitem-icon-on.svg',
  },
  render: (args) => (
    <WithCode code={`<Listitem
  label="Windows"
  state="on"
  icon="/images/showcase/listitem-icon-on.svg"
/>`}>
      <Listitem {...args} />
    </WithCode>
  ),
}

export const StateOff: Story = {
  args: {
    label: 'Windows',
    state: 'off',
    icon: '/images/showcase/listitem-icon-off.svg',
  },
  render: (args) => (
    <WithCode code={`<Listitem
  label="Windows"
  state="off"
  icon="/images/showcase/listitem-icon-off.svg"
/>`}>
      <Listitem {...args} />
    </WithCode>
  ),
}

export const AllStates: Story = {
  render: () => (
    <WithCode
      code={`// On — 초록 채움 배경
<Listitem label="Windows" state="on" />

// Off — 흰 배경 + 테두리
<Listitem label="Windows" state="off" />`}
    >
      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', alignItems: 'center' }}>
        <Listitem label="Windows" state="on"  icon="/images/showcase/listitem-icon-on.svg" />
        <Listitem label="Windows" state="off" icon="/images/showcase/listitem-icon-off.svg" />
      </div>
    </WithCode>
  ),
}

export const Labels: Story = {
  render: () => (
    <WithCode code={`<Listitem label="게임" state="on" />
<Listitem label="앱" state="on" />
<Listitem label="영화/TV" state="off" />`}>
      <div style={{ display: 'flex', gap: 'var(--spacing-sm)', flexWrap: 'wrap' }}>
        {['게임', '앱', '영화/TV', '도서', '키즈'].map((label, i) => (
          <Listitem key={label} label={label} state={i < 2 ? 'on' : 'off'} />
        ))}
      </div>
    </WithCode>
  ),
}
