import type { ColorType, SafeHtmlProps } from '@/types';

export interface TimelineItemType {
  id?: string | number;
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  description?: React.ReactNode;
  date?: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  color?: ColorType;
}

export interface TimelineType extends SafeHtmlProps<HTMLUListElement> {
  /** Array of timeline item entries */
  items: TimelineItemType[];
  /** Layout direction (vertical or horizontal) */
  vertical?: boolean;
  /** Compact density layout */
  compact?: boolean;
  /** Snap icon to the start of the timeline item */
  snapIcon?: boolean;
  /** Custom CSS classes */
  className?: string;
}
