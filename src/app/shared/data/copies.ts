const HERO: string = `
I build fast, reliable web apps, and I help companies make smarter decisions about theirs. Right now I'm a Software Consultant at <a href="https://pobuca.com" target="_blank" class="accent"><strong>Pobuca</strong></a>, a Senior Software Engineer at <a href="https://frisky.fm" target="_blank" class="secondary"><strong>FRISKY Radio</strong></a> and the Co-Founder of <a href="https://demechtech.com" target="_blank" class="accent"><strong>Demech Tech</strong></a>, a web development and digital marketing studio in Thessaloniki, Greece.
`

interface Role {
    title: string;
    company: string;
    url: string;
    description: string;
}

const ROLES: Role[] = [
    {
        title: 'Co-Founder',
        company: 'Demech Tech',
        url: 'https://demechtech.com',
        description: 'I co-founded Demech Tech in 2021 to give businesses one team instead of three agencies. From Thessaloniki, we build websites, online shops and custom web apps, then help people find them through SEO, Google Ads and content.',
    },
    {
        title: 'Software Consultant',
        company: 'Pobuca',
        url: 'https://pobuca.com',
        description: 'Pobuca makes customer experience and loyalty software that helps brands keep the customers they worked hard to win. I work with the company as a software consultant.',
    },
    {
        title: 'Senior Software Engineer',
        company: 'FRISKY Radio',
        url: 'https://frisky.fm',
        description: 'FRISKY is an online radio station for underground electronic music and DJ mixes. I work on its next generation of music streaming apps for web and iOS. Yes, I get to test them with the volume up.',
    },
];

export default {
    HERO,
    ROLES
}
