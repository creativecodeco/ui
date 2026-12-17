import cls from 'classnames';

import type { RadialProgressType } from '@/types';
import { sanitizeCssLength } from '@/utils';

const RadialProgress = ({
  value,
  size,
  thickness,
  color,
  children,
  className
}: RadialProgressType) => {
  const safeValue = Number.isFinite(value) ? value : 0;
  const clampedValue = Math.min(100, Math.max(0, safeValue));
  const style: React.CSSProperties & Record<string, string | number> = {
    '--value': clampedValue
  };

  const safeSize = sanitizeCssLength(size);
  if (safeSize) {
    style['--size'] = safeSize;
  }

  const safeThickness = sanitizeCssLength(thickness);
  if (safeThickness) {
    style['--thickness'] = safeThickness;
  }

  return (
    <div
      role='progressbar'
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      style={style}
      className={cls(
        'radial-progress',
        {
          [`text-${color}`]: Boolean(color)
        },
        className
      )}
    >
      {children ?? `${clampedValue}%`}
    </div>
  );
};

export default RadialProgress;
