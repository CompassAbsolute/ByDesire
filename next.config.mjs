/** @type {import('next').NextConfig} */
const supabaseUrl = process.env.SUPABASE_URL && new URL(process.env.SUPABASE_URL);

const nextConfig = {
  reactStrictMode: true,
  images: {
    // Photos uploaded in the admin
    remotePatterns: supabaseUrl
      ? [
          {
            protocol: supabaseUrl.protocol.slice(0, -1),
            hostname: supabaseUrl.hostname,
            port: supabaseUrl.port,
            pathname: '/storage/v1/object/public/site/**',
          },
        ]
      : [],
  },
  experimental: {
    // Photo uploads: 4 MB file plus form overhead (Vercel's own limit is 4.5 MB)
    serverActions: { bodySizeLimit: '4400kb' },
  },
};

export default nextConfig;
