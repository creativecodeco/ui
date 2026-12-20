import type { RadioType } from '@/types';

export interface RadioListType extends RadioType {
  options: Omit<RadioType, 'name'>[];
  /** Accessible label for the radio group */
  ariaLabel?: string;
  className?: string;
}
