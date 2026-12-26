import { SeoData, SITE_NAME, SITE_URL } from 'src/app/core/services/seo.service';

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/assets/images/pantelis-manikas-black-and-white.jpg`,
  jobTitle: 'Software Consultant',
  worksFor: [
    { '@type': 'Organization', name: 'Restep', url: 'https://restep.io' },
    { '@type': 'Organization', name: 'FRISKY Radio', url: 'https://frisky.fm' },
  ],
  sameAs: [
    'https://www.linkedin.com/in/pmanikas/',
    'https://github.com/pmanikas',
    'https://npmjs.com/~pmanikas',
    'https://www.instagram.com/pmanikas/',
    'https://facebook.com/pantelismanikas',
  ],
};

export const HOME_SEO: SeoData = {
  title: `${SITE_NAME} | Software Consultant & Front End Developer`,
  description: 'Pantelis Manikas is a software consultant and front end developer building responsive, high-performance web apps. See recent projects and get in touch.',
  path: '/',
  structuredData: {
    '@context': 'https://schema.org',
    '@graph': [
      PERSON,
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: SITE_URL,
        publisher: { '@id': PERSON['@id'] },
      },
    ],
  },
};

export const ABOUT_SEO: SeoData = {
  title: `About | ${SITE_NAME}`,
  description: 'Meet Pantelis Manikas, a front end developer and software consultant, tech leader at Restep and senior software engineer at FRISKY Radio.',
  path: '/about',
  structuredData: {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: `${SITE_URL}/about`,
    mainEntity: PERSON,
  },
};

export const BLOG_SEO: SeoData = {
  title: `Video Game & Retro Console Blog | ${SITE_NAME}`,
  description: 'Thoughts and opinions about video games and gaming consoles from Pantelis Manikas, developer and retro collector.',
  path: '/blog',
};

export const CONTACT_SEO: SeoData = {
  title: `Contact | ${SITE_NAME}`,
  description: 'Have a web app or business idea in mind? Start a project with Pantelis Manikas or schedule a 15-minute software consulting call.',
  path: '/contact',
};

export const PROJECTS_SEO: SeoData = {
  title: `Projects | ${SITE_NAME}`,
  description: 'Web apps, websites, browser utilities and retro video games built by front end developer Pantelis Manikas.',
  path: '/projects',
};

export const NOT_FOUND_SEO: SeoData = {
  title: `Page not found | ${SITE_NAME}`,
  description: 'This page does not exist.',
  noIndex: true,
};

export const PRIVATE_SEO: SeoData = {
  title: `Admin | ${SITE_NAME}`,
  description: 'Private area.',
  noIndex: true,
};
