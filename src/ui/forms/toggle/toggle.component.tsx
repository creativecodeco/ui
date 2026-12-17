import { forwardRef } from 'react';
import cls from 'classnames';

import type { ToggleType } from '@/types';

const Toggle = forwardRef<HTMLInputElement, ToggleType>(
  (
    {
      checked,
      onChange,
      label,
      position = 'left',
      color,
      size = 'md',
      disabled,
      isError,
      error,
      name,
      id,
      className
    },
    ref
  ) => {
    const isReadOnly = checked !== undefined && !onChange;

    return (
      <div className='form-control'>
        <label
          className='label cursor-pointer justify-start gap-3'
          htmlFor={id}
        >
          {label && position === 'left' && (
            <span className='label-text'>{label}</span>
          )}
          <input
            ref={ref}
            type='checkbox'
            id={id}
            name={name}
            checked={checked}
            onChange={(e) => {
              if (!disabled && !isReadOnly) {
                onChange?.(e);
              }
            }}
            aria-readonly={isReadOnly || undefined}
            disabled={Boolean(disabled || isReadOnly)}
            aria-invalid={Boolean(isError || error) || undefined}
            className={cls('toggle', className, {
              [`toggle-${color}`]: color,
              [`toggle-${size}`]: Boolean(size),
              'toggle-error': Boolean(isError || error)
            })}
          />
          {label && position === 'right' && (
            <span className='label-text'>{label}</span>
          )}
        </label>
        {error && (
          <span role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
