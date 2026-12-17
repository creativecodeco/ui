import React, { forwardRef } from 'react';
import cls from 'classnames';

import type { RadioRef, RadioType } from '@/types';

const Radio = forwardRef<RadioRef, RadioType>(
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (disabled) return;
      onChange?.({
        checked: e.target.checked,
        isChecked: e.target.checked,
        value,
        label
      });
    };

    const radio = () => (
      <input
        ref={ref}
        id={inputId}
        name={name}
        data-testid={name}
        type='radio'
        value={value}
        className={cls('radio', className, {
          [`radio-color-${color}`]: color,
          [`radio-size-${size}`]: size
        })}
        disabled={disabled}
        checked={checked}
        onChange={handleChange}
      />
    );

    return (
      <div className='form-control'>
        <label
          className={cls('label justify-start gap-3', {
            'cursor-pointer': !disabled,
            'cursor-not-allowed': disabled
          })}
          htmlFor={inputId}
        >
          {position === 'left' && radio()}
          {label && <span className='label-text'>{label}</span>}
          {position === 'right' && radio()}
          {isError && <p className='text-error'>{error}</p>}
        </label>
      </div>
    );
  }
);

export default Radio;
