import type { SafeHtmlProps, SizeType } from '@/types';

export interface AvatarType extends SafeHtmlProps<HTMLDivElement> {
  src: string;
  /** Accessible alt text for the avatar image (defaults to 'Avatar') */
  alt?: string;
  /** Fallback text used to compute initials when the image fails to load or src is not a URL */
  fallback?: string;
  size?: SizeType;
  withStatus?: boolean;
  isOnline?: boolean;
  rounded?: boolean;
  ring?: boolean;
  className?: string;
}
