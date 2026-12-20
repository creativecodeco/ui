import type { SizeType } from '@/types';

export interface FilterOptionType {
  /** Option value */
  value: string;
  /** Option button label */
  label: string;
}

export interface FilterType {
  /** Radio group name */
  name: string;
  /** Array of filter options */
  options: FilterOptionType[];
  /** Currently selected filter value (controlled) */
  value?: string;
  /** Initial selected filter value (uncontrolled) */
  defaultValue?: string;
  /** Callback fired when selection changes or resets */
  onChange?: (value: string) => void;
  /** Accessible label for the filter radio group */
  ariaLabel?: string;
  /** Accessible label for the reset button */
  resetLabel?: string;
  /** Button size variant */
  size?: SizeType;
  /** Disables all filter options */
  disabled?: boolean;
  /** Custom CSS classes */
  className?: string;
}
