import { forwardRef, useId } from 'react';
import cls from 'classnames';

import type { TextAreaType } from '@/types';

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaType>(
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
      rows = 4,
      id,
      ...restProps
    },
    ref
  ) => {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = `${textareaId}-error`;
    const hasError = Boolean(isError || error);

    const {
      dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
      ...safeRestProps
    } = restProps as Record<string, unknown>;

    return (
      <div className='form-control w-full'>
        {label && (
          <label className='label' htmlFor={textareaId}>
            <span className='label-text'>{label}</span>
          </label>
        )}
        <textarea
          {...(safeRestProps as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
          ref={ref}
          id={textareaId}
          rows={rows}
          aria-invalid={hasError || undefined}
          aria-describedby={error ? errorId : undefined}
          className={cls('textarea w-full', className, {
            'border-0': !bordered && !ghost,
            'textarea-ghost': ghost,
            [`textarea-${color}`]: Boolean(color),
            [`textarea-${size}`]: Boolean(size),
            'textarea-error': hasError
          })}
        />
        {error && (
          <span id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </span>
        )}
      </div>
    );
  }
);

TextArea.displayName = 'TextArea';

export default TextArea;
