import cls from 'classnames';

import type { BreadcrumbType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeUrl } from '@/utils';

const Breadcrumb = ({
  ref,
  items = [],
  className,
  ...restProps
}: BreadcrumbType) => {
  return (
    <nav
      aria-label='Breadcrumb'
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('text-sm breadcrumbs', className)}
    >
      <ul>
        {items.map((item, index) => {
          const Icon = item.icon;
          const isCurrent = index === items.length - 1;
          return (
            <li
              key={
                item.href ||
                (typeof item.label === 'string' ? item.label : index)
              }
            >
              {item.href ? (
                <a
                  href={sanitizeUrl(item.href)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className='inline-flex items-center gap-2'
                >
                  {Icon && (
                    <Icon
                      aria-hidden='true'
                      className='stroke-current w-4 h-4'
                    />
                  )}
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isCurrent ? 'page' : undefined}
                  className='inline-flex items-center gap-2'
                >
                  {Icon && (
                    <Icon
                      aria-hidden='true'
                      className='stroke-current w-4 h-4'
                    />
                  )}
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default Breadcrumb;
