import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App.jsx';

const STORAGE_KEY = 'sip-happens-feedback';

function vote(name) {
  fireEvent.click(screen.getByRole('button', { name }));
}

function expectStatistic(label, value) {
  const row = screen.getByText(label, { exact: true }).parentElement;
  expect(within(row).getByText(String(value), { exact: true })).toBeTruthy();
}

describe('Sip Happens Café feedback', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  afterEach(() => {
    cleanup();
  });

  it('starts with an empty notification and no Reset button', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Sip Happens Café' })).toBeTruthy();
    expect(screen.getByText('No feedback yet')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Reset' })).toBeNull();
    expect(screen.queryByText('Total:')).toBeNull();
  });

  it('counts every feedback category and calculates total and rounded positive percentage', () => {
    render(<App />);
    vote('Good');
    vote('Good');
    vote('Neutral');
    expectStatistic('Good:', 2);
    expectStatistic('Neutral:', 1);
    expectStatistic('Bad:', 0);
    expectStatistic('Total:', 3);
    expectStatistic('Positive:', '67%');
    vote('Bad');
    expectStatistic('Bad:', 1);
    expectStatistic('Total:', 4);
    expectStatistic('Positive:', '50%');
    expect(screen.queryByText('No feedback yet')).toBeNull();
    expect(screen.getByRole('button', { name: 'Reset' })).toBeTruthy();
  });

  it('shows zero percent positive feedback when no good votes exist', () => {
    render(<App />);
    vote('Neutral');
    vote('Bad');
    expectStatistic('Positive:', '0%');
  });

  it('restores all feedback after remounting from localStorage', () => {
    const { unmount } = render(<App />);
    vote('Good');
    vote('Neutral');
    vote('Bad');
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual({
      good: 1,
      neutral: 1,
      bad: 1,
    });
    unmount();
    render(<App />);
    expectStatistic('Good:', 1);
    expectStatistic('Neutral:', 1);
    expectStatistic('Bad:', 1);
    expectStatistic('Total:', 3);
    expectStatistic('Positive:', '33%');
  });

  it('resets feedback, hides statistics and persists the reset', () => {
    const { unmount } = render(<App />);
    vote('Good');
    vote('Bad');
    vote('Reset');
    expect(screen.getByText('No feedback yet')).toBeTruthy();
    expect(screen.queryByRole('button', { name: 'Reset' })).toBeNull();
    expect(screen.queryByText('Total:')).toBeNull();
    expect(JSON.parse(localStorage.getItem(STORAGE_KEY))).toEqual({
      good: 0,
      neutral: 0,
      bad: 0,
    });
    unmount();
    render(<App />);
    expect(screen.getByText('No feedback yet')).toBeTruthy();
  });

  it.each(['not-json', '{"good":-1,"neutral":2,"bad":0}', '{"good":1}'])(
    'recovers from invalid persisted feedback: %s',
    (saved) => {
      localStorage.setItem(STORAGE_KEY, saved);
      render(<App />);
      expect(screen.getByText('No feedback yet')).toBeTruthy();
      vote('Good');
      expectStatistic('Good:', 1);
      expectStatistic('Positive:', '100%');
    },
  );
});
