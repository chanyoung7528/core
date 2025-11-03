import { useState, useMemo } from 'react';
import { generatePaginationPages } from '../utils/pagination';

interface UsePaginationProps {
  totalItems: number;
  itemsPerPage: number;
  initialPage?: number;
  siblingCount?: number;
}

export interface PaginationInfo {
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  hasNextPage: boolean;
  hasPrevPage: boolean;
  pages: (number | string)[];
  isFirstPage: boolean;
  isLastPage: boolean;
}

interface UsePaginationReturn extends PaginationInfo {
  goToPage: (page: number) => void;
  goToNextPage: () => void;
  goToPrevPage: () => void;
  goToFirstPage: () => void;
  goToLastPage: () => void;
}

export const usePagination = ({
  totalItems,
  itemsPerPage,
  initialPage = 1,
  siblingCount = 1,
}: UsePaginationProps): UsePaginationReturn => {
  const [currentPage, setCurrentPage] = useState(initialPage);

  const paginationInfo = useMemo(() => {
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = Math.min(startIndex + itemsPerPage - 1, totalItems - 1);

    const hasNextPage = currentPage < totalPages;
    const hasPrevPage = currentPage > 1;
    const isFirstPage = currentPage === 1;
    const isLastPage = currentPage === totalPages;

    // 새로운 페이지 범위 로직 사용
    const pages = generatePaginationPages({
      totalCount: totalItems,
      pageSize: itemsPerPage,
      siblingCount,
      page: currentPage - 1, // 0-based index로 변환
    });

    return {
      currentPage,
      totalPages,
      startIndex,
      endIndex,
      hasNextPage,
      hasPrevPage,
      isFirstPage,
      isLastPage,
      pages,
    };
  }, [currentPage, totalItems, itemsPerPage, siblingCount]);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= paginationInfo.totalPages) {
      setCurrentPage(page);
    }
  };

  const goToNextPage = () => {
    if (paginationInfo.hasNextPage) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const goToPrevPage = () => {
    if (paginationInfo.hasPrevPage) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const goToFirstPage = () => {
    setCurrentPage(1);
  };

  const goToLastPage = () => {
    setCurrentPage(paginationInfo.totalPages);
  };

  return {
    ...paginationInfo,
    goToPage,
    goToNextPage,
    goToPrevPage,
    goToFirstPage,
    goToLastPage,
  };
};

export default usePagination;
