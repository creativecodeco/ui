import { useCallback } from 'react';

import type { ButtonEvent } from '@/types';
import { sanitizeUrl } from '@/utils';

export default function useSafeButtonProps({
  onClick,
  onSubmit,
  onKeyDown,
  onKeyUp,
  onMouseDown,
  onPointerDown,
  onDoubleClick,
  loading,
  disabled,
  formAction,
  dangerouslySetInnerHTML: _dangerouslySetInnerHTML,
  ...props
}: React.ComponentPropsWithoutRef<'button'> & {
  loading?: boolean;
}) {
  const isDisabled = Boolean(disabled || loading);

  const wrapper = useCallback(
    <E extends React.SyntheticEvent<HTMLButtonElement>>(
      callback: ((event: E) => void) | undefined,
      event: E
    ) => {
      if (isDisabled) {
        event?.preventDefault?.();
        return;
      }
      callback?.(event);
    },
    [isDisabled]
  );

  const handleClick = useCallback(
    (event: ButtonEvent) => {
      wrapper(onClick, event);
    },
    [onClick, wrapper]
  );

  const handleSubmit = useCallback(
    (event: React.SubmitEvent<HTMLButtonElement>) => {
      wrapper(onSubmit, event);
    },
    [onSubmit, wrapper]
  );

  const handleKeyDown = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      wrapper(onKeyDown, event);
    },
    [onKeyDown, wrapper]
  );

  const handleKeyUp = useCallback(
    (event: React.KeyboardEvent<HTMLButtonElement>) => {
      wrapper(onKeyUp, event);
    },
    [onKeyUp, wrapper]
  );

  const handleMouseDown = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      wrapper(onMouseDown, event);
    },
    [onMouseDown, wrapper]
  );

  const handlePointerDown = useCallback(
    (event: React.PointerEvent<HTMLButtonElement>) => {
      wrapper(onPointerDown, event);
    },
    [onPointerDown, wrapper]
  );

  const handleDoubleClick = useCallback(
    (event: React.MouseEvent<HTMLButtonElement>) => {
      wrapper(onDoubleClick, event);
    },
    [onDoubleClick, wrapper]
  );

  const safeFormAction =
    typeof formAction === 'string'
      ? sanitizeUrl(formAction, '') || undefined
      : formAction;

  return {
    ...props,
    ...(disabled !== undefined || loading ? { disabled: isDisabled } : {}),
    ...(loading ? { 'aria-busy': true } : {}),
    ...(safeFormAction !== undefined ? { formAction: safeFormAction } : {}),
    onClick: handleClick,
    onSubmit: handleSubmit,
    ...(onKeyDown ? { onKeyDown: handleKeyDown } : {}),
    ...(onKeyUp ? { onKeyUp: handleKeyUp } : {}),
    ...(onMouseDown ? { onMouseDown: handleMouseDown } : {}),
    ...(onPointerDown ? { onPointerDown: handlePointerDown } : {}),
    ...(onDoubleClick ? { onDoubleClick: handleDoubleClick } : {})
  };
}
