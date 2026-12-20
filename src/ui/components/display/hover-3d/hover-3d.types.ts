import type { SafeHtmlProps } from '@/types';

export interface Hover3DType extends SafeHtmlProps<HTMLDivElement, 'children'> {
  /** Primary card or figure element to tilt in 3D */
  children: React.ReactNode;
  /** Custom CSS classes */
  className?: string;
}
