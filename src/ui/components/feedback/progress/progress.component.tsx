import cls from 'classnames';

import type { ProgressType } from '@/types';

const Progress = ({
  value,
  max = 100,
  color,
  size,
  className
}: ProgressType) => {
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue =
    value !== undefined && Number.isFinite(value)
      ? Math.min(safeMax, Math.max(0, value))
      : undefined;

  return (
    <progress
      value={safeValue}
      max={safeMax}
      aria-label='Progress'
      className={cls(
        'progress w-full',
        {
          [`progress-${color}`]: Boolean(color),
          [`progress-${size}`]: Boolean(size)
        },
        className
      )}
    />
  );
};

export default Progress;
