import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AboutPage } from './about/about.page';
import { BlogPage } from './blog/blog.page';
import { ContactPage } from './contact/contact.page';
import { HomePage } from './home/home.page';
import { ProjectsPage } from './projects/projects.page';
import { PortfolioComponent } from './portfolio.component';
import { PrivacyPage } from './privacy/privacy.page';
import { NotFoundPage } from './not-found/not-found.page';
import { ABOUT_SEO, BLOG_SEO, CONTACT_SEO, HOME_SEO, NOT_FOUND_SEO, PRIVACY_SEO } from 'src/app/shared/data/seo';
import { SingleProjectComponent } from './projects/single-project/single-project.component';

const routes: Routes = [
  {
    path: '',
    component: PortfolioComponent,
    children: [
      {
        path: '',
        component: HomePage,
        data: { seo: HOME_SEO }
      },
      {
        path: 'about',
        component: AboutPage,
        data: { seo: ABOUT_SEO }
      },
      {
        path: 'projects',
        component: ProjectsPage
      },
      {
        path: 'projects/:category',
        component: ProjectsPage
      },
      {
        path: 'projects/:category/:slug',
        component: SingleProjectComponent
      },
      {
        path: 'blog',
        component: BlogPage,
        data: { seo: BLOG_SEO }
      },
      {
        path: 'contact',
        component: ContactPage,
        data: { seo: CONTACT_SEO }
      },
      {
        path: 'privacy',
        component: PrivacyPage,
        data: { seo: PRIVACY_SEO }
      },
      {
        path: '**',
        component: NotFoundPage,
        data: { seo: NOT_FOUND_SEO }
      },
    ]
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PortfolioRoutingModule { }
