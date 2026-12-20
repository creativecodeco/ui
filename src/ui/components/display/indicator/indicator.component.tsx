import cls from 'classnames';

import type { IndicatorType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const positionClasses: Record<string, string> = {
  'top-start': 'indicator-top indicator-start',
  'top-center': 'indicator-top indicator-center',
  'top-end': 'indicator-top indicator-end',
  'middle-start': 'indicator-middle indicator-start',
  'middle-center': 'indicator-middle indicator-center',
  'middle-end': 'indicator-middle indicator-end',
  'bottom-start': 'indicator-bottom indicator-start',
  'bottom-center': 'indicator-bottom indicator-center',
  'bottom-end': 'indicator-bottom indicator-end'
};

const Indicator = ({
  ref,
  children,
  content,
  color = 'primary',
  position = 'top-end',
  className,
  ...restProps
}: IndicatorType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('indicator', className)}
    >
      <span
        className={cls(
          'indicator-item badge',
          Object.hasOwn(positionClasses, position)
            ? positionClasses[position]
            : 'indicator-top indicator-end',
          {
            [`badge-${color}`]: Boolean(color)
          }
        )}
      >
        {content}
      </span>
      {children}
    </div>
  );
};

export default Indicator;
