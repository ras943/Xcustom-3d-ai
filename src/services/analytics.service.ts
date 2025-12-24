import { Injectable, effect, inject } from '@angular/core';
import { Router } from '@angular/router';
import { inject as injectAnalytics } from '@vercel/analytics';

@Injectable({ providedIn: 'root' })
export class AnalyticsService {
  private router = inject(Router);

  constructor() {
    // Initialize Vercel Analytics
    injectAnalytics();

    // Track route changes
    this.trackRouteChanges();
  }

  /**
   * Track route navigation changes
   */
  private trackRouteChanges(): void {
    this.router.events.subscribe(() => {
      // Route change detected - Analytics automatically tracks page views
      // No additional action needed as @vercel/analytics handles this
    });
  }

  /**
   * Track custom events
   * @param eventName - Name of the event
   * @param eventData - Optional event data
   */
  trackEvent(eventName: string, eventData?: Record<string, any>): void {
    if (typeof window !== 'undefined' && window.va) {
      window.va('event', {
        name: eventName,
        ...eventData,
      } as unknown);
    }
  }
}

// Extend window interface to include Vercel Analytics
declare global {
  interface Window {
    va?: (event: 'beforeSend' | 'event' | 'pageview', properties?: unknown) => void;
    vaq?: [string, unknown?][];
  }
}
