import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

import Tabs from './tabs.component';

describe('<Tabs />', () => {
  const items = [
    { id: 'tab1', label: 'Tab One', content: <div>Content 1</div> },
    { id: 'tab2', label: 'Tab Two', content: <div>Content 2</div> },
    {
      id: 'tab3',
      label: 'Tab Three',
      content: <div>Content 3</div>,
      disabled: true
    }
  ];

  it('renders all tabs and first tab content by default', () => {
    render(<Tabs items={items} variant='lift' size='xl' position='bottom' />);
    expect(screen.getByRole('tablist')).toHaveClass(
      'tabs-lift',
      'tabs-xl',
      'tabs-bottom'
    );
    expect(screen.getByText('Tab One')).toBeInTheDocument();
    expect(screen.getByText('Tab Two')).toBeInTheDocument();
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  it('switches content on tab click', () => {
    const handleChange = jest.fn();
    render(<Tabs items={items} onChange={handleChange} />);
    fireEvent.click(screen.getByText('Tab Two'));
    expect(handleChange).toHaveBeenCalledWith('tab2');
    expect(screen.getByText('Content 2')).toBeInTheDocument();
  });

  it('does not trigger onChange when clicking disabled tab', () => {
    const handleChange = jest.fn();
    render(<Tabs items={items} onChange={handleChange} />);
    fireEvent.click(screen.getByText('Tab Three'));
    expect(handleChange).not.toHaveBeenCalled();
    expect(screen.getByText('Content 1')).toBeInTheDocument();
  });

  it('supports keyboard navigation (ArrowRight, ArrowLeft, Home, End)', () => {
    const handleChange = jest.fn();
    render(<Tabs items={items} onChange={handleChange} />);
    const firstTab = screen.getByText('Tab One');
    const secondTab = screen.getByText('Tab Two');

    fireEvent.keyDown(firstTab, { key: 'ArrowRight' });
    expect(handleChange).toHaveBeenLastCalledWith('tab2');

    fireEvent.keyDown(secondTab, { key: 'ArrowLeft' });
    expect(handleChange).toHaveBeenLastCalledWith('tab1');

    fireEvent.keyDown(firstTab, { key: 'End' });
    expect(handleChange).toHaveBeenLastCalledWith('tab2');

    fireEvent.keyDown(secondTab, { key: 'Home' });
    expect(handleChange).toHaveBeenLastCalledWith('tab1');
  });

  it('links tab and tabpanel via ARIA attributes, uses roving tabIndex, and reverses layout for position="bottom"', () => {
    const { container } = render(<Tabs items={items} position='bottom' />);
    expect(container.firstChild).toHaveClass('flex', 'flex-col-reverse');

    const tab1 = screen.getByRole('tab', { name: 'Tab One' });
    const tab2 = screen.getByRole('tab', { name: 'Tab Two' });
    const panel = screen.getByRole('tabpanel');

    expect(tab1).toHaveAttribute('tabindex', '0');
    expect(tab2).toHaveAttribute('tabindex', '-1');
    expect(tab1).toHaveAttribute('aria-controls', panel.id);
    expect(panel).toHaveAttribute('aria-labelledby', tab1.id);
  });
});
