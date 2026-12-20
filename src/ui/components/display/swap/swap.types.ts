import type { SafeHtmlProps } from '@/types';

export interface SwapType extends SafeHtmlProps<HTMLLabelElement, 'onChange'> {
  /** Content shown when swap state is ON (checked) */
  onContent: React.ReactNode;
  /** Content shown when swap state is OFF (unchecked) */
  offContent: React.ReactNode;
  /** Optional content shown when swap state is indeterminate */
  indeterminateContent?: React.ReactNode;
  /** Active / checked boolean state */
  active?: boolean;
  /** Activates the HTML indeterminate state to render indeterminateContent */
  indeterminate?: boolean;
  /** Accessible label for the swap checkbox */
  ariaLabel?: string;
  /** Callback fired when toggle changes */
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  /** Transition animation effect (rotate or flip) */
  effect?: 'rotate' | 'flip';
  /** Disabled state */
  disabled?: boolean;
  /** Custom CSS classes */
  className?: string;
}
