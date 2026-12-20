import type React from 'react';

export type ButtonEvent = React.MouseEvent<HTMLButtonElement, MouseEvent>;
export type ButtonEventHandler = React.MouseEventHandler<HTMLButtonElement>;

export type SafeHtmlProps<
  E extends HTMLElement = HTMLDivElement,
  O extends PropertyKey = never
> = Omit<React.HTMLAttributes<E>, 'dangerouslySetInnerHTML' | O> & {
  ref?: React.Ref<E>;
};
