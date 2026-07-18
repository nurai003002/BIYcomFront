/** @type {import('next').NextConfig} */

// Where the Next server proxies browser /api/* calls (server-to-server).
// In Docker this is the compose service `api`; baked at build time.
const API_INTERNAL = process.env.API_URL_INTERNAL || 'http://api:8000'

const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  // keep trailing slashes so /api/leads/ passes straight to the proxy
  // (Django uses trailing-slash routes) instead of a 308 redirect hop
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      // Only the JSON API is proxied same-origin. The Django admin is reached
      // directly (loopback port 8011 over an SSH tunnel), not through Next —
      // Next's proxy mangles trailing slashes and loops Django's admin.
      { source: '/api/:path*', destination: `${API_INTERNAL}/api/:path*` },
    ]
  },
}

export default nextConfig
