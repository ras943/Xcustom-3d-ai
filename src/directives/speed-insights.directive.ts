import { Directive, OnInit } from '@angular/core';
import { injectSpeedInsights } from '@vercel/speed-insights';

/**
 * Angular directive to inject Vercel Speed Insights into the application.
 * This directive should be added to the root component or main layout.
 * 
 * Usage:
 * <app-root appSpeedInsights></app-root>
 */
@Directive({
  selector: '[appSpeedInsights]',
  standalone: true,
})
export class SpeedInsightsDirective implements OnInit {
  ngOnInit(): void {
    // Inject Speed Insights into the application
    injectSpeedInsights();
  }
}
