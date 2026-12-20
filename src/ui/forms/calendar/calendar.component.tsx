import { useEffect, useMemo, useRef, useState } from 'react';
import cls from 'classnames';

import type { CalendarType } from '@/types';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December'
] as const;

interface DateParts {
  year: number;
  month: number;
  day: number;
}

const getDaysInMonth = (year: number, month: number): number => {
  const date = new Date(0);
  date.setFullYear(year, month + 1, 0);
  return date.getDate();
};

const getMonthStartDay = (year: number, month: number): number => {
  const date = new Date(0);
  date.setFullYear(year, month, 1);
  return date.getDay();
};

const parseStrictDate = (dateStr?: string): DateParts | null => {
  if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    return null;
  }
  const [y, m, d] = dateStr.split('-').map(Number);
  if (y < 1 || y > 9999 || m < 1 || m > 12) {
    return null;
  }
  const maxDay = getDaysInMonth(y, m - 1);
  if (d < 1 || d > maxDay) {
    return null;
  }
  return { year: y, month: m - 1, day: d };
};

const toComparableDate = (parts: DateParts): number =>
  parts.year * 10000 + (parts.month + 1) * 100 + parts.day;

const parseDateParts = (dateStr?: string): DateParts => {
  const parsed = parseStrictDate(dateStr);
  if (parsed) {
    return parsed;
  }
  const now = new Date();
  return {
    year: now.getFullYear(),
    month: now.getMonth(),
    day: now.getDate()
  };
};

const formatDate = (year: number, month: number, day: number) => {
  const yyyy = String(year).padStart(4, '0');
  const mm = String(month + 1).padStart(2, '0');
  const dd = String(day).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
};

const Calendar = ({
  value,
  onChange,
  minDate,
  maxDate,
  color = 'primary',
  locale,
  className
}: CalendarType) => {
  const initial = parseDateParts(value);
  const [viewYear, setViewYear] = useState<number>(initial.year);
  const [viewMonth, setViewMonth] = useState<number>(initial.month);
  const dayRefs = useRef<Record<number, HTMLButtonElement | null>>({});

  useEffect(() => {
    const parsed = parseStrictDate(value);
    if (parsed) {
      setViewYear(parsed.year);
      setViewMonth(parsed.month);
    }
  }, [value]);

  const weekdays = useMemo(() => {
    if (!locale) return WEEKDAYS;
    const fmt = new Intl.DateTimeFormat(locale, {
      weekday: 'short',
      timeZone: 'UTC'
    });
    // Jan 4, 2026 is Sunday
    return Array.from({ length: 7 }, (_, idx) =>
      fmt.format(new Date(Date.UTC(2026, 0, 4 + idx)))
    );
  }, [locale]);

  const monthLabel = useMemo(() => {
    if (!locale) return MONTHS[viewMonth];
    const fmt = new Intl.DateTimeFormat(locale, {
      month: 'long',
      timeZone: 'UTC'
    });
    return fmt.format(new Date(Date.UTC(viewYear, viewMonth, 1)));
  }, [locale, viewYear, viewMonth]);

  const todayStr = useMemo(() => {
    const now = new Date();
    return formatDate(now.getFullYear(), now.getMonth(), now.getDate());
  }, []);

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const startDay = getMonthStartDay(viewYear, viewMonth);

  const calendarWeeks = useMemo(() => {
    const cells: Array<{ id: string; day: number | null }> = [
      ...Array.from({ length: startDay }, (_, i) => ({
        id: `${viewYear}-${viewMonth}-lead-${i}`,
        day: null
      })),
      ...Array.from({ length: daysInMonth }, (_, i) => ({
        id: formatDate(viewYear, viewMonth, i + 1),
        day: i + 1
      }))
    ];
    let trailIdx = 0;
    while (cells.length % 7 !== 0) {
      cells.push({
        id: `${viewYear}-${viewMonth}-trail-${trailIdx}`,
        day: null
      });
      trailIdx += 1;
    }

    const weeks: Array<{
      id: string;
      cells: Array<{ id: string; day: number | null }>;
    }> = [];
    for (let i = 0; i < cells.length; i += 7) {
      weeks.push({
        id: `${viewYear}-${viewMonth}-week-${i / 7}`,
        cells: cells.slice(i, i + 7)
      });
    }
    return weeks;
  }, [daysInMonth, startDay, viewMonth, viewYear]);

  const parsedMin = parseStrictDate(minDate);
  const parsedMax = parseStrictDate(maxDate);
  const minComparable = parsedMin ? toComparableDate(parsedMin) : null;
  const maxComparable = parsedMax ? toComparableDate(parsedMax) : null;

  const isPrevDisabled = viewYear <= 1 && viewMonth === 0;
  const isNextDisabled = viewYear >= 9999 && viewMonth === 11;

  const handlePrevMonth = () => {
    if (isPrevDisabled) return;
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (isNextDisabled) return;
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const isDateDisabled = (year: number, month: number, day: number) => {
    const current = toComparableDate({ year, month, day });
    if (minComparable !== null && current < minComparable) return true;
    if (maxComparable !== null && current > maxComparable) return true;
    return false;
  };

  const handleDayKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    day: number
  ) => {
    let delta = 0;
    if (event.key === 'ArrowRight') delta = 1;
    else if (event.key === 'ArrowLeft') delta = -1;
    else if (event.key === 'ArrowDown') delta = 7;
    else if (event.key === 'ArrowUp') delta = -7;

    if (delta === 0) return;
    event.preventDefault();
    const targetDay = Math.min(daysInMonth, Math.max(1, day + delta));
    dayRefs.current[targetDay]?.focus();
  };

  return (
    <div
      className={cls(
        'bg-base-100 border border-base-300 shadow-lg rounded-box p-4 w-72 max-w-full',
        className
      )}
      role='group'
      aria-label='Calendar'
    >
      <div className='flex items-center justify-between mb-3'>
        <button
          type='button'
          aria-label='Previous month'
          disabled={isPrevDisabled}
          onClick={handlePrevMonth}
          className='btn btn-xs btn-ghost btn-square'
        >
          ‹
        </button>
        <span className='font-semibold text-sm' aria-live='polite'>
          {monthLabel} {viewYear}
        </span>
        <button
          type='button'
          aria-label='Next month'
          disabled={isNextDisabled}
          onClick={handleNextMonth}
          className='btn btn-xs btn-ghost btn-square'
        >
          ›
        </button>
      </div>
      <table
        role='grid'
        aria-label={`${monthLabel} ${viewYear}`}
        className='w-full border-separate border-spacing-1'
      >
        <thead>
          <tr>
            {weekdays.map((day) => (
              <th
                key={day}
                scope='col'
                className='text-center text-xs font-normal opacity-60 pb-1'
              >
                {day}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {calendarWeeks.map((week) => (
            <tr key={week.id}>
              {week.cells.map((cell) => {
                if (cell.day === null) {
                  return <td key={cell.id} className='p-0 text-center' />;
                }

                const day = cell.day;
                const dateStr = cell.id;
                const isSelected = value === dateStr;
                const isToday = todayStr === dateStr;
                const disabled = isDateDisabled(viewYear, viewMonth, day);

                return (
                  <td key={dateStr} className='p-0 text-center'>
                    <button
                      ref={(el) => {
                        dayRefs.current[day] = el;
                      }}
                      type='button'
                      title={dateStr}
                      disabled={disabled}
                      aria-pressed={isSelected}
                      aria-current={isToday ? 'date' : undefined}
                      onClick={() => !disabled && onChange?.(dateStr)}
                      onKeyDown={(e) => handleDayKeyDown(e, day)}
                      className={cls('btn btn-xs btn-square', {
                        [`btn-${color}`]: isSelected,
                        'btn-ghost': !isSelected,
                        'ring-1 ring-primary/50': isToday && !isSelected
                      })}
                    >
                      {day}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Calendar;
