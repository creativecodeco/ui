import { fireEvent, render } from '@testing-library/react';
import { FaAdn } from 'react-icons/fa';

import TextBox from './textbox.component';

describe('<TextBox />', () => {
  it('snapshot', () => {
    const { container } = render(<TextBox name='test' />);

    expect(container).toMatchSnapshot();
  });

  it('snapshot full', () => {
    const { container } = render(
      <TextBox
        name='test'
        label='Label'
        isError
        error='Error'
        disabled
        size='lg'
        leftIcon={FaAdn}
        rightIcon={FaAdn}
        rightButton
      />
    );

    expect(container).toMatchSnapshot();
  });

  it('label', () => {
    const label = 'Hello Word';
    const { getByText } = render(<TextBox name='test' label={label} />);

    expect(getByText(label)).toBeInTheDocument();
  });

  it('with error', () => {
    const error = 'Error message';
    const { getByText } = render(<TextBox name='test' isError error={error} />);

    expect(getByText(error)).toBeInTheDocument();
  });

  it('disabled', () => {
    const { getByTestId } = render(<TextBox name='test' disabled />);

    expect(getByTestId('test')).toHaveProperty('disabled', true);
  });

  it('leftIcon', () => {
    const { container } = render(<TextBox name='test' leftIcon={FaAdn} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('input')?.className).toEqual(
      'input w-full textbox-size-md textbox-with-left-icon'
    );
  });

  it('rightIcon', () => {
    const { container } = render(<TextBox name='test' rightIcon={FaAdn} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('input')?.className).toEqual(
      'input w-full textbox-size-md textbox-with-right-icon'
    );
  });

  it('rightIcon typeButton onClick', () => {
    const onClick = jest.fn();
    const { container } = render(
      <TextBox name='test' rightIcon={FaAdn} rightButton onClick={onClick} />
    );

    const svgRight = container.querySelector('svg');

    fireEvent.click(svgRight as SVGSVGElement);

    expect(onClick).toHaveBeenCalled();
  });

  it('color primary', () => {
    const { container } = render(<TextBox name='test' color='primary' />);

    expect(container.querySelector('input')?.className).toEqual(
      'input w-full textbox-size-md textbox-color-primary'
    );
  });

  it('ghost, size xl and color neutral', () => {
    const { container } = render(
      <TextBox name='test' ghost size='xl' color='neutral' />
    );

    expect(container.querySelector('input')?.className).toEqual(
      'input w-full textbox-size-xl input-ghost textbox-color-neutral'
    );
  });

  it('links label via htmlFor, sets ARIA error attributes, and supports onRightButtonClick', () => {
    const onRightButtonClick = jest.fn();
    const { getByLabelText, getByRole } = render(
      <TextBox
        name='email'
        label='Email address'
        error='Invalid email'
        rightIcon={FaAdn}
        rightButton
        rightButtonLabel='Clear email'
        onRightButtonClick={onRightButtonClick}
      />
    );

    const input = getByLabelText('Email address');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAttribute('aria-describedby', 'email-error');
    expect(getByRole('alert')).toHaveTextContent('Invalid email');

    const actionButton = getByRole('button', { name: 'Clear email' });
    fireEvent.click(actionButton);
    expect(onRightButtonClick).toHaveBeenCalledTimes(1);
  });
});
