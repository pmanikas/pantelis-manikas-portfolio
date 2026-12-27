import { SeoData, SITE_NAME, SITE_URL } from 'src/app/core/services/seo.service';

const PERSON = {
  '@type': 'Person',
  '@id': `${SITE_URL}/#person`,
  name: SITE_NAME,
  url: SITE_URL,
  image: `${SITE_URL}/assets/images/pantelis-manikas-black-and-white.jpg`,
  jobTitle: 'Software Consultant',
  worksFor: [
    { '@type': 'Organization', name: 'Pobuca', url: 'https://pobuca.com' },
    { '@type': 'Organization', name: 'Demech Tech', url: 'https://demechtech.com' },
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
  description: 'Pantelis Manikas is a software consultant and front end developer in Greece. He builds fast web apps for growing businesses. See his work and get in touch.',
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
  title: `About ${SITE_NAME} | Front End Developer in Greece`,
  description: 'Meet Pantelis Manikas, co-founder of Demech Tech, software consultant at Pobuca and senior software engineer at FRISKY Radio.',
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
  description: 'Articles about video games, retro consoles and the gaming business by Pantelis Manikas, a developer and retro collector with plenty of opinions.',
  path: '/blog',
};

export const CONTACT_SEO: SeoData = {
  title: `Hire a Software Consultant | ${SITE_NAME}`,
  description: 'Planning a website or web app? Start a project with Pantelis Manikas, or book a 15-minute software consulting call for advice or a code review.',
  path: '/contact',
};

export const PROJECTS_SEO: SeoData = {
  title: `Web Development Projects | ${SITE_NAME}`,
  description: 'Web apps, websites, free browser tools and retro games by front end developer Pantelis Manikas. Open one and try it in your browser.',
  path: '/projects',
};

export const PRIVACY_SEO: SeoData = {
  title: `Privacy Policy | ${SITE_NAME}`,
  description: 'What pantelismanikas.com collects, why, who receives it, and how to change your cookie choice or have your data deleted.',
  path: '/privacy',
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
