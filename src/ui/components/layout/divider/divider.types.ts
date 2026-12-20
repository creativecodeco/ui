import type { ColorType, SafeHtmlProps } from '@/types';

export interface DividerType extends SafeHtmlProps<
  HTMLDivElement,
  'color' | 'children'
> {
  children?: React.ReactNode;
  vertical?: boolean;
  color?: ColorType;
  position?: 'start' | 'center' | 'end';
  className?: string;
}
