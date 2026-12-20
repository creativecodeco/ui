import cls from 'classnames';

import type { CountdownType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Countdown = ({
  ref,
  value,
  label,
  size = 'md',
  color,
  className,
  ...restProps
}: CountdownType) => {
  const safeValue = Number.isFinite(value)
    ? Math.min(999, Math.max(0, Math.trunc(value)))
    : 0;
  const digits = safeValue >= 100 ? 3 : 2;
  const style = {
    '--value': safeValue,
    '--digits': digits
  } as React.CSSProperties;

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'inline-flex flex-col items-center justify-center text-center',
        className
      )}
    >
      <span
        className={cls('countdown font-mono', {
          'text-sm': size === 'xs',
          'text-base': size === 'sm',
          'text-2xl': size === 'md',
          'text-4xl font-bold': size === 'lg',
          'text-6xl font-bold': size === 'xl',
          [`text-${color}`]: Boolean(color)
        })}
      >
        <span style={style} aria-live='polite' aria-label={`${safeValue}`}>
          {safeValue}
        </span>
      </span>
      {label && (
        <span
          className={cls('text-xs opacity-75 mt-1', {
            [`text-${color}`]: Boolean(color)
          })}
        >
          {label}
        </span>
      )}
    </div>
  );
};

export default Countdown;
