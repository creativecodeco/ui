import type { SafeHtmlProps } from '@/types';

export interface NavbarType extends SafeHtmlProps<HTMLElement> {
  brand?: React.ReactNode;
  startContent?: React.ReactNode;
  centerContent?: React.ReactNode;
  endContent?: React.ReactNode;
  /** Accessible label for the navigation landmark */
  ariaLabel?: string;
  className?: string;
}
