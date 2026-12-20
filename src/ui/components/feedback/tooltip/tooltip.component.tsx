import { useId, useState } from 'react';
import cls from 'classnames';

import type { TooltipType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const Tooltip = ({
  ref,
  children,
  content,
  position = 'top',
  align,
  color,
  open,
  className,
  ...restProps
}: TooltipType) => {
  const tooltipId = useId();
  const [dismissed, setDismissed] = useState(false);

  const isStringContent = typeof content === 'string';
  const showTip = !dismissed;

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      data-tip={showTip && isStringContent ? content : undefined}
      aria-describedby={content ? tooltipId : undefined}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setDismissed(true);
        }
      }}
      onMouseLeave={() => setDismissed(false)}
      onBlur={() => setDismissed(false)}
      className={cls('tooltip', className, {
        [`tooltip-${position}`]: Boolean(position),
        [`tooltip-${align}`]: Boolean(align),
        'tooltip-open': open && showTip,
        [`tooltip-${color}`]: color
      })}
    >
      {isStringContent ? (
        <span id={tooltipId} role='tooltip' className='sr-only'>
          {content}
        </span>
      ) : content && showTip ? (
        <div id={tooltipId} role='tooltip' className='tooltip-content'>
          {content}
        </div>
      ) : null}
      {children}
    </div>
  );
};

export default Tooltip;
