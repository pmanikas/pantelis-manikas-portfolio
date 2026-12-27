import { NgModule } from '@angular/core';
import { ServerModule } from '@angular/platform-server';
import { AppComponent } from './app.component';
import { AppModule } from './app.module';
import { ARTICLES_FALLBACK } from './core/services/articles.service';
import { ARTICLES_SNAPSHOT } from './shared/data/articles-snapshot';

@NgModule({
  imports: [AppModule, ServerModule],
  providers: [{ provide: ARTICLES_FALLBACK, useValue: ARTICLES_SNAPSHOT }],
  bootstrap: [AppComponent],
})
export class AppServerModule {}
