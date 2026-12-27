/**
 * Starts crash reporting on the server.
 *
 * Next.js runs this file once, as the server starts and before it handles
 * any request.
 */

import * as Sentry from "@sentry/nextjs";
import { serverEnv } from "@/env/server";
import { crashReportContents } from "@/lib/crash-reports";

/**
 * Turns on Sentry. Next.js looks for this function by name and calls it.
 */
export function register() {
  // There is no tracesSampleRate here on purpose. Leaving it out turns off
  // performance tracing, which would use up the same free monthly allowance.
  Sentry.init({
    dsn: serverEnv.NEXT_PUBLIC_SENTRY_DSN,
    dataCollection: crashReportContents,
  });
}

/**
 * Reports a crash in a page, a route, or a server action.
 *
 * Next.js catches those errors itself so it can show an error page, which
 * means Sentry would never hear about them without this. Like `register`,
 * it is found by name, so it looks unused but isn't.
 */
export const onRequestError = Sentry.captureRequestError;
