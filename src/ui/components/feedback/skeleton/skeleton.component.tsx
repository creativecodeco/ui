import cls from 'classnames';

import type { SkeletonType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeCssLength } from '@/utils';

const Skeleton = ({
  ref,
  variant = 'rectangular',
  width,
  height,
  children,
  className,
  style: userStyle,
  ...restProps
}: SkeletonType) => {
  const style: React.CSSProperties = { ...userStyle };
  const safeWidth = sanitizeCssLength(width);
  const safeHeight = sanitizeCssLength(height);
  if (safeWidth !== undefined) style.width = safeWidth;
  if (safeHeight !== undefined) style.height = safeHeight;

  const hasTextChildren = variant === 'text' && Boolean(children);

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      aria-hidden={!hasTextChildren || undefined}
      style={style}
      className={cls('skeleton', className, {
        'skeleton-text': hasTextChildren,
        'rounded-full': variant === 'circular',
        'w-12': variant === 'circular' && !safeWidth,
        'h-12': variant === 'circular' && !safeHeight,
        'w-full':
          (variant === 'text' || variant === 'rectangular') &&
          !safeWidth &&
          !hasTextChildren,
        'h-4': variant === 'text' && !safeHeight && !hasTextChildren,
        'h-32': variant === 'rectangular' && !safeHeight
      })}
    >
      {children}
    </div>
  );
};

export default Skeleton;
