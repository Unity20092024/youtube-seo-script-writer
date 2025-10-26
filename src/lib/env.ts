/**
 * Env helpers for both client-side (Vite) and server-side.
 */

export const VITE_APP_ENV = import.meta.env?.VITE_APP_ENV ?? "development";
export const VITE_API_PUBLIC_URL = import.meta.env?.VITE_API_PUBLIC_URL ?? "";

export const VITE_HAS_AI_FEATURES =
  import.meta.env?.VITE_HAS_AI_FEATURES === "true";

/**
 * Returns a boolean for UI checks — show/hide AI buttons etc.
 */
export const hasAiFeature = Boolean(VITE_HAS_AI_FEATURES);

/**
 * IMPORTANT: Backend-only secrets are accessed via process.env
 * in your API routes, NOT from import.meta.env.
 */
export function getServerKeys() {
  return {
    openrouterKey: process.env.OPENROUTER_KEY,
    composioKey: process.env.COMPOSIO_API_KEY,
  };
}
