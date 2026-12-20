import cls from 'classnames';

import type { DiffType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeAspectRatio } from '@/utils';

const Diff = ({
  ref,
  item1,
  item2,
  aspectRatio = '16/9',
  ariaLabel = 'Image comparison',
  className,
  style,
  ...restProps
}: DiffType) => {
  const safeAspectRatio = sanitizeAspectRatio(aspectRatio) ?? '16/9';

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role='img'
      aria-label={ariaLabel}
      tabIndex={0}
      className={cls('diff', className)}
      style={{ ...style, aspectRatio: safeAspectRatio }}
    >
      <div className='diff-item-1' tabIndex={0}>
        {item1}
      </div>
      <div className='diff-item-2'>{item2}</div>
      <div className='diff-resizer' />
    </div>
  );
};

export default Diff;
