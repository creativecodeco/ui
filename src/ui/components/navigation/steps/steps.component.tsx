import cls from 'classnames';

import type { StepsType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Steps = ({
  ref,
  items = [],
  activeStep = 0,
  vertical = false,
  className,
  ...restProps
}: StepsType) => {
  return (
    <ol
      aria-label='Progress steps'
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('steps overflow-x-auto', className, {
        'steps-vertical': vertical,
        'steps-horizontal': !vertical
      })}
    >
      {items.map((item, index) => {
        const isPrimary =
          item.color === 'primary' || (!item.color && index <= activeStep);
        return (
          <li
            key={
              item.id ||
              (typeof item.title === 'string' || typeof item.title === 'number'
                ? item.title
                : index)
            }
            aria-current={index === activeStep ? 'step' : undefined}
            data-content={item.icon ? undefined : index + 1}
            className={cls('step', {
              'step-primary': isPrimary,
              'step-secondary': item.color === 'secondary',
              'step-accent': item.color === 'accent',
              'step-neutral': item.color === 'neutral',
              'step-info': item.color === 'info',
              'step-success': item.color === 'success',
              'step-warning': item.color === 'warning',
              'step-error': item.color === 'error'
            })}
          >
            {item.icon && <span className='step-icon'>{item.icon}</span>}
            {item.title}
          </li>
        );
      })}
    </ol>
  );
};

export default Steps;
