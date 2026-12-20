import type { SafeHtmlProps, SizeType } from '@/types';

export type ModalPositionType = 'top' | 'middle' | 'bottom' | 'start' | 'end';

export interface ModalType extends SafeHtmlProps<
  HTMLDialogElement,
  'title' | 'children'
> {
  isOpen: boolean;
  onClose?: () => void;
  title?: React.ReactNode;
  children: React.ReactNode;
  actions?: React.ReactNode;
  size?: SizeType;
  position?: ModalPositionType;
  closeOnBackdropClick?: boolean;
  closeOnEscape?: boolean;
  className?: string;
}
