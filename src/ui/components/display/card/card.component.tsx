import cls from 'classnames';

import type { CardType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const Card = ({
  ref,
  children,
  title,
  titleAs: TitleTag = 'h2',
  subtitle,
  image,
  imageAlt = 'Card image',
  actions,
  size,
  compact,
  bordered = true,
  dash = false,
  side = false,
  imageFull = false,
  glass,
  className,
  ...restProps
}: CardType) => {
  const safeImage = image ? sanitizeMediaUrl(image, '') : '';

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls('card bg-base-100 shadow-xl', className, {
        [`card-${size}`]: Boolean(size),
        'card-sm': compact && !size,
        'card-border': bordered && !dash,
        'card-dash': dash,
        'card-side': side,
        'image-full': imageFull,
        glass: glass
      })}
    >
      {safeImage && (
        <figure>
          <img src={safeImage} alt={imageAlt} />
        </figure>
      )}
      <div className='card-body'>
        {title && <TitleTag className='card-title'>{title}</TitleTag>}
        {subtitle && <p className='text-sm opacity-70'>{subtitle}</p>}
        {children}
        {actions && (
          <div className='card-actions justify-end mt-4'>{actions}</div>
        )}
      </div>
    </div>
  );
};

export default Card;
