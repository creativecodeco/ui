import { useId, useRef, useState } from 'react';
import cls from 'classnames';

import type { TabsType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Tabs = ({
  ref,
  items = [],
  activeId: controlledActiveId,
  onChange,
  variant = 'bordered',
  position,
  size = 'md',
  className,
  ...restProps
}: TabsType) => {
  const baseId = useId();
  const firstEnabledId = items.find((item) => !item.disabled)?.id ?? '';
  const [internalActiveId, setInternalActiveId] = useState(
    () => firstEnabledId
  );
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isControlled = controlledActiveId !== undefined;
  const activeId = isControlled ? controlledActiveId : internalActiveId;

  const handleTabClick = (id: string, disabled?: boolean) => {
    if (disabled) return;
    if (!isControlled) {
      setInternalActiveId(id);
    }
    onChange?.(id);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number
  ) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);

    if (enabledIndices.length === 0) return;

    const currentPos = enabledIndices.indexOf(currentIndex);
    let nextPos = -1;

    if (event.key === 'ArrowRight') {
      nextPos = (currentPos + 1) % enabledIndices.length;
    } else if (event.key === 'ArrowLeft') {
      nextPos =
        (currentPos - 1 + enabledIndices.length) % enabledIndices.length;
    } else if (event.key === 'Home') {
      nextPos = 0;
    } else if (event.key === 'End') {
      nextPos = enabledIndices.length - 1;
    }

    if (nextPos !== -1) {
      event.preventDefault();
      const targetIndex = enabledIndices[nextPos];
      const targetItem = items[targetIndex];
      handleTabClick(targetItem.id, targetItem.disabled);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  const matchedItem = items.find(
    (item) => item.id === activeId && !item.disabled
  );
  const activeItem =
    matchedItem ??
    (!isControlled
      ? items.find((item) => item.id === firstEnabledId && !item.disabled)
      : undefined);

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls({ 'flex flex-col-reverse': position === 'bottom' })}
    >
      <div
        role='tablist'
        className={cls('tabs flex-wrap', className, {
          'tabs-border': variant === 'bordered' || variant === 'border',
          'tabs-lift': variant === 'lifted' || variant === 'lift',
          'tabs-box': variant === 'boxed' || variant === 'box',
          'tabs-top': position === 'top',
          'tabs-bottom': position === 'bottom',
          [`tabs-${size}`]: Boolean(size)
        })}
      >
        {items.map((item, index) => {
          const Icon = item.icon;
          const isActive = item.id === activeItem?.id;
          const isTabbable =
            !item.disabled &&
            (isActive || (!activeItem && item.id === firstEnabledId));
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;
          return (
            <button
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              id={tabId}
              type='button'
              key={item.id}
              role='tab'
              tabIndex={isTabbable ? 0 : -1}
              aria-selected={isActive}
              aria-controls={panelId}
              className={cls('tab', {
                'tab-active': isActive,
                'tab-disabled': item.disabled
              })}
              onClick={() => handleTabClick(item.id, item.disabled)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              disabled={item.disabled}
            >
              {Icon && (
                <Icon
                  aria-hidden='true'
                  className='mr-2 inline-block h-4 w-4'
                />
              )}
              {item.label}
            </button>
          );
        })}
      </div>
      {activeItem?.content !== undefined && activeItem?.content !== null && (
        <div
          id={`${baseId}-panel-${activeItem.id}`}
          aria-labelledby={`${baseId}-tab-${activeItem.id}`}
          tabIndex={0}
          className='py-4'
          role='tabpanel'
          data-testid='tab-content'
        >
          {activeItem.content}
        </div>
      )}
    </div>
  );
};

export default Tabs;
