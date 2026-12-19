export type AuthError = { code?: string; status?: number; message?: string };

/**
 * True when Neon Auth refused this site's address because it is missing from
 * the branch's trusted domains: `neon neon-auth domain add https://your-domain`.
 * Checks the message too, because the browser client replaces the code.
 */
export function isUntrustedDomain(error: AuthError): boolean {
  return /^INVALID_(ORIGIN|CALLBACKURL)$/.test(error.code ?? "") || /^invalid (origin|callbackurl)/i.test(error.message ?? "");
}

export const UNTRUSTED_DOMAIN_MESSAGE =
  "Sign-in isn't enabled for this web address yet. The site owner needs to add it to Neon Auth's trusted domains.";

/** Turns a Neon Auth error into text for the sign-in forms. */
export function authErrorMessage(error: AuthError): string {
  if (isUntrustedDomain(error)) return UNTRUSTED_DOMAIN_MESSAGE;
  switch (error.code) {
    case "INVALID_EMAIL_OR_PASSWORD":
      return "That email and password don't match. Try again.";
    case "USER_ALREADY_EXISTS":
    case "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL":
      return "An account with this email already exists. Sign in instead.";
    case "PASSWORD_TOO_SHORT":
      return "Use at least 8 characters for your password.";
  }
  if (error.status === 429) return "Too many attempts. Wait a moment and try again.";
  if (error.status === 401) return "That email and password don't match. Try again.";
  return error.message || "Something went wrong. Please try again.";
}
