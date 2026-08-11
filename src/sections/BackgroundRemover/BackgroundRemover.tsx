import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, RotateCcw, Loader2, AlertCircle } from 'lucide-react';
import Uploader from '../../components/uploader/Uploader';
import BeforeAfterSlider from '../../components/common/BeforeAfterSlider';
import { removeBackground } from '../../services/api';
import type { ApiError, ProcessingStatus, RemovalResult, UploadedImage } from '../../types';

/**
 * SECTION 2 — Background Remover Tool (rule #8/#9).
 *
 * Owns the actual state machine for a removal request:
 *   idle -> uploading -> processing -> success | error
 * and performs the REAL call to the FastAPI backend via services/api.ts.
 * No fake/mocked results are ever shown here (rule #34).
 */

function readImageDimensions(file: File): Promise<{ width: number; height: number }> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.naturalWidth, height: img.naturalHeight });
    };
    img.onerror = () => resolve({ width: 0, height: 0 });
    img.src = url;
  });
}

export default function BackgroundRemover() {
  const [status, setStatus] = useState<ProcessingStatus>('idle');
  const [uploaded, setUploaded] = useState<UploadedImage | null>(null);
  const [result, setResult] = useState<RemovalResult | null>(null);
  const [error, setError] = useState<ApiError | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileSelected = useCallback(async (file: File) => {
    setError(null);
    setResult(null);
    setStatus('uploading');
    setUploadProgress(0);

    const { width, height } = await readImageDimensions(file);
    const previewUrl = URL.createObjectURL(file);
    setUploaded({ file, previewUrl, width, height, sizeBytes: file.size });

    try {
      const removalResult = await removeBackground(file, (percent) => {
        setUploadProgress(percent);
        if (percent >= 100) setStatus('processing');
      });
      setResult(removalResult);
      setStatus('success');
    } catch (err) {
      setError(err as ApiError);
      setStatus('error');
    }
  }, []);

  function handleReset() {
    if (uploaded) URL.revokeObjectURL(uploaded.previewUrl);
    if (result) URL.revokeObjectURL(result.resultUrl);
    setUploaded(null);
    setResult(null);
    setError(null);
    setStatus('idle');
    setUploadProgress(0);
  }

  function handleDownload() {
    if (!result) return;
    const a = document.createElement('a');
    a.href = result.resultUrl;
    a.download = `mts-background-removed-${Date.now()}.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  return (
    <section id="tool" className="section-shell">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-4">The tool</p>
        <h2 className="text-display-lg text-balance">Cut the background. Keep the subject.</h2>
        <p className="mx-auto mt-4 max-w-xl text-ink-dim">
          Drop in an image below. MTS processes it with <span className="text-ink">rembg</span> and returns a clean
          transparent PNG — nothing is stored longer than it takes to process your request.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-3xl">
        {status === 'idle' && <Uploader onFileSelected={handleFileSelected} />}

        {(status === 'uploading' || status === 'processing') && uploaded && (
          <ProcessingPanel status={status} uploadProgress={uploadProgress} previewUrl={uploaded.previewUrl} />
        )}

        {status === 'error' && (
          <div className="glass flex flex-col items-center gap-4 rounded-xl2 px-8 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-danger/10 text-danger">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="font-display text-lg text-ink">We couldn’t process this image</p>
              <p className="mt-1 text-sm text-ink-dim">{error?.message}</p>
            </div>
            <button onClick={handleReset} className="btn-secondary">
              <RotateCcw size={16} />
              Try another image
            </button>
          </div>
        )}

        {status === 'success' && uploaded && result && (
          <div className="flex flex-col gap-6">
            <BeforeAfterSlider beforeUrl={uploaded.previewUrl} afterUrl={result.resultUrl} />

            <div className="glass flex flex-wrap items-center justify-between gap-4 rounded-xl2 px-6 py-5">
              <div className="font-mono text-xs text-ink-dim">
                <span className="text-success">Background removed</span>
                <span className="mx-2 text-ink-faint">·</span>
                {result.outputWidth}×{result.outputHeight}px
                <span className="mx-2 text-ink-faint">·</span>
                {(result.processingTimeMs / 1000).toFixed(1)}s
              </div>
              <div className="flex items-center gap-3">
                <button onClick={handleReset} className="btn-secondary">
                  <RotateCcw size={16} />
                  Start over
                </button>
                <button onClick={handleDownload} className="btn-primary">
                  <Download size={16} />
                  Download PNG
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

function ProcessingPanel({
  status,
  uploadProgress,
  previewUrl,
}: {
  status: ProcessingStatus;
  uploadProgress: number;
  previewUrl: string;
}) {
  const label = status === 'uploading' ? 'Uploading...' : 'Removing background...';

  return (
    <div className="glass flex flex-col items-center gap-6 rounded-xl2 px-8 py-14 text-center">
      <div className="relative h-32 w-32 overflow-hidden rounded-2xl border border-line">
        <img src={previewUrl} alt="" className="h-full w-full object-cover opacity-60" />
        <AnimatePresence>
          {status === 'processing' && (
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: ['100%', '-10%', '100%'] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-x-0 h-1/2 bg-gradient-to-b from-transparent via-brand-sky/40 to-transparent"
            />
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 text-ink">
        <Loader2 size={18} className="animate-spin text-brand-sky" />
        <p className="font-display text-base">{label}</p>
      </div>

      {status === 'uploading' && (
        <div className="h-1 w-48 overflow-hidden rounded-full bg-base-raised">
          <motion.div
            className="h-full bg-brand-sky"
            animate={{ width: `${uploadProgress}%` }}
            transition={{ duration: 0.2 }}
          />
        </div>
      )}
    </div>
  );
}
