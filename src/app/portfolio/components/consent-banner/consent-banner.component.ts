import { afterNextRender, Component, effect, ElementRef, Inject, untracked, viewChild } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { ConsentService } from 'src/app/core/services/consent.service';

@Component({
  selector: 'app-consent-banner',
  templateUrl: './consent-banner.component.html',
  styleUrls: ['./consent-banner.component.scss']
})
export class ConsentBannerComponent {
  public isOpen = this.consentService.isOpen;
  public isGranted = this.consentService.isGranted;

  private banner = viewChild<ElementRef<HTMLElement>>('banner');
  private opener: HTMLElement | null = null;

  constructor(
    private consentService: ConsentService,
    @Inject(DOCUMENT) private document: Document
  ) {
    // Only in the browser, so the banner never ends up in the prerendered pages
    afterNextRender(() => this.consentService.start());

    // The banner takes the focus only when the visitor opened it, not on their first visit
    effect(() => {
      const banner = this.banner()?.nativeElement;
      if (!banner || untracked(this.isGranted) === null || banner.contains(this.document.activeElement)) return;
      this.opener = this.document.activeElement as HTMLElement;
      banner.focus();
    });
  }

  public choose(granted: boolean): void {
    const returnTo = this.opener?.isConnected ? this.opener : this.document.getElementById('main-content');
    this.opener = null;
    this.consentService.choose(granted);
    returnTo?.focus({ preventScroll: true });
  }
}
