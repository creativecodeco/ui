import type { ColorType, ErrorType, SizeType } from '@/types';

export interface TextAreaType
  extends
    Omit<
      React.TextareaHTMLAttributes<HTMLTextAreaElement>,
      'dangerouslySetInnerHTML'
    >,
    ErrorType {
  label?: string;
  color?: ColorType;
  size?: SizeType;
  bordered?: boolean;
  ghost?: boolean;
}
