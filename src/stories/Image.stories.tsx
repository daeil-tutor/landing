import type { Meta, StoryObj } from '@storybook/react'
import ImageCard from '../components/ui/ImageCard'
import { WithCode } from './_CodeBlock'

const GALLERY = Array.from({ length: 8 }, (_, i) => ({
  src: `/images/showcase/gallery-0${i + 1}.png`,
  alt: `캐릭터 ${i + 1}`,
}))

const meta = {
  title: 'Components/Image',
  component: ImageCard,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    size: { control: { type: 'number', min: 80, max: 200 } },
  },
} satisfies Meta<typeof ImageCard>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: { src: GALLERY[0].src, alt: GALLERY[0].alt },
  render: (args) => (
    <WithCode code={`<ImageCard src="/images/showcase/gallery-01.png" alt="캐릭터 1" />`}>
      <ImageCard {...args} />
    </WithCode>
  ),
}

export const Gallery: Story = {
  args: { src: '/images/showcase/gallery-01.png' },
  render: () => (
    <WithCode code={`{galleryItems.map((item) => (
  <ImageCard key={item.src} src={item.src} alt={item.alt} />
))}`}>
      <div style={{ display: 'flex', gap: 'var(--spacing-lg)', flexWrap: 'wrap', maxWidth: 1200 }}>
        {GALLERY.map(({ src, alt }) => (
          <ImageCard key={src} src={src} alt={alt} />
        ))}
      </div>
    </WithCode>
  ),
}
