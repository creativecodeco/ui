import type { SafeHtmlProps, SizeType } from '@/types';

export interface AvatarGroupItemType {
  id?: string | number;
  src?: string;
  alt?: string;
  initials?: string;
}

export interface AvatarGroupType extends SafeHtmlProps<HTMLFieldSetElement> {
  /** Array of avatar item objects */
  avatars?: AvatarGroupItemType[];
  /** Maximum number of visible avatars before showing +N counter badge */
  max?: number;
  /** Size variant for avatars */
  size?: SizeType;
  /** Accessible label for the avatar group */
  ariaLabel?: string;
  /** Custom CSS classes */
  className?: string;
}
