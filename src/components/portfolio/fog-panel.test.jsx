import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { expect, test, vi } from 'vitest';
import FogPanel from './fog-panel.jsx';

const data = {
  label: 'Example panel',
  color: '#ffffff',
  accent: '#123456',
  body: ({ P }) => <P>hello</P>,
};

test('the dialog mounts with its panel label, body, and focus', () => {
  render(<FogPanel data={data} onClose={vi.fn()} />);

  const dialog = screen.getByRole('dialog', { name: 'Example panel' });
  expect(within(dialog).getByText('hello')).toBeInTheDocument();
  expect(dialog).toHaveFocus();
});

test('Escape closes the dialog after the closing animation', () => {
  vi.useFakeTimers();
  const onClose = vi.fn();
  render(<FogPanel data={data} onClose={onClose} />);

  fireEvent.keyDown(screen.getByRole('dialog'), { key: 'Escape' });

  expect(onClose).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(420));
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('the Close button closes the dialog after the closing animation', () => {
  vi.useFakeTimers();
  const onClose = vi.fn();
  render(<FogPanel data={data} onClose={onClose} />);

  fireEvent.click(screen.getByRole('button', { name: /close/i }));

  expect(onClose).not.toHaveBeenCalled();
  act(() => vi.advanceTimersByTime(420));
  expect(onClose).toHaveBeenCalledTimes(1);
});

test('clicking the dialog body leaves the panel open', () => {
  vi.useFakeTimers();
  const onClose = vi.fn();
  render(<FogPanel data={data} onClose={onClose} />);

  fireEvent.click(screen.getByText('hello'));
  act(() => vi.advanceTimersByTime(500));

  expect(onClose).not.toHaveBeenCalled();
});

test('focus returns to the opener when the dialog unmounts', () => {
  render(<button type="button">Open panel</button>);
  const opener = screen.getByRole('button', { name: 'Open panel' });
  opener.focus();

  const { unmount } = render(<FogPanel data={data} onClose={vi.fn()} />);
  expect(screen.getByRole('dialog')).toHaveFocus();

  unmount();

  expect(opener).toHaveFocus();
});
