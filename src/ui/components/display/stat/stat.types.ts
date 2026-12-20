import type { ColorType, SafeHtmlProps } from '@/types';
import type { IconType } from 'react-icons';

export interface StatType extends SafeHtmlProps<
  HTMLDivElement,
  'title' | 'color'
> {
  title?: React.ReactNode;
  value: React.ReactNode;
  description?: React.ReactNode;
  actions?: React.ReactNode;
  icon?: IconType;
  color?: ColorType;
  className?: string;
}
