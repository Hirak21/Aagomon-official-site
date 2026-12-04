import { act } from 'react';
import { createRoot } from 'react-dom/client';
import LandingPage from './LandingPage';
import { vi } from 'vitest';

vi.mock('@/components/Logo', () => ({ Logo: () => <span>Aagomon</span> }), { virtual: true });
vi.mock('@/components/ui/button', () => ({ Button: ({ children }) => children }), { virtual: true });
vi.mock('@/assets/brand/aagomon-lockup.png', () => ({ default: 'brand-lockup.png' }), { virtual: true });
vi.mock('@/assets/brand/aagomon-mark-light.png', () => ({ default: 'brand-mark-light.png' }), { virtual: true });
vi.mock('@/assets/brand/aagomon-wordmark-cream.png', () => ({ default: 'brand-wordmark-cream.png' }), { virtual: true });

vi.mock(
  'react-router-dom',
  () => ({
    Link: ({ to, children, ...props }) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  }),
  { virtual: true },
);

describe('LandingPage', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);

    act(() => {
      root.render(<LandingPage />);
    });
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  });

  it('renders flagship headline, valid CTA destinations without dead unconfigured /login hero links, and routes', () => {
    const links = [...container.querySelectorAll('a')];
    const hrefFor = (label) => links.find((link) => link.textContent.includes(label))?.getAttribute('href');

    const h1Text = container.querySelector('h1')?.textContent || '';
    expect(h1Text).toContain('Your front desk can sleep.');
    expect(h1Text).toContain('Your hotel never does.');
    expect(hrefFor('Book a Live Demo')).toBe('/contact');
    expect(hrefFor('Launch Interactive OS')).toBe('#workbench');
    expect(hrefFor('Product')).toBe('/product');
    expect(hrefFor('Workflow')).toBe('/workflow');
    expect(hrefFor('Pricing')).toBe('/pricing');
    expect(links.some((a) => a.getAttribute('href') === '/login')).toBe(false);
  });

  it('renders interactive Hero3DStage with trilingual switching and synced SLA ticket without unshipped attendance claims', () => {
    const stage = container.querySelector('[data-testid="hero-3d-stage"]');
    expect(stage).toBeTruthy();
    expect(stage?.textContent).toContain('Representative demo data');
    expect(stage?.textContent).toContain('Guest WhatsApp');
    expect(stage?.textContent).toContain('Reception Command Desk');
    expect(stage?.textContent).toContain('Staff Mobile');
    expect(stage?.textContent).toContain('TK-103');
    expect(stage?.textContent).toContain('2 / 4 Ready');
    expect(stage?.textContent).not.toMatch(/Staff Attendance|Shift Schedule/i);

    const englishBtn = stage?.querySelector('button[aria-label="Preview English WhatsApp message"]');
    expect(englishBtn).toBeTruthy();
    act(() => {
      englishBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(englishBtn?.getAttribute('aria-pressed')).toBe('true');
    expect(stage?.textContent).toContain('Placed a 15-min hold and issued UPI link');

    const readyBtn = [...stage.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Mark Room 103 Ready'),
    );
    expect(readyBtn).toBeTruthy();
    act(() => {
      readyBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(stage?.textContent).toContain('3 / 4 Ready');
    expect(stage?.textContent).toContain('TK-103 resolved by housekeeping');
  });

  it('displays 24h autopilot chapters and honest LIVE vs COMING SOON ecosystem modules', () => {
    const story = container.querySelector('#autopilot-story');
    expect(story?.textContent).toContain('11:42 PM');
    expect(story?.textContent).toContain('08:30 AM');
    expect(story?.textContent).toContain('01:15 PM');
    expect(story?.textContent).toContain('09:00 PM');

    const ecosystem = container.querySelector('#ecosystem');
    expect(ecosystem?.textContent).toContain('LIVE · GUEST CHANNEL');
    expect(ecosystem?.textContent).toContain('COMING SOON');
    expect(ecosystem?.textContent).toContain('Staff Attendance');
    expect(ecosystem?.textContent).toContain('Cross-Property Portfolio Analytics');
    expect(ecosystem?.textContent).toContain('Standalone Restaurant POS');
  });

  it('has a footer with privacy, terms, contact and the parent company, without naming pilot property', () => {
    const links = [...container.querySelectorAll('a')];
    const hrefFor = (label) => links.find((link) => link.textContent.trim() === label)?.getAttribute('href');

    const footer = container.querySelector('footer');
    expect(footer, 'marketing footer').toBeTruthy();
    expect(hrefFor('Privacy Policy')).toBe('/privacy');
    expect(hrefFor('Terms of Service')).toBe('/terms');
    expect(hrefFor('Contact')).toBe('/contact');
    expect(footer.textContent).toContain('Nilachal Tech Solutions');
    expect(container.textContent).not.toMatch(/Puspanjali/i);
  });
});
