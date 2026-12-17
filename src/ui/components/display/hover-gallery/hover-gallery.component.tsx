import cls from 'classnames';

import type { HoverGalleryType } from '@/types';
import { sanitizeMediaUrl } from '@/utils';

const HoverGallery = ({ images = [], className }: HoverGalleryType) => {
  return (
    <figure className={cls('hover-gallery', className)}>
      {images.map((image, index) => {
        const safeSrc = sanitizeMediaUrl(image.src, '');
        if (!safeSrc) return null;
        return <img key={image.id ?? index} src={safeSrc} alt={image.alt} />;
      })}
    </figure>
  );
};

export default HoverGallery;
