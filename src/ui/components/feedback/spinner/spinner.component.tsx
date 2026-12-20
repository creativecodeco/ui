import cls from 'classnames';

import type { SpinnerType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Spinner = ({
  ref,
  size = 'md',
  color,
  variant = 'spinner',
  className,
  ...restProps
}: SpinnerType) => {
  return (
    <output
      aria-label='loading'
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('loading', className, {
        'loading-spinner': variant === 'spinner',
        'loading-dots': variant === 'dots',
        'loading-ring': variant === 'ring',
        'loading-ball': variant === 'ball',
        'loading-bars': variant === 'bars',
        'loading-infinity': variant === 'infinity',
        'loading-xs': size === 'xs',
        'loading-sm': size === 'sm',
        'loading-md': size === 'md',
        'loading-lg': size === 'lg',
        'loading-xl': size === 'xl',
        [`text-${color}`]: color
      })}
    />
  );
};

export default Spinner;
