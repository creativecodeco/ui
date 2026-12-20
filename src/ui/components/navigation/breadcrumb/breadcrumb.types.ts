import type { IconType } from 'react-icons';

import type { SafeHtmlProps } from '@/types';

export interface BreadcrumbItem {
  label: React.ReactNode;
  href?: string;
  icon?: IconType;
}

export interface BreadcrumbType extends SafeHtmlProps<HTMLElement> {
  items: BreadcrumbItem[];
  className?: string;
}
