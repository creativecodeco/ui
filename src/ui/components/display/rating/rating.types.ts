import type { ColorType, SafeHtmlProps, SizeType } from '@/types';

export interface RatingType extends SafeHtmlProps<
  HTMLDivElement,
  'color' | 'defaultValue' | 'onChange'
> {
  /** Current rating value (controlled, 0 to max) */
  value?: number;
  /** Initial rating value for uncontrolled mode */
  defaultValue?: number;
  /** Total number of rating stars/items (default: 5) */
  max?: number;
  /** Callback fired when rating value changes */
  onChange?: (value: number) => void;
  /** Color theme variant */
  color?: ColorType;
  /** Size variant */
  size?: SizeType;
  /** Enable half-item precision */
  half?: boolean;
  /** Mask shape (star, star-2, heart) */
  shape?: 'star' | 'star-2' | 'heart';
  /** Disabled state */
  disabled?: boolean;
  /** Readonly state */
  readonly?: boolean;
  /** Name attribute for the radio group */
  name?: string;
  /** Accessible label for the radio group */
  ariaLabel?: string;
  /** Custom CSS classes */
  className?: string;
}
