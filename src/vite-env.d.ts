/// <reference types="vite/client" />

interface IdleDeadline {
  readonly didTimeout: boolean;
  timeRemaining: () => number;
}

interface Window {
  requestIdleCallback?: (
    callback: (deadline: IdleDeadline) => void,
    opts?: { timeout?: number }
  ) => number;
  cancelIdleCallback?: (handle: number) => void;
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
  clarity?: (...args: unknown[]) => void;
  _mfq?: unknown[];
  fbq?: ((...args: unknown[]) => void) & { queue?: unknown[] };
  rdt?: ((...args: unknown[]) => void) & { callQueue?: unknown[] };
  _linkedin_data_partner_ids?: string[];
}
