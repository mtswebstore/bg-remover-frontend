/**
 * Centralized, typed access to environment configuration.
 *
 * All deployment-specific values (API base URL, upload limits, etc.) are
 * read from Vite env vars (import.meta.env) rather than hardcoded anywhere
 * else in the app. See /frontend/.env.example for the full list of
 * variables and their defaults.
 */

interface AppEnv {
  /** Base URL of the FastAPI backend, e.g. https://api.mts.example.com */
  apiBaseUrl: string;
  /** Max upload size accepted by the client, in bytes. Mirrors backend limit. */
  maxUploadSizeBytes: number;
  /** Public URL of the MTS open-source repository, if configured. */
  githubRepoUrl: string | null;
}

function readNumber(value: string | undefined, fallback: number): number {
  if (!value) return fallback;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function readOptionalUrl(value: string | undefined): string | null {
  if (!value || value.trim().length === 0) return null;
  try {
    // eslint-disable-next-line no-new
    new URL(value);
    return value;
  } catch {
    return null;
  }
}

const DEFAULT_API_BASE_URL = 'http://localhost:8000';
const DEFAULT_MAX_UPLOAD_BYTES = 25 * 1024 * 1024; // 25MB — mirrors backend default

export const env: AppEnv = {
  apiBaseUrl: (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') || DEFAULT_API_BASE_URL,
  maxUploadSizeBytes: readNumber(import.meta.env.VITE_MAX_UPLOAD_SIZE as string | undefined, DEFAULT_MAX_UPLOAD_BYTES),
  // No real repository URL has been provided for this project yet.
  // This intentionally resolves to null (not an invented URL) until
  // VITE_GITHUB_REPO_URL is configured — see OpenSource section for
  // how the placeholder state is rendered.
  githubRepoUrl: readOptionalUrl(import.meta.env.VITE_GITHUB_REPO_URL as string | undefined),
};