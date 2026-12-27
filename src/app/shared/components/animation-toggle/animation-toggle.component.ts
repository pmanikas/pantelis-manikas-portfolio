import { Component, Input } from '@angular/core';
import { AnimationsService } from 'src/app/core/services/animations.service';
import { projectImage } from 'src/app/shared/utils/project-image';

// Pauses every animated image on the page. Hidden when none of the given images is animated
@Component({
  selector: 'app-animation-toggle',
  templateUrl: './animation-toggle.component.html',
  styleUrls: ['./animation-toggle.component.scss']
})
export class AnimationToggleComponent {

  @Input() images: string[] = [];

  public isPlaying = this.animationsService.isPlaying;

  constructor(private animationsService: AnimationsService) {}

  public get hasAnimation(): boolean {
    return this.images.some(image => projectImage(image).animated);
  }

  public toggle(): void {
    this.animationsService.toggle();
  }
}
