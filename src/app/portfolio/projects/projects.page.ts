import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { ProjectsService } from 'src/app/core/services/projects.service';
import { SeoService } from 'src/app/core/services/seo.service';
import { Project } from 'src/app/shared/models/project.model';
import { projectTypeIntro, projectTypeSeo } from 'src/app/shared/data/project-types';
import { PROJECTS_SEO } from 'src/app/shared/data/seo';
import { withDescription } from 'src/app/shared/utils/project';

const ALL_PROJECTS = {
    heading: 'Web development projects',
    intro: 'Streaming apps, websites, handy browser tools and a few arcade classics. Pick one and try it out, or check the code of my open source work on GitHub.',
};

@Component({
    selector: 'app-projects-page',
    templateUrl: './projects.page.html',
    styleUrls: ['./projects.page.scss'],
})

export class ProjectsPage implements OnInit {
    public projects: Project[] = [];
    public faGithub: any = faGithub;
    public isLoading: boolean = true;
    public selectedType: string = '';
    public heading: string = ALL_PROJECTS.heading;
    public intro: string = ALL_PROJECTS.intro;

    constructor(
        private projectsService: ProjectsService,
        private router: Router,
        private activeRoute: ActivatedRoute,
        private seoService: SeoService
    ) {
        this.activeRoute.params.subscribe(params => {
            this.selectedType = params.category || '';
            const { heading, intro } = this.selectedType ? projectTypeIntro(this.selectedType) : ALL_PROJECTS;
            this.heading = heading;
            this.intro = intro;
            this.updateSeo();
        });
    }

    ngOnInit(): void {
        this.getAllProjects();
    }

    private getAllProjects(): void {
        this.projectsService.getAll()
            .subscribe({
                next: (projects: Project[]) => {
                    this.projects = projects.map(withDescription);
                    this.isLoading = false;
                    this.updateSeo();
                },
                error: () => {
                    this.isLoading = false;
                }
            });
    }

    private updateSeo(): void {
        const seo = this.selectedType ? projectTypeSeo(this.selectedType) : PROJECTS_SEO;
        const isUnknownType = !!this.selectedType && !!this.projects.length
            && !this.projects.some(project => project.type === this.selectedType);

        this.seoService.update({ ...seo, noIndex: isUnknownType });
    }

    public updateType(type: string): void {
        this.router.navigate(['projects', type]);
    }
}
