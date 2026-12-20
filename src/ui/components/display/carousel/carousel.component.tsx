import { useRef, useState } from 'react';
import cls from 'classnames';

import type { CarouselType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const Carousel = ({
  ref,
  items,
  children,
  snap,
  vertical = false,
  fullWidth = false,
  showControls = false,
  showIndicators = false,
  ariaLabel = 'Carousel',
  onSlideChange,
  className,
  ...restProps
}: CarouselType) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const itemCount = items?.length ?? 0;

  const goToSlide = (nextIndex: number) => {
    if (itemCount === 0) {
      return;
    }

    const wrappedIndex = ((nextIndex % itemCount) + itemCount) % itemCount;
    setActiveIndex(wrappedIndex);
    onSlideChange?.(wrappedIndex);

    const targetSlide = slideRefs.current[wrappedIndex];
    if (targetSlide && typeof targetSlide.scrollIntoView === 'function') {
      targetSlide.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'nearest'
      });
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (itemCount <= 1) {
      return;
    }

    const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
    const prevKey = vertical ? 'ArrowUp' : 'ArrowLeft';

    if (event.key === nextKey) {
      event.preventDefault();
      goToSlide(activeIndex + 1);
    } else if (event.key === prevKey) {
      event.preventDefault();
      goToSlide(activeIndex - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(itemCount - 1);
    }
  };

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      role='region'
      aria-roledescription='carousel'
      aria-label={ariaLabel}
      className={cls('relative', { 'w-full': fullWidth })}
      onKeyDown={handleKeyDown}
    >
      <div
        tabIndex={0}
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
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  role='group'
                  aria-roledescription='slide'
                  aria-label={`Slide ${index + 1} of ${items.length}`}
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

      {showControls && itemCount > 1 ? (
        <div className='pointer-events-none absolute inset-y-0 left-2 right-2 flex items-center justify-between'>
          <button
            type='button'
            className='btn btn-circle btn-sm pointer-events-auto'
            aria-label='Previous slide'
            onClick={() => goToSlide(activeIndex - 1)}
          >
            ❮
          </button>
          <button
            type='button'
            className='btn btn-circle btn-sm pointer-events-auto'
            aria-label='Next slide'
            onClick={() => goToSlide(activeIndex + 1)}
          >
            ❯
          </button>
        </div>
      ) : null}

      {showIndicators && itemCount > 1 ? (
        <div
          className='flex justify-center gap-2 py-2'
          aria-label='Slide indicators'
        >
          {items?.map((item, index) => (
            <button
              key={item.id ?? index}
              type='button'
              className={cls('btn btn-xs btn-circle', {
                'btn-primary': index === activeIndex,
                'btn-ghost': index !== activeIndex
              })}
              aria-label={`Go to slide ${index + 1}`}
              aria-current={index === activeIndex ? 'true' : undefined}
              onClick={() => goToSlide(index)}
            >
              {index + 1}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
};

export default Carousel;
