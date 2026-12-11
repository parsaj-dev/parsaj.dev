// setTimeout that cleans up after itself. Every timer started through `later`
// is cancelled when the component unmounts (or when `clear` is called), so a
// transition that is cut short cannot fire into a screen that has moved on.

import { useEffect, useMemo, useRef } from 'react';

export default function useTimers() {
  const pending = useRef([]);

  const api = useMemo(() => {
    const clear = () => {
      pending.current.forEach(clearTimeout);
      pending.current = [];
    };
    const later = (fn, ms) => {
      pending.current.push(setTimeout(fn, ms));
    };
    return { later, clear };
  }, []);

  useEffect(() => api.clear, [api]);
  return api;
}
