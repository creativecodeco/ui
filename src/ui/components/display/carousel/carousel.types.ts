import type { SafeHtmlProps } from '@/types';

export interface CarouselItemType {
  id?: string | number;
  content?: React.ReactNode;
  src?: string;
  alt?: string;
}

export interface CarouselType extends SafeHtmlProps<
  HTMLDivElement,
  'children'
> {
  /** Carousel items */
  items?: CarouselItemType[];
  /** Custom children elements */
  children?: React.ReactNode;
  /** Snap position mode (start, center, or end) */
  snap?: 'start' | 'center' | 'end';
  /** Vertical scroll orientation */
  vertical?: boolean;
  /** Full width items */
  fullWidth?: boolean;
  /** Show previous/next navigation buttons */
  showControls?: boolean;
  /** Show dot slide indicators */
  showIndicators?: boolean;
  /** Accessible label for the carousel region */
  ariaLabel?: string;
  /** Callback fired when active slide changes via controls, indicators, or keyboard */
  onSlideChange?: (index: number) => void;
  /** Custom CSS classes */
  className?: string;
}
