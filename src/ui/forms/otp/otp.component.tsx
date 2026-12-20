import { forwardRef, useId } from 'react';
import cls from 'classnames';

import type { OtpType } from '@/types';

const MIN_OTP_LENGTH = 1;
const MAX_OTP_LENGTH = 8;

const Otp = forwardRef<HTMLInputElement, OtpType>(
  (
    {
      length = 6,
      value,
      onChange,
      color,
      size = 'md',
      joined = false,
      disabled = false,
      label,
      isError,
      error,
      name,
      id,
      className
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const labelId = `${inputId}-label`;
    const errorId = `${inputId}-error`;
    const hasError = Boolean(isError || error);
    const safeLength = Number.isFinite(length)
      ? Math.min(Math.max(Math.trunc(length), MIN_OTP_LENGTH), MAX_OTP_LENGTH)
      : 6;
    const slots = Array.from({ length: safeLength }, (_, idx) => idx);

    return (
      <div className={cls('form-control', className)}>
        {label && (
          <span id={labelId} className='label'>
            <span className='label-text'>{label}</span>
          </span>
        )}
        <label
          htmlFor={inputId}
          className={cls('otp', {
            [`otp-${color}`]: Boolean(color) && !hasError,
            [`otp-${size}`]: Boolean(size),
            'otp-joined': joined,
            'otp-error': hasError
          })}
        >
          {slots.map((slot) => (
            <span key={slot} aria-hidden='true' />
          ))}
          <input
            ref={ref}
            id={inputId}
            name={name}
            type='text'
            inputMode='numeric'
            required
            pattern={`[0-9]{${safeLength}}`}
            autoComplete='one-time-code'
            autoCorrect='off'
            autoCapitalize='off'
            spellCheck={false}
            maxLength={safeLength}
            value={value}
            disabled={disabled}
            aria-labelledby={label ? labelId : undefined}
            aria-label={!label ? 'One-time password' : undefined}
            aria-invalid={hasError || undefined}
            aria-describedby={error ? errorId : undefined}
            onChange={(e) => {
              if (disabled) return;
              const sanitized = e.target.value
                .replace(/\D+/g, '')
                .slice(0, safeLength);
              if (value === undefined) {
                e.target.value = sanitized;
              }
              onChange?.(sanitized);
            }}
          />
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

Otp.displayName = 'Otp';

export default Otp;
