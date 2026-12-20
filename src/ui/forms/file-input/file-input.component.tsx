import { forwardRef, useId } from 'react';
import cls from 'classnames';

import type { FileInputType } from '@/types';

const FileInput = forwardRef<HTMLInputElement, FileInputType>(
  (
    {
      label,
      isError,
      error,
      color,
      size = 'md',
      bordered = true,
      ghost = false,
      className,
      id,
      ...restProps
    },
    ref
  ) => {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hasError = Boolean(isError || error);
    const inputClasses = cls('file-input w-full', className, {
      'border-0': !bordered && !ghost,
      'file-input-ghost': ghost,
      [`file-input-${color}`]: Boolean(color),
      [`file-input-${size}`]: Boolean(size),
      'file-input-error': hasError
    });

    const {
      dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
      type: _type,
      value: _value,
      ...safeRestProps
    } = restProps as Record<string, unknown>;

    return (
      <div className='form-control w-full'>
        {label ? (
          <label className='label' htmlFor={inputId}>
            <span className='label-text'>{label}</span>
          </label>
        ) : null}
        <input
          {...(safeRestProps as React.InputHTMLAttributes<HTMLInputElement>)}
          ref={ref}
          id={inputId}
          type='file'
          aria-invalid={hasError || undefined}
          aria-describedby={error ? errorId : undefined}
          className={inputClasses}
        />
        {error ? (
          <span id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        ) : null}
      </div>
    );
  }
);

FileInput.displayName = 'FileInput';

export default FileInput;
