import cls from 'classnames';

import type { StackType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Stack = ({
  ref,
  children,
  position = 'bottom',
  className,
  ...restProps
}: StackType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'stack',
        {
          [`stack-${position}`]: Boolean(position)
        },
        className
      )}
    >
      {children}
    </div>
  );
};

export default Stack;
