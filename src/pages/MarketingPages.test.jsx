import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { vi } from 'vitest';

// Each marketing route must render its own page — /product, /workflow,
// /pricing and /contact previously all resolved to the landing hero, so a
// visitor clicking "Product" saw no product information at all (F3).

vi.mock('@/lib/api', () => ({
  api: { post: vi.fn().mockResolvedValue({ data: { status: 'received' } }) },
  errMsg: (error) => error?.response?.data?.detail || 'Request failed.',
}), { virtual: true });

vi.mock('@/components/common', () => ({
  FieldLabel: ({ children, htmlFor, required }) => (
    <label htmlFor={htmlFor}>{children}{required ? ' *' : ''}</label>
  ),
}), { virtual: true });

vi.mock('@/components/ui/input', () => ({ Input: (props) => <input {...props} /> }), { virtual: true });
vi.mock('@/components/ui/textarea', () => ({ Textarea: (props) => <textarea {...props} /> }), { virtual: true });
vi.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }) => <button type="button" {...props}>{children}</button>,
}), { virtual: true });

vi.mock('react-router-dom', () => ({
  Link: ({ to, children, ...props }) => <a href={to} {...props}>{children}</a>,
}), { virtual: true });

const PAGES = [
  ['ProductPage', () => import('./marketing/ProductPage'), 'One calm workspace for the whole room lifecycle.'],
  ['WorkflowPage', () => import('./marketing/WorkflowPage'), 'From arrival to ready room, in one connected flow.'],
  ['PricingPage', () => import('./marketing/PricingPage'), 'Straightforward pricing for properties of 5–40 rooms.'],
  ['ContactPage', () => import('./marketing/ContactPage'), 'Book a live demo for your property.'],
  ['PrivacyPage', async () => (await import('./marketing/LegalPage')).default, 'Privacy Policy'],
  ['TermsPage', async () => (await import('./marketing/LegalPage')).default, 'Terms of Service'],
];

describe('marketing routes render distinct pages', () => {
  for (const [name, load, heading] of PAGES) {
    it(`${name} renders its own heading`, async () => {
      const container = document.createElement('div');
      document.body.appendChild(container);
      const root = createRoot(container);
      const mod = await load();
      const Page = mod.default || mod;
      const props = name === 'TermsPage' ? { kind: 'terms' } : name === 'PrivacyPage' ? { kind: 'privacy' } : {};

      act(() => root.render(<Page {...props} />));

      expect(container.querySelector('h1')?.textContent).toContain(heading);

      act(() => root.unmount());
      container.remove();
    });
  }

  it('displays transparent Coming Soon roadmap modules alongside live operational features on ProductPage', async () => {
    const container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);
    const mod = await import('./marketing/ProductPage');
    const Page = mod.default;

    act(() => root.render(<Page />));
    const roadmap = container.querySelector('[data-testid="product-roadmap-section"]');
    expect(roadmap).toBeTruthy();
    expect(roadmap?.textContent).toContain('COMING SOON');
    expect(roadmap?.textContent).toContain('Staff Attendance');
    expect(roadmap?.textContent).toContain('Cross-Property Portfolio Analytics');
    expect(roadmap?.textContent).toContain('Standalone Restaurant POS');
    expect(container.textContent).not.toMatch(/Puspanjali/i);

    act(() => root.unmount());
    container.remove();
  });

  it('never exposes the pilot property name on a marketing page', async () => {
    for (const [, load] of PAGES) {
      const container = document.createElement('div');
      document.body.appendChild(container);
      const root = createRoot(container);
      const mod = await load();
      const Page = mod.default || mod;

      act(() => root.render(<Page />));
      expect(container.textContent).not.toMatch(/Puspanjali/i);
      act(() => root.unmount());
      container.remove();
    }
  });
});
