/**
 * Paths of the home pages. "/" is the earlier home page (content/legacy-home.ts); the short paths are the same
 * portfolio with a different emphasis (see content/variants.ts). Kept apart
 * from variants.ts so client components can read it without the page texts.
 */
export const homePaths = ["/", "/e", "/p", "/f", "/s"] as const;
export type HomePath = (typeof homePaths)[number];

export function isHomePath(path: string): path is HomePath {
  return (homePaths as readonly string[]).includes(path);
}
