import { Project } from 'src/app/shared/models/project.model';

/**
 * The readable part of a project's address, e.g. "Guitar Tuner" becomes "guitar-tuner".
 * scripts/generate-routes.mjs has the same rule. If they differ, the build stops on a wrong canonical.
 */
export const projectSlug = (project: Project): string =>
  project.title
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || project._id || '';
