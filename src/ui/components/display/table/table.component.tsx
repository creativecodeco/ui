import { isValidElement } from 'react';
import cls from 'classnames';

import type { TableType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const isRenderableCell = (value: unknown): value is React.ReactNode =>
  value === null ||
  value === undefined ||
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean' ||
  isValidElement(value);

const getAriaSort = (
  sortable?: boolean,
  isCurrent?: boolean,
  direction?: 'asc' | 'desc'
): 'ascending' | 'descending' | 'none' | undefined => {
  if (!sortable) {
    return undefined;
  }

  if (!isCurrent) {
    return 'none';
  }

  if (direction === 'asc') {
    return 'ascending';
  }

  if (direction === 'desc') {
    return 'descending';
  }

  return 'none';
};

const Table = <T extends Record<string, unknown>>({
  ref,
  columns,
  data,
  size,
  zebra = true,
  compact,
  hover = true,
  pinRows = false,
  pinCols = false,
  caption,
  ariaLabel,
  emptyMessage,
  loading = false,
  loadingRows = 3,
  sortKey,
  sortDirection,
  onSort,
  onRowClick,
  className,
  ...restProps
}: TableType<T>) => {
  const safeLoadingRows = Number.isFinite(loadingRows)
    ? Math.max(1, Math.min(Math.floor(loadingRows), 20))
    : 3;

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className='overflow-x-auto'
      tabIndex={0}
      role={ariaLabel ? 'region' : undefined}
      aria-label={ariaLabel}
    >
      <table
        aria-busy={loading || undefined}
        className={cls('table w-full', className, {
          [`table-${size}`]: Boolean(size),
          'table-zebra': zebra,
          'table-xs': compact && !size,
          'table-pin-rows': pinRows,
          'table-pin-cols': pinCols
        })}
      >
        {caption ? (
          <caption className='caption-top py-2 text-sm text-base-content/70'>
            {caption}
          </caption>
        ) : null}
        <thead>
          <tr>
            {columns.map((col) => {
              const isSorted = sortKey === col.key;
              const ariaSort = getAriaSort(
                col.sortable,
                isSorted,
                sortDirection
              );
              const sortIndicator = isSorted
                ? sortDirection === 'asc'
                  ? '▲'
                  : sortDirection === 'desc'
                    ? '▼'
                    : '↕'
                : '↕';

              return (
                <th
                  key={col.key}
                  scope='col'
                  aria-sort={ariaSort}
                  className={col.className}
                >
                  {col.sortable && onSort ? (
                    <button
                      type='button'
                      className='inline-flex items-center gap-1 font-inherit hover:opacity-80 cursor-pointer'
                      onClick={() => onSort(col.key)}
                    >
                      <span>{col.header}</span>
                      <span aria-hidden='true' className='text-xs opacity-70'>
                        {sortIndicator}
                      </span>
                    </button>
                  ) : (
                    col.header
                  )}
                </th>
              );
            })}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            Array.from({ length: safeLoadingRows }).map((_, rowIdx) => (
              <tr key={`skeleton-row-${rowIdx}`} aria-hidden='true'>
                {columns.map((col) => (
                  <td key={col.key} className={col.className}>
                    <div className='skeleton h-4 w-full' />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 && emptyMessage !== undefined ? (
            <tr>
              <td
                colSpan={Math.max(columns.length, 1)}
                className='text-center py-6 text-base-content/70'
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => {
              const rawId = Object.hasOwn(row, 'id') ? row.id : undefined;
              const rawKey = Object.hasOwn(row, 'key') ? row.key : undefined;
              const rowKey =
                typeof rawId === 'string' || typeof rawId === 'number'
                  ? rawId
                  : typeof rawKey === 'string' || typeof rawKey === 'number'
                    ? rawKey
                    : `row-${rowIndex}`;

              const handleRowKeyDown = onRowClick
                ? (event: React.KeyboardEvent<HTMLTableRowElement>) => {
                    if (
                      event.target === event.currentTarget &&
                      (event.key === 'Enter' || event.key === ' ')
                    ) {
                      event.preventDefault();
                      onRowClick(row, rowIndex);
                    }
                  }
                : undefined;

              return (
                <tr
                  key={rowKey}
                  tabIndex={onRowClick ? 0 : undefined}
                  onClick={
                    onRowClick ? () => onRowClick(row, rowIndex) : undefined
                  }
                  onKeyDown={handleRowKeyDown}
                  className={cls({
                    'row-hover': hover,
                    'cursor-pointer': Boolean(onRowClick)
                  })}
                >
                  {columns.map((col) => {
                    const cellValue = Object.hasOwn(row, col.key)
                      ? row[col.key]
                      : undefined;
                    return (
                      <td key={col.key} className={col.className}>
                        {col.render
                          ? col.render(row, rowIndex)
                          : isRenderableCell(cellValue)
                            ? cellValue
                            : null}
                      </td>
                    );
                  })}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
