import type { Meta, StoryObj } from '@storybook/react'
import Background from '../components/ui/Background'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Background',
  component: Background,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    title:  { control: 'text' },
    rating: { control: { type: 'number', min: 0, max: 5, step: 0.1 } },
  },
} satisfies Meta<typeof Background>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    imageSrc: '/images/showcase/background-image.png',
    title:    '꿈의 마을 (Township)',
    rating:   3.7,
  },
  render: (args) => (
    <WithCode code={`<Background
  imageSrc="/images/showcase/background-image.png"
  title="꿈의 마을 (Township)"
  rating={3.7}
/>`}>
      <Background {...args} />
    </WithCode>
  ),
}

export const Grid: Story = {
  render: () => (
    <WithCode code={`{apps.map((app) => (
  <Background
    key={app.title}
    imageSrc={app.imageSrc}
    title={app.title}
    rating={app.rating}
  />
))}`}>
      <div style={{ display: 'flex', gap: 'var(--spacing-lg)', flexWrap: 'wrap' }}>
        {[
          { title: '꿈의 마을', rating: 3.7, src: '/images/showcase/background-image.png' },
          { title: '버섯 키우기', rating: 4.2, src: '/images/showcase/gallery-01.png' },
          { title: '픽셀 어드벤처', rating: 3.9, src: '/images/showcase/gallery-03.png' },
          { title: '우주 탐험대', rating: 4.5, src: '/images/showcase/gallery-05.png' },
        ].map(({ title, rating, src }) => (
          <Background key={title} imageSrc={src} title={title} rating={rating} />
        ))}
      </div>
    </WithCode>
  ),
}
