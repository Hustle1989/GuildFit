/**
 * The site's public address, without a trailing slash, for metadata, the
 * sitemap and robots.txt. Uses NEXT_PUBLIC_APP_URL when it is set, else the
 * production domain Vercel provides, else localhost. On Vercel a localhost
 * value (copied over from .env.local) is ignored.
 */
export function appUrl(): string {
  const configured = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL; // no protocol
  const usable = configured && !(vercelDomain && /^https?:\/\/localhost\b/.test(configured));
  const url = usable ? configured : vercelDomain || "http://localhost:3000";
  return (/^https?:\/\//.test(url) ? url : `https://${url}`).replace(/\/+$/, "");
}
