import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';

import Steps from './steps.component';

describe('<Steps />', () => {
  const items = [
    { title: 'Register' },
    { title: 'Choose Plan' },
    { title: 'Payment' }
  ];

  it('renders all steps titles', () => {
    render(<Steps items={items} activeStep={1} />);
    expect(screen.getByText('Register')).toBeInTheDocument();
    expect(screen.getByText('Choose Plan')).toBeInTheDocument();
    expect(screen.getByText('Payment')).toBeInTheDocument();
  });

  it('applies step-primary to completed steps and renders step-icon when icon is provided', () => {
    const { container } = render(
      <Steps
        items={[
          { title: 'Register', icon: <span>✓</span> },
          { title: 'Choose Plan' },
          { title: 'Payment' }
        ]}
        activeStep={1}
      />
    );
    const stepElements = container.querySelectorAll('.step');
    expect(stepElements[0]).toHaveClass('step-primary');
    expect(stepElements[0].querySelector('.step-icon')).toHaveTextContent('✓');
    expect(stepElements[1]).toHaveClass('step-primary');
    expect(stepElements[2]).not.toHaveClass('step-primary');
  });

  it('preserves explicit step color without overriding with step-primary and uses semantic <ol>', () => {
    const { container } = render(
      <Steps
        items={[
          { title: 'Done', color: 'success' },
          { title: 'Blocked', color: 'error' },
          { title: 'Pending' }
        ]}
        activeStep={1}
      />
    );
    expect(container.querySelector('ol.steps')).toBeInTheDocument();
    const stepElements = container.querySelectorAll('.step');
    expect(stepElements[0]).toHaveClass('step-success');
    expect(stepElements[0]).not.toHaveClass('step-primary');
    expect(stepElements[1]).toHaveClass('step-error');
    expect(stepElements[1]).not.toHaveClass('step-primary');
  });
});
