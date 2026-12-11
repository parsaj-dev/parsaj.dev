// Small text helpers.

// A link as a person would read it aloud: no scheme, no "www.", no trailing
// slash. "mailto:hi@parsaj.dev" becomes "hi@parsaj.dev".
export function displayUrl(url) {
  return url
    .replace(/^mailto:/, '')
    .replace(/^https?:\/\//, '')
    .replace(/^www\./, '')
    .replace(/\/$/, '');
}
