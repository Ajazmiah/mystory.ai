// Marker stored between pages inside `stories.body`
export const PAGE_BREAK = "\n\n---PAGE---\n\n";

// Older stories were saved before page markers existed; split those by length
const LEGACY_PAGE_SIZE = 1600;

export function joinStoryPages(pages: string[]): string {
  return pages.map((p) => p.trim()).join(PAGE_BREAK);
}

export function splitStoryIntoPages(body: string): string[] {
  if (body.includes(PAGE_BREAK)) {
    return body.split(PAGE_BREAK);
  }

  const chunks: string[] = [];
  for (let i = 0; i < body.length; i += LEGACY_PAGE_SIZE) {
    chunks.push(body.slice(i, i + LEGACY_PAGE_SIZE));
  }
  return chunks;
}
