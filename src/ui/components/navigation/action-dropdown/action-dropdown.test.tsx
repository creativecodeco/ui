import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ActionDropdown from './action-dropdown.component';

describe('<ActionDropdown />', () => {
  it('renders trigger and executes item click callbacks', () => {
    const handleEdit = jest.fn();
    render(
      <ActionDropdown
        label='Actions'
        color='primary'
        hover
        items={[
          { id: 'edit', label: 'Edit Profile', onClick: handleEdit },
          { id: 'delete', label: 'Delete', disabled: true }
        ]}
      />
    );
    expect(screen.getByRole('button', { name: 'Actions' })).toHaveClass(
      'btn',
      'btn-primary'
    );
    fireEvent.click(screen.getByRole('button', { name: 'Edit Profile' }));
    expect(handleEdit).toHaveBeenCalledTimes(1);
    const deleteBtn = screen.getByRole('button', { name: 'Delete' });
    expect(deleteBtn).toBeDisabled();
    expect(deleteBtn.closest('li')).toHaveClass('menu-disabled');
  });

  it('renders custom children content when provided', () => {
    render(
      <ActionDropdown label='Info' open>
        <p>Custom Popover Content</p>
      </ActionDropdown>
    );
    expect(screen.getByText('Custom Popover Content')).toBeInTheDocument();
  });

  it('supports keyboard navigation, aria-expanded toggle, and Escape restoring focus', () => {
    render(
      <ActionDropdown
        label='Menu'
        items={[
          { id: 'first', label: 'First' },
          { id: 'disabled', label: 'Disabled', disabled: true },
          { id: 'last', label: 'Last' }
        ]}
      />
    );

    const trigger = screen.getByRole('button', { name: 'Menu' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(trigger, { key: 'ArrowDown' });
    const firstBtn = screen.getByRole('button', { name: 'First' });
    expect(firstBtn).toHaveFocus();

    fireEvent.keyDown(firstBtn, { key: 'ArrowDown' });
    const lastBtn = screen.getByRole('button', { name: 'Last' });
    expect(lastBtn).toHaveFocus();

    fireEvent.keyDown(lastBtn, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });
});
