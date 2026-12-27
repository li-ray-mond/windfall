/**
 * Next.js configuration.
 *
 * Importing the server settings here makes `next dev` and `next build` check
 * every environment variable before doing anything else, so a missing or
 * invalid value stops the app immediately with a clear message.
 */

import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";
import { serverEnv } from "./src/env/server";

const nextConfig: NextConfig = {
  experimental: {
    // Next.js would otherwise add a note to AGENTS.md telling coding
    // assistants to follow the upgrade reminders it prints. Upgrades to this
    // project go through a pull request instead.
    agentUpgrade: false,
  },
};

// Sentry's wrapper uploads source maps during the build. Browsers download a
// squashed copy of the code, and a source map is the key that turns a crash
// in it back into a real file name and line number.
export default withSentryConfig(nextConfig, {
  org: "li-ray-mond",
  project: "windfall",
  // Only Vercel has a token. Everywhere else the upload is skipped and the
  // build still succeeds.
  authToken: serverEnv.SENTRY_AUTH_TOKEN,
  // Hides a reminder to set up performance tracing, which is off on purpose.
  suppressOnRouterTransitionStartWarning: true,
});
