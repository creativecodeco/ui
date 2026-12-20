import cls from 'classnames';

import type { ProgressType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const sizeClasses: Record<string, string> = {
  xs: 'h-1',
  sm: 'h-1.5',
  md: 'h-2',
  lg: 'h-3',
  xl: 'h-4'
};

const Progress = ({
  ref,
  value,
  max = 100,
  color,
  size,
  ariaLabel = 'Progress',
  ariaLabelledBy,
  className,
  ...restProps
}: ProgressType) => {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue =
    value !== undefined && Number.isFinite(value)
      ? Math.min(safeMax, Math.max(0, value))
      : undefined;
  const sizeClass =
    size && Object.hasOwn(sizeClasses, size) ? sizeClasses[size] : undefined;

  return (
    <progress
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      value={safeValue}
      max={safeMax}
      aria-labelledby={ariaLabelledBy}
      aria-label={!ariaLabelledBy ? ariaLabel : undefined}
      className={cls(
        'progress w-full',
        sizeClass,
        {
          [`progress-${color}`]: Boolean(color)
        },
        className
      )}
    />
  );
};

export default Progress;
