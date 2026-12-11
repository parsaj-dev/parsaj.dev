import { expect, test } from 'vitest';
import { displayUrl } from './format.js';

test.each([
  ['the HTTPS scheme', 'https://example.com/path', 'example.com/path'],
  ['the HTTP scheme', 'http://example.com/path', 'example.com/path'],
  ['the www prefix', 'https://www.example.com/path', 'example.com/path'],
  ['a trailing slash', 'https://example.com/path/', 'example.com/path'],
  ['the mailto scheme', 'mailto:hi@parsaj.dev', 'hi@parsaj.dev'],
])('the displayed URL drops %s', (_, url, displayed) => {
  expect(displayUrl(url)).toBe(displayed);
});
