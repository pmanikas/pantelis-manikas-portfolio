import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.scss'],
})
export class NavComponent {

  @ViewChild('toggle') private toggleButton?: ElementRef<HTMLButtonElement>;

  isNavOpen: boolean = false;

  constructor(private router: Router) {
    router.events.subscribe(() => this.closeNav())
  }

  public toggleNav(): void {
    this.isNavOpen = !this.isNavOpen;
  }

  public closeNav(returnFocus: boolean = false): void {
    if (returnFocus && this.isNavOpen) this.toggleButton?.nativeElement.focus();
    this.isNavOpen = false;
  }
}
