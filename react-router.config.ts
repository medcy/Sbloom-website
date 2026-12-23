import type { Config } from "@react-router/dev/config";

export default {
  // Config options...
  appDirectory: "src",
  // Server-side render by default, to enable SPA mode set this to false
  ssr: true,
  future: {
    v8_middleware: true,
    v8_splitRouteModules: true,
    v8_viteEnvironmentApi: true,
    v8_passThroughRequests: true,
    v8_trailingSlashAwareDataRequests: true,
  },
  async prerender() {
    return [
      "/",
      "/solutions",
      "/solutions/build",
      "/solutions/create",
      "/solutions/promote",
      "/industries/education",
      "/industries/healthcare",
      "/industries/professional-services",
      "/about",
      "/contact",
      "/creative-workspace",
      "/how-it-works",
      "/influencer"
    ];
  },
} satisfies Config;
