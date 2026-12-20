import cls from 'classnames';

import type { DockType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Dock = ({
  ref,
  items = [],
  size,
  ariaLabel = 'Dock navigation',
  className,
  ...restProps
}: DockType) => {
  return (
    <nav
      aria-label={ariaLabel}
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'dock',
        {
          [`dock-${size}`]: Boolean(size)
        },
        className
      )}
    >
      {items.map((item, index) => {
        const key = item.id ?? index;
        return (
          <button
            key={key}
            type='button'
            aria-current={item.active ? 'page' : undefined}
            onClick={item.onClick}
            disabled={item.disabled}
            className={cls({
              'dock-active': item.active,
              [`text-${item.color}`]: Boolean(item.color)
            })}
          >
            {item.icon}
            {item.label && <span className='dock-label'>{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
};

export default Dock;
