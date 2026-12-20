import { useMemo } from 'react';
import cls from 'classnames';

import type { BadgeType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Badge = ({
  ref,
  children,
  color,
  variant,
  icon: Icon,
  iconPosition = 'left',
  outline,
  size = 'md',
  className,
  ...restProps
}: BadgeType) => {
  const newIcon = useMemo(() => {
    if (!Icon) {
      return;
    }

    return <Icon aria-hidden='true' />;
  }, [Icon]);

  const isStyledVariant = Boolean(outline || variant);

  return (
    <span
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('badge', className, {
        [`badge-color-${color}`]: !isStyledVariant && color,
        [`badge-${color}`]: isStyledVariant && color,
        'badge-outline': outline || variant === 'outline',
        'badge-dash': variant === 'dash',
        'badge-soft': variant === 'soft',
        'badge-ghost': variant === 'ghost',
        [`badge-size-${size}`]: size !== 'md',
        'gap-2': Icon
      })}
    >
      {iconPosition === 'left' && newIcon}
      {children}
      {iconPosition === 'right' && newIcon}
    </span>
  );
};

export default Badge;
