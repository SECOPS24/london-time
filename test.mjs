// Local test: checks the London time formatting used by index.html.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
assert.match(html, /const TZ = 'Europe\/London'/, 'page must target Europe/London');

const TZ = 'Europe/London';
const timeFmt = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });

// Summer (BST, UTC+1) and winter (GMT, UTC+0) samples.
const cases = [
  { iso: '2026-07-01T12:00:00Z', expected: '13:00:00' },
  { iso: '2026-12-02T12:00:00Z', expected: '12:00:00' },
  { iso: '2026-03-29T00:59:59Z', expected: '00:59:59' },
  { iso: '2026-03-29T01:00:00Z', expected: '02:00:00' }, // BST starts
];
for (const c of cases) {
  assert.equal(timeFmt.format(new Date(c.iso)), c.expected, c.iso);
}

// Format must be HH:MM:SS
assert.match(timeFmt.format(new Date()), /^\d{2}:\d{2}:\d{2}$/);

console.log(`PASS: ${cases.length} London time cases + format check`);
