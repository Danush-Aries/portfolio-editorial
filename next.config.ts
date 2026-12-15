import type { NextConfig } from "next";

const isGitHubPages = process.env.GITHUB_PAGES === "true";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isGitHubPages ? "/portfolio-editorial" : "",
  assetPrefix: isGitHubPages ? "/portfolio-editorial/" : "",
};

export default nextConfig;