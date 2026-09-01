/**
 * Prefix a public-folder path with the deployment's base path.
 *
 * Next applies `basePath` to <Link> hrefs and to its own `_next/*` output
 * automatically, but NOT to the `src` of a next/image with `unoptimized: true`.
 * Normally basePath is added by the image optimiser route; with the optimiser
 * off, the src is emitted exactly as written. On a subdirectory deployment like
 * GitHub Pages that means every screenshot 404s.
 *
 * So every image src goes through here. The value comes from next.config, which
 * is the single place the base path is declared: moving to a domain root means
 * changing it there and this returns paths unchanged.
 */
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${BASE}${path}`;
}
