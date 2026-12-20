import { useEffect, useRef } from 'react';
import cls from 'classnames';

import type { SwapType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Swap = ({
  ref,
  onContent,
  offContent,
  indeterminateContent,
  active,
  indeterminate = false,
  ariaLabel = 'Toggle swap state',
  onChange,
  effect,
  disabled,
  className,
  ...restProps
}: SwapType) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = Boolean(indeterminate);
    }
  }, [indeterminate]);

  return (
    <label
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'swap rounded-btn focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-primary',
        {
          'swap-active': active !== undefined && active && !indeterminate,
          'cursor-not-allowed opacity-60': disabled,
          [`swap-${effect}`]: Boolean(effect)
        },
        className
      )}
    >
      <input
        ref={inputRef}
        type='checkbox'
        aria-label={ariaLabel}
        checked={active}
        onChange={(e) => {
          if (!disabled) {
            onChange?.(e);
          }
        }}
        disabled={disabled || (active !== undefined && !onChange)}
      />
      <div className='swap-on'>{onContent}</div>
      <div className='swap-off'>{offContent}</div>
      {indeterminateContent && (
        <div className='swap-indeterminate'>{indeterminateContent}</div>
      )}
    </label>
  );
};

export default Swap;
