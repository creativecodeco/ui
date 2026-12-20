import { useId, useRef, useState } from 'react';
import cls from 'classnames';
import { useOnClickOutside } from 'usehooks-ts';

import type { ActionDropdownType } from '@/types';
import { mergeRefs, omitUnsafeHtmlProps } from '@/utils';

const ActionDropdown = ({
  ref,
  label,
  items = [],
  children,
  position = 'bottom',
  align = 'start',
  hover = false,
  open = false,
  color,
  size = 'md',
  className,
  ...restProps
}: ActionDropdownType) => {
  const menuId = useId();
  const [internalOpen, setInternalOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null!);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const isExpanded = Boolean(open || internalOpen);

  useOnClickOutside(containerRef, () => {
    if (internalOpen) {
      setInternalOpen(false);
    }
  });

  const focusItem = (startIndex: number, step: 1 | -1) => {
    const enabledIndices = items
      .map((item, idx) => (item.disabled ? -1 : idx))
      .filter((idx) => idx !== -1);
    if (enabledIndices.length === 0) return;

    const currentPos = enabledIndices.indexOf(startIndex);
    let nextPos: number;
    if (currentPos === -1) {
      nextPos = step === 1 ? 0 : enabledIndices.length - 1;
    } else {
      nextPos =
        (currentPos + step + enabledIndices.length) % enabledIndices.length;
    }
    itemRefs.current[enabledIndices[nextPos]]?.focus();
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setInternalOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={mergeRefs(containerRef, ref)}
      onKeyDown={handleKeyDown}
      className={cls(
        'dropdown',
        {
          [`dropdown-${position}`]: Boolean(position),
          [`dropdown-${align}`]: Boolean(align),
          'dropdown-hover': hover,
          'dropdown-open': isExpanded
        },
        className
      )}
    >
      <button
        ref={triggerRef}
        type='button'
        aria-haspopup='true'
        aria-expanded={isExpanded}
        aria-controls={menuId}
        onClick={() => setInternalOpen((prev) => !prev)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setInternalOpen(true);
            focusItem(-1, 1);
          } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            setInternalOpen(true);
            focusItem(-1, -1);
          }
        }}
        className={cls('btn', {
          [`btn-${color}`]: Boolean(color),
          [`btn-${size}`]: Boolean(size)
        })}
      >
        {label}
      </button>
      {children ? (
        <div
          id={menuId}
          className='dropdown-content bg-base-100 rounded-box z-50 p-4 shadow-sm'
        >
          {children}
        </div>
      ) : (
        <ul
          id={menuId}
          className='dropdown-content menu bg-base-100 rounded-box z-50 w-52 p-2 shadow-sm'
        >
          {items.map((item, index) => (
            <li
              key={item.id ?? index}
              className={cls({ 'menu-disabled': item.disabled })}
            >
              <button
                ref={(el) => {
                  itemRefs.current[index] = el;
                }}
                type='button'
                disabled={item.disabled}
                onKeyDown={(e) => {
                  if (e.key === 'ArrowDown') {
                    e.preventDefault();
                    focusItem(index, 1);
                  } else if (e.key === 'ArrowUp') {
                    e.preventDefault();
                    focusItem(index, -1);
                  }
                }}
                onClick={(e) => {
                  if (item.disabled) return;
                  item.onClick?.();
                  setInternalOpen(false);
                  e.currentTarget.blur();
                }}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ActionDropdown;
