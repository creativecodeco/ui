import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import MegaMenu from './mega-menu.component';

describe('<MegaMenu />', () => {
  const mockItems = [
    {
      id: 'products',
      label: 'Products',
      active: true,
      columns: [
        {
          id: 'ui',
          title: 'Design System',
          links: [
            {
              id: 'comp',
              label: 'Components',
              description: 'Atomic UI blocks'
            }
          ]
        }
      ]
    }
  ];

  it('renders mega-menu items, column titles and links', () => {
    render(<MegaMenu items={mockItems} size='lg' variant='wide' />);
    const nav = screen.getByRole('navigation', { name: 'Mega menu' });
    expect(nav).toHaveClass('megamenu', 'megamenu-lg', 'megamenu-wide');
    expect(screen.getByText('Products')).toBeInTheDocument();
    expect(screen.getByText('Design System')).toBeInTheDocument();
    expect(screen.getByText('Components')).toBeInTheDocument();
    expect(screen.getByText('Atomic UI blocks')).toBeInTheDocument();
  });

  it('toggles panel via button, closes on Escape, and secures target="_blank" links', () => {
    const onLinkClick = jest.fn();
    render(
      <MegaMenu
        vertical
        items={[
          {
            id: 'docs',
            label: 'Docs',
            active: true,
            columns: [
              {
                id: 'col1',
                title: 'Resources',
                links: [
                  {
                    id: 'ext',
                    label: 'External Guide',
                    href: 'https://example.com',
                    target: '_blank'
                  },
                  {
                    id: 'act',
                    label: 'Run Action',
                    onClick: onLinkClick
                  }
                ]
              }
            ]
          }
        ]}
      />
    );

    const trigger = screen.getByRole('button', { name: /Docs/ });
    expect(trigger).toHaveClass('btn-active');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    const externalLink = screen.getByRole('link', { name: /External Guide/ });
    expect(externalLink).toHaveAttribute('target', '_blank');
    expect(externalLink).toHaveAttribute('rel', 'noopener noreferrer');

    const actionButton = screen.getByRole('button', { name: /Run Action/ });
    fireEvent.click(actionButton);
    expect(onLinkClick).toHaveBeenCalledTimes(1);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');

    fireEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(trigger, { key: 'Escape' });
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
    expect(trigger).toHaveFocus();
  });
});
