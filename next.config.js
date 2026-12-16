/**
 * Run `build` or `dev` with `SKIP_ENV_VALIDATION` to skip env validation. This is especially useful
 * for Docker builds.
 */
import "./env.js";

/** @type {import("next").NextConfig} */
const config = {
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      {
        source: "/blog/:path*",
        destination: "/en/blog/:path*",
        permanent: false,
      },
      {
        source: "/:section(about|experience|projects|education)",
        destination: "/en/:section",
        permanent: false,
      },
    ];
  },
  images: {
    domains: ["xudeeen93p.ufs.sh"],
  },
};

export default config;
