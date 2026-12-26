import PROJECT_DESCRIPTIONS from 'src/app/shared/data/project-descriptions';
import { Project } from 'src/app/shared/models/project.model';

/** The admin's text editor saves HTML, and saves an empty text as "<p></p>". */
export const toPlainText = (html: string): string =>
  html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

export const withDescription = (project: Project): Project => {
  if (toPlainText(project.description || '')) return project;
  return { ...project, description: PROJECT_DESCRIPTIONS[project._id || ''] || '' };
};

/** Shortens text to fit a meta description, cutting between words. */
export const toMetaDescription = (html: string, maxLength = 160): string => {
  const text = toPlainText(html);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).replace(/\s+\S*$/, '').replace(/[.,;:]$/, '')}…`;
};
