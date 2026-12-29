import React, { act } from 'react';
import { createRoot } from 'react-dom/client';
import ProjectLog from '../ProjectLog';
import { warehouseLog, f355Log } from '../projectLogs';

let container;
let root;

const mount = (log) => {
  container = document.createElement('div');
  document.body.appendChild(container);
  root = createRoot(container);
  act(() => root.render(<ProjectLog log={log} />));
};
const click = (el) => act(() => el.click());
const filterBy = (label) => click(
  [...container.querySelectorAll('.log-filter')].find((b) => b.textContent === label)
);
const shown = () => [...container.querySelectorAll('.entry')].filter((e) => !e.hidden).map((e) => e.id);

afterEach(() => {
  act(() => root.unmount());
  container.remove();
  window.location.hash = '';
});

it('filters entries by status', () => {
  mount(warehouseLog);
  expect(shown()).toEqual(['entry-w-03', 'entry-w-02', 'entry-w-01']);
  filterBy('Complete');
  expect(shown()).toEqual(['entry-w-02', 'entry-w-01']);
  filterBy('Underway');
  expect(shown()).toEqual(['entry-w-03']);
});

it('says so when a filter matches nothing', () => {
  mount(f355Log);
  expect(container.querySelector('.log-empty')).toBeNull();
  filterBy('Complete');
  expect(container.querySelector('.log-empty')).not.toBeNull();
});

it('toggles an entry without undoing its scroll reveal', () => {
  mount(warehouseLog);
  const entry = container.querySelector('#entry-w-02');
  const head = entry.querySelector('.entry-head');
  entry.classList.add('visible'); // what useScrollReveal does to the DOM node
  expect(head.getAttribute('aria-expanded')).toBe('false');
  click(head);
  expect(head.getAttribute('aria-expanded')).toBe('true');
  expect(entry.classList.contains('visible')).toBe(true);
});

it('opens the entry named in the URL hash', () => {
  window.location.hash = '#entry-w-01';
  mount(warehouseLog);
  expect(container.querySelector('#entry-w-01').dataset.open).toBe('true');
});

it('renders only photos that have an image', () => {
  mount(warehouseLog);
  expect(container.querySelector('.entry-gallery')).toBeNull();
  act(() => root.unmount());
  container.remove();
  const [first, ...rest] = warehouseLog.entries;
  mount({ ...warehouseLog, entries: [{ ...first, photos: [{ src: '/a.jpg', alt: 'A' }, { alt: 'B' }] }, ...rest] });
  expect([...container.querySelectorAll('.entry-gallery img')].map((i) => i.alt)).toEqual(['A']);
});
