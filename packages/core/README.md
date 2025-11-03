# Core Package

코어 유틸리티 함수 라이브러리입니다.

## 빌드

```bash
pnpm build
```

## 개발

```bash
pnpm dev
```

## 사용 방법

```typescript
import { pagination } from '@repo/core';

const { offset, limit } = pagination(1, 10);
// offset: 0, limit: 10
```

## 포함된 함수

- `pagination(page: number, limit: number)`: 페이지네이션 계산
