// Next writes small inline scripts and styles into the page, hence 'unsafe-inline'. Everything else is ours only.
const csp = [
  "default-src 'self'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'", "img-src 'self' data:",
  "object-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
export default {
  output: "standalone",
  poweredByHeader: false,
  // The site shows no photos: without this, the image service would answer anyone.
  images: { unoptimized: true },
  // One address for the site: www only sends the visitor to the same page without it.
  redirects: async () => [{ source: "/:path*", has: [{ type: "host", value: "www.sillar.dev" }], destination: "https://sillar.dev/:path*", permanent: true }],
  headers: async () => [{
    source: "/:path*",
    headers: [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "no-referrer" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  }],
};
