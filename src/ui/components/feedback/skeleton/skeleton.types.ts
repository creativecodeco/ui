import type { SafeHtmlProps } from '@/types';

export interface SkeletonType extends SafeHtmlProps<
  HTMLDivElement,
  'children'
> {
  variant?: 'text' | 'circular' | 'rectangular';
  width?: string | number;
  height?: string | number;
  children?: React.ReactNode;
  className?: string;
}
