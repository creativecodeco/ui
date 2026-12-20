import type { SafeHtmlProps } from '@/types';

export interface AccordionType extends SafeHtmlProps<
  HTMLDivElement,
  'onChange'
> {
  name?: string;
  iconType?: 'arrow' | 'plus';
  join?: boolean;
  multiple?: boolean;
  options: AccordionOption[];
  /** Initially expanded option keys (uncontrolled mode) */
  defaultOpenKeys?: string[];
  /** Currently expanded option keys (controlled mode) */
  openKeys?: string[];
  /** Callback fired when expanded option keys change */
  onChange?: (openKeys: string[]) => void;
  className?: string;
}

export interface AccordionOption {
  key?: string;
  header: React.ReactNode;
  body: React.ReactNode;
  disabled?: boolean;
}
