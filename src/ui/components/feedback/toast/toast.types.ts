import type { ColorType, SafeHtmlProps } from '@/types';

export type ToastPositionType =
  | 'top-start'
  | 'top-center'
  | 'top-end'
  | 'middle-start'
  | 'middle-center'
  | 'middle-end'
  | 'bottom-start'
  | 'bottom-center'
  | 'bottom-end';

export interface ToastType extends SafeHtmlProps<
  HTMLDivElement,
  'children' | 'color'
> {
  children: React.ReactNode;
  position?: ToastPositionType;
  color?: ColorType;
  className?: string;
  /** Callback fired when the toast is dismissed manually or after duration */
  onClose?: () => void;
  /** Auto-dismiss timeout in milliseconds (requires onClose) */
  duration?: number;
  /** Accessible label for the dismiss button */
  closeLabel?: string;
}
