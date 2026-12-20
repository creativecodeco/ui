import type React from 'react';

/**
 * Removes `dangerouslySetInnerHTML` from rest props before spreading onto a DOM element.
 */
export function omitUnsafeHtmlProps<T extends object>(
  props: T
): Omit<T, 'dangerouslySetInnerHTML'> {
  const { dangerouslySetInnerHTML: _removed, ...safeProps } = props as T & {
    dangerouslySetInnerHTML?: unknown;
  };
  return safeProps;
}

/**
 * Merges multiple React refs (callback refs or RefObjects) into a single ref callback.
 */
export function mergeRefs<T>(
  ...refs: Array<React.Ref<T> | undefined>
): React.RefCallback<T> {
  return (node: T | null) => {
    refs.forEach((ref) => {
      if (!ref) return;
      if (typeof ref === 'function') {
        ref(node);
      } else {
        (ref as React.MutableRefObject<T | null>).current = node;
      }
    });
  };
}
