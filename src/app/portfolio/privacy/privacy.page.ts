import { Component } from '@angular/core';
import { ConsentService } from 'src/app/core/services/consent.service';

@Component({
  selector: 'app-privacy-page',
  templateUrl: './privacy.page.html',
  styleUrls: ['./privacy.page.scss']
})
export class PrivacyPage {

  public hasAnalytics: boolean = this.consentService.isNeeded;

  constructor(private consentService: ConsentService) { }

  public openCookieSettings(): void {
    this.consentService.openSettings();
  }
}
