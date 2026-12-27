import { Article } from 'src/app/shared/models/article.model';

/**
 * The latest articles, for the prerendered pages. gamemedium.com is behind a Cloudflare
 * check that blocks the build server, so the build can't load them itself.
 * Visitors always get the current list from the API.
 */
const ARTICLES: [name: string, alias: string, date: string, photoAlt: string, photo: string, categories: string[]][] = [
  ['Do you remember the Game "Girl" Console?', 'do-you-remember-the-game-girl-console', '2020-08-21', 'girl pointing hands with space invaders and nintendo game boy on the background', 'girl-pointing-hands-with-space-invaders-and-nintendo-game-boy-on-the-background-md.webp', ['Console Facts', 'Gaming Business']],
  ['Cyberpunk 2077 1 month countdown trailer', 'cyberpunk-2077-1-month-countdown-trailer', '2020-10-19', 'cyberpunk main characters keanu', 'cyberpunk-main-characters-keanu-md.webp', ['Gaming News']],
  ['Keanu Reeves in the new Cyberpunk 2077 commercial with music by Billie Eilish', 'keanu-reeves-in-the-new-cyberpunk-2077-commercial-with-music-by-billie-eilish', '2020-10-02', 'Cyberpunk 2077 Keanu Reeves sitting in a futuristic car', 'Cyberpunk-2077-Keanu-Reeves-sitting-in-a-futuristic-car-md.webp', ['Gaming News']],
  ['"Fall Guys: Ultimate Knockout" is coming to mobile devices in China', 'fall-guys-ultimate-knockout-is-coming-to-mobile-devices-in-china', '2020-08-24', 'fall guys games on mobile devices china', 'fall-guys-games-on-mobile-devices-china-md.webp', ['Gaming News']],
  ['"Cyberpunk 2077" will contain a free DLC', 'cyberpunk-2077-will-contain-a-free-dlc', '2020-08-24', 'v from cyberpunk new look', 'v-from-cyberpunk-new-look-md.webp', ['Gaming News']],
  ['PlayStation 5 is almost HERE (Trailer, Line-Up & DualSense)', 'playstation-5-is-getting-closer-trailer-games', '2020-08-23', 'sony ps5 playstation5 reveal', 'sony-ps5-playstation5-reveal_-md.webp', ['Console Hardware', 'Console News', 'Gaming Development']],
  ['7 Must-Know Facts about NES and NES Classic', '7-must-know-facts-about-nes-and-nes-classic', '2020-08-19', 'nitendo entertainment system and nes classic with bucky ohare game', 'nitendo-entertainment-system-and-nes-classic-with-bucky-ohare-game-md.webp', ['Console Facts', 'Console History']],
  ['Xbox Series X is coming in November', 'xbox-series-x-is-coming-in-november', '2020-08-15', 'XboxSeriesX', 'XboxSeriesX-md.webp', ['Console News']],
  ['"Guilty Gear Strive" will also come on PS5 and Steam', 'guilty-gear-strive-will-also-come-on-ps5-and-steam', '2020-08-03', 'Guilty Gear Strive ps4 ps5 steam game', 'Guilty-Gear-Strive-ps4-ps5-steam-game-md.webp', ['Gaming Development', 'Gaming News']],
  ['The weather of "Ghost of Tsushima" will change depending on the way you play', 'the-weather-of-ghost-of-tsushima-will-change-depending-on-the-way-you-play', '2020-08-03', 'ghost of tsushima weather change based on fight style', 'ghost-of-tsushima-weather-change-based-on-fight-style-md.webp', ['Gaming News']],
  ['New details about the PS5 beta of Marvel\'s Avengers have come to light', 'new-details-about-the-ps5-beta-of-marvel-s-avengers-have-come-to-light', '2020-07-30', 'first look at marvels avengers on playstation 5 hulk smash', 'first-look-at-marvels-avengers-on-playstation-5-hulk-smash-md.webp', ['Gaming News']],
  ['Cloud Gardens, an artistic Post-Apocalyptic Game!?!', 'cloud-gardens-an-artistic-post-apocalyptic-game', '2020-07-30', 'cloud gardens from cloud games an artistic post apocalyptic game', 'cloud-gardens-from-cloud-games-an-artistic-post-apocalyptic-game-md.webp', ['Gaming Development', 'Gaming News']],
];

export const ARTICLES_SNAPSHOT: Article[] = ARTICLES.map(([name, alias, date, alt, photo, categories]) => {
  const article = new Article();
  article.name = name;
  article.alias = alias;
  article.created_at = `${date}T12:00:00.000Z`;
  article.photo.alt = alt;
  article.photo.medium.webpURL = `https://media.gamemedium.com/${photo}`;
  article.category = categories.map((category) => ({ id: 0, name: category, alias: '' }));
  return article;
});
