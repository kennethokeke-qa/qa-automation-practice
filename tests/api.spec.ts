import { test, expect } from '@playwright/test';

// API testing: no browser, just requests. Uses a free public practice API.
const API = 'https://jsonplaceholder.typicode.com';

test('GET a post returns 200 and the right shape', { tag: '@smoke' }, async ({ request }) => {
  const res = await request.get(`${API}/posts/1`);
  expect(res.status()).toBe(200);
  const body = await res.json();
  expect(body).toMatchObject({ id: 1, userId: expect.any(Number), title: expect.any(String) });
});

test('POST creates a post and echoes it back', async ({ request }) => {
  const res = await request.post(`${API}/posts`, {
    data: { title: 'hello', body: 'from Playwright', userId: 1 },
  });
  expect(res.status()).toBe(201);
  expect(await res.json()).toMatchObject({ title: 'hello', id: expect.any(Number) });
});
