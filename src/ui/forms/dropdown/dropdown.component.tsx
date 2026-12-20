import React, {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import cls from 'classnames';
import { useOnClickOutside } from 'usehooks-ts';

import { TextBox } from '../textbox';
import type { DropdownOption, DropdownType, TextBoxRef } from '@/types';

const DropdownChevronIcon = ({
  className,
  ...props
}: React.SVGProps<SVGSVGElement>) => (
  <svg
    aria-hidden='true'
    viewBox='0 0 20 20'
    fill='currentColor'
    width='1em'
    height='1em'
    className={className}
    {...props}
  >
    <path
      fillRule='evenodd'
      d='M5.23 7.21a.75.75 0 0 1 1.06.02L10 11.168l3.71-3.938a.75.75 0 1 1 1.08 1.04l-4.25 4.5a.75.75 0 0 1-1.08 0l-4.25-4.5a.75.75 0 0 1 .02-1.06Z'
      clipRule='evenodd'
    />
  </svg>
);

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
      rightIcon = DropdownChevronIcon,
      className,
      ...otherProps
    },
    ref
  ) => {
    const [label, setLabel] = useState('');
    const [open, setOpen] = useState(false);
    const [valueFilter, setValueFilter] = useState<string | undefined>();
    const [isFiltering, setIsFiltering] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    const isLocked = Boolean(disabled || readOnly);
    const refOutside = useRef<HTMLDivElement>(null!);
    const listboxId = `options-${name}`;

    const selectedOption = useMemo(
      () => options.find((option) => String(option.value) === String(value)),
      [options, value]
    );

    const handleClickOutside = () => {
      if (!open) {
        return;
      }

      if (!isLocked) {
        const hasOption = options.some(
          ({ label: optLabel }) =>
            String(optLabel).toLowerCase() ===
            String(valueFilter ?? '').toLowerCase()
        );

        if (!hasOption) {
          setLabel(selectedOption?.label ?? '');
          onTextChange?.();
        }
      }

      setIsFiltering(false);
      setActiveIndex(-1);
      setOpen(false);
    };

    useOnClickOutside(refOutside, handleClickOutside);

    useEffect(() => {
      if (isLocked) {
        setOpen(false);
        setIsFiltering(false);
        setActiveIndex(-1);
      }
    }, [isLocked]);

    useEffect(() => {
      if (!selectedOption) {
        setLabel('');
        setValueFilter(undefined);
        setIsFiltering(false);
        return;
      }

      setLabel(selectedOption.label);
      setValueFilter(selectedOption.label);
      setIsFiltering(false);
    }, [selectedOption]);

    const filterOptions = useMemo(() => {
      if (!isFiltering || !valueFilter) {
        return options;
      }
      const query = valueFilter.toLowerCase();
      return options.filter(({ label: optLabel }) =>
        optLabel.toLowerCase().includes(query)
      );
    }, [isFiltering, valueFilter, options]);

    const handleFocus = useCallback(
      (event: React.FocusEvent<HTMLInputElement>) => {
        if (isLocked) {
          return;
        }
        setOpen(true);
        setIsFiltering(false);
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
        setValueFilter(option.label);
        setIsFiltering(false);
        setActiveIndex(-1);
        setOpen(false);
      },
      [isLocked, onChange]
    );

    const handleChange = useCallback(
      ({
        target: { value: nextValue }
      }: React.ChangeEvent<HTMLInputElement>) => {
        if (isLocked) {
          return;
        }
        onTextChange?.(nextValue);
        setValueFilter(nextValue);
        setLabel(nextValue);
        setIsFiltering(true);
        setOpen(true);
        setActiveIndex(0);
      },
      [isLocked, onTextChange]
    );

    const moveActiveIndex = useCallback(
      (direction: 1 | -1) => {
        const count = filterOptions.length;
        if (count === 0) {
          if (!open) {
            setOpen(true);
            setActiveIndex(-1);
          }
          return;
        }

        if (!open) {
          setOpen(true);
          setActiveIndex(direction === 1 ? 0 : count - 1);
          return;
        }

        setActiveIndex((prev) => (prev + direction + count) % count);
      },
      [filterOptions.length, open]
    );

    const handleKeyDown = useCallback(
      (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (isLocked) {
          return;
        }

        switch (event.key) {
          case 'ArrowDown':
            event.preventDefault();
            moveActiveIndex(1);
            return;
          case 'ArrowUp':
            event.preventDefault();
            moveActiveIndex(-1);
            return;
          case 'Home':
            if (open && filterOptions.length > 0) {
              event.preventDefault();
              setActiveIndex(0);
            }
            return;
          case 'End':
            if (open && filterOptions.length > 0) {
              event.preventDefault();
              setActiveIndex(filterOptions.length - 1);
            }
            return;
          case 'Enter':
            if (
              open &&
              activeIndex >= 0 &&
              activeIndex < filterOptions.length
            ) {
              event.preventDefault();
              handleSelect(filterOptions[activeIndex]);
            }
            return;
          case 'Escape':
            if (open) {
              event.preventDefault();
              setOpen(false);
              setIsFiltering(false);
              setActiveIndex(-1);
              setLabel(selectedOption?.label ?? '');
            }
            return;
          default:
            return;
        }
      },
      [
        isLocked,
        moveActiveIndex,
        open,
        filterOptions,
        activeIndex,
        handleSelect,
        selectedOption
      ]
    );

    const activeOptionId =
      open &&
      !isLocked &&
      activeIndex >= 0 &&
      activeIndex < filterOptions.length
        ? `option-${name}-${filterOptions[activeIndex].value}`
        : undefined;

    return (
      <div
        ref={refOutside}
        className={cls(
          'block dropdown',
          { 'dropdown-open': open && !isLocked },
          className
        )}
      >
        <TextBox
          {...otherProps}
          name={name}
          role='combobox'
          aria-expanded={open && !isLocked}
          aria-controls={listboxId}
          aria-autocomplete='list'
          aria-activedescendant={activeOptionId}
          ref={ref}
          disabled={disabled}
          readOnly={readOnly}
          rightButton
          rightIcon={rightIcon}
          rightButtonLabel={open ? 'Close options' : 'Open options'}
          onRightButtonClick={() => {
            if (!isLocked) {
              setOpen((prev) => !prev);
            }
          }}
          onFocus={handleFocus}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          value={label}
        />
        {open && !isLocked && (
          <ul
            className='z-50 bg-base-100 shadow rounded-box w-full max-h-60 overflow-y-auto dropdown-content menu'
            id={listboxId}
            role='listbox'
            data-testid={listboxId}
          >
            {filterOptions.map((option, index) => (
              <li key={option.value}>
                <button
                  id={`option-${name}-${option.value}`}
                  type='button'
                  role='option'
                  disabled={isLocked}
                  aria-selected={String(option.value) === String(value)}
                  onClick={() => handleSelect(option)}
                  className={cls('w-full text-left', {
                    'menu-active': index === activeIndex
                  })}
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
