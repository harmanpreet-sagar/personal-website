/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Stops Next.js picking up a stray package-lock.json in a parent folder.
  turbopack: { root: __dirname },
  async redirects() {
    // The capstone was renamed ASSURE in Dec 2026; keep the old case-study link working.
    return [{ source: '/projects/cas-course-optimization', destination: '/projects/assure', permanent: true }]
  },
}

module.exports = nextConfig

