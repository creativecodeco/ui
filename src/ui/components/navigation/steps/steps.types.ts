import type { ColorType, SafeHtmlProps } from '@/types';

export interface StepItem {
  id?: string;
  title: React.ReactNode;
  color?: ColorType;
  icon?: React.ReactNode;
}

export interface StepsType extends SafeHtmlProps<HTMLOListElement> {
  items: StepItem[];
  activeStep?: number;
  vertical?: boolean;
  className?: string;
}
