import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Filter from './filter.component';

describe('<Filter />', () => {
  const options = [
    { value: 'ui', label: 'UI' },
    { value: 'forms', label: 'Forms' }
  ];

  it('renders filter radio buttons and reset option', () => {
    const handleChange = jest.fn();
    render(
      <Filter
        name='category'
        options={options}
        value='ui'
        onChange={handleChange}
      />
    );
    expect(screen.getByRole('radio', { name: 'UI' })).toBeChecked();
    fireEvent.click(screen.getByRole('radio', { name: 'Forms' }));
    expect(handleChange).toHaveBeenCalledWith('forms');

    fireEvent.click(screen.getByRole('radio', { name: 'All' }));
    expect(handleChange).toHaveBeenCalledWith('');
  });

  it('supports uncontrolled defaultValue and custom ariaLabel', () => {
    render(
      <Filter
        name='tags'
        ariaLabel='Filter by tag'
        defaultValue='forms'
        options={options}
      />
    );
    expect(
      screen.getByRole('radiogroup', { name: 'Filter by tag' })
    ).toBeInTheDocument();
    expect(screen.getByRole('radio', { name: 'Forms' })).toBeChecked();

    fireEvent.click(screen.getByRole('radio', { name: 'UI' }));
    expect(screen.getByRole('radio', { name: 'UI' })).toBeChecked();
  });
});
