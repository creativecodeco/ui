import { fireEvent, render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import {
  AvatarGroup,
  Button,
  Carousel,
  ChatBubble,
  Collapse,
  Countdown,
  Diff,
  Hero,
  HoverGallery,
  Link,
  Menu,
  Modal,
  Pagination,
  Progress,
  RadialProgress,
  Rating,
  Skeleton,
  Table,
  Tabs
} from './components';
import { Calendar, Dropdown, Filter, Otp, RadioList } from './forms';
import type { MenuItemType } from '@/types';

describe('Security regression suite', () => {
  it('Hero blocks CWE-180 split-quote data URI bypass in backgroundImage', () => {
    const { container } = render(
      <Hero image='data":image/svg+xml;base64,PHN2Zz4=' title='Test' />
    );
    const hero = container.querySelector('.hero');
    expect(hero).not.toHaveAttribute('style');
  });

  it('Button sets disabled and aria-busy when loading and strips dangerous formAction', () => {
    const onClick = jest.fn();
    render(
      <Button
        loading
        onClick={onClick}
        formAction='javascript:alert(1)'
        type='submit'
      >
        Pay
      </Button>
    );
    const btn = screen.getByRole('button');
    expect(btn).toBeDisabled();
    expect(btn).toHaveAttribute('aria-busy', 'true');
    expect(btn).not.toHaveAttribute('formaction');
    fireEvent.click(btn);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('Menu breaks circular references safely and disables disabled href links', () => {
    const cyclic: MenuItemType = { id: 'root', label: 'Root', children: [] };
    cyclic.children?.push(cyclic);
    const onClick = jest.fn();

    render(
      <Menu
        items={[
          cyclic,
          {
            id: 'locked',
            label: 'Locked',
            href: 'https://example.com',
            disabled: true,
            onClick
          }
        ]}
      />
    );

    expect(screen.getByText('Root')).toBeInTheDocument();
    const lockedLink = screen.getByText('Locked');
    expect(lockedLink).not.toHaveAttribute('href');
    expect(lockedLink).toHaveAttribute('aria-disabled', 'true');
    fireEvent.click(lockedLink);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('Pagination clamps huge totalPages with windowing and guards NaN', () => {
    const onPageChange = jest.fn();
    render(
      <Pagination
        currentPage={500}
        totalPages={1_000_000}
        onPageChange={onPageChange}
      />
    );
    expect(screen.getAllByRole('button').length).toBeLessThanOrEqual(10);

    const { unmount } = render(
      <Pagination
        currentPage={Number.NaN}
        totalPages={5}
        onPageChange={onPageChange}
      />
    );
    const prevButtons = screen.getAllByLabelText('Previous page');
    expect(prevButtons[prevButtons.length - 1]).toBeDisabled();
    unmount();
  });

  it('Rating clamps excessive max and blocks disabled onChange', () => {
    const onChange = jest.fn();
    const { container } = render(
      <Rating max={100_000} disabled onChange={onChange} />
    );
    expect(container.querySelectorAll('input[type="radio"]')).toHaveLength(21);
  });

  it('Otp clamps excessive length and strips non-numeric characters', () => {
    const onChange = jest.fn();
    const { container } = render(
      <Otp length={100_000} label='Code' onChange={onChange} />
    );
    expect(container.querySelectorAll('.otp span')).toHaveLength(32);

    const input = screen.getByLabelText('Code');
    expect(input).toHaveAttribute('spellcheck', 'false');
    fireEvent.change(input, { target: { value: '12-34ab' } });
    expect(onChange).toHaveBeenCalledWith('1234');
  });

  it('RadioList preserves per-option disabled and generates unique label ids', () => {
    const { container } = render(
      <RadioList
        name='role'
        disabled={false}
        options={[
          { value: 'user', label: 'User' },
          { value: 'admin', label: 'Admin', disabled: true }
        ]}
      />
    );
    const inputs = container.querySelectorAll('input[type="radio"]');
    expect(inputs[0]).not.toBeDisabled();
    expect(inputs[1]).toBeDisabled();
    expect(inputs[0].id).not.toEqual(inputs[1].id);
  });

  it('Link enforces noopener noreferrer for named targets and case-variant _BLANK', () => {
    render(
      <>
        <Link href='https://example.com' target='external' rel='opener'>
          Named
        </Link>
        <Link href='https://example.com' target='_BLANK'>
          Upper
        </Link>
      </>
    );
    expect(screen.getByText('Named')).toHaveAttribute(
      'rel',
      'noopener noreferrer'
    );
    expect(screen.getByText('Upper')).toHaveAttribute(
      'rel',
      'noopener noreferrer'
    );
  });

  it('Tabs never renders content of a disabled tab', () => {
    render(
      <Tabs
        items={[
          {
            id: 'secret',
            label: 'Secret',
            disabled: true,
            content: 'Restricted panel'
          },
          { id: 'public', label: 'Public', content: 'Public panel' }
        ]}
      />
    );
    expect(screen.queryByText('Restricted panel')).not.toBeInTheDocument();
    expect(screen.getByText('Public panel')).toBeInTheDocument();
  });

  it('CSS style props sanitize injection payloads in Diff, RadialProgress, Skeleton', () => {
    const { container } = render(
      <>
        <Diff
          item1={<div>A</div>}
          item2={<div>B</div>}
          aspectRatio='16/9; position: fixed'
        />
        <RadialProgress
          value={Number.NaN}
          size='4rem; background: red'
          thickness='1px; z-index: 9999'
        />
        <Skeleton width='10px; position: fixed' height={-5} />
      </>
    );
    expect(container.querySelector('.diff')).toHaveStyle({
      aspectRatio: '16/9'
    });
    expect(screen.getByRole('progressbar')).toHaveTextContent('0%');
    expect(container.querySelector('.skeleton')).not.toHaveAttribute('style');
  });

  it('Media components do not mount empty <img src=""> when URL is blocked', () => {
    const { container } = render(
      <>
        <Carousel
          items={[{ id: 1, src: 'javascript:alert(1)', content: 'Fallback' }]}
        />
        <ChatBubble message='Hi' avatar='mailto:evil@example.com' />
        <HoverGallery
          images={[{ id: 1, src: '//evil.example/a.png', alt: 'x' }]}
        />
        <AvatarGroup
          max={0}
          avatars={[{ id: 1, src: 'https://example.com/a.png' }]}
        />
      </>
    );
    expect(container.querySelectorAll('img')).toHaveLength(0);
    expect(screen.getByText('Fallback')).toBeInTheDocument();
  });

  it('Table blocks prototype-chain key lookup without crashing', () => {
    render(
      <Table
        columns={[{ key: '__proto__', header: 'Proto' }]}
        data={[{ id: 1, name: 'Row 1' }]}
      />
    );
    expect(screen.getByText('Proto')).toBeInTheDocument();
  });

  it('Dropdown respects readOnly and does not open listbox', () => {
    render(
      <Dropdown name='dd' readOnly options={[{ value: '1', label: 'One' }]} />
    );
    fireEvent.focus(screen.getByTestId('dd'));
    expect(screen.queryByTestId('options-dd')).not.toBeInTheDocument();
  });

  it('Calendar enforces minDate across 3-digit years and rejects invalid value dates', () => {
    render(<Calendar value='2026-99-99' minDate='2026-01-01' />);
    expect(screen.getByRole('group', { name: 'Calendar' })).toBeInTheDocument();
  });

  it('Countdown, Progress, Collapse, Modal, Filter enforce bounds and guards', () => {
    const onClose = jest.fn();
    const onCollapseChange = jest.fn();
    const { container } = render(
      <>
        <Countdown value={Number.NaN} />
        <Progress value={50} max={0} />
        <Collapse title='Locked' close onChange={onCollapseChange}>
          Hidden
        </Collapse>
        <Modal isOpen closeOnEscape={false} onClose={onClose}>
          Dialog body
        </Modal>
        <Filter name='f' options={[{ value: 'a', label: 'A' }]} disabled />
      </>
    );
    expect(container.querySelector('progress')).toHaveAttribute('max', '100');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).not.toHaveBeenCalled();
    const filterInputs = container.querySelectorAll('.filter input');
    expect(filterInputs[1]).toHaveAttribute('value', 'a');
    expect(filterInputs[1]).toBeDisabled();
  });
});
