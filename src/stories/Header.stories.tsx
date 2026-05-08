import type { Meta, StoryObj } from '@storybook/react'
import Header from '../components/ui/Header'
import { WithCode } from './_CodeBlock'

const meta = {
  title: 'Components/Header',
  component: Header,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    variant: { control: 'radio', options: ['mobile', 'web'] },
    logoText: { control: 'text' },
  },
} satisfies Meta<typeof Header>

export default meta
type Story = StoryObj<typeof meta>

const ICONS = {
  search: '/images/showcase/icon-search.svg',
  info:   '/images/showcase/icon-info.svg',
  user:   '/images/showcase/icon-user.svg',
}

export const Mobile: Story = {
  args: {
    variant: 'mobile',
    logoText: 'Logo 영역',
    searchIconSrc: ICONS.search,
    infoIconSrc: ICONS.info,
    userIconSrc: ICONS.user,
  },
  render: (args) => (
    <WithCode code={`<Header
  variant="mobile"
  logoText="Logo 영역"
  searchIconSrc="/images/showcase/icon-search.svg"
  infoIconSrc="/images/showcase/icon-info.svg"
  userIconSrc="/images/showcase/icon-user.svg"
/>`}>
      <Header {...args} />
    </WithCode>
  ),
}

export const Web: Story = {
  args: {
    variant: 'web',
    logoText: 'Logo 영역',
    searchIconSrc: ICONS.search,
    infoIconSrc: ICONS.info,
    userIconSrc: ICONS.user,
    tabs: ['게임', '앱', '영화/TV', '도서', '키즈'],
    defaultActiveTab: 0,
  },
  render: (args) => (
    <WithCode code={`<Header
  variant="web"
  tabs={['게임', '앱', '영화/TV', '도서', '키즈']}
  defaultActiveTab={0}
/>`}>
      <Header {...args} />
    </WithCode>
  ),
}

export const BothVariants: Story = {
  render: () => (
    <div>
      <div style={{ marginBottom: 2 }}>
        <Header variant="mobile" logoText="Logo 영역" searchIconSrc={ICONS.search} infoIconSrc={ICONS.info} userIconSrc={ICONS.user} />
      </div>
      <Header variant="web" logoText="Logo 영역" searchIconSrc={ICONS.search} infoIconSrc={ICONS.info} userIconSrc={ICONS.user} tabs={['게임', '앱', '영화/TV', '도서', '키즈']} />
    </div>
  ),
}
