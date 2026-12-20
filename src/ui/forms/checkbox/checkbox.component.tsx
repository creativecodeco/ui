import React, { forwardRef } from 'react';
import cls from 'classnames';

import type { CheckboxRef, CheckboxType } from '@/types';

const Checkbox = forwardRef<CheckboxRef, CheckboxType>(
  (
    {
      id,
      name,
      label,
      isError,
      disabled,
      error,
      position = 'left',
      color,
      size = 'md',
      checked,
      value,
      onChange,
      className
    },
    ref
  ) => {
    const inputId =
      id ?? (value !== undefined ? `${name}-${String(value)}` : name);
    const errorId = `${inputId}-error`;
    const hasError = Boolean(isError || error);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      onChange?.({
        checked: e.target.checked,
        isChecked: e.target.checked,
        value,
        label
      });
    };

    const checkbox = () => (
      <input
        id={inputId}
        name={name}
        data-testid={name}
        ref={ref}
        type='checkbox'
        value={value}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError && error ? errorId : undefined}
        className={cls('checkbox', className, {
          [`checkbox-color-${color}`]: color,
          [`checkbox-size-${size}`]: size
        })}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
      />
    );

    return (
      <div className='form-control'>
        <label
          className={cls('label', {
            'cursor-pointer': !disabled,
            'cursor-not-allowed': disabled
          })}
          htmlFor={inputId}
        >
          {position === 'left' && checkbox()}
          {label && <span className='label-text'>{label}</span>}
          {position === 'right' && checkbox()}
        </label>
        {hasError && error && (
          <p id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </p>
        )}
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
