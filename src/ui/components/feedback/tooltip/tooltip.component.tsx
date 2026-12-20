import { useEffect, useId, useRef, useState } from 'react';
import cls from 'classnames';

import type { TooltipType } from '@/types';
import { mergeRefs, omitUnsafeHtmlProps } from '@/utils';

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
  const containerRef = useRef<HTMLDivElement>(null);
  const [dismissed, setDismissed] = useState(false);

  const isStringContent = typeof content === 'string';
  const showTip = !dismissed;

  useEffect(() => {
    const node = containerRef.current;
    if (!node) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDismissed(true);
      }
    };

    const handleReset = () => setDismissed(false);

    node.addEventListener('keydown', handleKeyDown);
    node.addEventListener('mouseleave', handleReset);
    node.addEventListener('focusout', handleReset);

    return () => {
      node.removeEventListener('keydown', handleKeyDown);
      node.removeEventListener('mouseleave', handleReset);
      node.removeEventListener('focusout', handleReset);
    };
  }, []);

  let tooltipNode: React.ReactNode = null;
  if (isStringContent) {
    tooltipNode = (
      <span id={tooltipId} role='tooltip' className='sr-only'>
        {content}
      </span>
    );
  } else if (content && showTip) {
    tooltipNode = (
      <div id={tooltipId} role='tooltip' className='tooltip-content'>
        {content}
      </div>
    );
  }

  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={mergeRefs(containerRef, ref)}
      data-tip={showTip && isStringContent ? content : undefined}
      aria-describedby={content ? tooltipId : undefined}
      className={cls('tooltip', className, {
        [`tooltip-${position}`]: Boolean(position),
        [`tooltip-${align}`]: Boolean(align),
        'tooltip-open': open && showTip,
        [`tooltip-${color}`]: color
      })}
    >
      {tooltipNode}
      {children}
    </div>
  );
};

export default Tooltip;
