// Reading and writing the visitor's theme choice.
//
// The site opens in the light theme for everyone who has not picked one, even
// when the system is set to dark: day is the look the scene was drawn for, and
// night is one press away. index.html runs the same lookup inline before the
// first paint, so keep STORAGE_KEY in sync with it.

export const THEMES = ['light', 'dark'];
export const DEFAULT_THEME = 'light';
export const STORAGE_KEY = 'pixel-theme';

// Storage can throw (private mode, blocked cookies), so both calls are guarded.
export function readTheme(storage) {
  try {
    const saved = storage.getItem(STORAGE_KEY);
    return THEMES.includes(saved) ? saved : DEFAULT_THEME;
  } catch {
    return DEFAULT_THEME;
  }
}

export function writeTheme(storage, theme) {
  try {
    storage.setItem(STORAGE_KEY, theme);
  } catch {
    // The choice still holds for this visit; it just will not be remembered.
  }
}

export function otherTheme(theme) {
  return theme === 'dark' ? 'light' : 'dark';
}

export function applyTheme(root, theme) {
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
}
