import type { ColorType, ErrorType, PositionType, SizeType } from '@/types';

export interface CheckboxItemType {
  id?: string;
  label?: string;
  checked?: boolean;
  isChecked?: boolean;
  value: string | number;
}

export interface CheckboxType extends CheckboxItemType, ErrorType {
  id?: string;
  name: string;

  label?: string;
  checked?: boolean;

  position?: PositionType;
  color?: ColorType;

  size?: SizeType;

  disabled?: boolean;

  onChange?: (value: CheckboxItemType) => void;
  className?: string;
}

export type CheckboxRef = HTMLInputElement;
