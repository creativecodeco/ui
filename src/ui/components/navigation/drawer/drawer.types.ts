import type { SafeHtmlProps } from '@/types';

export interface DrawerType extends SafeHtmlProps<
  HTMLDivElement,
  'title' | 'children'
> {
  isOpen: boolean;
  onClose: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  side?: 'left' | 'right';
  className?: string;
}
