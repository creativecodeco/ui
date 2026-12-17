import cls from 'classnames';

import type { AvatarGroupType } from '@/types';
import { sanitizeMediaUrl } from '@/utils';

const sizeClasses: Record<string, string> = {
  xs: 'w-6 h-6',
  sm: 'w-8 h-8',
  md: 'w-12 h-12',
  lg: 'w-16 h-16',
  xl: 'w-20 h-20'
};

const AvatarGroup = ({
  avatars = [],
  max,
  size = 'md',
  className
}: AvatarGroupType) => {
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
  const sizeClass = Object.hasOwn(sizeClasses, size)
    ? sizeClasses[size]
    : sizeClasses.md;

  return (
    <div
      className={cls('avatar-group -space-x-6 rtl:space-x-reverse', className)}
    >
      {visibleAvatars.map((avatar, index) => {
        const safeSrc = avatar.src ? sanitizeMediaUrl(avatar.src, '') : '';
        return (
          <div key={avatar.id ?? index} className='avatar'>
            <div className={cls('rounded-full', sizeClass)}>
              {safeSrc ? (
                <img src={safeSrc} alt={avatar.alt || `Avatar ${index + 1}`} />
              ) : (
                <div className='bg-neutral text-neutral-content flex items-center justify-center h-full w-full font-bold text-xs uppercase'>
                  {avatar.initials || 'CC'}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {remainingCount > 0 && (
        <div className='avatar avatar-placeholder'>
          <div
            className={cls(
              'bg-neutral text-neutral-content rounded-full flex items-center justify-center font-bold text-xs',
              sizeClass
            )}
          >
            <span>+{remainingCount}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default AvatarGroup;
