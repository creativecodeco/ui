import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

import Drawer from './drawer.component';

describe('<Drawer />', () => {
  it('renders drawer with title and content when open', () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose} title='Navigation'>
        Drawer Content
      </Drawer>
    );
    expect(screen.getByText('Navigation')).toBeInTheDocument();
    expect(screen.getByText('Drawer Content')).toBeInTheDocument();
  });

  it('renders drawer-content wrapper', () => {
    const { container } = render(
      <Drawer isOpen={true} onClose={() => {}}>
        Drawer Content
      </Drawer>
    );
    expect(container.querySelector('.drawer-content')).toBeInTheDocument();
  });

  it('calls onClose when close button is clicked', () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose}>
        Content
      </Drawer>
    );
    fireEvent.click(screen.getByLabelText('Close drawer'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when overlay is clicked', () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose}>
        Content
      </Drawer>
    );
    fireEvent.click(screen.getByTestId('drawer-overlay'));
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('calls onClose when Escape key is pressed', () => {
    const handleClose = jest.fn();
    render(
      <Drawer isOpen={true} onClose={handleClose}>
        Content
      </Drawer>
    );
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('uses drawer-toggle without static drawer-open class and preserves focus on re-render', () => {
    const { container, rerender } = render(
      <Drawer isOpen={true} onClose={() => {}} title='Settings'>
        <input aria-label='Drawer input' />
      </Drawer>
    );
    expect(container.querySelector('.drawer')).not.toHaveClass('drawer-open');
    const dialog = screen.getByRole('dialog');
    expect(dialog).toHaveAttribute('aria-labelledby');
    expect(dialog).not.toHaveClass('menu');

    const input = screen.getByLabelText('Drawer input');
    input.focus();
    expect(input).toHaveFocus();

    rerender(
      <Drawer isOpen={true} onClose={() => {}} title='Settings'>
        <input aria-label='Drawer input' />
      </Drawer>
    );
    expect(input).toHaveFocus();
  });
});
