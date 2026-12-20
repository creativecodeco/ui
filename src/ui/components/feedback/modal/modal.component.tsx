import { useEffect, useId, useRef } from 'react';
import cls from 'classnames';

import type { ModalType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

const Modal = ({
  ref,
  isOpen,
  onClose,
  title,
  children,
  actions,
  size = 'md',
  position,
  closeOnBackdropClick = true,
  closeOnEscape = true,
  className,
  ...restProps
}: ModalType) => {
  const titleId = useId();
  const modalBoxRef = useRef<HTMLDivElement>(null);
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

    modalBoxRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (closeOnEscape && onCloseRef.current && !event.defaultPrevented) {
          event.preventDefault();
          onCloseRef.current();
        }
        return;
      }

      if (event.key === 'Tab' && modalBoxRef.current) {
        const focusables = Array.from(
          modalBoxRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        );
        if (focusables.length === 0) {
          event.preventDefault();
          modalBoxRef.current.focus();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (event.shiftKey) {
          if (
            document.activeElement === first ||
            !modalBoxRef.current.contains(document.activeElement)
          ) {
            event.preventDefault();
            last.focus();
          }
        } else if (
          document.activeElement === last ||
          !modalBoxRef.current.contains(document.activeElement)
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
  }, [isOpen, closeOnEscape]);

  if (!isOpen) return null;

  return (
    <dialog
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('modal modal-open', {
        [`modal-${position}`]: Boolean(position)
      })}
      open
      aria-modal='true'
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title ? 'Modal dialog' : undefined}
    >
      <div
        ref={modalBoxRef}
        tabIndex={-1}
        className={cls('modal-box w-11/12 outline-none', className, {
          'max-w-xs': size === 'xs',
          'max-w-sm': size === 'sm',
          'max-w-lg': size === 'md',
          'max-w-3xl': size === 'lg',
          'max-w-5xl': size === 'xl'
        })}
      >
        {onClose && (
          <button
            type='button'
            className='btn btn-sm btn-circle btn-ghost absolute right-2 top-2'
            onClick={onClose}
            aria-label='Close'
          >
            ✕
          </button>
        )}
        {title && (
          <h3 id={titleId} className='font-bold text-lg mb-4 pr-8'>
            {title}
          </h3>
        )}
        <div className='py-2'>{children}</div>
        {actions && <div className='modal-action'>{actions}</div>}
      </div>
      {closeOnBackdropClick && onClose && (
        <button
          type='button'
          tabIndex={-1}
          aria-label='Close modal'
          className='modal-backdrop cursor-pointer'
          onClick={onClose}
          data-testid='modal-backdrop'
        >
          close
        </button>
      )}
    </dialog>
  );
};

export default Modal;
