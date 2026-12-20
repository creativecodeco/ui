import { useState } from 'react';
import cls from 'classnames';

import type { FilterType } from '@/types';

const Filter = ({
  name,
  options = [],
  value,
  defaultValue = '',
  onChange,
  ariaLabel,
  resetLabel = 'All',
  size = 'md',
  disabled = false,
  className
}: FilterType) => {
  const [internalValue, setInternalValue] = useState<string>(defaultValue);
  const isControlled = value !== undefined;
  const activeValue = isControlled ? value : internalValue;
  const isResetChecked = activeValue === undefined || activeValue === '';

  const handleSelect = (nextValue: string) => {
    if (disabled) return;
    if (!isControlled) {
      setInternalValue(nextValue);
    }
    onChange?.(nextValue);
  };

  return (
    <div
      className={cls('filter', className)}
      role='radiogroup'
      aria-label={ariaLabel ?? name}
    >
      <input
        type='radio'
        name={name}
        value=''
        aria-label={resetLabel}
        checked={isResetChecked}
        disabled={disabled}
        onChange={() => handleSelect('')}
        className={cls('btn filter-reset', {
          [`btn-${size}`]: Boolean(size)
        })}
      />
      {options.map((opt) => (
        <input
          key={opt.value}
          type='radio'
          name={name}
          value={opt.value}
          aria-label={opt.label}
          checked={!isResetChecked && activeValue === opt.value}
          disabled={disabled}
          onChange={() => handleSelect(opt.value)}
          className={cls('btn', {
            [`btn-${size}`]: Boolean(size)
          })}
        />
      ))}
    </div>
  );
};

export default Filter;
