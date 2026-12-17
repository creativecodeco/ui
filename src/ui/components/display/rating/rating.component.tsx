import { useId } from 'react';
import cls from 'classnames';

import type { RatingType } from '@/types';

const MAX_RATING_ITEMS = 20;

const Rating = ({
  value = 0,
  max = 5,
  onChange,
  color = 'primary',
  size = 'md',
  half = false,
  shape = 'star-2',
  disabled = false,
  readonly = false,
  name,
  className
}: RatingType) => {
  const generatedId = useId();
  const groupName = name ?? `rating-group-${generatedId}`;
  const safeMax = Number.isFinite(max)
    ? Math.min(Math.max(Math.floor(max), 0), MAX_RATING_ITEMS)
    : 5;
  const itemsCount = half ? safeMax * 2 : safeMax;
  const isLocked = Boolean(disabled || readonly);

  return (
    <div
      role='radiogroup'
      aria-label='Rating'
      className={cls(
        'rating',
        {
          'rating-half': half,
          [`rating-${size}`]: Boolean(size)
        },
        className
      )}
    >
      {/* Hidden input to reset rating to 0 */}
      <input
        type='radio'
        name={groupName}
        aria-label='Reset rating'
        className='rating-hidden'
        checked={value === 0}
        disabled={isLocked}
        onChange={() => !isLocked && onChange?.(0)}
      />

      {Array.from({ length: itemsCount }).map((_, idx) => {
        const itemValue = half ? (idx + 1) / 2 : idx + 1;
        const isHalf1 = half && idx % 2 === 0;
        const isHalf2 = half && idx % 2 === 1;

        return (
          <input
            key={`rating-item-${itemValue}`}
            type='radio'
            name={groupName}
            value={itemValue}
            aria-label={`Rate ${itemValue} out of ${safeMax}`}
            checked={value === itemValue}
            disabled={isLocked}
            onChange={() => !isLocked && onChange?.(itemValue)}
            className={cls('mask', `mask-${shape}`, {
              'mask-half-1': isHalf1,
              'mask-half-2': isHalf2,
              [`bg-${color}`]: Boolean(color)
            })}
          />
        );
      })}
    </div>
  );
};

export default Rating;
