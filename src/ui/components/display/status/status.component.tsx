import cls from 'classnames';

import type { StatusType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Status = ({
  ref,
  color = 'primary',
  size = 'md',
  animate = 'none',
  ariaLabel = 'status',
  label,
  className,
  ...restProps
}: StatusType) => {
  const safeRestProps = omitUnsafeHtmlProps(restProps);
  const statusClasses = cls(
    'status',
    {
      [`status-${color}`]: Boolean(color),
      [`status-${size}`]: Boolean(size),
      'motion-safe:animate-bounce': animate === 'bounce'
    },
    className
  );

  const hasLabel = Boolean(label);
  const indicatorRestProps = hasLabel ? {} : safeRestProps;
  const pingRef = hasLabel ? undefined : (ref as React.Ref<HTMLDivElement>);
  const outputRef = hasLabel
    ? undefined
    : (ref as React.Ref<HTMLOutputElement>);

  const indicator =
    animate === 'ping' ? (
      <div
        {...indicatorRestProps}
        ref={pingRef}
        className='inline-grid *:[grid-area:1/1]'
      >
        <div
          aria-hidden='true'
          className={cls('status motion-safe:animate-ping', {
            [`status-${color}`]: Boolean(color),
            [`status-${size}`]: Boolean(size)
          })}
        />
        <output aria-label={ariaLabel} className={statusClasses} />
      </div>
    ) : (
      <output
        {...indicatorRestProps}
        ref={outputRef}
        aria-label={ariaLabel}
        className={statusClasses}
      />
    );

  if (label) {
    return (
      <span
        {...safeRestProps}
        ref={ref as React.Ref<HTMLSpanElement>}
        className='inline-flex items-center gap-2'
      >
        {indicator}
        <span>{label}</span>
      </span>
    );
  }

  return indicator;
};

export default Status;
