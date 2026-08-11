/**
 * Shared domain types for the MTS Background Remover SPA.
 * Kept in one place so the uploader, API service, and UI components
 * all agree on the same shape.
 */

/** Lifecycle of a single background-removal request, per rule #28. */
export type ProcessingStatus = 'idle' | 'uploading' | 'processing' | 'success' | 'error';

export interface UploadedImage {
  file: File;
  /** Local object URL for instant preview before the API responds. */
  previewUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
}

export interface RemovalResult {
  /** Object URL for the processed transparent PNG returned by the backend. */
  resultUrl: string;
  /** Object containing the raw blob, kept for the download action. */
  blob: Blob;
  processingTimeMs: number;
  outputWidth: number;
  outputHeight: number;
}

/** Structured error surfaced to the UI — never a raw stack trace (rule #24/#28). */
export interface ApiError {
  message: string;
  code:
    | 'FILE_TOO_LARGE'
    | 'UNSUPPORTED_FORMAT'
    | 'PROCESSING_FAILED'
    | 'NETWORK_ERROR'
    | 'SERVER_ERROR'
    | 'UNKNOWN';
}

export interface BackendHealth {
  status: 'ok' | 'degraded';
  version: string;
}