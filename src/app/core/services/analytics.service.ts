import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

const COOKIE_LIFETIME = 60 * 60 * 24 * 180; // 6 months, in seconds

// Google Analytics. Nothing is requested from Google until enable() is called, so call it only with consent.
// Page views, including those between pages of the app, come from Google's enhanced measurement
@Injectable({
  providedIn: 'root'
})
export class AnalyticsService {
  public readonly measurementId: string = environment.GA_MEASUREMENT_ID || '';

  private isLoaded = false;
  private isEnabled = false;

  constructor(@Inject(DOCUMENT) private document: Document) {}

  private get window(): any {
    return this.document.defaultView;
  }

  public enable(): void {
    if (!this.measurementId || this.isEnabled) return;
    this.isEnabled = true;
    this.window[`ga-disable-${this.measurementId}`] = false;

    if (!this.isLoaded) this.load();
    else this.window.gtag('consent', 'update', { analytics_storage: 'granted' });
  }

  public disable(): void {
    if (this.isLoaded) {
      this.window.gtag('consent', 'update', { analytics_storage: 'denied' });
      this.window[`ga-disable-${this.measurementId}`] = true;
    }
    this.isEnabled = false;
    this.deleteCookies();
  }

  public trackEvent(name: string): void {
    if (this.isEnabled) this.window.gtag('event', name);
  }

  private load(): void {
    this.isLoaded = true;
    const dataLayer = this.window.dataLayer = this.window.dataLayer || [];
    // Google's script only understands the `arguments` object, not an array
    this.window.gtag = function () { dataLayer.push(arguments); };

    this.window.gtag('consent', 'default', {
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      analytics_storage: 'granted',
    });
    this.window.gtag('js', new Date());
    this.window.gtag('config', this.measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      cookie_expires: COOKIE_LIFETIME,
    });

    const script = this.document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(this.measurementId)}`;
    this.document.head.appendChild(script);
  }

  private deleteCookies(): void {
    const names = this.document.cookie.split('; ')
      .map(cookie => cookie.split('=')[0])
      .filter(name => name === '_ga' || name.startsWith('_ga_'));

    // Google sets them on the main domain, which has to be named to delete them
    const parts = this.document.location.hostname.split('.');
    const domains = ['', ...parts.map((_part, index) => `; domain=${parts.slice(index).join('.')}`)];

    names.forEach(name => domains.forEach(domain => {
      this.document.cookie = `${name}=; path=/; max-age=0${domain}`;
    }));
  }
}
