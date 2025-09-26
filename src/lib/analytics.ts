// Google Analytics 4 integration
interface GAEvent {
  action: string;
  category?: string;
  label?: string;
  value?: number;
}

declare global {
  interface Window {
    gtag?: (...args: any[]) => void;
  }
}

// Check if GA is enabled
export const isGAEnabled = (): boolean => {
  return Boolean(import.meta.env.VITE_GA_MEASUREMENT_ID && window.gtag);
};

// Track page views
export const trackPageView = (url: string, title?: string): void => {
  if (!isGAEnabled()) return;

  window.gtag!('config', import.meta.env.VITE_GA_MEASUREMENT_ID, {
    page_path: url,
    page_title: title,
  });
};

// Track custom events
export const trackEvent = (eventName: string, parameters?: Record<string, any>): void => {
  if (!isGAEnabled()) return;

  window.gtag!('event', eventName, {
    event_category: 'engagement',
    ...parameters,
  });
};

// Predefined event trackers
export const analytics = {
  // Track sign up events
  trackSignUp: (method: 'email' | 'google' = 'email') => {
    trackEvent('sign_up', {
      method,
      event_category: 'auth',
    });
  },

  // Track login events
  trackLogin: (method: 'email' | 'google' = 'email') => {
    trackEvent('login', {
      method,
      event_category: 'auth',
    });
  },

  // Track demo request submission
  trackDemoRequest: () => {
    trackEvent('request_demo_submitted', {
      event_category: 'lead_generation',
      event_label: 'demo_form',
    });
  },

  // Track waitlist joining
  trackWaitlistJoin: () => {
    trackEvent('join_waitlist_submitted', {
      event_category: 'lead_generation',
      event_label: 'waitlist_form',
    });
  },

  // Track contact form submission
  trackContactMessage: () => {
    trackEvent('contact_message_submitted', {
      event_category: 'engagement',
      event_label: 'contact_form',
    });
  },

  // Track page views
  trackPageView,

  // Track custom events
  trackEvent,
};