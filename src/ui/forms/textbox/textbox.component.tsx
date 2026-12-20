import React, { forwardRef, useId, useImperativeHandle, useRef } from 'react';
import cls from 'classnames';

import type { TextBoxRef, TextBoxType } from '@/types';
import { sanitizeUrl } from '@/utils';

const TextBox = forwardRef<TextBoxRef, TextBoxType>(
  (
    {
      id,
      name,
      label,
      isError,
      error,
      disabled,
      readOnly,
      size = 'md',
      color,
      ghost = false,
      leftIcon: LeftIcon,
      rightIcon: RightIcon,
      rightButton,
      rightButtonLabel = 'Input action',
      onRightButtonClick,
      onClick,
      formAction,
      className,
      ...otherProps
    },
    ref
  ) => {
    const generatedId = useId();
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = id ?? (name || generatedId);
    const errorId = `${inputId}-error`;
    const hasError = Boolean(isError || error);
    const {
      dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
      ...safeOtherProps
    } = otherProps as Record<string, unknown>;
    const testId =
      typeof safeOtherProps['data-testid'] === 'string'
        ? safeOtherProps['data-testid']
        : name;
    const safeFormAction =
      typeof formAction === 'string'
        ? sanitizeUrl(formAction, '') || undefined
        : formAction;

    useImperativeHandle(ref, () => inputRef.current as TextBoxRef, []);

    return (
      <div className='form-control w-full'>
        {label && (
          <label htmlFor={inputId} className='label'>
            <span className='label-text'>{label}</span>
          </label>
        )}
        <div className='relative w-full'>
          {LeftIcon && (
            <LeftIcon
              aria-hidden='true'
              className={cls('textbox-left-icon pointer-events-none', {
                [`textbox-left-icon-size-${size}`]: size,
                'cursor-not-allowed': disabled
              })}
            />
          )}
          <input
            {...(safeOtherProps as React.InputHTMLAttributes<HTMLInputElement>)}
            ref={inputRef}
            id={inputId}
            name={name}
            data-testid={testId}
            formAction={safeFormAction}
            aria-invalid={hasError || undefined}
            aria-describedby={hasError && error ? errorId : undefined}
            onClick={(e) => !disabled && !readOnly && onClick?.(e)}
            className={cls('input w-full', `textbox-size-${size}`, className, {
              'input-ghost': ghost,
              'input-error': hasError,
              'textbox-with-left-icon': LeftIcon,
              'textbox-with-right-icon': RightIcon,
              [`textbox-color-${color}`]: !hasError && color
            })}
            disabled={disabled}
            readOnly={readOnly}
          />
          {RightIcon &&
            (rightButton ? (
              <button
                type='button'
                aria-label={rightButtonLabel}
                disabled={Boolean(disabled || readOnly)}
                className={cls(
                  'textbox-right-icon flex items-center justify-center bg-transparent border-0 p-0',
                  {
                    [`textbox-right-icon-size-${size}`]: size,
                    'cursor-pointer': !disabled && !readOnly,
                    'cursor-not-allowed opacity-50': disabled
                  }
                )}
                onClick={(e) => {
                  if (disabled || readOnly) return;
                  if (onRightButtonClick) {
                    onRightButtonClick(e);
                  } else {
                    inputRef.current?.click();
                  }
                }}
              >
                <RightIcon aria-hidden='true' />
              </button>
            ) : (
              <RightIcon
                aria-hidden='true'
                className={cls('textbox-right-icon pointer-events-none', {
                  [`textbox-right-icon-size-${size}`]: size,
                  'cursor-not-allowed': disabled
                })}
              />
            ))}
        </div>
        {hasError && error && (
          <p id={errorId} role='alert' className='text-xs text-error mt-1'>
            {error}
          </p>
        )}
      </div>
    );
  }
);

TextBox.displayName = 'TextBox';

export default TextBox;
