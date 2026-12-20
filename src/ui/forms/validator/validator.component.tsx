import React, { useId } from 'react';
import cls from 'classnames';

import type { ValidatorType } from '@/types';

const Validator = ({
  children,
  hint,
  invalid = false,
  className
}: ValidatorType) => {
  const hintId = useId();

  const renderControl = () => {
    if (React.isValidElement(children) && children.type !== React.Fragment) {
      const element = children as React.ReactElement<{
        className?: string;
        'aria-invalid'?: React.AriaAttributes['aria-invalid'];
        'aria-describedby'?: string;
      }>;
      const existingDescribedBy = element.props['aria-describedby'];
      const describedBy = hint
        ? [existingDescribedBy, hintId].filter(Boolean).join(' ')
        : existingDescribedBy;

      return React.cloneElement(element, {
        className: cls(element.props.className, 'validator', className),
        'aria-invalid': invalid ? 'true' : element.props['aria-invalid'],
        'aria-describedby': describedBy || undefined
      });
    }

    return <div className={cls('validator', className)}>{children}</div>;
  };

  return (
    <div className='w-full'>
      {renderControl()}
      {hint && (
        <p
          id={hintId}
          role={invalid ? 'alert' : undefined}
          className={cls('validator-hint', {
            'visible!': invalid
          })}
        >
          {hint}
        </p>
      )}
    </div>
  );
};

export default Validator;
