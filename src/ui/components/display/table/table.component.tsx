import { isValidElement } from 'react';
import cls from 'classnames';

import type { TableType } from '@/types';

const isRenderableCell = (value: unknown): value is React.ReactNode =>
  value === null ||
  value === undefined ||
  typeof value === 'string' ||
  typeof value === 'number' ||
  typeof value === 'boolean' ||
  isValidElement(value);

const Table = <T extends Record<string, unknown>>({
  columns,
  data,
  size,
  zebra = true,
  compact,
  hover = true,
  pinRows = false,
  pinCols = false,
  className
}: TableType<T>) => {
  return (
    <div className='overflow-x-auto'>
      <table
        className={cls('table w-full', className, {
          [`table-${size}`]: Boolean(size),
          'table-zebra': zebra,
          'table-xs': compact && !size,
          'table-pin-rows': pinRows,
          'table-pin-cols': pinCols
        })}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key}>{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => {
            const rawId = Object.hasOwn(row, 'id') ? row.id : undefined;
            const rawKey = Object.hasOwn(row, 'key') ? row.key : undefined;
            const rowKey =
              typeof rawId === 'string' || typeof rawId === 'number'
                ? rawId
                : typeof rawKey === 'string' || typeof rawKey === 'number'
                  ? rawKey
                  : `row-${rowIndex}`;
            return (
              <tr key={rowKey} className={cls({ 'row-hover': hover })}>
                {columns.map((col) => {
                  const cellValue = Object.hasOwn(row, col.key)
                    ? row[col.key]
                    : undefined;
                  return (
                    <td key={col.key}>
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
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
