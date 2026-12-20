import type { SafeHtmlProps, SizeType } from '@/types';
import type { IconType } from 'react-icons';

export interface TabItem {
  id: string;
  label: React.ReactNode;
  content?: React.ReactNode;
  disabled?: boolean;
  icon?: IconType;
}

export interface TabsType extends SafeHtmlProps<HTMLDivElement, 'onChange'> {
  items: TabItem[];
  activeId?: string;
  onChange?: (id: string) => void;
  variant?: 'bordered' | 'lifted' | 'boxed' | 'border' | 'lift' | 'box';
  position?: 'top' | 'bottom';
  size?: SizeType;
  className?: string;
}
