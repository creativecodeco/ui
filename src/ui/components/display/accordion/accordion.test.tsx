import { fireEvent, render } from '@testing-library/react';

import type { AccordionOption, AccordionType } from '@/types';

import Accordion from './accordion.component';

const baseProps: AccordionType = {
  name: 'test',
  options: Array.from({ length: 4 }).map<AccordionOption>((_, index) => ({
    header: <>Header {index}</>,
    body: <p>Body</p>
  }))
};

describe('<Accordion />', () => {
  it('snapshot', () => {
    const { container } = render(<Accordion {...baseProps} />);

    expect(container).toMatchSnapshot();
  });

  it('snapshot all props', () => {
    const { container } = render(
      <Accordion {...baseProps} iconType='plus' multiple join />
    );

    expect(container).toMatchSnapshot();
  });

  it('options - single', () => {
    const { getAllByRole } = render(<Accordion {...baseProps} />);

    expect(getAllByRole('radio')).toHaveLength(4);
  });

  it('options - multiple', () => {
    const { getAllByRole } = render(<Accordion {...baseProps} multiple />);

    expect(getAllByRole('checkbox')).toHaveLength(4);
  });

  it('not join', () => {
    const { container } = render(<Accordion {...baseProps} />);

    expect(container.querySelector('div')?.className).toEqual(
      'flex flex-wrap gap-2'
    );
  });

  it('join', () => {
    const { container } = render(<Accordion {...baseProps} join />);

    expect(container.querySelector('div')?.className).toEqual(
      'flex flex-wrap join join-vertical w-full'
    );
  });

  it('auto-generates name, supports defaultOpenKeys, single-mode collapse, and disabled options', () => {
    const onChange = jest.fn();
    const { getAllByRole } = render(
      <Accordion
        defaultOpenKeys={['first']}
        onChange={onChange}
        options={[
          { key: 'first', header: 'First', body: <p>Body 1</p> },
          {
            key: 'second',
            header: 'Second',
            body: <p>Body 2</p>,
            disabled: true
          },
          { key: 'third', header: 'Third', body: <p>Body 3</p> }
        ]}
      />
    );

    const radios = getAllByRole('radio');
    expect(radios[0]).toHaveAttribute('name');
    expect(radios[0]).toBeChecked();
    expect(radios[1]).toBeDisabled();

    // Clicking the already open single-mode item collapses it
    fireEvent.click(radios[0]);
    expect(radios[0]).not.toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith([]);

    // Opening another item works
    fireEvent.click(radios[2]);
    expect(radios[2]).toBeChecked();
    expect(onChange).toHaveBeenLastCalledWith(['third']);
  });
});
