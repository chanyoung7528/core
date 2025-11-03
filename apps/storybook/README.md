# Storybook

UI 컴포넌트 문서화를 위한 Storybook 앱입니다.

## Storybook 실행

```bash
pnpm dev
# 또는
pnpm storybook
```

→ http://localhost:6006 에서 확인

## Storybook 빌드

```bash
pnpm build
# 또는
pnpm build-storybook
```

## 스토리 작성

UI 컴포넌트의 스토리는 `packages/ui/src/` 디렉토리에 `.stories.tsx` 파일로 작성합니다.

예시:
```tsx
// packages/ui/src/button.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { Button } from './button';

const meta = {
  title: 'Components/Button',
  component: Button,
  tags: ['autodocs'],
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    children: 'Button',
    variant: 'primary',
  },
};
```

