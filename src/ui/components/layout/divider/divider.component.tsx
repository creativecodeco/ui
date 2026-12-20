import cls from 'classnames';

import type { DividerType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Divider = ({
  ref,
  children,
  vertical = false,
  color,
  position = 'center',
  className,
  ...restProps
}: DividerType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role='separator'
      aria-orientation={vertical ? 'vertical' : 'horizontal'}
      className={cls('divider', className, {
        'divider-horizontal': vertical,
        'divider-vertical': !vertical,
        'divider-start': position === 'start',
        'divider-end': position === 'end',
        [`divider-${color}`]: color
      })}
    >
      {children}
    </div>
  );
};

export default Divider;
