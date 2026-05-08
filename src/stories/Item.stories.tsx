import type { Meta, StoryObj } from '@storybook/react'
import Item from '../components/ui/Item'
import { WithCode } from './_CodeBlock'

const ITEMS = [
  { src: '/images/showcase/item-01.png', alt: '대일' },
  { src: '/images/showcase/item-02.png', alt: '피튜' },
  { src: '/images/showcase/item-03.png', alt: '비비' },
  { src: '/images/showcase/item-04.png', alt: '시원' },
]

const meta = {
  title: 'Components/Item',
  component: Item,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: { type: 'number', min: 40, max: 120 } },
  },
} satisfies Meta<typeof Item>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { src: ITEMS[0].src, alt: ITEMS[0].alt },
  render: (args) => (
    <WithCode code={`<Item src="/images/showcase/item-01.png" alt="대일" />`}>
      <Item {...args} />
    </WithCode>
  ),
}

export const AllVariants: Story = {
  args: { src: '/images/showcase/item-01.png' },
  render: () => (
    <WithCode code={`<Item src="/images/showcase/item-01.png" alt="대일" />
<Item src="/images/showcase/item-02.png" alt="피튜" />
<Item src="/images/showcase/item-03.png" alt="비비" />
<Item src="/images/showcase/item-04.png" alt="시원" />`}>
      <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
        {ITEMS.map(({ src, alt }) => (
          <div key={alt} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
            <Item src={src} alt={alt} />
            <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 11, color: 'var(--text-secondary)' }}>{alt}</span>
          </div>
        ))}
      </div>
    </WithCode>
  ),
}
