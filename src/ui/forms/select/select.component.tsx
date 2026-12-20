import { forwardRef, useId } from 'react';
import cls from 'classnames';

import type { SelectType } from '@/types';

const Select = forwardRef<HTMLSelectElement, SelectType>(
  (
    {
      options = [],
      value,
      defaultValue,
      placeholder,
      label,
      onChange,
      color,
      size = 'md',
      ghost = false,
      disabled = false,
      isError,
      error,
      name,
      id,
      className
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id ?? generatedId;
    const errorId = `${selectId}-error`;
    const hasError = Boolean(isError || error);
    const resolvedDefaultValue =
      value === undefined && defaultValue === undefined && placeholder
        ? ''
        : defaultValue;

    return (
      <div className={cls('form-control w-full', className)}>
        {label && (
          <label className='label' htmlFor={selectId}>
            <span className='label-text'>{label}</span>
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          name={name}
          value={value}
          defaultValue={resolvedDefaultValue}
          onChange={onChange}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={error ? errorId : undefined}
          className={cls('select w-full', {
            [`select-${color}`]: Boolean(color),
            [`select-${size}`]: Boolean(size),
            'select-ghost': ghost,
            'select-error': hasError
          })}
        >
          {placeholder && (
            <option value='' disabled>
              {placeholder}
            </option>
          )}
          {options.map((opt) => (
            <option key={opt.value} value={opt.value} disabled={opt.disabled}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && (
          <span id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        )}
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
