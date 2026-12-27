import { Component } from '@angular/core';
import { faDesktop, faMoon, faSun } from '@fortawesome/free-solid-svg-icons';
import { Theme, ThemeService } from 'src/app/core/services/theme.service';

@Component({
  selector: 'app-theme-switch',
  templateUrl: './theme-switch.component.html',
  styleUrls: ['./theme-switch.component.scss']
})
export class ThemeSwitchComponent {

  public options: { theme: Theme; label: string; icon: typeof faSun }[] = [
    { theme: 'system', label: 'Same as device', icon: faDesktop },
    { theme: 'light', label: 'Light', icon: faSun },
    { theme: 'dark', label: 'Dark', icon: faMoon },
  ];

  public selected = this.themeService.theme;

  constructor(private themeService: ThemeService) {}

  public select(theme: Theme): void {
    this.themeService.select(theme);
  }
}
