import type { Meta, StoryObj } from '@storybook/react'
import List from '../components/ui/List'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/List',
  component: List,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
  argTypes: {
    title:    { control: 'text' },
    category: { control: 'text' },
    tag:      { control: 'text' },
    rating:   { control: { type: 'number', min: 0, max: 5, step: 0.1 } },
  },
} satisfies Meta<typeof List>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    thumbnailSrc: '/images/showcase/list-thumbnail.png',
    title:        '버섯',
    category:     '버섯!',
    tag:          '입엇!',
    rating:       3.7,
  },
  render: (args) => (
    <WithCode code={`<List
  thumbnailSrc="/images/showcase/list-thumbnail.png"
  title="버섯"
  category="버섯!"
  tag="입엇!"
  rating={3.7}
/>`}>
      <div style={{ width: 416 }}>
        <List {...args} />
      </div>
    </WithCode>
  ),
}

export const MultipleItems: Story = {
  render: () => (
    <WithCode code={`{items.map((item) => (
  <List
    key={item.title}
    thumbnailSrc={item.thumbnailSrc}
    title={item.title}
    category={item.category}
    tag={item.tag}
    rating={item.rating}
  />
))}`}>
      <div style={{ width: 416, display: 'flex', flexDirection: 'column', gap: 'var(--spacing-lg)' }}>
        {[
          { thumb: 'list-thumbnail.png', title: '버섯 키우기', category: '시뮬레이션', tag: '전략', rating: 3.7 },
          { thumb: 'thumbnail-1.png',    title: '픽셀 어드벤처', category: '액션',      tag: 'RPG',  rating: 4.2 },
          { thumb: 'thumbnail-2.png',    title: '토마토 팜',     category: '농장',      tag: '캐주얼', rating: 4.8 },
        ].map(({ thumb, title, category, tag, rating }) => (
          <List
            key={title}
            thumbnailSrc={`/images/showcase/${thumb}`}
            title={title}
            category={category}
            tag={tag}
            rating={rating}
          />
        ))}
      </div>
    </WithCode>
  ),
}
