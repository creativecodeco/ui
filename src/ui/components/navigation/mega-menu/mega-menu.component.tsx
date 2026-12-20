import { useId, useRef, useState } from 'react';
import cls from 'classnames';
import { useOnClickOutside } from 'usehooks-ts';

import type { MegaMenuType } from '@/types';
import { mergeRefs, omitUnsafeHtmlProps, sanitizeUrl } from '@/utils';

const getSafeRel = (target?: string, rel?: string): string | undefined => {
  const normalizedTarget = target?.trim().toLowerCase();
  const opensNewContext = Boolean(
    normalizedTarget &&
    normalizedTarget !== '_self' &&
    normalizedTarget !== '_parent' &&
    normalizedTarget !== '_top'
  );
  if (!opensNewContext) return rel;
  return Array.from(
    new Set([
      ...(rel
        ? rel
            .split(/\s+/)
            .filter(
              (token) => Boolean(token) && token.toLowerCase() !== 'opener'
            )
        : []),
      'noopener',
      'noreferrer'
    ])
  ).join(' ');
};

const MegaMenu = ({
  ref,
  items = [],
  size = 'md',
  variant = 'default',
  vertical = false,
  className,
  ...restProps
}: MegaMenuType) => {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLElement>(null!);
  const triggerRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useOnClickOutside(navRef, () => {
    if (openIndex !== null) {
      setOpenIndex(null);
    }
  });

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      const prevOpen = openIndex;
      setOpenIndex(null);
      if (prevOpen !== null) {
        triggerRefs.current[prevOpen]?.focus();
      } else if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    }
  };

  return (
    <nav
      {...omitUnsafeHtmlProps(restProps)}
      ref={mergeRefs(navRef, ref)}
      aria-label='Mega menu'
      onKeyDown={handleKeyDown}
      className={cls(
        'megamenu flex gap-1',
        {
          [`megamenu-${size}`]: Boolean(size),
          'megamenu-wide': variant === 'wide',
          'megamenu-full w-full': variant === 'full',
          'flex-col items-start': vertical,
          'flex-row items-center': !vertical
        },
        className
      )}
    >
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        return (
          <div
            key={item.id ?? idx}
            className={cls('dropdown dropdown-bottom', {
              'dropdown-open': isOpen
            })}
          >
            <button
              ref={(el) => {
                triggerRefs.current[idx] = el;
              }}
              type='button'
              aria-haspopup='true'
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() =>
                setOpenIndex((prev) => (prev === idx ? null : idx))
              }
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown' && !isOpen) {
                  e.preventDefault();
                  setOpenIndex(idx);
                }
              }}
              className={cls('btn btn-ghost', {
                [`btn-${size}`]: Boolean(size),
                'btn-active': item.active || isOpen
              })}
            >
              {item.label}
            </button>
            <div
              id={panelId}
              className={cls(
                'dropdown-content bg-base-100 rounded-box z-50 p-6 shadow-lg border border-base-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6',
                {
                  'w-screen max-w-md sm:max-w-2xl md:min-w-max':
                    variant === 'default',
                  'w-screen max-w-4xl': variant === 'wide',
                  'w-screen max-w-6xl': variant === 'full'
                }
              )}
            >
              {(item.columns ?? []).map((col, colIdx) => (
                <div key={col.id ?? colIdx}>
                  {col.title && (
                    <h6 className='font-semibold text-xs uppercase opacity-60 mb-2'>
                      {col.title}
                    </h6>
                  )}
                  <ul className='menu p-0 gap-1'>
                    {(col.links ?? []).map((link, linkIdx) => (
                      <li key={link.id ?? linkIdx}>
                        {link.href ? (
                          <a
                            href={sanitizeUrl(link.href)}
                            target={link.target}
                            rel={getSafeRel(link.target, link.rel)}
                            onClick={() => {
                              link.onClick?.();
                              setOpenIndex(null);
                            }}
                            className='flex flex-col items-start'
                          >
                            <span className='font-medium'>{link.label}</span>
                            {link.description && (
                              <span className='text-xs opacity-60'>
                                {link.description}
                              </span>
                            )}
                          </a>
                        ) : (
                          <button
                            type='button'
                            onClick={() => {
                              link.onClick?.();
                              setOpenIndex(null);
                            }}
                            className='flex flex-col items-start text-left'
                          >
                            <span className='font-medium'>{link.label}</span>
                            {link.description && (
                              <span className='text-xs opacity-60'>
                                {link.description}
                              </span>
                            )}
                          </button>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </nav>
  );
};

export default MegaMenu;
