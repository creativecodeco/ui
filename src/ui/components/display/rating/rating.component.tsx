import { useId, useState } from 'react';
import cls from 'classnames';

import type { RatingType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const MAX_RATING_ITEMS = 20;

const Rating = ({
  ref,
  value,
  defaultValue = 0,
  max = 5,
  onChange,
  color = 'primary',
  size = 'md',
  half = false,
  shape = 'star-2',
  disabled = false,
  readonly = false,
  name,
  ariaLabel = 'Rating',
  className,
  ...restProps
}: RatingType) => {
  const generatedId = useId();
  const groupName = name ?? `rating-group-${generatedId}`;
  const safeMax = Number.isFinite(max)
    ? Math.min(Math.max(Math.floor(max), 0), MAX_RATING_ITEMS)
    : 5;
  const itemsCount = half ? safeMax * 2 : safeMax;
  const step = half ? 0.5 : 1;
  const isLocked = Boolean(disabled || readonly);

  const [internalValue, setInternalValue] = useState<number>(defaultValue);
  const isControlled = value !== undefined;
  const rawValue = isControlled ? value : internalValue;
  const normalizedValue = Number.isFinite(rawValue)
    ? Math.min(Math.max(Math.round(rawValue / step) * step, 0), safeMax)
    : 0;

  const handleSelect = (nextValue: number) => {
    if (isLocked) {
      return;
    }

    if (!isControlled) {
      setInternalValue(nextValue);
    }

    onChange?.(nextValue);
  };

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role='radiogroup'
      aria-label={ariaLabel}
      aria-disabled={disabled || undefined}
      aria-readonly={readonly || undefined}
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
        checked={normalizedValue === 0}
        disabled={disabled}
        readOnly={readonly}
        aria-readonly={readonly || undefined}
        onChange={() => handleSelect(0)}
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
            checked={normalizedValue === itemValue}
            disabled={disabled}
            readOnly={readonly}
            aria-readonly={readonly || undefined}
            onChange={() => handleSelect(itemValue)}
            className={cls('mask', `mask-${shape}`, {
              'mask-half-1': isHalf1,
              'mask-half-2': isHalf2,
              [`bg-${color}`]: Boolean(color),
              'cursor-default': readonly && !disabled
            })}
          />
        );
      })}
    </div>
  );
};

export default Rating;
