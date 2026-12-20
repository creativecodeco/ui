import { act, fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Toast from './toast.component';

describe('<Toast />', () => {
  it('renders children content', () => {
    render(<Toast>New notification</Toast>);
    expect(screen.getByText('New notification')).toBeInTheDocument();
  });

  it('applies correct position classes', () => {
    const { container } = render(
      <Toast position='top-start'>Top Start Toast</Toast>
    );
    const toastElement = container.querySelector('.toast');
    expect(toastElement).toHaveClass('toast-top');
    expect(toastElement).toHaveClass('toast-start');
  });

  it('applies alert color class when color is provided', () => {
    const { container } = render(
      <Toast color='neutral' position='middle-center'>
        Neutral Middle Toast
      </Toast>
    );
    const toastElement = container.querySelector('.toast');
    expect(toastElement).toHaveClass('toast-middle', 'toast-center');
    const alertElement = container.querySelector('.alert');
    expect(alertElement).toHaveClass('alert-neutral');
  });

  it('uses assertive alert role for error color and supports manual dismiss', () => {
    const onClose = jest.fn();
    render(
      <Toast color='error' onClose={onClose} closeLabel='Close error'>
        Something failed
      </Toast>
    );

    const toast = screen.getByRole('alert');
    expect(toast).toHaveAttribute('aria-live', 'assertive');
    expect(toast).toHaveClass('z-50');

    fireEvent.click(screen.getByRole('button', { name: 'Close error' }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('auto-dismisses after duration and pauses timer on hover', () => {
    jest.useFakeTimers();
    const onClose = jest.fn();

    render(
      <Toast duration={2000} onClose={onClose}>
        Saved!
      </Toast>
    );

    const toast = screen.getByRole('status');
    fireEvent.mouseEnter(toast);
    act(() => {
      jest.advanceTimersByTime(3000);
    });
    expect(onClose).not.toHaveBeenCalled();

    fireEvent.mouseLeave(toast);
    act(() => {
      jest.advanceTimersByTime(2000);
    });
    expect(onClose).toHaveBeenCalledTimes(1);

    jest.useRealTimers();
  });
});
