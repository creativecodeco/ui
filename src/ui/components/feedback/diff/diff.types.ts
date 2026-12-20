import type { SafeHtmlProps } from '@/types';

export interface DiffType extends SafeHtmlProps<HTMLDivElement> {
  /** First element/image to compare (before) */
  item1: React.ReactNode;
  /** Second element/image to compare (after) */
  item2: React.ReactNode;
  /** Aspect ratio string (e.g., '16/9') */
  aspectRatio?: string;
  /** Accessible label describing the comparison */
  ariaLabel?: string;
  /** Custom CSS classes */
  className?: string;
}
