/** The admin's text editor saves HTML, and saves an empty text as "<p></p>". */
export const toPlainText = (html: string): string =>
  html.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();

/** Shortens text to fit a meta description, cutting between words. */
export const toMetaDescription = (html: string, maxLength = 160): string => {
  const text = toPlainText(html);
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1).replace(/\s+\S*$/, '').replace(/[.,;:]$/, '')}…`;
};
