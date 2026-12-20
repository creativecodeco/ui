import type { ColorType, SafeHtmlProps } from '@/types';

export type TooltipPositionType =
  'top' | 'bottom' | 'left' | 'right' | 'start' | 'center' | 'end';

export interface TooltipType extends SafeHtmlProps<
  HTMLDivElement,
  'children' | 'content' | 'color'
> {
  children: React.ReactNode;
  content: React.ReactNode;
  position?: TooltipPositionType;
  /** Optional alignment modifier along the tooltip axis */
  align?: 'start' | 'center' | 'end';
  color?: ColorType;
  open?: boolean;
  className?: string;
}
