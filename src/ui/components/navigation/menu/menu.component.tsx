import { useState } from 'react';
import cls from 'classnames';

import type { MenuItemType, MenuType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeUrl } from '@/utils';

const MAX_MENU_DEPTH = 10;

const getSafeRel = (target?: string, rel?: string): string | undefined => {
  if (target !== '_blank') {
    return rel;
  }

  const tokens = new Set((rel ?? '').split(/\s+/).filter(Boolean));
  tokens.add('noopener');
  tokens.add('noreferrer');
  return Array.from(tokens).join(' ');
};

interface MenuSubmenuProps {
  item: MenuItemType;
  isDisabled: boolean;
  itemClasses: string;
  depth: number;
  nextAncestors: Set<MenuItemType>;
}

const MenuSubmenu = ({
  item,
  isDisabled,
  itemClasses,
  depth,
  nextAncestors
}: MenuSubmenuProps) => {
  const [isOpen, setIsOpen] = useState(!isDisabled);

  return (
    <details
      open={!isDisabled && isOpen}
      onToggle={(event) => {
        if (!isDisabled) {
          setIsOpen(event.currentTarget.open);
        }
      }}
    >
      <summary
        className={itemClasses}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={isDisabled ? (e) => e.preventDefault() : undefined}
      >
        {item.icon}
        {item.label}
        {item.badge && <span className='badge badge-sm'>{item.badge}</span>}
      </summary>
      <ul>
        {item.children?.map((child, childIndex) =>
          renderMenuItem(
            child,
            childIndex,
            depth + 1,
            nextAncestors,
            isDisabled
          )
        )}
      </ul>
    </details>
  );
};

const renderMenuItem = (
  item: MenuItemType,
  index: number,
  depth = 0,
  ancestors: Set<MenuItemType> = new Set(),
  parentDisabled = false
): React.ReactNode => {
  if (depth > MAX_MENU_DEPTH || ancestors.has(item)) {
    return null;
  }

  const key = item.id ?? index;

  if (item.isTitle) {
    return (
      <li key={key} className='menu-title'>
        {item.label}
      </li>
    );
  }

  const isDisabled = Boolean(parentDisabled || item.disabled);
  const hasSubmenu = Boolean(item.children && item.children.length > 0);
  const itemClasses = cls({
    'menu-active': item.active,
    'menu-focus': item.focus,
    'menu-disabled': isDisabled
  });

  let content;
  if (hasSubmenu) {
    const nextAncestors = new Set(ancestors);
    nextAncestors.add(item);

    content = (
      <MenuSubmenu
        item={item}
        isDisabled={isDisabled}
        itemClasses={itemClasses}
        depth={depth}
        nextAncestors={nextAncestors}
      />
    );
  } else if (item.href) {
    content = (
      <a
        href={isDisabled ? undefined : sanitizeUrl(item.href)}
        target={item.target}
        rel={getSafeRel(item.target, item.rel)}
        aria-current={item.active ? 'page' : undefined}
        aria-disabled={isDisabled || undefined}
        tabIndex={isDisabled ? -1 : undefined}
        onClick={(e) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          item.onClick?.(e);
        }}
        className={itemClasses}
      >
        {item.icon}
        {item.label}
        {item.badge && <span className='badge badge-sm'>{item.badge}</span>}
      </a>
    );
  } else {
    content = (
      <button
        type='button'
        aria-current={item.active ? 'page' : undefined}
        onClick={(e) => {
          if (isDisabled) {
            e.preventDefault();
            return;
          }
          item.onClick?.(e);
        }}
        disabled={isDisabled}
        className={itemClasses}
      >
        {item.icon}
        {item.label}
        {item.badge && <span className='badge badge-sm'>{item.badge}</span>}
      </button>
    );
  }

  return (
    <li key={key} className={cls({ 'menu-disabled': isDisabled })}>
      {content}
    </li>
  );
};

const Menu = ({
  ref,
  items = [],
  horizontal = false,
  size,
  className,
  ...restProps
}: MenuType) => {
  return (
    <ul
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'menu',
        {
          'menu-horizontal': horizontal,
          'menu-vertical': !horizontal,
          [`menu-${size}`]: Boolean(size)
        },
        className
      )}
    >
      {items.map((item, index) => renderMenuItem(item, index))}
    </ul>
  );
};

export default Menu;
