// constants.ts: Application-wide constants
// AuthCookieName: Unique cookie name for SAPS frontend authentication token
// Used by frontend API routes - backend admin uses separate cookie name
// Using a unique name prevents conflicts with backend admin cookies and improves security
export const AUTH_COOKIE_NAME = 'saps_frontend_auth_token';
