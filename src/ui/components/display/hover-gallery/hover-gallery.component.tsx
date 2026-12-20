import { useEffect, useRef, useState } from 'react';
import cls from 'classnames';

import type { HoverGalleryType } from '@/types';
import { mergeRefs, omitUnsafeHtmlProps, sanitizeMediaUrl } from '@/utils';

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
  const figureRef = useRef<HTMLElement>(null);
  const count = safeImages.length;

  useEffect(() => {
    const node = figureRef.current;
    if (!node || count <= 1) {
      return;
    }

    const handleClick = () => {
      setActiveIndex((prev) => (prev + 1) % count);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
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

    node.addEventListener('click', handleClick);
    node.addEventListener('keydown', handleKeyDown);
    return () => {
      node.removeEventListener('click', handleClick);
      node.removeEventListener('keydown', handleKeyDown);
    };
  }, [count]);

  return (
    <figure
      {...omitUnsafeHtmlProps(restProps)}
      ref={mergeRefs(figureRef, ref)}
      aria-label={
        count > 1
          ? `Image gallery, showing image ${activeIndex + 1} of ${count}`
          : undefined
      }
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
