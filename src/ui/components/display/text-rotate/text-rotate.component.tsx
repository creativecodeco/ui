import cls from 'classnames';

import type { TextRotateType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const TextRotate = ({
  ref,
  items = [],
  durationClassName,
  className,
  ...restProps
}: TextRotateType) => {
  return (
    <span
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('text-rotate', durationClassName, className)}
    >
      <span>
        {items.map((item, index) => {
          if (typeof item === 'string') {
            return <span key={index}>{item}</span>;
          }
          return (
            <span key={item.id ?? index} className={item.className}>
              {item.content}
            </span>
          );
        })}
      </span>
    </span>
  );
};

export default TextRotate;
