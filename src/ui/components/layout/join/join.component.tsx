import React from 'react';
import cls from 'classnames';

import type { JoinType } from '@/types';
import { omitUnsafeHtmlProps } from '@/utils';

const applyJoinItem = (nodes: React.ReactNode): React.ReactNode =>
  React.Children.map(nodes, (child) => {
    if (!React.isValidElement(child)) return child;
    if (child.type === React.Fragment) {
      const fragment = child as React.ReactElement<{
        children?: React.ReactNode;
      }>;
      return applyJoinItem(fragment.props.children);
    }
    const element = child as React.ReactElement<{ className?: string }>;
    return React.cloneElement(element, {
      className: cls(element.props.className, 'join-item')
    });
  });

const Join = ({
  ref,
  children,
  vertical = false,
  className,
  ...restProps
}: JoinType) => {
  return (
    <div
      {...omitUnsafeHtmlProps(restProps)}
      ref={ref}
      className={cls(
        'join',
        {
          'join-vertical': vertical,
          'join-horizontal': !vertical
        },
        className
      )}
    >
      {applyJoinItem(children)}
    </div>
  );
};

export default Join;
