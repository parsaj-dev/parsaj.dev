// Theme context. DOM styling follows the `data-theme` attribute through CSS
// variables (see styles/base.css); components only need this hook when they
// paint to a canvas or pick an icon.

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { applyTheme, otherTheme, readTheme, writeTheme } from '../lib/theme-store.js';

const ThemeContext = createContext({ theme: 'light', toggleTheme: () => {} });

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => readTheme(window.localStorage));

  useEffect(() => {
    applyTheme(document.documentElement, theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = otherTheme(current);
      writeTheme(window.localStorage, next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export default function useTheme() {
  return useContext(ThemeContext);
}
