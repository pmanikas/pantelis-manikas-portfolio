import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID, signal } from '@angular/core';

// Animated images start as still ones, and only play in the browser,
// unless the visitor paused them or asked their device for less motion
@Injectable({
  providedIn: 'root'
})
export class AnimationsService {
  private playing = signal(false);
  private started = false;

  public readonly isPlaying = this.playing.asReadonly();

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  // Called when the first animated image scrolls into view, to keep the page load light
  public start(): void {
    if (this.started || !isPlatformBrowser(this.platformId)) return;
    this.started = true;
    this.playing.set(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  public toggle(): void {
    this.started = true;
    this.playing.update(playing => !playing);
  }
}
