import { useEffect, useRef } from 'react';
import cls from 'classnames';

import type { DrawerType } from '@/types';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  side = 'left',
  className
}: DrawerType) => {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const previousFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (onClose && !event.defaultPrevented) {
          event.preventDefault();
          onClose();
        }
        return;
      }

      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) {
          event.preventDefault();
          panelRef.current.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !panelRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !panelRef.current.contains(document.activeElement)
        ) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocused?.focus();
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={cls('drawer', className, {
        'drawer-open': isOpen,
        'drawer-end': side === 'right'
      })}
    >
      <input
        type='checkbox'
        className='drawer-toggle'
        checked={isOpen}
        onChange={() => undefined}
        tabIndex={-1}
        aria-hidden='true'
      />
      <div className='drawer-content' />
      <div
        className='drawer-side z-50'
        aria-hidden={!isOpen || undefined}
        inert={!isOpen ? true : undefined}
      >
        <button
          type='button'
          tabIndex={-1}
          className='drawer-overlay'
          onClick={onClose}
          data-testid='drawer-overlay'
          aria-label='Close drawer overlay'
        />
        <div
          ref={panelRef}
          tabIndex={-1}
          role='dialog'
          aria-modal={isOpen ? 'true' : undefined}
          aria-label={typeof title === 'string' ? title : 'Drawer'}
          className='menu p-4 w-80 max-w-[85vw] min-h-full bg-base-200 text-base-content outline-none'
        >
          <div className='flex justify-between items-center mb-4'>
            {title && <h3 className='font-bold text-lg'>{title}</h3>}
            <button
              type='button'
              className='btn btn-sm btn-circle btn-ghost'
              onClick={onClose}
              aria-label='Close drawer'
            >
              ✕
            </button>
          </div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Drawer;
