import { fireEvent, render } from '@testing-library/react';

import Button from './button.component';
import { FaAd, FaAdn } from 'react-icons/fa';

describe('<Button />', () => {
  it('snapshot', () => {
    const { container } = render(<Button>Button</Button>);

    expect(container).toMatchSnapshot();
  });

  it('snapshot all props', () => {
    const { container } = render(
      <Button
        color='primary'
        size='lg'
        icon={FaAd}
        iconPosition='right'
        disabled
      >
        Button
      </Button>
    );

    expect(container).toMatchSnapshot();
  });

  it('safe props click', () => {
    const onClick = jest.fn();

    const { getByRole } = render(<Button onClick={onClick}>Button</Button>);

    const button = getByRole('button');

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('safe props disabled click', () => {
    const onClick = jest.fn();

    const { getByRole } = render(
      <Button disabled onClick={onClick}>
        Button
      </Button>
    );

    const button = getByRole('button');

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(0);
  });

  it('Button with icon', () => {
    const { container } = render(<Button icon={FaAdn}>Button</Button>);

    const svgIcon = container.querySelector('svg');

    expect(svgIcon).toBeInTheDocument();
  });

  it('Color primary', () => {
    const { container } = render(<Button color='primary'>Button</Button>);

    expect(container.querySelector('button')?.className).toEqual(
      'btn button-color-primary'
    );
  });

  it('Size lg', () => {
    const { container } = render(<Button size='lg'>Button</Button>);

    expect(container.querySelector('button')?.className).toEqual(
      'btn button-size-lg'
    );
  });

  it('Outline', () => {
    const { container } = render(<Button outline>Button</Button>);

    expect(container.querySelector('button')?.className).toEqual(
      'btn btn-outline'
    );
  });

  it('Outline Color', () => {
    const { container } = render(
      <Button outline color='primary'>
        Button
      </Button>
    );

    expect(container.querySelector('button')?.className).toEqual(
      'btn btn-outline btn-primary'
    );
  });

  it('Link', () => {
    const { container } = render(<Button isLink>Button</Button>);

    expect(container.querySelector('button')?.className).toEqual(
      'btn button-link'
    );
  });

  it('Loading', () => {
    const { getByRole, getByText } = render(<Button loading>Button</Button>);

    const button = getByRole('button');

    expect((button.firstChild as HTMLSpanElement).className).toBe(
      'span-loading'
    );
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(getByText('Button')).toHaveClass('sr-only');
  });

  it('Loading with label', () => {
    const loadingLabel = 'Loading...';
    const { getByText } = render(
      <Button loading loadingLabel={loadingLabel}>
        Button
      </Button>
    );

    expect(getByText(loadingLabel)).toBeInTheDocument();
  });

  it('DaisyUI v5 variants, shape, modifiers and badge', () => {
    const { container } = render(
      <Button
        variant='soft'
        color='primary'
        size='xl'
        shape='circle'
        wide
        block
        active
        withBadge
        badge='+9'
      >
        Btn
      </Button>
    );
    const btn = container.querySelector('button');
    expect(btn?.className).toContain('btn-soft');
    expect(btn?.className).toContain('btn-primary');
    expect(btn?.className).toContain('button-size-xl');
    expect(btn?.className).toContain('btn-circle');
    expect(btn?.className).toContain('btn-wide');
    expect(btn?.className).toContain('btn-block');
    expect(btn?.className).toContain('btn-active');
    expect(container.querySelector('.badge')).toHaveTextContent('+9');
  });
});
