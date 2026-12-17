import cls from 'classnames';

import type { MenuItemType, MenuType } from '@/types';
import { sanitizeUrl } from '@/utils';

const MAX_MENU_DEPTH = 10;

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
      <details open={!isDisabled}>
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
  } else if (item.href) {
    content = (
      <a
        href={isDisabled ? undefined : sanitizeUrl(item.href)}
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
  items = [],
  horizontal = false,
  size,
  className
}: MenuType) => {
  return (
    <ul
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
