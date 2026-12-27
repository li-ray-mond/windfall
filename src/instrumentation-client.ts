/**
 * Starts crash reporting in the browser.
 *
 * Next.js loads this file before the page itself, so a crash while the page
 * is still starting up gets reported too.
 */

import * as Sentry from "@sentry/nextjs";
import { clientEnv } from "@/env/client";
import { crashReportContents } from "@/lib/crash-reports";

Sentry.init({
  dsn: clientEnv.NEXT_PUBLIC_SENTRY_DSN,
  dataCollection: crashReportContents,
});
