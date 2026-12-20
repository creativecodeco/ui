import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Tooltip from './tooltip.component';

describe('<Tooltip />', () => {
  it('renders wrapped target children and tooltip data-tip', () => {
    const { container } = render(
      <Tooltip content='Tooltip text'>
        <button>Hover me</button>
      </Tooltip>
    );
    expect(screen.getByText('Hover me')).toBeInTheDocument();
    const tooltipElement = container.querySelector('.tooltip');
    expect(tooltipElement).toHaveAttribute('data-tip', 'Tooltip text');
    expect(tooltipElement).toHaveClass('tooltip-top');
  });

  it('applies position and color classes', () => {
    const { container } = render(
      <Tooltip content='Bottom Tip' position='bottom' color='primary'>
        <span>Target</span>
      </Tooltip>
    );
    const tooltipElement = container.querySelector('.tooltip');
    expect(tooltipElement).toHaveClass('tooltip-bottom');
    expect(tooltipElement).toHaveClass('tooltip-primary');
  });

  it('renders rich JSX tooltip-content when content is ReactNode', () => {
    const { container } = render(
      <Tooltip
        content={<strong>Rich Content</strong>}
        position='start'
        color='neutral'
        open
      >
        <span>Target</span>
      </Tooltip>
    );
    const tooltipElement = container.querySelector('.tooltip');
    expect(tooltipElement).toHaveClass(
      'tooltip-start',
      'tooltip-neutral',
      'tooltip-open'
    );
    expect(tooltipElement).not.toHaveAttribute('data-tip');
    expect(container.querySelector('.tooltip-content')).toHaveTextContent(
      'Rich Content'
    );
  });

  it('dismisses tooltip on Escape and exposes role="tooltip" via aria-describedby', () => {
    const { container } = render(
      <Tooltip content='Helpful hint' position='top' align='end' open>
        <button type='button'>Info</button>
      </Tooltip>
    );
    const wrapper = container.querySelector('.tooltip') as HTMLElement;
    const tooltipRole = screen.getByRole('tooltip');
    expect(wrapper).toHaveAttribute('aria-describedby', tooltipRole.id);
    expect(wrapper).toHaveClass('tooltip-end', 'tooltip-open');

    fireEvent.keyDown(wrapper, { key: 'Escape' });
    expect(wrapper).not.toHaveClass('tooltip-open');
    expect(wrapper).not.toHaveAttribute('data-tip');
  });
});
