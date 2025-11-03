import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Pagination } from '../src/components/ui/pagination';

const meta: Meta<typeof Pagination> = {
  title: 'Core/Pagination',
  component: Pagination,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    totalItems: {
      control: { type: 'number', min: 1, max: 1000 },
      description: '전체 아이템 수',
    },
    itemsPerPage: {
      control: { type: 'number', min: 1, max: 100 },
      description: '페이지당 아이템 수',
    },
    initialPage: {
      control: { type: 'number', min: 1 },
      description: '초기 페이지',
    },
    siblingCount: {
      control: { type: 'number', min: 0, max: 5 },
      description: '현재 페이지 양옆에 표시할 페이지 수',
    },
  },
};

export default meta;
type Story = StoryObj<typeof Pagination>;

// 기본 페이지네이션
export const Default: Story = {
  args: {
    totalItems: 100,
    itemsPerPage: 10,
    initialPage: 1,
    siblingCount: 1,
  },
};

// 많은 페이지
export const ManyPages: Story = {
  args: {
    totalItems: 500,
    itemsPerPage: 10,
    initialPage: 1,
    siblingCount: 1,
  },
};

// 적은 페이지
export const FewPages: Story = {
  args: {
    totalItems: 30,
    itemsPerPage: 10,
    initialPage: 1,
    siblingCount: 1,
  },
};

// Sibling Count 2
export const WithMoreSiblings: Story = {
  args: {
    totalItems: 200,
    itemsPerPage: 10,
    initialPage: 10,
    siblingCount: 2,
  },
};

// 데이터 목록과 함께 사용하는 예제
export const WithDataList: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 5;
    const totalItems = 50;

    // 샘플 데이터 생성
    const allItems = Array.from({ length: totalItems }, (_, i) => ({
      id: i + 1,
      title: `아이템 ${i + 1}`,
      description: `이것은 아이템 ${i + 1}의 설명입니다.`,
    }));

    // 현재 페이지의 아이템만 추출
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentItems = allItems.slice(startIndex, endIndex);

    return (
      <div className="w-full max-w-2xl space-y-6">
        {/* 데이터 목록 */}
        <div className="space-y-4">
          {currentItems.map((item) => (
            <div key={item.id} className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
              <p className="mt-1 text-sm text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>

        {/* 페이지 정보 */}
        <div className="text-sm text-center text-gray-600">
          전체 {totalItems}개 중 {startIndex + 1}-{Math.min(endIndex, totalItems)}번째 항목
        </div>

        {/* 페이지네이션 */}
        <Pagination
          totalItems={totalItems}
          itemsPerPage={itemsPerPage}
          initialPage={currentPage}
          siblingCount={1}
          onPageChange={setCurrentPage}
        />
      </div>
    );
  },
};

// 테이블과 함께 사용하는 예제
export const WithTable: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 8;
    const totalItems = 100;

    // 샘플 사용자 데이터 생성
    const allUsers = Array.from({ length: totalItems }, (_, i) => ({
      id: i + 1,
      name: `사용자 ${i + 1}`,
      email: `user${i + 1}@example.com`,
      role: ['관리자', '사용자', '게스트'][i % 3],
      status: ['활성', '비활성'][i % 2],
    }));

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentUsers = allUsers.slice(startIndex, endIndex);

    return (
      <div className="w-full max-w-4xl space-y-4">
        {/* 테이블 */}
        <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  ID
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  이름
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  이메일
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  역할
                </th>
                <th className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  상태
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 text-sm text-gray-900 whitespace-nowrap">{user.id}</td>
                  <td className="px-6 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{user.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">{user.role}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex px-2 text-xs font-semibold leading-5 rounded-full ${
                        user.status === '활성'
                          ? 'text-green-800 bg-green-100'
                          : 'text-red-800 bg-red-100'
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* 페이지 정보 및 페이지네이션 */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-700">
            <span className="font-medium">{startIndex + 1}</span> -{' '}
            <span className="font-medium">{Math.min(endIndex, totalItems)}</span> /{' '}
            <span className="font-medium">{totalItems}</span>
          </div>
          <Pagination
            totalItems={totalItems}
            itemsPerPage={itemsPerPage}
            initialPage={currentPage}
            siblingCount={1}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    );
  },
};

// 인터랙티브 예제 - 페이지 변경 로그
export const WithPageChangeLog: Story = {
  render: () => {
    const [currentPage, setCurrentPage] = useState(1);
    const [pageHistory, setPageHistory] = useState<number[]>([1]);

    const handlePageChange = (page: number) => {
      setCurrentPage(page);
      setPageHistory((prev) => [...prev, page]);
    };

    return (
      <div className="space-y-6">
        <Pagination
          totalItems={100}
          itemsPerPage={10}
          initialPage={currentPage}
          siblingCount={1}
          onPageChange={handlePageChange}
        />

        <div className="p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">페이지 변경 히스토리:</h4>
          <div className="flex gap-2 flex-wrap">
            {pageHistory.map((page, index) => (
              <span key={index} className="px-2 py-1 text-sm bg-white border rounded">
                {page}
              </span>
            ))}
          </div>
        </div>
      </div>
    );
  },
};

