import cls from 'classnames';

import type { Hover3DType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const HOVER_SENSORS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

const Hover3D = ({ ref, children, className, ...restProps }: Hover3DType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('hover-3d', className)}
    >
      {children}
      {HOVER_SENSORS.map((sensor) => (
        <div key={sensor} aria-hidden='true' />
      ))}
    </div>
  );
};

export default Hover3D;
