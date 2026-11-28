import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the old page addresses keep working and pass their search ranking on to the new ones
  async redirects() {
    return [
      { source: "/arbejde", destination: "/projekter", permanent: true },
      { source: "/ommig", destination: "/om-mig", permanent: true },
      { source: "/ydelser", destination: "/til-virksomheder", permanent: true },
    ];
  },
};

export default nextConfig;
