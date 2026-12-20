import { useCallback, useEffect, useRef, useState } from 'react';
import cls from 'classnames';

import type { CarouselType } from '@/types';
import { mergeRefs, omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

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
  const sectionRef = useRef<HTMLElement>(null);
  const slideRefs = useRef<(HTMLFieldSetElement | null)[]>([]);
  const itemCount = items?.length ?? 0;

  const goToSlide = useCallback(
    (nextIndex: number) => {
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
    },
    [itemCount, onSlideChange]
  );

  useEffect(() => {
    const node = sectionRef.current;
    if (!node || itemCount <= 1) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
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

    node.addEventListener('keydown', handleKeyDown);
    return () => node.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, goToSlide, itemCount, vertical]);

  return (
    <section
      {...omitUnsafeHtmlProps(restProps)}
      ref={mergeRefs(sectionRef, ref)}
      aria-roledescription='carousel'
      aria-label={ariaLabel}
      className={cls('relative', { 'w-full': fullWidth })}
    >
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
                <fieldset
                  key={item.id ?? index}
                  ref={(el) => {
                    slideRefs.current[index] = el;
                  }}
                  aria-roledescription='slide'
                  aria-label={`Slide ${index + 1} of ${items.length}`}
                  className={cls('carousel-item border-0 p-0 m-0 min-w-0', {
                    'w-full': fullWidth
                  })}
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
                </fieldset>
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
    </section>
  );
};

export default Carousel;
