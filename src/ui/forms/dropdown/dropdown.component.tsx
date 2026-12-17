import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import cls from 'classnames';
import { FaSortDown } from 'react-icons/fa';
import { useOnClickOutside } from 'usehooks-ts';

import { TextBox } from '../textbox';
import type { DropdownOption, DropdownType, TextBoxRef } from '@/types';

const Dropdown = forwardRef<TextBoxRef, DropdownType>(
  (
    {
      name,
      options = [],
      disabled,
      readOnly,
      onChange,
      onTextChange,
      onFocus,
      value,
      className,
      ...otherProps
    },
    ref
  ) => {
    const [label, setLabel] = useState('');
    const [open, setOpen] = useState(false);
    const [valueFilter, setValueFilter] = useState<string | undefined>();

    const isLocked = Boolean(disabled || readOnly);
    const refOutside = useRef<HTMLDivElement>(null!);

    const handleClickOutside = () => {
      if (!open) {
        return;
      }

      if (!isLocked) {
        const hasOption = options.some(
          ({ label }) => String(label) === String(valueFilter)
        );

        if (!hasOption) {
          setLabel('');
          onTextChange?.();
        }
      }

      setOpen(false);
    };

    useOnClickOutside(refOutside, handleClickOutside);

    useEffect(() => {
      if (isLocked) {
        setOpen(false);
      }
    }, [isLocked]);

    useEffect(() => {
      const option = options.find(
        (option) => String(option.value) === String(value)
      );
      if (!option) {
        setLabel('');
        setValueFilter(undefined);
        return;
      }

      setLabel(option.label);
      setValueFilter(option.label);
    }, [value, options]);

    const handleFocus = useCallback(
      (event: React.FocusEvent<HTMLInputElement>) => {
        if (isLocked) {
          return;
        }
        setOpen(true);
        onFocus?.(event);
      },
      [isLocked, onFocus]
    );

    const handleSelect = useCallback(
      (option: DropdownOption) => {
        if (isLocked) {
          return;
        }
        onChange?.({
          target: { value: String(option.value) }
        } as React.ChangeEvent<HTMLInputElement>);
        setLabel(option.label);
        setOpen(false);
      },
      [isLocked, onChange]
    );

    const handleChange = useCallback(
      ({ target: { value } }: React.ChangeEvent<HTMLInputElement>) => {
        if (isLocked) {
          return;
        }
        onTextChange?.(value);
        setValueFilter(value);
        setLabel(value);
      },
      [isLocked, onTextChange]
    );

    const filterOptions = useMemo(
      () =>
        !valueFilter
          ? options
          : options.filter(({ label }) =>
              label.includes(valueFilter as string)
            ),
      [valueFilter, options]
    );

    return (
      <div ref={refOutside} className={cls('block dropdown', className)}>
        <TextBox
          {...otherProps}
          name={name}
          tabIndex={0}
          ref={ref}
          disabled={disabled}
          readOnly={readOnly}
          rightButton
          rightIcon={FaSortDown}
          onFocus={handleFocus}
          onChange={handleChange}
          value={label}
        />
        {open && !isLocked && (
          <ul
            className='z-1 bg-base-100 shadow rounded-box w-full dropdown-content menu'
            id={`options-${name}`}
            role='listbox'
            data-testid={`options-${name}`}
          >
            {filterOptions.map((option) => (
              <li key={option.value}>
                <button
                  type='button'
                  role='option'
                  disabled={isLocked}
                  aria-selected={String(option.value) === String(value)}
                  onClick={() => handleSelect(option)}
                  className='w-full text-left'
                >
                  {option.label}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    );
  }
);

export default Dropdown;
