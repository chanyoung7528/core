# Core Monorepo

Turborepo + Next.js 15 + Storybook으로 구성된 모노레포입니다.

## 프로젝트 구조

```
.
├── apps
│   ├── web                 # Next.js 15 애플리케이션
│   └── storybook          # Storybook (UI 문서화)
├── packages
│   ├── ui                  # 공유 UI 컴포넌트
│   ├── typescript-config   # 공유 TypeScript 설정
│   └── eslint-config       # 공유 ESLint 설정
├── turbo.json              # Turborepo 설정
└── pnpm-workspace.yaml     # PNPM 워크스페이스 설정
```

## 기술 스택

- **빌드 시스템**: Turborepo
- **패키지 매니저**: PNPM
- **프레임워크**: Next.js 15 (App Router)
- **UI**: React 19
- **스타일링**: Tailwind CSS
- **컴포넌트 문서화**: Storybook 8
- **언어**: TypeScript

## 시작하기

### 필수 요구사항

- Node.js 18 이상
- PNPM 9 이상

### 설치

```bash
pnpm install
```

### 개발 서버 실행

```bash
# 모든 앱 개발 서버 실행 (Next.js + Storybook)
pnpm dev

# Next.js 앱만 실행
cd apps/web
pnpm dev

# Storybook만 실행
cd apps/storybook
pnpm dev
```

### 빌드

```bash
# 모든 앱 빌드
pnpm build

# Next.js 앱만 빌드
cd apps/web
pnpm build

# Storybook만 빌드
cd apps/storybook
pnpm build
```

## 주요 명령어

```bash
# 개발 서버 실행
pnpm dev

# 프로덕션 빌드
pnpm build

# 린트 검사
pnpm lint

# 코드 포맷팅
pnpm format

# Storybook 실행
pnpm storybook

# Storybook 빌드
pnpm build-storybook
```

## 패키지 설명

### apps/web

- Next.js 15 애플리케이션
- App Router 사용
- React 19
- Tailwind CSS
- TypeScript

### apps/storybook

- Storybook 8로 UI 컴포넌트 문서화
- `packages/ui`의 스토리들을 자동으로 불러옴
- Tailwind CSS
- TypeScript

### packages/ui

- 공유 UI 컴포넌트 라이브러리
- 각 컴포넌트의 스토리는 `.stories.tsx` 파일로 작성
- Tailwind CSS 스타일
- TypeScript

### packages/typescript-config

- 공유 TypeScript 설정
- base.json: 기본 설정
- nextjs.json: Next.js용 설정
- react-library.json: React 라이브러리용 설정

### packages/eslint-config

- 공유 ESLint 설정
- library.js: 라이브러리용 설정
- next.js: Next.js용 설정

## 새로운 컴포넌트 추가하기

1. `packages/ui/src/`에 컴포넌트 파일 생성
2. 같은 위치에 `.stories.tsx` 파일 생성
3. Storybook에서 자동으로 인식됨

예시:
```tsx
// packages/ui/src/my-component.tsx
export const MyComponent = () => {
  return <div>My Component</div>;
};

// packages/ui/src/my-component.stories.tsx
import type { Meta, StoryObj } from '@storybook/react';
import { MyComponent } from './my-component';

const meta = {
  title: 'Components/MyComponent',
  component: MyComponent,
} satisfies Meta<typeof MyComponent>;

export default meta;
```

## 배포

### Next.js 앱 배포 (Vercel)

```bash
cd apps/web
vercel
```

### Storybook 배포

```bash
cd apps/storybook
pnpm build
# storybook-static 폴더를 원하는 호스팅 서비스에 배포
```

## 라이선스

MIT
