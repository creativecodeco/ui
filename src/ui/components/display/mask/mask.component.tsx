import cls from 'classnames';

import type { MaskType } from '@/types';
import { sanitizeMediaUrl } from '@/utils';

const Mask = ({
  shape = 'squircle',
  src,
  alt = 'Masked image',
  children,
  className
}: MaskType) => {
  const maskClass = cls('mask', `mask-${shape}`, className);
  const safeSrc = src ? sanitizeMediaUrl(src, '') : '';

  if (safeSrc) {
    return <img src={safeSrc} alt={alt} className={maskClass} />;
  }

  return <div className={maskClass}>{children}</div>;
};

export default Mask;
