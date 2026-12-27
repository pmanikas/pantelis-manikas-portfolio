import { Component, Input } from '@angular/core';
import { AnimationsService } from 'src/app/core/services/animations.service';
import { projectImage } from 'src/app/shared/utils/project-image';

@Component({
    selector: 'app-image-resource',
    templateUrl: './image-resource.component.html',
    styleUrls: ['./image-resource.component.scss']
})

export class ImageResourceComponent {

    @Input() src: string = '';
    @Input() alt: string = '';
    @Input() width: string = '';
    @Input() height: string = '';
    @Input() lazy: boolean = true;

    public showImage: boolean = false;

    constructor(private animationsService: AnimationsService) { }

    public get currentSrc(): string {
        const { still, animated } = projectImage(this.src);
        return animated && this.showImage && this.animationsService.isPlaying() ? animated : still;
    }

    public displayImage(): void {
        this.showImage = true;
        if (projectImage(this.src).animated) this.animationsService.start();
    }
}
