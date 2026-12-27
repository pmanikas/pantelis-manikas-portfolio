import { Directive, HostListener, Input } from '@angular/core';
import { AnalyticsService } from 'src/app/core/services/analytics.service';

// Counts clicks on the link inside the element. Does nothing without analytics consent
@Directive({
  selector: '[appTrackClick]'
})
export class TrackClickDirective {
  @Input('appTrackClick') eventName: string = '';

  constructor(private analyticsService: AnalyticsService) {}

  @HostListener('click', ['$event.target'])
  public onClick(target: Element): void {
    if (target.closest('a')) this.analyticsService.trackEvent(this.eventName);
  }
}
