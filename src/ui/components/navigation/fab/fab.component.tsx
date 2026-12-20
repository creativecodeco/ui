import { useRef, useState } from 'react';
import cls from 'classnames';

import type { FabType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Fab = ({
  ref,
  icon = '+',
  color = 'primary',
  actions = [],
  mainAction,
  flower = false,
  closeIcon,
  className,
  ...restProps
}: FabType) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setIsOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      onKeyDown={handleKeyDown}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsOpen(false);
        }
      }}
      className={cls(
        'fab',
        {
          'fab-flower': flower
        },
        className
      )}
    >
      <button
        ref={triggerRef}
        type='button'
        aria-label='Open actions'
        aria-expanded={isOpen}
        aria-haspopup='true'
        onClick={() => setIsOpen((prev) => !prev)}
        className={cls('btn btn-lg btn-circle', {
          [`btn-${color}`]: Boolean(color)
        })}
      >
        {icon}
      </button>
      {mainAction && (
        <div className='fab-main-action'>
          {mainAction.label && <span>{mainAction.label}</span>}
          <button
            type='button'
            aria-label={
              typeof mainAction.label === 'string'
                ? mainAction.label
                : 'Main action'
            }
            onClick={(e) => {
              mainAction.onClick?.();
              setIsOpen(false);
              e.currentTarget.blur();
            }}
            className={cls('btn btn-circle btn-lg', {
              [`btn-${mainAction.color ?? color}`]: Boolean(
                mainAction.color ?? color
              )
            })}
          >
            {mainAction.icon}
          </button>
        </div>
      )}
      {closeIcon && (
        <div className='fab-close'>
          <button
            type='button'
            aria-label='Close actions'
            onClick={(e) => {
              setIsOpen(false);
              e.currentTarget.blur();
            }}
            className='btn btn-circle btn-lg btn-error'
          >
            {closeIcon}
          </button>
        </div>
      )}
      {actions.map((action, index) => (
        <div key={action.id ?? index}>
          {action.label && <span>{action.label}</span>}
          <button
            type='button'
            aria-label={
              typeof action.label === 'string'
                ? action.label
                : `Action ${index + 1}`
            }
            onClick={(e) => {
              action.onClick?.();
              setIsOpen(false);
              e.currentTarget.blur();
            }}
            className={cls('btn btn-lg btn-circle', {
              [`btn-${action.color}`]: Boolean(action.color)
            })}
          >
            {action.icon}
          </button>
        </div>
      ))}
    </div>
  );
};

export default Fab;
