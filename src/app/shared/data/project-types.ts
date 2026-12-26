import { SeoData, SITE_NAME } from 'src/app/core/services/seo.service';

interface ProjectType {
  label: string;
  description: string;
}

const PROJECT_TYPES: Record<string, ProjectType> = {
  videogames: {
    label: 'Video Games',
    description: 'Retro video games by Pantelis Manikas that you can play in the browser, including Tetris, Pong, Snake and Space Invaders.',
  },
  utilities: {
    label: 'Utilities',
    description: 'Free browser utilities by Pantelis Manikas, including a guitar tuner, a tone generator, a gamepad tester and a sprite generator.',
  },
  webapps: {
    label: 'Web Apps',
    description: 'Web apps that front end developer Pantelis Manikas has worked on, including the FRISKY Radio music streaming app.',
  },
  websites: {
    label: 'Websites',
    description: 'Websites built by front end developer Pantelis Manikas, from an architect portfolio to a video games portal.',
  },
};

export const projectTypeSeo = (type: string): SeoData => {
  const label = PROJECT_TYPES[type]?.label || type;

  return {
    title: `${label} | Projects | ${SITE_NAME}`,
    description: PROJECT_TYPES[type]?.description || `${label} projects by front end developer Pantelis Manikas.`,
    path: `/projects/${encodeURIComponent(type)}`,
  };
};
