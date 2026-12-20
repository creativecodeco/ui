import type { ColorType, SafeHtmlProps, SizeType } from '@/types';

export interface ProgressType extends SafeHtmlProps<
  HTMLProgressElement,
  'color'
> {
  /** Current progress value (if omitted, progress becomes indeterminate) */
  value?: number;
  /** Maximum progress value */
  max?: number;
  /** Color theme variant */
  color?: ColorType;
  /** Size variant */
  size?: SizeType;
  /** Accessible label for the progress bar */
  ariaLabel?: string;
  /** ID of element labelling the progress bar */
  ariaLabelledBy?: string;
  /** Custom CSS classes */
  className?: string;
}
