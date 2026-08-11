import { env } from '../config/env';
import type { ApiError, BackendHealth, RemovalResult } from '../types';

/**
 * Thin, typed wrapper around the FastAPI backend.
 *
 * This performs a REAL network request to POST /api/remove-background —
 * there is no mocked/fake processing here. The backend is the only place
 * rembg is invoked.
 */

const ACCEPTED_MIME_TYPES = ['image/png', 'image/jpeg', 'image/webp'];

function toApiError(code: ApiError['code'], message: string): ApiError {
  return { code, message };
}

/** Client-side pre-check so users get instant feedback before we hit the network. */
export function validateImageFile(file: File): ApiError | null {
  if (!ACCEPTED_MIME_TYPES.includes(file.type)) {
    return toApiError('UNSUPPORTED_FORMAT', 'That file type isn’t supported. Please upload a PNG, JPEG, or WebP image.');
  }
  if (file.size > env.maxUploadSizeBytes) {
    const limitMb = Math.round(env.maxUploadSizeBytes / (1024 * 1024));
    return toApiError('FILE_TOO_LARGE', `This image is over the ${limitMb}MB limit. Try a smaller file.`);
  }
  return null;
}

export async function removeBackground(
  file: File,
  onUploadProgress?: (percent: number) => void,
): Promise<RemovalResult> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw validationError;
  }

  const formData = new FormData();
  formData.append('file', file);

  const startedAt = performance.now();

  return new Promise<RemovalResult>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${env.apiBaseUrl}/api/remove-background`);
    xhr.responseType = 'blob';

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable && onUploadProgress) {
        onUploadProgress(Math.round((event.loaded / event.total) * 100));
      }
    };

    xhr.onload = async () => {
      const elapsed = performance.now() - startedAt;

      if (xhr.status >= 200 && xhr.status < 300) {
        const blob = xhr.response as Blob;
        const resultUrl = URL.createObjectURL(blob);
        const dimensions = await readImageDimensions(resultUrl);
        resolve({
          resultUrl,
          blob,
          processingTimeMs: Math.round(elapsed),
          outputWidth: dimensions.width,
          outputHeight: dimensions.height,
        });
        return;
      }

      // Try to parse a structured error from the backend; never leak raw text/stack traces.
      let message = 'We couldn’t process this image. Please try another image.';
      let code: ApiError['code'] = 'PROCESSING_FAILED';

      try {
        const text = await (xhr.response as Blob).text();
        const parsed = JSON.parse(text) as { detail?: string };
        if (parsed?.detail) message = parsed.detail;
      } catch {
        // Response wasn't JSON — keep the safe default message.
      }

      if (xhr.status === 413) code = 'FILE_TOO_LARGE';
      if (xhr.status === 415) code = 'UNSUPPORTED_FORMAT';
      if (xhr.status >= 500) code = 'SERVER_ERROR';

      reject(toApiError(code, message));
    };

    xhr.onerror = () => {
      reject(toApiError('NETWORK_ERROR', 'Couldn’t reach the server. Check your connection and try again.'));
    };

    xhr.send(formData);
  });
}

export async function checkHealth(): Promise<BackendHealth> {
  const response = await fetch(`${env.apiBaseUrl}/api/health`);
  if (!response.ok) {
    throw toApiError('SERVER_ERROR', 'The service is currently unavailable.');
  }
  return (await response.json()) as BackendHealth;
}

function readImageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve({ width: img.naturalWidth, height: img.naturalHeight });
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}