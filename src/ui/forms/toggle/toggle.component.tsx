import { forwardRef, useId } from 'react';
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
    const generatedId = useId();
    const toggleId = id ?? generatedId;
    const errorId = `${toggleId}-error`;
    const hasError = Boolean(isError || error);
    const isReadOnly = checked !== undefined && !onChange;
    const isInteractive = !disabled && !isReadOnly;

    return (
      <div className='form-control'>
        <label
          className={cls('label justify-start gap-3', {
            'cursor-pointer': isInteractive,
            'cursor-not-allowed opacity-60': disabled
          })}
          htmlFor={toggleId}
        >
          {label && position === 'left' && (
            <span className='label-text'>{label}</span>
          )}
          <input
            ref={ref}
            type='checkbox'
            role='switch'
            id={toggleId}
            name={name}
            checked={checked}
            onChange={(e) => {
              if (isInteractive) {
                onChange?.(e);
              }
            }}
            aria-readonly={isReadOnly || undefined}
            disabled={Boolean(disabled || isReadOnly)}
            aria-invalid={hasError || undefined}
            aria-describedby={error ? errorId : undefined}
            className={cls('toggle', className, {
              [`toggle-${color}`]: color,
              [`toggle-${size}`]: Boolean(size),
              'toggle-error': hasError
            })}
          />
          {label && position === 'right' && (
            <span className='label-text'>{label}</span>
          )}
        </label>
        {error && (
          <span id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
