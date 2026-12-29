import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import App from '../App';

let container;
let root;

beforeEach(() => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<App />));
});

afterEach(() => {
  act(() => root.unmount());
  container.remove();
});

it('points every in-page link at a section that exists', () => {
  const targets = [...container.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href'));
  expect(targets.length).toBeGreaterThan(0);
  expect(targets.filter((href) => !container.querySelector(href))).toEqual([]);
});

it('numbers the section headers in order, against the number of nav links', () => {
  const total = container.querySelectorAll('.mobile-nav-link').length;
  const counters = container.textContent.match(/\d\d \/ \d\d/g);
  // Connect is the last nav link but has no counter of its own.
  const expected = Array.from({ length: total - 1 }, (_, i) => `0${i + 1} / 0${total}`);
  expect(counters).toEqual(expected);
});
