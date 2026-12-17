import cls from 'classnames';

import type { CarouselType } from '@/types';
import { sanitizeMediaUrl } from '@/utils';

const Carousel = ({
  items,
  children,
  snap,
  vertical = false,
  fullWidth = false,
  className
}: CarouselType) => {
  return (
    <div
      className={cls(
        'carousel',
        {
          'carousel-start': snap === 'start',
          'carousel-center': snap === 'center',
          'carousel-end': snap === 'end',
          'carousel-vertical': vertical,
          'carousel-horizontal': !vertical
        },
        className
      )}
    >
      {items && items.length > 0
        ? items.map((item, index) => {
            const safeSrc = item.src ? sanitizeMediaUrl(item.src, '') : '';
            return (
              <div
                key={item.id ?? index}
                className={cls('carousel-item', { 'w-full': fullWidth })}
              >
                {safeSrc ? (
                  <img
                    src={safeSrc}
                    alt={item.alt || `Slide ${index + 1}`}
                    className={cls({ 'w-full object-cover': fullWidth })}
                  />
                ) : (
                  item.content
                )}
              </div>
            );
          })
        : children}
    </div>
  );
};

export default Carousel;
