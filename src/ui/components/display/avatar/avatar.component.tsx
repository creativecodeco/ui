import { useMemo } from 'react';
import cls from 'classnames';

import type { AvatarType } from '@/types';
import { getInitials, isValidUrl, sanitizeMediaUrl } from '@/utils';

const Avatar = ({
  isOnline = false,
  ring = false,
  rounded = false,
  size = 'md',
  src,
  withStatus = false,
  className
}: AvatarType) => {
  const safeSrc = useMemo(
    () => (isValidUrl(src) ? sanitizeMediaUrl(src, '') : ''),
    [src]
  );
  const isUri = Boolean(safeSrc);

  const letters = useMemo(() => (isUri ? '' : getInitials(src)), [isUri, src]);

  return (
    <div
      data-testid='avatar'
      className={cls('avatar', className, {
        'avatar-online': withStatus && isOnline,
        'avatar-offline': withStatus && !isOnline,
        'avatar-placeholder': !isUri
      })}
    >
      <div
        data-testid='avatar-content'
        className={cls('text-neutral-content', {
          'bg-neutral': !isUri,
          [`avatar-size-${size}`]: size,
          'rounded-full': rounded,
          rounded: !rounded,
          'avatar-ring': ring
        })}
      >
        {!isUri && <span>{letters}</span>}
        {isUri && <img src={safeSrc} alt='Avatar' />}
      </div>
    </div>
  );
};

export default Avatar;
