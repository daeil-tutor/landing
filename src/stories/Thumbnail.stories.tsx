import type { Meta, StoryObj } from '@storybook/react'
import Thumbnail from '../components/ui/Thumbnail'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Thumbnail',
  component: Thumbnail,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    variant: { control: 'radio', options: ['1', '2', '3'] },
    size:    { control: { type: 'number', min: 32, max: 120 } },
  },
} satisfies Meta<typeof Thumbnail>

export default meta
type Story = StoryObj<typeof meta>

export const Variant1: Story = {
  args: { src: '/images/showcase/thumbnail-1.png', alt: '버섯', variant: '1' },
  render: (args) => (
    <WithCode code={`<Thumbnail src="/images/showcase/thumbnail-1.png" variant="1" />`}>
      <Thumbnail {...args} />
    </WithCode>
  ),
}

export const Variant2: Story = {
  args: { src: '/images/showcase/thumbnail-2.png', alt: '토마토', variant: '2' },
  render: (args) => (
    <WithCode code={`<Thumbnail src="/images/showcase/thumbnail-2.png" variant="2" />`}>
      <Thumbnail {...args} />
    </WithCode>
  ),
}

export const Variant3: Story = {
  args: { src: '/images/showcase/thumbnail-3.png', alt: '토마토2', variant: '3' },
  render: (args) => (
    <WithCode code={`<Thumbnail src="/images/showcase/thumbnail-3.png" variant="3" />`}>
      <Thumbnail {...args} />
    </WithCode>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <WithCode code={`// variant="1" → --background-secondary 배경
<Thumbnail src="..." variant="1" />

// variant="2" → --accent-primary 배경
<Thumbnail src="..." variant="2" />

// variant="3" → --accent-primary-1 배경
<Thumbnail src="..." variant="3" />`}>
      <div style={{ display: 'flex', gap: 'var(--spacing-xl)', alignItems: 'center' }}>
        {(['1', '2', '3'] as const).map((variant, i) => (
          <div key={variant} style={{ display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center' }}>
            <Thumbnail
              src={`/images/showcase/thumbnail-${i + 1}.png`}
              alt={`thumbnail-${variant}`}
              variant={variant}
            />
            <span style={{ fontFamily: 'var(--font-family-roboto)', fontSize: 11, color: 'var(--text-secondary)' }}>
              variant="{variant}"
            </span>
          </div>
        ))}
      </div>
    </WithCode>
  ),
}
