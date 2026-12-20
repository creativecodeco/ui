import cls from 'classnames';

import type { NavbarType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Navbar = ({
  ref,
  brand,
  startContent,
  centerContent,
  endContent,
  ariaLabel = 'Main navigation',
  className,
  ...restProps
}: NavbarType) => {
  return (
    <nav
      aria-label={ariaLabel}
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('navbar bg-base-100 shadow-md', className)}
    >
      <div className='navbar-start'>
        {startContent}
        {brand && <div className='text-xl font-bold px-2'>{brand}</div>}
      </div>
      {centerContent && (
        <div className='navbar-center hidden lg:flex'>{centerContent}</div>
      )}
      {endContent && <div className='navbar-end'>{endContent}</div>}
    </nav>
  );
};

export default Navbar;
