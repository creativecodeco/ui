import cls from 'classnames';

import type { MaskType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const Mask = ({
  ref,
  shape = 'squircle',
  src,
  alt = '',
  children,
  className,
  ...restProps
}: MaskType) => {
  const shapeClass = shape === 'square' ? 'rounded-none' : `mask-${shape}`;
  const maskClass = cls('mask', shapeClass, className);
  const safeSrc = src ? sanitizeMediaUrl(src, '') : '';
  const safeRestProps = omitUnsafeHtmlProps(restProps);

  if (safeSrc) {
    return (
      <img
        {...safeRestProps}
        ref={ref as React.Ref<HTMLImageElement>}
        src={safeSrc}
        alt={alt}
        className={maskClass}
      />
    );
  }

  return (
    <div
      {...safeRestProps}
      ref={ref as React.Ref<HTMLDivElement>}
      className={maskClass}
    >
      {children}
    </div>
  );
};

export default Mask;
