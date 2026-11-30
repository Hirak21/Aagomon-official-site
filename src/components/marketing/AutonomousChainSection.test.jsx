import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { AutonomousChainSection } from './AutonomousChainSection';

describe('AutonomousChainSection', () => {
  let container;
  let root;

  beforeEach(() => {
    global.IS_REACT_ACT_ENVIRONMENT = true;
    container = document.createElement('div');
    document.body.appendChild(container);
    root = createRoot(container);
    act(() => root.render(<AutonomousChainSection />));
  });

  afterEach(() => {
    act(() => root.unmount());
    container.remove();
    delete global.IS_REACT_ACT_ENVIRONMENT;
  });

  it('allows stepping through the 5-stage autonomous flow and switching guest languages', () => {
    expect(container.textContent).toContain('Inbound Guest Message');
    expect(container.textContent).toContain('নমস্কাৰ');

    const englishBtn = [...container.querySelectorAll('button')].find((b) =>
      b.textContent.trim() === 'English',
    );
    act(() => englishBtn.click());
    expect(container.textContent).toContain('1 Deluxe room open for tomorrow night');

    const step5Btn = [...container.querySelectorAll('button')].find((b) =>
      b.textContent.includes('Integer-Paise Cash + UPI Split'),
    );
    act(() => step5Btn.click());
    expect(container.textContent).toContain('folio.settled');
    expect(container.textContent).toContain('Settled ₹0 due');
  });
});
