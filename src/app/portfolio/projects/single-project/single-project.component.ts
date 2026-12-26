import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import { ProjectsService } from 'src/app/core/services/projects.service';
import { SeoService, SITE_NAME, SITE_URL } from 'src/app/core/services/seo.service';
import { NOT_FOUND_SEO } from 'src/app/shared/data/seo';
import { toMetaDescription, withDescription } from 'src/app/shared/utils/project';
import { Project } from 'src/app/shared/models/project.model';

@Component({
  selector: 'app-single-project',
  templateUrl: './single-project.component.html',
  styleUrl: './single-project.component.scss'
})
export class SingleProjectComponent implements OnInit, OnDestroy {
    private id = '';
    private subscriptions: Subscription[] = [];
    public isLoading = false;
    public project: Project | null = null;
    public iframeWidth = 0;
    public iframeHeight = 0;

    constructor(
        private route: ActivatedRoute,
        private projectService: ProjectsService,
        private seoService: SeoService
    ) {
        this.route.params.subscribe(params => {
            this.id = params['id'];
        });
    }

    ngOnInit() {
        this.getProject();
    }

    private getProject() {
        this.isLoading = true;
        this.subscriptions.push(
            this.projectService.getById(this.id).subscribe(
                (project: Project) => {
                    this.project = withDescription(project);
                    this.isLoading = false;
                    this.updateSeo(this.project);
                },
                (error: HttpErrorResponse) => {
                    this.isLoading = false;
                    // Other errors are temporary, and must not drop the page from search engines
                    if (error.status === 404) this.seoService.update(NOT_FOUND_SEO);
                }
            )
        );
    }

    private updateSeo(project: Project): void {
        const path = `/projects/${encodeURIComponent(project.type)}/${project._id}`;
        const description = toMetaDescription(project.description)
            || `${project.title}, a project by front end developer ${SITE_NAME}.`;

        this.seoService.update({
            title: `${project.title} | ${SITE_NAME}`,
            description,
            path,
            structuredData: {
                '@context': 'https://schema.org',
                '@type': 'CreativeWork',
                name: project.title,
                description,
                url: `${SITE_URL}${path}`,
                image: project.image,
                creator: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: SITE_NAME, url: SITE_URL },
            },
        });
    }

    ngOnDestroy() {
        this.subscriptions.forEach(sub => sub.unsubscribe());
    }
}
