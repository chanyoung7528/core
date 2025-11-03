import type { Meta, StoryObj } from '@storybook/react';

const Welcome = () => {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-4xl font-bold mb-4 text-gray-900">Core 패키지 Storybook</h1>
      <p className="text-lg text-gray-600 mb-8">
        @repo/core 패키지의 컴포넌트와 훅을 시각화하고 테스트하는 공간입니다.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">📦 포함된 내용</h2>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <div>
                <strong>usePagination</strong> - 페이지네이션 로직을 제공하는 React 훅
              </div>
            </li>
            <li className="flex items-start">
              <span className="mr-2">•</span>
              <div>
                <strong>generatePaginationPages</strong> - 페이지 번호 배열을 생성하는 유틸리티 함수
              </div>
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">🚀 시작하기</h2>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700 mb-2">왼쪽 사이드바에서 컴포넌트를 선택하여 시작하세요:</p>
            <ul className="space-y-1 text-gray-600 ml-4">
              <li>→ <strong>Core/Pagination</strong> - 페이지네이션 예제</li>
            </ul>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">💡 사용 예시</h2>
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
            <pre className="text-sm">
              <code>{`import { usePagination } from '@repo/core';

function MyComponent() {
  const {
    currentPage,
    totalPages,
    pages,
    goToPage,
    goToNextPage,
    goToPrevPage,
  } = usePagination({
    totalItems: 100,
    itemsPerPage: 10,
    initialPage: 1,
    siblingCount: 1,
  });

  return (
    <div>
      {/* 페이지네이션 UI */}
    </div>
  );
}`}</code>
            </pre>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">🎨 테마</h2>
          <p className="text-gray-700">
            Tailwind CSS v4를 사용하여 스타일링되어 있으며, 커스터마이징이 가능합니다.
          </p>
        </section>
      </div>
    </div>
  );
};

const meta: Meta<typeof Welcome> = {
  title: 'Introduction/Welcome',
  component: Welcome,
  parameters: {
    layout: 'fullscreen',
  },
};

export default meta;
type Story = StoryObj<typeof Welcome>;

export const WelcomePage: Story = {};

