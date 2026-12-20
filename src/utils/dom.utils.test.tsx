import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import { mergeRefs, omitUnsafeHtmlProps } from './dom.utils';
import {
  ActionDropdown,
  Alert,
  Badge,
  Card,
  Divider,
  Footer,
  MegaMenu,
  Tabs
} from '../ui/components';

describe('dom.utils and React 19 ref / SafeHtmlProps forwarding', () => {
  it('omitUnsafeHtmlProps strips dangerouslySetInnerHTML while preserving safe attributes', () => {
    const input = {
      id: 'safe-id',
      'data-custom': 'ok',
      dangerouslySetInnerHTML: { __html: '<img src=x onerror=alert(1)>' }
    };

    const result = omitUnsafeHtmlProps(input);
    expect(result).toEqual({ id: 'safe-id', 'data-custom': 'ok' });
    expect('dangerouslySetInnerHTML' in result).toBe(false);
  });

  it('mergeRefs updates both RefObject and callback ref', () => {
    const objRef = createRef<HTMLDivElement>();
    const cbRef = jest.fn();
    const el = document.createElement('div');

    const merged = mergeRefs(objRef, cbRef, undefined);
    merged(el);

    expect(objRef.current).toBe(el);
    expect(cbRef).toHaveBeenCalledWith(el);
  });

  it('forwards ref and safe HTML attributes across Display, Feedback, Layout, and Navigation components', () => {
    const cardRef = createRef<HTMLDivElement>();
    const badgeRef = createRef<HTMLSpanElement>();
    const alertRef = createRef<HTMLDivElement>();
    const dividerRef = createRef<HTMLDivElement>();
    const footerRef = createRef<HTMLElement>();
    const dropdownRef = createRef<HTMLDivElement>();
    const megaMenuRef = createRef<HTMLElement>();
    const tabsRef = createRef<HTMLDivElement>();

    render(
      <>
        <Card
          ref={cardRef}
          id='card-1'
          data-testid='custom-card'
          title='Card Title'
        />
        <Badge ref={badgeRef} id='badge-1' data-testid='custom-badge'>
          New
        </Badge>
        <Alert ref={alertRef} id='alert-1' data-testid='custom-alert'>
          Saved
        </Alert>
        <Divider ref={dividerRef} id='divider-1' data-testid='custom-divider'>
          OR
        </Divider>
        <Footer ref={footerRef} id='footer-1' data-testid='custom-footer'>
          <p>Footer</p>
        </Footer>
        <ActionDropdown
          ref={dropdownRef}
          id='dropdown-1'
          data-testid='custom-dropdown'
          label='Actions'
          items={[{ id: '1', label: 'Edit' }]}
        />
        <MegaMenu
          ref={megaMenuRef}
          id='megamenu-1'
          data-testid='custom-megamenu'
          items={[
            {
              id: 'm1',
              label: 'Menu',
              columns: [{ id: 'c1', links: [{ id: 'l1', label: 'Link' }] }]
            }
          ]}
        />
        <Tabs
          ref={tabsRef}
          id='tabs-1'
          data-testid='custom-tabs'
          items={[{ id: 't1', label: 'Tab 1', content: 'Content 1' }]}
        />
      </>
    );

    expect(cardRef.current).toBe(screen.getByTestId('custom-card'));
    expect(cardRef.current).toHaveAttribute('id', 'card-1');

    expect(badgeRef.current).toBe(screen.getByTestId('custom-badge'));
    expect(badgeRef.current?.tagName).toBe('SPAN');

    expect(alertRef.current).toBe(screen.getByTestId('custom-alert'));
    expect(dividerRef.current).toBe(screen.getByTestId('custom-divider'));
    expect(footerRef.current).toBe(screen.getByTestId('custom-footer'));
    expect(dropdownRef.current).toBe(screen.getByTestId('custom-dropdown'));
    expect(megaMenuRef.current).toBe(screen.getByTestId('custom-megamenu'));
    expect(tabsRef.current).toBe(screen.getByTestId('custom-tabs'));
  });
});
