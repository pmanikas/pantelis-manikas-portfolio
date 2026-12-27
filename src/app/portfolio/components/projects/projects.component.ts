import { Component, Input, OnChanges } from '@angular/core';
import { Project } from 'src/app/shared/models/project.model';
import { projectSlug } from 'src/app/shared/utils/slug';

@Component({
    selector: 'app-projects',
    templateUrl: './projects.component.html',
    styleUrls: ['./projects.component.scss']
})
export class ProjectsComponent implements OnChanges {

    @Input() projects: Project[] = [];
    @Input() shouldFilterByType: boolean = false;
    @Input() selectedType: string = '';

    public filteredProjects: Project[] = [];
    public images: string[] = [];
    public types: Set<string> = new Set();

    public slug = projectSlug;

    constructor() { }

    ngOnChanges(): void {
        if (this.projects.length > 0) {
            this.grabTypes();
            this.filterByType(this.selectedType);
            this.images = this.filteredProjects.map(project => project.image);
        }
    }

    private grabTypes(): void {
        this.projects.forEach(project => {
            this.types.add(project.type);
        });
    }

    public filterByType(type: string): void {
        this.selectedType = type;

        if(!type || !this.shouldFilterByType) {
            this.filteredProjects = this.projects;
            return;
        }

        this.filteredProjects = this.projects.filter(project => project.type === type);
    }
}
