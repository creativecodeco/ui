import cls from 'classnames';

import type { RadialProgressType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeCssLength } from '@/utils';

const RadialProgress = ({
  ref,
  value,
  size,
  thickness,
  color,
  ariaLabel,
  ariaLabelledBy,
  children,
  className,
  style: userStyle,
  ...restProps
}: RadialProgressType) => {
  const safeValue = Number.isFinite(value) ? value : 0;
  const clampedValue = Math.min(100, Math.max(0, safeValue));
  const style: React.CSSProperties & Record<string, string | number> = {
    ...userStyle,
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
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role='progressbar'
      aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? 'Progress')}
      aria-labelledby={ariaLabelledBy}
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
