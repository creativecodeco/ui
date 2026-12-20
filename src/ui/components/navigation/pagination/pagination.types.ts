import type { SafeHtmlProps, SizeType } from '@/types';

export interface PaginationType extends SafeHtmlProps<HTMLElement> {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  size?: SizeType;
  className?: string;
}
