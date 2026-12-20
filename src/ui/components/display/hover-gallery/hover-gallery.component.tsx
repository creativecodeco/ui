import { useState } from 'react';
import cls from 'classnames';

import type { HoverGalleryType } from '@/types';
import { omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

const HoverGallery = ({
  ref,
  images = [],
  className,
  ...restProps
}: HoverGalleryType) => {
  const safeImages = images
    .map((image, index) => ({
      ...image,
      key: image.id ?? index,
      safeSrc: sanitizeMediaUrl(image.src, '')
    }))
    .filter((image) => Boolean(image.safeSrc));

  const [activeIndex, setActiveIndex] = useState(0);
  const count = safeImages.length;

  const cycleNext = () => {
    if (count > 1) {
      setActiveIndex((prev) => (prev + 1) % count);
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (count <= 1) return;
    if (
      event.key === 'ArrowRight' ||
      event.key === 'Enter' ||
      event.key === ' '
    ) {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % count);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + count) % count);
    }
  };

  return (
    <figure
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      tabIndex={count > 1 ? 0 : undefined}
      aria-label={
        count > 1
          ? `Image gallery, showing image ${activeIndex + 1} of ${count}`
          : undefined
      }
      onClick={cycleNext}
      onKeyDown={handleKeyDown}
      data-active-index={activeIndex}
      className={cls('hover-gallery', className)}
    >
      {safeImages.map((image, index) => (
        <img
          key={image.key}
          src={image.safeSrc}
          alt={image.alt}
          data-active={index === activeIndex ? 'true' : undefined}
        />
      ))}
    </figure>
  );
};

export default HoverGallery;
