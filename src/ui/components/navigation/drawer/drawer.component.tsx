import { useEffect, useId, useRef } from 'react';
import cls from 'classnames';

import type { DrawerType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Drawer = ({
  ref,
  isOpen,
  onClose,
  title,
  children,
  side = 'left',
  className,
  ...restProps
}: DrawerType) => {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!isOpen) return;

    const previousFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (onCloseRef.current && !event.defaultPrevented) {
          event.preventDefault();
          onCloseRef.current();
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
      document.body.style.overflow = previousOverflow;
      previousFocused?.focus();
    };
  }, [isOpen]);

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('drawer', className, {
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
          className='drawer-overlay cursor-pointer'
          onClick={onClose}
          data-testid='drawer-overlay'
          aria-label='Close drawer overlay'
        />
        <div
          ref={panelRef}
          tabIndex={-1}
          role='dialog'
          aria-modal={isOpen ? 'true' : undefined}
          aria-labelledby={title ? titleId : undefined}
          aria-label={!title ? 'Drawer' : undefined}
          className='flex flex-col p-4 w-80 max-w-[85vw] min-h-full bg-base-200 text-base-content outline-none'
        >
          <div className='flex justify-between items-center mb-4'>
            {title && (
              <h3 id={titleId} className='font-bold text-lg'>
                {title}
              </h3>
            )}
            <button
              type='button'
              className='btn btn-sm btn-circle btn-ghost ml-auto'
              onClick={onClose}
              aria-label='Close drawer'
            >
              ✕
            </button>
          </div>
          <div className='flex-1'>{children}</div>
        </div>
      </div>
    </div>
  );
};

export default Drawer;
