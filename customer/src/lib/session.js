const TOKEN_KEY = "vc_customer_token";
const USER_KEY = "vc_customer_user";
const NEXT_KEY = "vc_next";
export const ELIGIBILITY_PREFIX = "vc_eligibility_";

export function saveSession(token, user) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(user));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(TOKEN_KEY);
  sessionStorage.removeItem(USER_KEY);
}

/** The customer logs out: also forget answers a next person at this screen should not see. */
export function signOut() {
  clearSession();
  if (typeof window === "undefined") return;
  Object.keys(sessionStorage).filter((k) => k.startsWith(ELIGIBILITY_PREFIX)).forEach((k) => sessionStorage.removeItem(k));
}

export function getToken() {
  if (typeof window === "undefined") return null;
  return sessionStorage.getItem(TOKEN_KEY);
}

export function getUser() {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isCustomer() {
  const u = getUser();
  return Boolean(u && u.role === "customer");
}

export function setNextPath(path) {
  if (typeof window === "undefined") return;
  sessionStorage.setItem(NEXT_KEY, path);
}

export function consumeNextPath(fallback = "/") {
  if (typeof window === "undefined") return fallback;
  const next = sessionStorage.getItem(NEXT_KEY);
  sessionStorage.removeItem(NEXT_KEY);
  return next || fallback;
}

export function draftKey(productId) {
  return `vc_draft_${productId}`;
}

/** Phone-upload session of one saved application. */
export function uploadSessionKey(draftId) {
  return `vc_upload_session_${draftId}`;
}
