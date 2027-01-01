import type { NextConfig } from "next";
import { withSentryConfig } from "@sentry/nextjs/config";

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/account/lecons/**": ["./content/lessons/assets/*-v45.pdf", "./content/lessons/assets/schemas/*-v45-*.svg"],
    "/account/admin/lecons/**": ["./content/lessons/v45-release.json", "./content/lessons/[0-9][0-9]-*.md", "./content/lessons/assets/*-v45.pdf", "./content/lessons/assets/schemas/*-v45-*.svg"],
  },
};

// L'envoi des source maps reste désactivé tant qu'aucun projet et jeton CI Sentry ne sont configurés.
export default withSentryConfig(nextConfig, {
  org: process.env.SENTRY_ORG,
  project: process.env.SENTRY_PROJECT,
  authToken: process.env.SENTRY_AUTH_TOKEN,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
  silent: true,
});
