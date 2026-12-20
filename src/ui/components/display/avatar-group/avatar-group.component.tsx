import { useState } from 'react';
import cls from 'classnames';

import type { AvatarGroupType } from '@/types';
import { getInitials, omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const sizeConfig: Record<
  string,
  { box: string; overlap: string; text: string }
> = {
  xs: { box: 'w-6 h-6', overlap: '-space-x-2', text: 'text-[10px]' },
  sm: { box: 'w-8 h-8', overlap: '-space-x-3', text: 'text-xs' },
  md: { box: 'w-12 h-12', overlap: '-space-x-4', text: 'text-xs' },
  lg: { box: 'w-16 h-16', overlap: '-space-x-5', text: 'text-sm' },
  xl: { box: 'w-20 h-20', overlap: '-space-x-6', text: 'text-base' }
};

const AvatarGroup = ({
  ref,
  avatars = [],
  max,
  size = 'md',
  ariaLabel = 'Avatar group',
  className,
  ...restProps
}: AvatarGroupType) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const safeMax =
    typeof max === 'number' && Number.isFinite(max) && max >= 0
      ? Math.floor(max)
      : undefined;
  const visibleAvatars =
    safeMax !== undefined ? avatars.slice(0, safeMax) : avatars;
  const remainingCount =
    safeMax !== undefined && avatars.length > safeMax
      ? avatars.length - safeMax
      : 0;
  const resolvedSize = Object.hasOwn(sizeConfig, size)
    ? sizeConfig[size]
    : sizeConfig.md;

  return (
    <fieldset
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      aria-label={ariaLabel}
      className={cls(
        'avatar-group rtl:space-x-reverse border-0 p-0 m-0 min-w-0',
        resolvedSize.overlap,
        className
      )}
    >
      {visibleAvatars.map((avatar, index) => {
        const key = String(avatar.id ?? index);
        const safeSrc = avatar.src ? sanitizeMediaUrl(avatar.src, '') : '';
        const showImage = Boolean(safeSrc) && !failedImages[key];
        const fallbackInitials =
          avatar.initials || (avatar.alt ? getInitials(avatar.alt) : 'CC');

        return (
          <div key={avatar.id ?? index} className='avatar'>
            <div className={cls('rounded-full', resolvedSize.box)}>
              {showImage ? (
                <img
                  src={safeSrc}
                  alt={avatar.alt || `Avatar ${index + 1}`}
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [key]: true }))
                  }
                />
              ) : (
                <div
                  className={cls(
                    'bg-neutral text-neutral-content flex items-center justify-center h-full w-full font-bold uppercase',
                    resolvedSize.text
                  )}
                >
                  {fallbackInitials}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {remainingCount > 0 && (
        <div
          className='avatar avatar-placeholder'
          aria-label={`${remainingCount} more`}
        >
          <div
            className={cls(
              'bg-neutral text-neutral-content rounded-full flex items-center justify-center font-bold',
              resolvedSize.box,
              resolvedSize.text
            )}
          >
            <span>+{remainingCount}</span>
          </div>
        </div>
      )}
    </fieldset>
  );
};

export default AvatarGroup;
