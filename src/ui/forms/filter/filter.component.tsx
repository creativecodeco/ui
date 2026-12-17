import cls from 'classnames';

import type { FilterType } from '@/types';

const Filter = ({
  name,
  options = [],
  value,
  onChange,
  resetLabel = 'All',
  size = 'md',
  disabled = false,
  className
}: FilterType) => {
  const isResetChecked = value === undefined || value === '';

  return (
    <div className={cls('filter', className)} role='radiogroup'>
      <input
        type='radio'
        name={name}
        value=''
        aria-label={resetLabel}
        checked={isResetChecked}
        disabled={disabled}
        onChange={() => !disabled && onChange?.('')}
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
          checked={!isResetChecked && value === opt.value}
          disabled={disabled}
          onChange={() => !disabled && onChange?.(opt.value)}
          className={cls('btn', {
            [`btn-${size}`]: Boolean(size)
          })}
        />
      ))}
    </div>
  );
};

export default Filter;
