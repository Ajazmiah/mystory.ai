export const MAX_PAGES = 10;
export const MAX_CHARACTERS = 5;
/** The reader's story idea: roughly 20–40 words. */
export const MAX_DESCRIPTION_LENGTH = 300;

/** The "What is it about?" option that lets the AI decide from the story idea. */
export const AUTO_GENRE = "Auto";

/** 1 page → 2 characters, 2 pages → 3, and so on (capped at MAX_CHARACTERS). */
export function maxCharactersForPages(numPages: number): number {
  return Math.min(numPages + 1, MAX_CHARACTERS);
}
