/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath: '/rsvp-event-platform',
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig