import { render } from '@testing-library/react';
import '@testing-library/jest-dom';

import Skeleton from './skeleton.component';

describe('<Skeleton />', () => {
  it('renders skeleton element', () => {
    const { container } = render(<Skeleton />);
    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toHaveClass('skeleton');
  });

  it('applies circular variant class', () => {
    const { container } = render(
      <Skeleton variant='circular' width={40} height={40} />
    );
    const skeleton = container.firstChild as HTMLElement;
    expect(skeleton).toHaveClass('rounded-full');
    expect(skeleton).toHaveStyle({ width: '40px', height: '40px' });
  });

  it('renders empty text variant as a shimmer bar and applies skeleton-text when children are provided', () => {
    const { container } = render(<Skeleton variant='text' />);
    const emptyBar = container.firstChild as HTMLElement;
    expect(emptyBar).toHaveClass('skeleton', 'w-full', 'h-4');
    expect(emptyBar).not.toHaveClass('skeleton-text');

    const { container: textContainer } = render(
      <Skeleton variant='text'>Loading text...</Skeleton>
    );
    const textSkeleton = textContainer.firstChild as HTMLElement;
    expect(textSkeleton).toHaveClass('skeleton', 'skeleton-text');
  });

  it('gives circular variant default dimensions and preserves w-full when only height is set', () => {
    const { container } = render(<Skeleton variant='circular' />);
    expect(container.firstChild).toHaveClass('rounded-full', 'w-12', 'h-12');

    const { container: rectContainer } = render(<Skeleton height={80} />);
    expect(rectContainer.firstChild).toHaveClass('w-full');
    expect(rectContainer.firstChild).toHaveStyle({ height: '80px' });
  });
});
