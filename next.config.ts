import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    resolveAlias: {
      '#lodash': 'lodash-es',
    },
  },
};

export default nextConfig;
