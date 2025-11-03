import type { Meta, StoryObj } from '@storybook/react';

interface WelcomeProps {
  title?: string;
}

const Welcome = ({ title = 'Welcome to Storybook' }: WelcomeProps) => {
  return (
    <div style={{ padding: '3rem', textAlign: 'center' }}>
      <h1 style={{ fontSize: '2rem', marginBottom: '1rem' }}>{title}</h1>
      <p style={{ fontSize: '1.125rem', color: '#666' }}>
        이 Storybook에서 UI 컴포넌트들을 확인할 수 있습니다.
      </p>
      <p style={{ fontSize: '1rem', color: '#999', marginTop: '1rem' }}>
        왼쪽 사이드바에서 컴포넌트를 선택해주세요.
      </p>
    </div>
  );
};

const meta = {
  title: 'Welcome',
  component: Welcome,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Welcome>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: 'Welcome to Storybook',
  },
};
