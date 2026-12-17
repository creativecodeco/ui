import { forwardRef } from 'react';
import cls from 'classnames';

import type { OtpType } from '@/types';

const MIN_OTP_LENGTH = 1;
const MAX_OTP_LENGTH = 32;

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
    const safeLength = Number.isFinite(length)
      ? Math.min(Math.max(Math.trunc(length), MIN_OTP_LENGTH), MAX_OTP_LENGTH)
      : 6;
    const slots = Array.from({ length: safeLength }, (_, idx) => idx);

    return (
      <div className={cls('form-control', className)}>
        {label && (
          <label className='label' htmlFor={id}>
            <span className='label-text'>{label}</span>
          </label>
        )}
        <label
          className={cls('otp', {
            [`otp-${color}`]: Boolean(color),
            [`otp-${size}`]: Boolean(size),
            'otp-joined': joined,
            'otp-error': Boolean(isError || error)
          })}
        >
          <input
            ref={ref}
            id={id}
            name={name}
            type='text'
            inputMode='numeric'
            pattern='[0-9]*'
            autoComplete='one-time-code'
            autoCorrect='off'
            autoCapitalize='off'
            spellCheck={false}
            maxLength={safeLength}
            value={value}
            disabled={disabled}
            aria-label={label ?? 'One-time password'}
            aria-invalid={Boolean(isError || error) || undefined}
            onChange={(e) => {
              if (disabled) return;
              const sanitized = e.target.value
                .replace(/\D+/g, '')
                .slice(0, safeLength);
              onChange?.(sanitized);
            }}
          />
          {slots.map((slot) => (
            <span key={slot} aria-hidden='true' />
          ))}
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

Otp.displayName = 'Otp';

export default Otp;
