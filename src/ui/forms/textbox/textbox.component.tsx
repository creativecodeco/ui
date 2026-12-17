import React, { forwardRef, useImperativeHandle, useRef } from 'react';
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
      onClick,
      formAction,
      className,
      ...otherProps
    },
    ref
  ) => {
    const inputRef = useRef<HTMLInputElement>(null);
    const inputId = id ?? name;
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

    useImperativeHandle(ref, () => inputRef.current as TextBoxRef);

    return (
      <label
        htmlFor={inputId}
        className='form-control w-full flex flex-row gap-2'
      >
        {label && (
          <div className='label'>
            <span className='label-text'>{label}</span>
          </div>
        )}
        <div className='relative'>
          {LeftIcon && (
            <LeftIcon
              className={cls('textbox-left-icon', {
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
            onClick={(e) => !disabled && !readOnly && onClick?.(e)}
            className={cls(
              'input input-bordered w-full',
              `textbox-size-${size}`,
              className,
              {
                'input-ghost': ghost,
                'input-error': isError,
                'textbox-with-left-icon': LeftIcon,
                'textbox-with-right-icon': RightIcon,
                [`textbox-color-${color}`]: !isError && color
              }
            )}
            disabled={disabled}
            readOnly={readOnly}
          />
          {RightIcon && (
            <RightIcon
              className={cls('textbox-right-icon', {
                [`textbox-right-icon-size-${size}`]: size,
                'cursor-pointer': !disabled && !readOnly && rightButton,
                'cursor-not-allowed': disabled
              })}
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                if (rightButton && !disabled && !readOnly) {
                  inputRef.current?.click();
                }
              }}
            />
          )}
        </div>
        {isError && <p className='text-error flex items-center'>{error}</p>}
      </label>
    );
  }
);

export default TextBox;
