import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

// Load this browser module without changing the Next.js package module type.
const source = await readFile(new URL('../lib/api.js', import.meta.url), 'utf8');
const { API_BASE_URL, submitRegistration } = await import(
  `data:text/javascript;base64,${Buffer.from(source).toString('base64')}`
);

test('registration reports Laravel validation errors without retrying another backend', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, options) => {
    calls.push({ url, options });
    return new Response(JSON.stringify({ message: 'Invalid course', errors: { course_id: ['Invalid'] } }), {
      status: 422,
      headers: { 'Content-Type': 'application/json' },
    });
  });

  await assert.rejects(
    submitRegistration({ fullName: 'Test Applicant', phone: '03001234567', courseId: 999 }),
    (error) => error.status === 422 && error.message === 'Invalid course' && error.data.errors.course_id[0] === 'Invalid',
  );
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, `${API_BASE_URL.replace(/\/+$/, '')}/students`);
  assert.equal(calls[0].options.method, 'POST');
});

test('a network failure does not replay an application against the retired backend', async (t) => {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url) => {
    calls.push(url);
    throw new TypeError('Network unavailable');
  });
  await assert.rejects(submitRegistration({ fullName: 'Test Applicant', phone: '03001234567' }), /Network unavailable/);
  assert.equal(calls.length, 1);
});
