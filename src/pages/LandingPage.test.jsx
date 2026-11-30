import { act } from 'react';
import { createRoot } from 'react-dom/client';
import LandingPage from './LandingPage';
import { vi } from 'vitest';

vi.mock('@/components/Logo', () => ({ Logo: () => <span>Aagomon</span> }), { virtual: true });
vi.mock('@/components/ui/button', () => ({ Button: ({ children }) => children }), { virtual: true });
vi.mock('@/assets/brand/aagomon-lockup.png', () => ({ default: 'brand-lockup.png' }), { virtual: true });
vi.mock('@/assets/brand/aagomon-mark-dark.png', () => ({ default: 'brand-mark-dark.png' }), { virtual: true });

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

  it('renders the centered AaaS hero headline, public calls to action, and sign-in route', () => {
    const links = [...container.querySelectorAll('a')];
    const hrefFor = (label) => links.find((link) => link.textContent.includes(label))?.getAttribute('href');

    expect(container.querySelector('h1')?.textContent).toContain('Hospitality runs itself.');
    expect(container.querySelector('h1')?.textContent).toContain('Your desk stays calm.');
    expect(hrefFor('Book a Live Demo')).toBe('/contact');
    expect(hrefFor('Try Live Sandbox')).toBe('#workbench');
    expect(hrefFor('Workflow')).toBe('/workflow');
    expect(hrefFor('Sign In')).toBe('/login');
  });

  it('renders HeroAgentStage without photo sticker cards and switches guest language live', () => {
    expect(container.querySelector('[data-testid="hero-brand-seal"]')).toBeNull();
    expect(container.querySelector('picture img')).toBeNull();

    const stage = container.querySelector('[data-testid="hero-agent-stage"]');
    expect(stage).toBeTruthy();
    expect(stage?.textContent).toContain('Autonomous Engine Active');
    expect(stage?.textContent).toContain('Room 101');
    expect(stage?.textContent).toContain('482910');
    expect(stage?.textContent).toContain('0 desk clicks required');

    const englishBtn = stage?.querySelector('button[aria-label="Preview English WhatsApp message"]');
    expect(englishBtn).toBeTruthy();
    act(() => {
      englishBtn.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
    expect(englishBtn?.getAttribute('aria-pressed')).toBe('true');
    expect(stage?.textContent).toContain('Placed a 15-min ACID hold');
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
