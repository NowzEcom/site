import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  /* a página de demonstração saiu; link antigo cai na home */
  async redirects() {
    return [{ source: "/demo", destination: "/", permanent: true }];
  },
};

export default nextConfig;
