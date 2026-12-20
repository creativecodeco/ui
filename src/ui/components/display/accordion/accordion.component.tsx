import { useId, useState } from 'react';
import cls from 'classnames';

import type { AccordionOption, AccordionType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const getOptionKey = (option: AccordionOption, index: number): string => {
  return option.key || `accordion-item-${index}`;
};

const Accordion = ({
  ref,
  name,
  join,
  options,
  iconType = 'arrow',
  multiple,
  defaultOpenKeys,
  openKeys,
  onChange,
  className,
  ...restProps
}: AccordionType) => {
  const generatedName = useId();
  const groupName = name ?? generatedName;
  const [internalOpenKeys, setInternalOpenKeys] = useState<string[]>(
    () => defaultOpenKeys ?? []
  );

  const isControlled = openKeys !== undefined;
  const activeOpenKeys = isControlled ? openKeys : internalOpenKeys;

  const updateOpenKeys = (nextKeys: string[]) => {
    if (!isControlled) {
      setInternalOpenKeys(nextKeys);
    }
    onChange?.(nextKeys);
  };

  const handleToggleChange = (optionKey: string, checked: boolean) => {
    if (multiple) {
      const nextKeys = checked
        ? Array.from(new Set([...activeOpenKeys, optionKey]))
        : activeOpenKeys.filter((key) => key !== optionKey);
      updateOpenKeys(nextKeys);
      return;
    }

    updateOpenKeys(checked ? [optionKey] : []);
  };

  const handleSingleCollapseClick = (
    optionKey: string,
    isOpen: boolean,
    disabled?: boolean
  ) => {
    if (disabled || multiple || !isOpen) {
      return;
    }

    updateOpenKeys([]);
  };

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('flex flex-wrap', className, {
        'join join-vertical w-full': join,
        'gap-2': !join
      })}
    >
      {options.map((option, index) => {
        const optionKey = getOptionKey(option, index);
        const isOpen = activeOpenKeys.includes(optionKey);

        return (
          <div
            key={optionKey}
            className={cls('collapse bg-base-200', {
              [`accordion-type-${iconType}`]: iconType,
              'join-item border border-base-300': join,
              'opacity-60 cursor-not-allowed': option.disabled
            })}
          >
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={groupName}
              checked={isOpen}
              disabled={option.disabled}
              onChange={(event) => {
                if (option.disabled) {
                  return;
                }
                handleToggleChange(optionKey, event.target.checked);
              }}
              onClick={() =>
                handleSingleCollapseClick(optionKey, isOpen, option.disabled)
              }
              aria-label={
                typeof option.header === 'string'
                  ? option.header
                  : `Accordion item ${index + 1}`
              }
            />
            <div className='collapse-title text-xl font-medium'>
              {option.header}
            </div>
            <div className='collapse-content'>{option.body}</div>
          </div>
        );
      })}
    </div>
  );
};

export default Accordion;
