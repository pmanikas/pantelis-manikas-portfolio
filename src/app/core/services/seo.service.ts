import { DOCUMENT } from '@angular/common';
import { Inject, Injectable } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

export const SITE_URL = 'https://pantelismanikas.com';
export const SITE_NAME = 'Pantelis Manikas';

const JSON_LD_ID = 'structured-data';

export interface SeoData {
  title: string;
  description: string;
  /** Canonical path, e.g. "/about". Leave out for pages that must not be indexed. */
  path?: string;
  noIndex?: boolean;
  structuredData?: object;
}

export const breadcrumbs = (items: { name: string; path: string }[]): object => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map(({ name, path }, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

@Injectable({
  providedIn: 'root'
})
export class SeoService {
  constructor(
    private title: Title,
    private meta: Meta,
    @Inject(DOCUMENT) private document: Document
  ) {}

  public update(seo: SeoData): void {
    const url = seo.path === undefined ? null : `${SITE_URL}${seo.path}`;

    this.title.setTitle(seo.title);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({ property: 'og:title', content: seo.title });
    this.meta.updateTag({ property: 'og:description', content: seo.description });

    if (url) this.meta.updateTag({ property: 'og:url', content: url });
    else this.meta.removeTag('property="og:url"');

    if (seo.noIndex) this.meta.updateTag({ name: 'robots', content: 'noindex' });
    else this.meta.removeTag('name="robots"');

    this.setCanonical(url);
    this.setStructuredData(seo.structuredData);
  }

  private setCanonical(url: string | null): void {
    let link = this.document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');

    if (!url) {
      link?.remove();
      return;
    }

    if (!link) {
      link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      this.document.head.appendChild(link);
    }
    link.setAttribute('href', url);
  }

  private setStructuredData(data?: object): void {
    this.document.getElementById(JSON_LD_ID)?.remove();
    if (!data) return;

    const script = this.document.createElement('script');
    script.id = JSON_LD_ID;
    script.type = 'application/ld+json';
    // "<" is escaped so that content can never close the script tag
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.document.head.appendChild(script);
  }
}
