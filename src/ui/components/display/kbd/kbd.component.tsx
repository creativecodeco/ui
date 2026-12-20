import cls from 'classnames';

import type { KbdType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Kbd = ({
  ref,
  children,
  size = 'md',
  className,
  ...restProps
}: KbdType) => {
  return (
    <kbd
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'kbd',
        {
          [`kbd-${size}`]: Boolean(size)
        },
        className
      )}
    >
      {children}
    </kbd>
  );
};

export default Kbd;
