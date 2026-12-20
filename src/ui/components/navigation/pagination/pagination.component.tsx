import cls from 'classnames';

import type { PaginationType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const MAX_VISIBLE_PAGES = 9;

type PageToken = number | 'ellipsis-start' | 'ellipsis-end';

const buildPageTokens = (
  currentPage: number,
  totalPages: number
): PageToken[] => {
  if (totalPages <= 0) {
    return [];
  }

  if (totalPages <= MAX_VISIBLE_PAGES) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const tokens: PageToken[] = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) {
    tokens.push('ellipsis-start');
  }

  for (let p = windowStart; p <= windowEnd; p += 1) {
    tokens.push(p);
  }

  if (windowEnd < totalPages - 1) {
    tokens.push('ellipsis-end');
  }

  tokens.push(totalPages);
  return tokens;
};

const Pagination = ({
  ref,
  currentPage,
  totalPages,
  onPageChange,
  size = 'md',
  className,
  ...restProps
}: PaginationType) => {
  const safeTotalPages =
    Number.isFinite(totalPages) && totalPages > 0 ? Math.floor(totalPages) : 0;
  const isCurrentValid = Number.isFinite(currentPage);
  const safeCurrentPage = isCurrentValid
    ? Math.min(
        Math.max(Math.floor(currentPage), 1),
        Math.max(safeTotalPages, 1)
      )
    : 1;
  const pageTokens = buildPageTokens(safeCurrentPage, safeTotalPages);
  const isPrevDisabled =
    safeTotalPages <= 0 || !isCurrentValid || safeCurrentPage <= 1;
  const isNextDisabled =
    safeTotalPages <= 0 || !isCurrentValid || safeCurrentPage >= safeTotalPages;

  return (
    <nav
      aria-label='Pagination'
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('join', className)}
    >
      <button
        type='button'
        className={cls('join-item btn', {
          [`btn-${size}`]: Boolean(size)
        })}
        onClick={() => {
          if (!isPrevDisabled) {
            onPageChange(Math.max(1, safeCurrentPage - 1));
          }
        }}
        disabled={isPrevDisabled}
        aria-label='Previous page'
      >
        «
      </button>

      {pageTokens.map((token) =>
        typeof token === 'number' ? (
          <button
            type='button'
            key={token}
            aria-label={`Page ${token}`}
            aria-current={
              isCurrentValid && token === safeCurrentPage ? 'page' : undefined
            }
            className={cls('join-item btn', {
              'btn-active': isCurrentValid && token === safeCurrentPage,
              [`btn-${size}`]: Boolean(size)
            })}
            onClick={() => onPageChange(token)}
          >
            {token}
          </button>
        ) : (
          <span
            key={token}
            aria-hidden='true'
            className={cls('join-item btn btn-disabled', {
              [`btn-${size}`]: Boolean(size)
            })}
          >
            …
          </span>
        )
      )}

      <button
        type='button'
        className={cls('join-item btn', {
          [`btn-${size}`]: Boolean(size)
        })}
        onClick={() => {
          if (!isNextDisabled) {
            onPageChange(Math.min(safeTotalPages, safeCurrentPage + 1));
          }
        }}
        disabled={isNextDisabled}
        aria-label='Next page'
      >
        »
      </button>
    </nav>
  );
};

export default Pagination;
