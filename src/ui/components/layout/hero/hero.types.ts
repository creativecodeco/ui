import type { SafeHtmlProps } from '@/types';

export type HeadingTagType = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface HeroType extends SafeHtmlProps<
  HTMLDivElement,
  'title' | 'children'
> {
  /** Hero title element or string */
  title?: React.ReactNode;
  /** Semantic heading level for title (default: 'h1') */
  titleAs?: HeadingTagType;
  /** Hero description paragraph element or string */
  description?: React.ReactNode;
  /** Action buttons element or node */
  actions?: React.ReactNode;
  /** Background image URL or side image node */
  image?: string | React.ReactNode;
  /** Dark translucent background overlay */
  overlay?: boolean;
  /** Custom children elements */
  children?: React.ReactNode;
  /** Custom CSS classes */
  className?: string;
}
