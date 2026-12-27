import { breadcrumbs, SeoData, SITE_NAME } from 'src/app/core/services/seo.service';

interface ProjectType {
  label: string;
  heading: string;
  intro: string;
  /** Page title in search results. The site name is added after it. */
  seoTitle: string;
  description: string;
}

const PROJECT_TYPES: Record<string, ProjectType> = {
  videogames: {
    label: 'Video Games',
    heading: 'Retro games to play in your browser',
    intro: 'Tetris, Pong, Snake, Space Invaders and a jumping game of my own, all written in TypeScript. Nothing to install and no coins needed.',
    seoTitle: 'Retro Browser Games',
    description: 'Play free retro games in your browser, including Tetris, Pong, Snake and Space Invaders. Rebuilt in TypeScript by Pantelis Manikas.',
  },
  utilities: {
    label: 'Utilities',
    heading: 'Free online tools',
    intro: 'Small tools that each do one job well. Tune a guitar, play a test tone, check a game controller or build a sprite sheet, right in your browser.',
    seoTitle: 'Free Online Tools',
    description: 'Free online tools by Pantelis Manikas: a guitar tuner, a tone generator, a gamepad tester and a sprite sheet generator. Nothing to install.',
  },
  webapps: {
    label: 'Web Apps',
    heading: 'Web app development projects',
    intro: 'Bigger products that people come back to, such as the FRISKY Radio music streaming app.',
    seoTitle: 'Web App Projects',
    description: 'Web apps that front end developer Pantelis Manikas has worked on, including the FRISKY Radio music streaming app.',
  },
  websites: {
    label: 'Websites',
    heading: 'Website projects',
    intro: 'Websites with very different jobs, from a quiet portfolio for an architect to a busy video games portal.',
    seoTitle: 'Website Projects',
    description: 'Websites built by front end developer Pantelis Manikas, from an architect portfolio to a video games portal.',
  },
};

export const projectTypeLabel = (type: string): string => PROJECT_TYPES[type]?.label || type;

export const projectTypeIntro = (type: string): { heading: string; intro: string } => ({
  heading: PROJECT_TYPES[type]?.heading || `Projects: ${type}`,
  intro: PROJECT_TYPES[type]?.intro || '',
});

export const projectTypeSeo = (type: string): SeoData => {
  const label = projectTypeLabel(type);
  const path = `/projects/${encodeURIComponent(type)}`;

  return {
    title: `${PROJECT_TYPES[type]?.seoTitle || `${label} Projects`} | ${SITE_NAME}`,
    description: PROJECT_TYPES[type]?.description || `${label} projects by front end developer Pantelis Manikas.`,
    path,
    structuredData: {
      '@context': 'https://schema.org',
      ...breadcrumbs([{ name: 'Projects', path: '/projects' }, { name: label, path }]),
    },
  };
};
