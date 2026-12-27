import { HttpErrorResponse } from '@angular/common/http';
import { Component, HostListener, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Params, Router } from '@angular/router';
import { faCompress, faExpand } from '@fortawesome/free-solid-svg-icons';
import { of, Subscription } from 'rxjs';
import { catchError, map, switchMap } from 'rxjs/operators';
import { ProjectsService } from 'src/app/core/services/projects.service';
import { breadcrumbs, SeoService, SITE_NAME, SITE_URL } from 'src/app/core/services/seo.service';
import { NOT_FOUND_SEO } from 'src/app/shared/data/seo';
import PROJECT_GUIDES, { ProjectGuide } from 'src/app/shared/data/project-guides';
import { projectTypeLabel } from 'src/app/shared/data/project-types';
import { toMetaDescription } from 'src/app/shared/utils/project';
import { projectSlug } from 'src/app/shared/utils/slug';
import { Project } from 'src/app/shared/models/project.model';

const MAX_RELATED = 3;

@Component({
  selector: 'app-single-project',
  templateUrl: './single-project.component.html',
  styleUrl: './single-project.component.scss'
})
export class SingleProjectComponent implements OnInit, OnDestroy {
    private subscription?: Subscription;
    public isLoading = false;
    public project: Project | null = null;
    public related: Project[] = [];
    public guide: ProjectGuide | null = null;
    /** Whether the description from the admin already has sections, which replace the guide's text. */
    public hasOwnGuide = false;
    public typeLabel = '';
    public isFullscreen = false;
    public faExpand = faExpand;
    public faCompress = faCompress;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private projectService: ProjectsService,
        private seoService: SeoService
    ) {}

    ngOnInit() {
        // Links between projects reuse this component, so it follows the address instead of loading once
        this.subscription = this.route.params.pipe(
            switchMap((params: Params) => {
                this.isLoading = true;
                return this.projectService.getAll().pipe(
                    map((projects: Project[]) => ({ params, projects })),
                    // Load errors are temporary, and must not drop the page from search engines
                    catchError((_error: HttpErrorResponse) => of({ params, projects: null }))
                );
            })
        ).subscribe(({ params, projects }) => {
            this.isLoading = false;
            this.showProject(params, projects);
        });
    }

    /** Esc and the back gesture close full screen too, so the browser is asked instead of the button. */
    @HostListener('document:fullscreenchange')
    public onFullscreenChange(): void {
        this.isFullscreen = !!document.fullscreenElement;
    }

    public toggleFullscreen(demo: HTMLElement, frame: HTMLIFrameElement, url: string): void {
        if (this.isFullscreen) {
            document.exitFullscreen();
            return;
        }

        // iPhones can't show a page element in full screen, so the demo opens in its own tab there
        if (!demo.requestFullscreen) {
            window.open(url, '_blank', 'noopener');
            return;
        }

        // Focus lets the games react to the keyboard straight away
        demo.requestFullscreen().then(() => frame.focus()).catch(() => window.open(url, '_blank', 'noopener'));
    }

    private showProject(params: Params, projects: Project[] | null): void {
        const inCategory = (project: Project) => project.type === params['category'];
        const project = projects?.find(item => inCategory(item) && projectSlug(item) === params['slug'])
            // Addresses used to end in the project's id
            || projects?.find(item => item._id === params['slug']);

        if (!projects || !project) {
            this.project = null;
            if (projects) this.seoService.update(NOT_FOUND_SEO);
            return;
        }

        if (projectSlug(project) !== params['slug'] || !inCategory(project)) {
            this.router.navigate(['/projects', project.type, projectSlug(project)], { replaceUrl: true });
            return;
        }

        this.project = project;
        this.guide = PROJECT_GUIDES[project._id || ''] || null;
        this.hasOwnGuide = /<h[2-6][\s>]/i.test(project.description || '');
        this.typeLabel = projectTypeLabel(project.type);
        this.related = projects
            .filter(item => inCategory(item) && item._id !== project._id)
            .slice(0, MAX_RELATED);
        this.updateSeo(this.project);
    }

    private updateSeo(project: Project): void {
        const typePath = `/projects/${encodeURIComponent(project.type)}`;
        const path = `${typePath}/${projectSlug(project)}`;
        const description = toMetaDescription(project.description || '')
            || `${project.title}, a project by front end developer ${SITE_NAME}.`;

        this.seoService.update({
            title: `${this.guide?.seoTitle || project.title} | ${SITE_NAME}`,
            description,
            path,
            structuredData: {
                '@context': 'https://schema.org',
                '@graph': [
                    {
                        ...this.structuredType(project),
                        name: project.title,
                        description,
                        url: `${SITE_URL}${path}`,
                        image: project.image,
                        creator: { '@type': 'Person', '@id': `${SITE_URL}/#person`, name: SITE_NAME, url: SITE_URL },
                    },
                    breadcrumbs([
                        { name: 'Projects', path: '/projects' },
                        { name: this.typeLabel, path: typePath },
                        { name: project.title, path },
                    ]),
                ],
            },
        });
    }

    private structuredType(project: Project): object {
        const freeInBrowser = {
            operatingSystem: 'Any',
            browserRequirements: 'Requires JavaScript',
            offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
        };

        switch (project.type) {
            case 'utilities':
                return { '@type': 'WebApplication', applicationCategory: 'UtilitiesApplication', ...freeInBrowser };
            case 'videogames':
                return {
                    '@type': ['VideoGame', 'WebApplication'],
                    applicationCategory: 'GameApplication',
                    gamePlatform: 'Web browser',
                    ...freeInBrowser,
                };
            default:
                return { '@type': 'CreativeWork' };
        }
    }

    ngOnDestroy() {
        this.subscription?.unsubscribe();
    }
}
