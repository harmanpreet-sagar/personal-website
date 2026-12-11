/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    // The capstone was renamed ASSURE in Dec 2026; keep the old case-study link working.
    return [{ source: '/projects/cas-course-optimization', destination: '/projects/assure', permanent: true }]
  },
}

module.exports = nextConfig

