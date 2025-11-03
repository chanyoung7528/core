import { usePagination } from '@repo/core';

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  initialPage?: number;
  siblingCount?: number;
  onPageChange?: (page: number) => void;
}

export function Pagination({
  totalItems,
  itemsPerPage,
  initialPage = 1,
  siblingCount = 1,
  onPageChange,
}: PaginationProps) {
  const { currentPage, hasNextPage, hasPrevPage, pages, goToPage, goToNextPage, goToPrevPage } =
    usePagination({
      totalItems,
      itemsPerPage,
      initialPage,
      siblingCount,
    });

  const handlePageClick = (page: number | string) => {
    if (typeof page === 'number') {
      goToPage(page);
      onPageChange?.(page);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2">
      {/* Previous Button */}
      <button
        onClick={() => {
          goToPrevPage();
          onPageChange?.(currentPage - 1);
        }}
        disabled={!hasPrevPage}
        className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Previous page"
      >
        이전
      </button>

      {/* Page Numbers */}
      <div className="flex items-center gap-1">
        {pages.map((page, index) => {
          if (page === '...') {
            return (
              <span key={`dots-${index}`} className="px-3 py-2 text-sm font-medium text-gray-700">
                ...
              </span>
            );
          }

          const isActive = currentPage === page;

          return (
            <button
              key={page}
              onClick={() => handlePageClick(page)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-700 bg-white border border-gray-300 hover:bg-gray-50'
              }`}
              aria-label={`Go to page ${page}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {page}
            </button>
          );
        })}
      </div>

      {/* Next Button */}
      <button
        onClick={() => {
          goToNextPage();
          onPageChange?.(currentPage + 1);
        }}
        disabled={!hasNextPage}
        className="px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        aria-label="Next page"
      >
        다음
      </button>
    </div>
  );
}

