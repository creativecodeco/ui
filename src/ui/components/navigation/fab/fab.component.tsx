import cls from 'classnames';

import type { FabType } from '@/types';

const Fab = ({
  icon = '+',
  color = 'primary',
  actions = [],
  mainAction,
  flower = false,
  closeIcon,
  className
}: FabType) => {
  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  };

  return (
    <div
      onKeyDown={handleKeyDown}
      className={cls(
        'fab',
        {
          'fab-flower': flower
        },
        className
      )}
    >
      <div
        tabIndex={0}
        role='button'
        aria-label='Open actions'
        className={cls('btn btn-lg btn-circle', {
          [`btn-${color}`]: Boolean(color)
        })}
      >
        {icon}
      </div>
      {mainAction && (
        <div className='fab-main-action'>
          {mainAction.label && <span>{mainAction.label}</span>}
          <button
            type='button'
            onClick={mainAction.onClick}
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
            onClick={(e) => e.currentTarget.blur()}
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
            onClick={action.onClick}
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
