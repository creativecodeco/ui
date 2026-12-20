import { useEffect, useMemo, useState } from 'react';
import cls from 'classnames';

import type { AvatarType } from '@/types';
import {
  getInitials,
  isValidUrl,
  omitUnsafeHtmlProps,
  sanitizeMediaUrl
} from '@/utils';

const isRelativeMediaPath = (value?: string): boolean => {
  if (typeof value !== 'string') {
    return false;
  }

  return /^(\/[^/\\]|\.\.?\/)/.test(value.trim());
};

const Avatar = ({
  ref,
  alt = 'Avatar',
  fallback,
  isOnline = false,
  ring = false,
  rounded = false,
  size = 'md',
  src,
  withStatus = false,
  className,
  ...restProps
}: AvatarType) => {
  const safeSrc = useMemo(
    () =>
      isValidUrl(src) || isRelativeMediaPath(src)
        ? sanitizeMediaUrl(src, '')
        : '',
    [src]
  );
  const [hasImageError, setHasImageError] = useState(false);

  useEffect(() => {
    setHasImageError(false);
  }, [safeSrc]);

  const showImage = Boolean(safeSrc) && !hasImageError;

  const letters = useMemo(() => {
    if (showImage) {
      return '';
    }
    const source = fallback ?? (safeSrc ? alt : src);
    return getInitials(source);
  }, [alt, fallback, safeSrc, showImage, src]);

  return (
    <div
      data-testid='avatar'
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('avatar', className, {
        'avatar-online': withStatus && isOnline,
        'avatar-offline': withStatus && !isOnline,
        'avatar-placeholder': !showImage
      })}
    >
      <div
        data-testid='avatar-content'
        className={cls('text-neutral-content', {
          'bg-neutral': !showImage,
          [`avatar-size-${size}`]: size,
          'rounded-full': rounded,
          rounded: !rounded,
          'avatar-ring': ring
        })}
      >
        {!showImage && <span>{letters}</span>}
        {showImage && (
          <img src={safeSrc} alt={alt} onError={() => setHasImageError(true)} />
        )}
      </div>
      {withStatus ? (
        <span className='sr-only'>{isOnline ? 'Online' : 'Offline'}</span>
      ) : null}
    </div>
  );
};

export default Avatar;
