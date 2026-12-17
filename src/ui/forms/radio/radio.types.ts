import type { ColorType, ErrorType, PositionType, SizeType } from '@/types';

export interface RadioItemType {
  id?: string;
  label?: string;
  value?: string | number;
  disabled?: boolean;
  checked?: boolean;
  isChecked?: boolean;
}

export interface RadioType extends RadioItemType, ErrorType {
  id?: string;
  name: string;

  label?: string;
  checked?: boolean;

  position?: PositionType;
  color?: ColorType;

  size?: SizeType;

  disabled?: boolean;

  onChange?: (value: RadioItemType) => void;
  className?: string;
}

export type RadioRef = HTMLInputElement;
