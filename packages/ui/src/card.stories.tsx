import type { Meta, StoryObj } from '@storybook/react';
import { Card } from './card';

const meta = {
  title: 'Components/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: '카드 제목',
    description: '카드 설명입니다.',
    children: <p>카드 컨텐츠가 여기에 들어갑니다.</p>,
  },
};

export const WithoutTitle: Story = {
  args: {
    children: <p>제목 없는 카드입니다.</p>,
  },
};

export const WithCustomContent: Story = {
  args: {
    title: '커스텀 컨텐츠',
    children: (
      <div>
        <p className="mb-2">여러 줄의 컨텐츠를</p>
        <p className="mb-2">추가할 수 있습니다.</p>
        <button className="px-4 py-2 bg-blue-500 text-white rounded">버튼</button>
      </div>
    ),
  },
};

