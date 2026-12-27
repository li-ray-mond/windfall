"use client";

/**
 * Shown when a page crashes and nothing else could handle it.
 *
 * It replaces the entire page, the root layout included, so it has to supply
 * its own <html> and <body> and load the stylesheet itself.
 */

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";
import "./globals.css";

/**
 * Reports the crash and offers a way to recover.
 *
 * @param props - `error` is what was thrown; `retry` loads the page again.
 * @returns A whole page, since nothing else is left on screen.
 */
export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    // React already caught this error in order to show this page, so Sentry
    // won't notice it unless it is handed over here.
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center gap-4 px-6 text-center">
        <title>Something went wrong | Windfall</title>
        <h1 className="text-2xl font-semibold tracking-tight">
          Something went wrong
        </h1>
        <p className="max-w-md text-zinc-600 dark:text-zinc-400">
          The problem has been reported. Trying again often works.
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className="rounded-md border border-zinc-300 px-4 py-2 text-base font-medium dark:border-zinc-700"
        >
          Try again
        </button>
      </body>
    </html>
  );
}
