import type { ColorType, SafeHtmlProps, SizeType } from '@/types';

export interface DockItemType {
  id?: string | number;
  label?: React.ReactNode;
  icon?: React.ReactNode;
  active?: boolean;
  disabled?: boolean;
  color?: ColorType;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
}

export interface DockType extends SafeHtmlProps<HTMLElement> {
  /** Dock items list */
  items: DockItemType[];
  /** Size variant */
  size?: SizeType;
  /** Accessible label for the navigation dock */
  ariaLabel?: string;
  /** Custom CSS classes */
  className?: string;
}
