import type { ColorType, SafeHtmlProps, SizeType } from '@/types';

export interface SpinnerType extends SafeHtmlProps<HTMLOutputElement, 'color'> {
  size?: SizeType;
  color?: ColorType;
  variant?: 'spinner' | 'dots' | 'ring' | 'ball' | 'bars' | 'infinity';
  className?: string;
}
