import { useState, useEffect, useRef } from 'react';

/**
 * Returns a debounced value that updates after `delay` ms of no changes.
 * @param {*} value - value to debounce
 * @param {number} delay - delay in ms
 * @returns debounced value
 */
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      setDebouncedValue(value);
      return;
    }

    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
