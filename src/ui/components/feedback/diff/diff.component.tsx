import cls from 'classnames';

import type { DiffType } from '@/types';
import { sanitizeAspectRatio } from '@/utils';

const Diff = ({ item1, item2, aspectRatio = '16/9', className }: DiffType) => {
  const safeAspectRatio = sanitizeAspectRatio(aspectRatio) ?? '16/9';

  return (
    <div
      className={cls('diff', className)}
      style={{ aspectRatio: safeAspectRatio }}
    >
      <div className='diff-item-1'>{item1}</div>
      <div className='diff-item-2'>{item2}</div>
      <div className='diff-resizer' />
    </div>
  );
};

export default Diff;
