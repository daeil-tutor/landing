import type { Meta, StoryObj } from '@storybook/react'
import Banner from '../components/ui/Banner'
import { WithCode } from './_CodeBlock'

const CHARS = [
  { src: '/images/showcase/banner-char-1.png', alt: '캐릭터 1' },
  { src: '/images/showcase/banner-char-2.png', alt: '캐릭터 2' },
  { src: '/images/showcase/banner-char-3.png', alt: '캐릭터 3' },
  { src: '/images/showcase/banner-char-4.png', alt: '캐릭터 4' },
]

const meta = {
  title: 'Components/Banner',
  component: Banner,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
  argTypes: {
    title:       { control: 'text' },
    subtitle:    { control: 'text' },
    description: { control: 'text' },
  },
} satisfies Meta<typeof Banner>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    title:       '배너에 텍스트 들어가는데',
    subtitle:    '그냥 우리 이미지 쓸게요!',
    description: '피그마 피디아 실습 클래스',
    items:       CHARS,
  },
  render: (args) => (
    <WithCode code={`<Banner
  title="배너에 텍스트 들어가는데"
  subtitle="그냥 우리 이미지 쓸게요!"
  description="피그마 피디아 실습 클래스"
  items={[
    { src: '/images/showcase/banner-char-1.png', alt: '캐릭터 1' },
    { src: '/images/showcase/banner-char-2.png', alt: '캐릭터 2' },
    { src: '/images/showcase/banner-char-3.png', alt: '캐릭터 3' },
    { src: '/images/showcase/banner-char-4.png', alt: '캐릭터 4' },
  ]}
/>`}>
      <Banner {...args} />
    </WithCode>
  ),
}

export const TextOnly: Story = {
  args: {
    title:       '지금 바로 시작하세요',
    subtitle:    '피그마와 코드를 연결하는 방법',
    description: '세미나 실습 클래스',
    items:       [],
  },
  render: (args) => (
    <WithCode code={`<Banner
  title="지금 바로 시작하세요"
  subtitle="피그마와 코드를 연결하는 방법"
  description="세미나 실습 클래스"
/>`}>
      <Banner {...args} />
    </WithCode>
  ),
}
