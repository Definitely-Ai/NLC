import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The printed Life Group flyers say "sign up at nlcbonita.com/lifegroups".
      // Keep that URL working if the church points its domain here.
      { source: "/lifegroups", destination: "/life-groups", permanent: true },
      { source: "/es/lifegroups", destination: "/es/life-groups", permanent: true },
    ];
  },
};

export default nextConfig;
