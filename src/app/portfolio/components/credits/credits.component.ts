import { Component } from '@angular/core';
import { ConsentService } from 'src/app/core/services/consent.service';

@Component({
  selector: 'app-credits',
  templateUrl: './credits.component.html',
  styleUrls: ['./credits.component.scss']
})
export class CreditsComponent {

  public currentYear: number = new Date().getFullYear();

  public hasAnalytics: boolean = this.consentService.isNeeded;

  constructor(private consentService: ConsentService) { }

  public openCookieSettings(): void {
    this.consentService.openSettings();
  }
}
