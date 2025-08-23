import { useState, useEffect } from 'react';

export const useUrlState = <T,>(key: string, defaultValue: T): [T, React.Dispatch<React.SetStateAction<T>>] => {
  const getInitialValue = (): T => {
    if (typeof window === 'undefined') return defaultValue;

    const params = new URLSearchParams(window.location.search);
    const valueFromUrl = params.get(key);

    if (valueFromUrl === null) return defaultValue;

    try {
      if (typeof defaultValue === 'number') return parseFloat(valueFromUrl) as T;
      if (typeof defaultValue === 'boolean') return (valueFromUrl === 'true') as T;
      return valueFromUrl as T;
    } catch {
      return defaultValue;
    }
  };

  const [value, setValue] = useState<T>(getInitialValue);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);

    if (value === defaultValue || value === null) {
      params.delete(key);
    } else {
      params.set(key, String(value));
    }

    const newUrl = `${window.location.pathname}?${params.toString()}`;
    window.history.pushState({}, '', newUrl);

  }, [key, value, defaultValue]);

  return [value, setValue];
};