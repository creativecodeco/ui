import type { SafeHtmlProps } from '@/types';

export interface JoinType extends SafeHtmlProps<HTMLDivElement, 'children'> {
  /** Elements to join together (buttons, inputs, select) */
  children: React.ReactNode;
  /** Vertical orientation layout */
  vertical?: boolean;
  /** Custom CSS classes */
  className?: string;
}
