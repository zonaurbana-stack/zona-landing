/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "http", hostname: "localhost" },
      { protocol: "http", hostname: "127.0.0.1" },
    ],
  },
  // URLs del WordPress viejo que Google tiene indexadas
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/home/:path*", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
