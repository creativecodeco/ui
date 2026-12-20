import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

import Toggle from './toggle.component';

describe('<Toggle />', () => {
  it('renders toggle input with label and switch role', () => {
    render(<Toggle label='Enable notifications' />);
    const toggle = screen.getByRole('switch', { name: 'Enable notifications' });
    expect(toggle).toBeInTheDocument();
  });

  it('triggers onChange event when clicked', () => {
    const handleChange = jest.fn();
    render(<Toggle label='Toggle Me' onChange={handleChange} />);
    fireEvent.click(screen.getByRole('switch'));
    expect(handleChange).toHaveBeenCalledTimes(1);
  });

  it('renders error message linked via aria-describedby', () => {
    render(<Toggle label='Option' error='Field required' />);
    const toggle = screen.getByRole('switch', { name: 'Option' });
    const alert = screen.getByRole('alert');
    expect(alert).toHaveTextContent('Field required');
    expect(toggle).toHaveAttribute('aria-describedby', alert.id);
    expect(toggle).toHaveAttribute('aria-invalid', 'true');
  });

  it('applies size xl and color neutral classes', () => {
    render(<Toggle size='xl' color='neutral' />);
    expect(screen.getByRole('switch')).toHaveClass(
      'toggle-xl',
      'toggle-neutral'
    );
  });
});
