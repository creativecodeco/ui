import { useEffect, useState } from 'react';
import cls from 'classnames';

import type { ToastType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Toast = ({
  ref,
  children,
  position = 'bottom-end',
  color,
  className,
  onClose,
  duration,
  closeLabel = 'Dismiss notification',
  ...restProps
}: ToastType) => {
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!onClose || !duration || duration <= 0 || isPaused) {
      return;
    }

    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, isPaused, onClose]);

  const isError = color === 'error';

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role={isError ? 'alert' : 'status'}
      aria-live={isError ? 'assertive' : 'polite'}
      aria-atomic='true'
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className={cls('toast z-50', className, {
        'toast-start': position.endsWith('-start'),
        'toast-center': position.endsWith('-center'),
        'toast-end': position.endsWith('-end'),
        'toast-top': position.startsWith('top'),
        'toast-middle': position.startsWith('middle'),
        'toast-bottom': position.startsWith('bottom')
      })}
    >
      <div
        className={cls('alert', {
          [`alert-${color}`]: color
        })}
      >
        <span>{children}</span>
        {onClose ? (
          <button
            type='button'
            className='btn btn-ghost btn-xs btn-circle'
            aria-label={closeLabel}
            onClick={onClose}
          >
            ✕
          </button>
        ) : null}
      </div>
    </div>
  );
};

export default Toast;
