import { forwardRef } from 'react';
import cls from 'classnames';

import { Radio } from '../radio';

import type { RadioListType } from '@/types';

const RadioList = forwardRef<HTMLDivElement, RadioListType>(
  (
    {
      name,
      options,
      isError,
      error,
      value,
      ariaLabel,
      className,
      ...otherOptions
    },
    ref
  ) => {
    if (!options || options.length === 0) {
      return null;
    }

    const hasError = Boolean(isError || error);
    const errorId = `${name}-error`;

    return (
      <div
        ref={ref}
        role='radiogroup'
        aria-label={ariaLabel ?? name}
        aria-invalid={hasError || undefined}
        aria-describedby={hasError && error ? errorId : undefined}
        className={cls('form-control', className)}
      >
        {options.map((option, index) => (
          <Radio
            key={option.value ?? index}
            {...otherOptions}
            id={option.id ?? `${name}-${String(option.value ?? index)}`}
            name={name}
            label={option.label}
            value={option.value}
            disabled={Boolean(otherOptions.disabled || option.disabled)}
            checked={
              value !== undefined && String(option.value) === String(value)
            }
          />
        ))}
        {hasError && error && (
          <p id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </p>
        )}
      </div>
    );
  }
);

RadioList.displayName = 'RadioList';

export default RadioList;
