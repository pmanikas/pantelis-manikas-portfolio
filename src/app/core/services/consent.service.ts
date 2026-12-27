import { Injectable, signal } from '@angular/core';
import { AnalyticsService } from './analytics.service';
import { LocalStorageService } from './local-storage.service';

const STORAGE_KEY = 'analytics-consent';
const VALID_FOR = 1000 * 60 * 60 * 24 * 180; // 6 months, then we ask again

interface Consent {
  granted: boolean;
  date: number;
}

@Injectable({
  providedIn: 'root'
})
export class ConsentService {
  private open = signal(false);
  private granted = signal<boolean | null>(null);

  public readonly isOpen = this.open.asReadonly();
  /** Null until the visitor has chosen. */
  public readonly isGranted = this.granted.asReadonly();
  public readonly isNeeded: boolean = !!this.analyticsService.measurementId;

  constructor(
    private analyticsService: AnalyticsService,
    private localStorageService: LocalStorageService
  ) {}

  /** Applies the saved choice, or asks for one. Only for the browser. */
  public start(): void {
    if (!this.isNeeded) return;

    const saved: Consent | '' = this.localStorageService.get(STORAGE_KEY);
    if (saved && Date.now() - saved.date < VALID_FOR) {
      this.apply(saved.granted);
      return;
    }
    this.analyticsService.disable();
    this.open.set(true);
  }

  public choose(granted: boolean): void {
    this.localStorageService.save(STORAGE_KEY, { granted, date: Date.now() });
    this.apply(granted);
    this.open.set(false);
  }

  public openSettings(): void {
    this.open.set(true);
  }

  private apply(granted: boolean): void {
    this.granted.set(granted);
    if (granted) this.analyticsService.enable();
    else this.analyticsService.disable();
  }
}
