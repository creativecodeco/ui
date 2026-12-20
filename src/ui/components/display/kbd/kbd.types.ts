import type { SafeHtmlProps, SizeType } from '@/types';

export interface KbdType extends SafeHtmlProps<HTMLElement, 'children'> {
  /** Keyboard key label or icon content */
  children?: React.ReactNode;
  /** Size variant */
  size?: SizeType;
  /** Custom CSS classes */
  className?: string;
}
