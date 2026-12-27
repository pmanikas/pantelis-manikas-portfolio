import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-button',
  templateUrl: './button.component.html',
  styleUrls: ['./button.component.scss'],
})

export class ButtonComponent {
  @Input() theme: string = 'transparent';
  @Input() size: string = 'small';
  @Input() link: string | string[] = ''; // a page of this site
  @Input() href: string = ''; // any other address
  @Input() target: string = '';
  @Input() current: boolean = false; // whether the link is to the open page

  constructor() {}
}
