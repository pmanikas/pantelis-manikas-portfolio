import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { faGithub } from '@fortawesome/free-brands-svg-icons';
import { ProjectsService } from 'src/app/core/services/projects.service';
import { SeoService } from 'src/app/core/services/seo.service';
import { Project } from 'src/app/shared/models/project.model';
import { projectTypeSeo } from 'src/app/shared/data/project-types';
import { PROJECTS_SEO } from 'src/app/shared/data/seo';
import { withDescription } from 'src/app/shared/utils/project';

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

    constructor(
        private projectsService: ProjectsService,
        private router: Router,
        private activeRoute: ActivatedRoute,
        private seoService: SeoService
    ) {
        this.activeRoute.params.subscribe(params => {
            this.selectedType = params.category || '';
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
