/**
 * Test for the privacy rule in crash-reports.ts.
 *
 * Sentry collects all three of these by default, so deleting a line from
 * that file would quietly start sending them again. Nothing would look
 * broken, which is why a test has to notice instead.
 */

import { expect, it } from "vitest";
import { crashReportContents } from "./crash-reports";

it("keeps passwords, login cookies, and IP addresses out of crash reports", () => {
  expect(crashReportContents).toEqual({
    httpBodies: [], // Submitted forms, which is where a password would be.
    cookies: false, // The login cookie works as well as a password.
    userInfo: false, // The visitor's IP address.
  });
});
