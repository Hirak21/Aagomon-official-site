import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { InteractiveWorkbench } from './InteractiveWorkbench';

describe('InteractiveWorkbench', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<InteractiveWorkbench />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  });

  it('switches tabs, simulates WhatsApp hold, checks in Room 201, and settles split billing', () => {
    expect(container.textContent).toContain('Sample Property · Demo Data');
    expect(container.textContent).toContain('Room 101');

    const whatsappTab = container.querySelector('#tab-whatsapp');
    act(() => whatsappTab.click());
    expect(container.textContent).toContain('Assamese');
    const holdBtn = [...container.querySelectorAll('button')].find((b) =>
      b.textContent.includes('15-min Hold on Room 101'),
    );
    act(() => holdBtn.click());
    expect(container.textContent).toContain('Placed 15-minute provisional hold on Room 101');
    expect(container.textContent).toContain('whatsapp_agent.hold_placed');

    const checkinTab = container.querySelector('#tab-checkin');
    act(() => checkinTab.click());
    expect(container.textContent).toContain('PIN 482910');

    const confirmBtn = [...container.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Confirm Arrival'),
    );
    act(() => confirmBtn.click());
    expect(container.textContent).toContain('Room 201 is now Occupied');

    const billingTab = container.querySelector('#tab-billing');
    act(() => billingTab.click());
    expect(container.textContent).toContain('Cash Recorded');
    const settleBtn = [...container.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Settle Balance 50/50'),
    );
    act(() => settleBtn.click());
    expect(container.textContent).toContain('Settled (₹0)');
  });
});
