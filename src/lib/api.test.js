import { api } from '@/lib/api';

const BASE = (import.meta.env.VITE_BACKEND_URL || '').replace(/\/$/, '');

describe('api client base URL', () => {
  it('prefixes every request with VITE_BACKEND_URL + /api', () => {
    expect(api.defaults.baseURL).toBe(`${BASE}/api`);
    expect(api.defaults.baseURL.endsWith('/api')).toBe(true);
  });

  it('resolves the marketing lead intake path to the full endpoint', () => {
    const url = `${api.defaults.baseURL}/v1/public/marketing/inquiries`;
    expect(url).toBe(`${BASE}/api/v1/public/marketing/inquiries`);
    expect(url).toMatch(/\/api\/v1\/public\/marketing\/inquiries$/);
  });
});
