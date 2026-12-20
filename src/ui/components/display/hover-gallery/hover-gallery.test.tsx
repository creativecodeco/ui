import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import HoverGallery from './hover-gallery.component';

describe('<HoverGallery />', () => {
  const images = [
    { id: 1, src: 'https://picsum.photos/id/10/300/200', alt: 'Slide 1' },
    { id: 2, src: 'https://picsum.photos/id/20/300/200', alt: 'Slide 2' },
    { id: 3, src: 'https://picsum.photos/id/30/300/200', alt: 'Slide 3' }
  ];

  it('renders figure with hover-gallery class and all images', () => {
    const { container } = render(<HoverGallery images={images} />);
    expect(container.querySelector('figure.hover-gallery')).toBeInTheDocument();
    expect(screen.getByAltText('Slide 1')).toBeInTheDocument();
    expect(screen.getByAltText('Slide 2')).toBeInTheDocument();
    expect(screen.getByAltText('Slide 3')).toBeInTheDocument();
  });

  it('cycles active image via click and arrow keys for keyboard/touch accessibility', () => {
    const { container } = render(<HoverGallery images={images} />);
    const figure = container.querySelector(
      'figure.hover-gallery'
    ) as HTMLElement;
    expect(figure).toHaveAttribute('data-active-index', '0');

    fireEvent.click(figure);
    expect(figure).toHaveAttribute('data-active-index', '1');

    fireEvent.keyDown(figure, { key: 'ArrowRight' });
    expect(figure).toHaveAttribute('data-active-index', '2');

    fireEvent.keyDown(figure, { key: 'ArrowLeft' });
    expect(figure).toHaveAttribute('data-active-index', '1');
  });
});
