import type { SafeHtmlProps, SizeType } from '@/types';

export interface CardType extends SafeHtmlProps<
  HTMLDivElement,
  'title' | 'children'
> {
  children?: React.ReactNode;
  title?: React.ReactNode;
  /** Semantic heading level for title (default: 'h2') */
  titleAs?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';
  subtitle?: React.ReactNode;
  image?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  size?: SizeType;
  compact?: boolean;
  bordered?: boolean;
  dash?: boolean;
  side?: boolean;
  imageFull?: boolean;
  glass?: boolean;
  className?: string;
}
