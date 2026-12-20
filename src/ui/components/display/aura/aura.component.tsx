import cls from 'classnames';

import type { AuraType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Aura = ({
  ref,
  children,
  variant = 'rainbow',
  size = 'md',
  glow = false,
  className,
  ...restProps
}: AuraType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'aura',
        {
          [`aura-${variant}`]: Boolean(variant),
          [`aura-${size}`]: Boolean(size),
          'aura-glow': glow
        },
        className
      )}
    >
      {children}
    </div>
  );
};

export default Aura;
