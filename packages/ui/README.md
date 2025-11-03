# UI Components

공유 UI 컴포넌트 라이브러리입니다.

## Storybook 실행

```bash
pnpm storybook
```

## Storybook 빌드

```bash
pnpm build-storybook
```

## 컴포넌트 사용하기

```tsx
import { Button, Card } from '@repo/ui';

function MyComponent() {
  return (
    <Card title="제목" description="설명">
      <Button variant="primary">클릭하세요</Button>
    </Card>
  );
}
```

## 사용 가능한 컴포넌트

- **Button**: 다양한 스타일의 버튼 컴포넌트
- **Card**: 카드 컴포넌트

