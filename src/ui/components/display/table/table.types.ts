import type { SafeHtmlProps, SizeType } from '@/types';

export interface TableColumn<T> {
  key: string;
  header: React.ReactNode;
  render?: (row: T, index: number) => React.ReactNode;
  /** Mark column header as sortable */
  sortable?: boolean;
  /** Custom CSS class applied to header and body cells for this column */
  className?: string;
}

export interface TableType<
  T extends Record<string, unknown> = Record<string, unknown>
> extends SafeHtmlProps<HTMLDivElement> {
  columns: TableColumn<T>[];
  data: T[];
  size?: SizeType;
  zebra?: boolean;
  compact?: boolean;
  hover?: boolean;
  pinRows?: boolean;
  pinCols?: boolean;
  /** Optional visible table caption */
  caption?: React.ReactNode;
  /** Accessible label for the scrollable table region */
  ariaLabel?: string;
  /** Message rendered when data is empty and not loading */
  emptyMessage?: React.ReactNode;
  /** Show skeleton placeholder rows while loading */
  loading?: boolean;
  /** Number of skeleton rows to display when loading (default: 3) */
  loadingRows?: number;
  /** Currently sorted column key */
  sortKey?: string;
  /** Current sort direction */
  sortDirection?: 'asc' | 'desc';
  /** Callback fired when a sortable column header is activated */
  onSort?: (key: string) => void;
  /** Callback fired when a row is clicked or activated via keyboard */
  onRowClick?: (row: T, index: number) => void;
  className?: string;
}
