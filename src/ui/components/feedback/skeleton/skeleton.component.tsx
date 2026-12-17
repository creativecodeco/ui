import cls from 'classnames';

import type { SkeletonType } from '@/types';
import { sanitizeCssLength } from '@/utils';

const Skeleton = ({
  variant = 'rectangular',
  width,
  height,
  className
}: SkeletonType) => {
  const style: React.CSSProperties = {};
  const safeWidth = sanitizeCssLength(width);
  const safeHeight = sanitizeCssLength(height);
  if (safeWidth !== undefined) style.width = safeWidth;
  if (safeHeight !== undefined) style.height = safeHeight;

  return (
    <div
      aria-hidden='true'
      style={style}
      className={cls('skeleton', className, {
        'skeleton-text': variant === 'text',
        'rounded-full': variant === 'circular',
        'h-4 w-full': variant === 'text' && !height,
        'h-32 w-full': variant === 'rectangular' && !height
      })}
    />
  );
};

export default Skeleton;
