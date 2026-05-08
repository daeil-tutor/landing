import type { Meta, StoryObj } from '@storybook/react'
import Card from '../components/ui/Card'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    title:    { control: 'text' },
    category: { control: 'text' },
    tag:      { control: 'text' },
    rating:   { control: { type: 'number', min: 0, max: 5, step: 0.1 } },
  },
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    imageSrc:     '/images/showcase/card-poster.png',
    thumbnailSrc: '/images/showcase/list-thumbnail.png',
    title:        '버섯',
    category:     '버섯!',
    tag:          '입엇!',
    rating:       3.7,
  },
  render: (args) => (
    <WithCode code={`<Card
  imageSrc="/images/showcase/card-poster.png"
  thumbnailSrc="/images/showcase/list-thumbnail.png"
  title="버섯"
  category="버섯!"
  tag="입엇!"
  rating={3.7}
/>`}>
      <div style={{ width: 416 }}>
        <Card {...args} />
      </div>
    </WithCode>
  ),
}

export const WithoutImage: Story = {
  args: {
    thumbnailSrc: '/images/showcase/list-thumbnail.png',
    title:        '이미지 없는 카드',
    category:     '카테고리',
    tag:          '태그',
    rating:       4.0,
  },
  render: (args) => (
    <WithCode code={`<Card
  title="이미지 없는 카드"
  thumbnailSrc="/images/showcase/list-thumbnail.png"
  rating={4.0}
/>`}>
      <div style={{ width: 416 }}>
        <Card {...args} />
      </div>
    </WithCode>
  ),
}

export const CardGrid: Story = {
  render: () => (
    <WithCode code={`<div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 416px)', gap: 16 }}>
  {movies.map((movie) => (
    <Card key={movie.title} {...movie} />
  ))}
</div>`}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 416px)', gap: 'var(--spacing-lg)' }}>
        {[
          { image: 'card-poster.png',   thumb: 'list-thumbnail.png', title: '버섯', cat: '버섯!', tag: '입엇!', rating: 3.7 },
          { image: 'gallery-02.png',    thumb: 'thumbnail-1.png',    title: '픽셀 어드벤처', cat: '액션', tag: 'RPG', rating: 4.2 },
          { image: 'gallery-03.png',    thumb: 'thumbnail-2.png',    title: '토마토 팜', cat: '농장', tag: '캐주얼', rating: 4.8 },
          { image: 'gallery-05.png',    thumb: 'thumbnail-3.png',    title: '우주 탐험', cat: '어드벤처', tag: 'SF', rating: 3.9 },
        ].map(({ image, thumb, title, cat, tag, rating }) => (
          <Card
            key={title}
            imageSrc={`/images/showcase/${image}`}
            thumbnailSrc={`/images/showcase/${thumb}`}
            title={title}
            category={cat}
            tag={tag}
            rating={rating}
          />
        ))}
      </div>
    </WithCode>
  ),
}
