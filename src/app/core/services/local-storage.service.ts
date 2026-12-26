import { isPlatformBrowser } from '@angular/common';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';

const PREFIX = 'PM-';

@Injectable({
  providedIn: 'root'
})

export class LocalStorageService {

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {}

  public get(key: any): any {
    // There is no storage while prerendering
    if (!isPlatformBrowser(this.platformId)) return '';

    const item: any = localStorage.getItem(`${PREFIX}${key}`);
    return  item ? JSON.parse(item) : '';
  };

  public save(key:string, state: any) {
    window.localStorage.setItem(`${PREFIX}${key}`, JSON.stringify(state))
  };

  public delete(key:string) {
    window.localStorage.removeItem(`${PREFIX}${key}`)
  };

  public clear() {
    window.localStorage.clear()
  };
}
