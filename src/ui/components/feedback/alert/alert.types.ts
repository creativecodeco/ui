import type { ColorType, SafeHtmlProps } from '@/types';
import type { IconType } from 'react-icons';

export type AlertVariantType = 'soft' | 'outline' | 'dash';

export interface AlertType extends SafeHtmlProps<
  HTMLDivElement,
  'title' | 'children'
> {
  children: React.ReactNode;
  status?: Extract<ColorType, 'info' | 'success' | 'warning' | 'error'>;
  variant?: AlertVariantType;
  vertical?: boolean;
  title?: React.ReactNode;
  icon?: IconType;
  onClose?: () => void;
  className?: string;
}
