import PROJECT_IMAGES from 'src/app/shared/data/project-images.generated';

export interface ProjectImage {
  still: string;
  animated?: string;
}

// The lighter copy that the build made of a project image (see scripts/optimize-images.mjs),
// or the original when there is none, for example for projects added since the last build
export const projectImage = (url: string): ProjectImage => PROJECT_IMAGES[url] || { still: url };
