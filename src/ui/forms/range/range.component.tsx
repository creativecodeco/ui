import { forwardRef } from 'react';
import cls from 'classnames';

import type { RangeType } from '@/types';

const Range = forwardRef<HTMLInputElement, RangeType>(
  (
    {
      value,
      min = 0,
      max = 100,
      step = 1,
      onChange,
      label,
      color,
      size = 'md',
      vertical = false,
      disabled,
      isError,
      error,
      name,
      id,
      className
    },
    ref
  ) => {
    const safeMin = Number.isFinite(min) ? min : 0;
    const safeMax =
      Number.isFinite(max) && max >= safeMin ? max : safeMin + 100;
    const safeStep = Number.isFinite(step) && step > 0 ? step : 1;
    const safeValue =
      value !== undefined && Number.isFinite(value)
        ? Math.min(safeMax, Math.max(safeMin, value))
        : undefined;
    const isReadOnly = value !== undefined && !onChange;

    return (
      <div className={cls('form-control w-full', className)}>
        {label && (
          <label className='label' htmlFor={id}>
            <span className='label-text'>{label}</span>
          </label>
        )}
        <input
          ref={ref}
          type='range'
          id={id}
          name={name}
          min={safeMin}
          max={safeMax}
          step={safeStep}
          value={safeValue}
          onChange={(e) => {
            if (!disabled && !isReadOnly) {
              onChange?.(e);
            }
          }}
          aria-readonly={isReadOnly || undefined}
          disabled={Boolean(disabled || isReadOnly)}
          aria-invalid={Boolean(isError || error) || undefined}
          className={cls('range', {
            [`range-${color}`]: Boolean(color),
            [`range-${size}`]: Boolean(size),
            'range-vertical': vertical,
            'range-error': Boolean(isError || error)
          })}
        />
        {error && (
          <span role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Range.displayName = 'Range';

export default Range;
