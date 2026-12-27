import { DOCUMENT } from '@angular/common';
import { Inject, Injectable, signal } from '@angular/core';
import { LocalStorageService } from './local-storage.service';

export type Theme = 'system' | 'light' | 'dark';

const STORAGE_KEY = 'theme';
const ATTRIBUTE = 'data-theme';

// Pages follow the operating system, unless the visitor chose light or dark.
// index.html applies a saved choice before the app starts, so that the page never flashes in the wrong colors
@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private current = signal<Theme>('system');

  public readonly theme = this.current.asReadonly();

  constructor(
    @Inject(DOCUMENT) private document: Document,
    private localStorageService: LocalStorageService
  ) {
    const applied = this.document.documentElement.getAttribute(ATTRIBUTE);
    if (applied === 'light' || applied === 'dark') this.current.set(applied);
  }

  public select(theme: Theme): void {
    this.current.set(theme);

    if (theme === 'system') this.document.documentElement.removeAttribute(ATTRIBUTE);
    else this.document.documentElement.setAttribute(ATTRIBUTE, theme);

    try {
      if (theme === 'system') this.localStorageService.delete(STORAGE_KEY);
      else this.localStorageService.save(STORAGE_KEY, theme);
    } catch {
      // The browser blocks storage, so the choice lasts until the page is closed
    }
  }
}
