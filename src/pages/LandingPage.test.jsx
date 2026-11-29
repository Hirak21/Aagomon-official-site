import { act } from 'react';
import { createRoot } from 'react-dom/client';
import LandingPage from './LandingPage';
import { vi } from 'vitest';

vi.mock('@/components/Logo', () => ({ Logo: () => <span>Aagomon</span> }), { virtual: true });
vi.mock('@/components/ui/button', () => ({ Button: ({ children }) => children }), { virtual: true });
vi.mock('@/assets/brand/aagomon-lockup.png', () => ({ default: 'brand-lockup.png' }), { virtual: true });
vi.mock('@/assets/landing/aagomon-reception-hero.jpg', () => ({ default: 'hero.jpg' }), { virtual: true });
vi.mock('@/assets/landing/aagomon-reception-hero-480.webp', () => ({ default: 'hero-480.webp' }), { virtual: true });
vi.mock('@/assets/landing/aagomon-reception-hero-768.webp', () => ({ default: 'hero-768.webp' }), { virtual: true });
vi.mock('@/assets/landing/aagomon-reception-hero-1152.webp', () => ({ default: 'hero-1152.webp' }), { virtual: true });
vi.mock('@/assets/landing/aagomon-reception-hero-1536.webp', () => ({ default: 'hero-1536.webp' }), { virtual: true });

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

  it('renders the required public calls to action and sign-in route', () => {
    const links = [...container.querySelectorAll('a')];
    const hrefFor = (label) => links.find((link) => link.textContent.includes(label))?.getAttribute('href');

    expect(container.querySelector('h1')?.textContent).toContain('Every room. Every guest. Every shift.');
    expect(hrefFor('Book a Live Demo')).toBe('/contact');
    expect(hrefFor('See How It Works')).toBe('/workflow');
    expect(hrefFor('Sign In')).toBe('/login');
  });

  it('uses responsive local image sources with stable dimensions and meaningful text', () => {
    const source = container.querySelector('picture source[type="image/webp"]');
    const image = container.querySelector('picture img');

    expect(source?.getAttribute('srcset')).toMatch(/480w.*768w.*1152w.*1536w/);
    expect(source?.getAttribute('sizes')).toContain('calc(100vw - 40px)');
    expect(image?.getAttribute('width')).toBe('1536');
    expect(image?.getAttribute('height')).toBe('1048');
    expect(image?.getAttribute('alt')).toContain('Aagomon reception desk');
    expect(container.querySelector('[data-testid="hero-brand-seal"]')).toBeTruthy();
    expect(container.textContent).toContain('Namaskar');
    expect(container.textContent).toContain('Room status');
    expect(container.textContent).toContain('Operations in sync');
  });

  it('has a footer with privacy, terms, contact and the parent company', () => {
    const links = [...container.querySelectorAll('a')];
    const hrefFor = (label) => links.find((link) => link.textContent.trim() === label)?.getAttribute('href');

    const footer = container.querySelector('footer');
    expect(footer, 'marketing footer').toBeTruthy();
    expect(hrefFor('Privacy')).toBe('/privacy');
    expect(hrefFor('Terms')).toBe('/terms');
    expect(hrefFor('Contact')).toBe('/contact');
    expect(footer.textContent).toContain('Nilachal Tech Solutions');
    // AGENTS §14: the pilot property name must not appear publicly.
    expect(footer.textContent).not.toMatch(/Puspanjali/i);
  });

  it('never names the pilot property anywhere on the public page', () => {
    expect(container.textContent).not.toMatch(/Puspanjali/i);
  });
});
