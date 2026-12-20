import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Validator from './validator.component';

describe('<Validator />', () => {
  it('renders validator wrapper and hint', () => {
    const { container } = render(
      <Validator hint='Must be a valid email' invalid>
        <input type='email' required placeholder='mail@site.com' />
      </Validator>
    );
    const input = container.querySelector('input.validator');
    expect(input).toBeInTheDocument();
    expect(input).toHaveAttribute('aria-invalid', 'true');
    const hint = screen.getByText('Must be a valid email');
    expect(hint).toHaveClass('validator-hint', 'visible!');
    expect(hint).toHaveAttribute('role', 'alert');
    expect(input).toHaveAttribute('aria-describedby', hint.id);
  });

  it('renders without aria-invalid when invalid is false', () => {
    const { container } = render(
      <Validator>
        <input type='text' />
      </Validator>
    );
    const input = container.querySelector('input.validator');
    expect(input).not.toHaveAttribute('aria-invalid');
  });
});
