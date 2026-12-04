import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { vi } from 'vitest';
import { api, errMsg } from '@/lib/api';
import ContactPage from './marketing/ContactPage';

vi.mock('@/lib/api', () => ({
  api: { post: vi.fn() },
  errMsg: (error) => error?.response?.data?.detail || 'Request failed.',
}), { virtual: true });

vi.mock('@/components/common', () => ({
  FieldLabel: ({ children, htmlFor, required }) => (
    <label htmlFor={htmlFor}>{children}{required ? ' *' : ''}</label>
  ),
}), { virtual: true });

vi.mock('@/components/ui/input', () => ({
  Input: (props) => <input {...props} />,
}), { virtual: true });

vi.mock('@/components/ui/textarea', () => ({
  Textarea: (props) => <textarea {...props} />,
}), { virtual: true });

vi.mock('@/components/ui/button', () => ({
  Button: ({ children, ...props }) => <button type="button" {...props}>{children}</button>,
}), { virtual: true });

vi.mock(
  'react-router-dom',
  () => ({
    Link: ({ to, children, ...props }) => (
      <a href={to} {...props}>{children}</a>
    ),
  }),
  { virtual: true },
);

const setValue = (container, id, value) => {
  const field = container.querySelector(`#${id}`);
  const proto = field instanceof window.HTMLTextAreaElement
    ? window.HTMLTextAreaElement.prototype
    : window.HTMLInputElement.prototype;
  act(() => {
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(field, value);
    field.dispatchEvent(new Event('input', { bubbles: true }));
  });
};

const flush = () => act(async () => {});

describe('ContactPage demo enquiry form', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    api.post.mockReset();
    act(() => root.render(<ContactPage />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  });

  const submit = async () => {
    const form = container.querySelector('[data-testid="contact-form"]');
    await act(async () => {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    });
    await flush();
  };

  it('requires a name, a way to be contacted, and a real message', async () => {
    await submit();

    const alerts = [...container.querySelectorAll('[role="alert"]')]
      .map((node) => node.textContent);
    expect(alerts.join(' ')).toContain('your name');
    expect(alerts.join(' ')).toContain('phone number or an email');
    expect(alerts.join(' ')).toContain('sentence or two');
    expect(api.post).not.toHaveBeenCalled();
  });

  it('flags a malformed email even when a phone is present', async () => {
    setValue(container, 'enquiry-name', 'Asha Das');
    setValue(container, 'enquiry-phone', '+919876543210');
    setValue(container, 'enquiry-email', 'not-an-email');
    setValue(container, 'enquiry-message', 'We run a 12-room guest house.');
    await submit();

    expect(api.post).not.toHaveBeenCalled();
    expect(container.textContent).toContain('does not look right');
  });

  it('submits the enquiry and shows the success state', async () => {
    api.post.mockResolvedValue({ data: { status: 'received' } });

    setValue(container, 'enquiry-name', 'Asha Das');
    setValue(container, 'enquiry-phone', '+919876543210');
    setValue(container, 'enquiry-email', 'asha@example.com');
    setValue(container, 'enquiry-property', 'River View Lodge');
    setValue(container, 'enquiry-rooms', '12');
    setValue(container, 'enquiry-message', 'We want to pilot Aagomon this season.');
    await submit();

    expect(api.post).toHaveBeenCalledTimes(1);
    expect(api.post).toHaveBeenCalledWith('/v1/public/marketing/inquiries', {
      owner_name: 'Asha Das',
      phone: '+919876543210',
      email: 'asha@example.com',
      property_name: 'River View Lodge',
      room_count: 12,
      notes: 'We want to pilot Aagomon this season.',
      source: 'OFFICIAL_WEBSITE',
    });

    const success = container.querySelector('[data-testid="contact-success"]');
    expect(success).toBeTruthy();
    expect(success.textContent).toContain('Enquiry received');
  });

  it('surfaces a server-side rejection without losing the form', async () => {
    api.post.mockRejectedValue({
      response: { data: { detail: 'That email address does not look right.' } },
    });

    setValue(container, 'enquiry-name', 'Asha Das');
    setValue(container, 'enquiry-email', 'asha@example.com');
    setValue(container, 'enquiry-message', 'We want to pilot Aagomon this season.');
    await submit();

    expect(container.querySelector('[role="alert"]')?.textContent)
      .toContain('That email address does not look right.');
    expect(container.querySelector('[data-testid="contact-form"]')).toBeTruthy();
    expect(container.querySelector('[data-testid="contact-success"]')).toBeNull();
    expect(errMsg).toBeDefined();

    // Still routed to the new intake endpoint, with the lead schema only.
    expect(api.post).toHaveBeenCalledWith('/v1/public/marketing/inquiries', expect.any(Object));
    const [, payload] = api.post.mock.calls[0];
    expect(payload).not.toHaveProperty('name');
    expect(payload).not.toHaveProperty('message');
    expect(payload).not.toHaveProperty('website');
    expect(payload.owner_name).toBe('Asha Das');
    expect(payload.notes).toBe('We want to pilot Aagomon this season.');
    expect(payload.source).toBe('OFFICIAL_WEBSITE');
    expect(payload.phone).toBeUndefined(); // optional fields stay optional
    expect(payload.room_count).toBeUndefined(); // string input never leaks through
  });

  it('keeps the honeypot field out of sight but in the document', () => {
    const honeypot = container.querySelector('#enquiry-website');
    expect(honeypot).toBeTruthy();
    expect(honeypot.getAttribute('tabindex')).toBe('-1');
    expect(honeypot.closest('[aria-hidden="true"]')).toBeTruthy();
  });
});
