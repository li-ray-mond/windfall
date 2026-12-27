/**
 * What a crash report is allowed to contain.
 *
 * Unless told otherwise, Sentry also sends cookies, visitors' IP addresses,
 * and whatever a form submitted. If the login page crashed, that would
 * include the password in plain text. None of it is needed to fix a crash,
 * so all three are switched off.
 *
 * The server and the browser both use this one list, so they can't end up
 * following different rules.
 */
export const crashReportContents = {
  cookies: false,
  httpBodies: [],
  userInfo: false,
};
