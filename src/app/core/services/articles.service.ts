import { inject, Injectable, InjectionToken, makeStateKey, TransferState } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EMPTY, Observable, concat, of } from 'rxjs';
import { catchError, map, tap } from 'rxjs/operators';
import { environment } from 'src/environments/environment';

import { Article } from 'src/app/shared/models/article.model';

const ARTICLES_API_URL: string = `${environment.BLOG_API_BASE_URL}/posts/?&author=pmanikas`;
const FALLBACK_KEY = makeStateKey<Article[]>('articles-fallback');

/** Articles to prerender when the API can't be reached. Only provided on the server. */
export const ARTICLES_FALLBACK = new InjectionToken<Article[]>('ARTICLES_FALLBACK');

@Injectable({
  providedIn: 'root'
})

export class ArticlesService {
  private fallback = inject(ARTICLES_FALLBACK, { optional: true });
  private transferState = inject(TransferState);

  constructor(private httpClient: HttpClient) {}

  /** On a page prerendered with the fallback, emits it first and then the current articles. */
  public getAll(): Observable<Article[]> {
    const articles$ = this.httpClient
      .get(ARTICLES_API_URL)
      .pipe(map(res => res as Article[]));

    if (this.fallback) {
      return articles$.pipe(
        catchError(() => of(this.fallback as Article[]).pipe(
          tap(articles => this.transferState.set(FALLBACK_KEY, articles))
        ))
      );
    }

    const prerendered = this.transferState.get(FALLBACK_KEY, null);
    if (!prerendered) return articles$;

    // Only the first page view shows the prerendered articles
    this.transferState.remove(FALLBACK_KEY);
    return concat(of(prerendered), articles$.pipe(catchError(() => EMPTY)));
  }
}
