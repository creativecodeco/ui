import type { IconType } from 'react-icons';
import type { ColorType, ErrorType, SizeType } from '@/types';

export interface TextBoxType
  extends
    Omit<
      React.InputHTMLAttributes<HTMLInputElement>,
      'size' | 'dangerouslySetInnerHTML'
    >,
    ErrorType {
  name: string;

  label?: string;

  disabled?: boolean;

  size?: SizeType;
  color?: ColorType;
  ghost?: boolean;

  leftIcon?: IconType;
  rightIcon?: IconType;
  rightButton?: boolean;
}

export type TextBoxRef = HTMLInputElement;
