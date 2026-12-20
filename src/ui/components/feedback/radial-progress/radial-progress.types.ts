import type { ColorType, SafeHtmlProps } from '@/types';

export interface RadialProgressType extends SafeHtmlProps<
  HTMLDivElement,
  'color' | 'children'
> {
  /** Progress value between 0 and 100 */
  value: number;
  /** Diameter size (e.g., '5rem', '8rem') */
  size?: string;
  /** Ring thickness (e.g., '0.5rem', '4px') */
  thickness?: string;
  /** Semantic color variant */
  color?: ColorType;
  /** Accessible label for the progressbar */
  ariaLabel?: string;
  /** ID of an element labelling the progressbar */
  ariaLabelledBy?: string;
  /** Custom inner content (defaults to `${value}%`) */
  children?: React.ReactNode;
  /** Custom CSS classes */
  className?: string;
}
