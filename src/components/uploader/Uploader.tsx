import { useCallback, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { UploadCloud, ImageIcon, AlertCircle } from 'lucide-react';
import { env } from '../../config/env';
import { validateImageFile } from '../../services/api';
import type { ApiError } from '../../types';

/**
 * Premium drag-and-drop upload interface (rule #8).
 * Supports drag-and-drop, click-to-browse, and surfaces client-side
 * validation errors immediately — before anything is sent to the network.
 */

interface UploaderProps {
  onFileSelected: (file: File) => void;
  disabled?: boolean;
}

const ACCEPTED_EXTENSIONS = '.png,.jpg,.jpeg,.webp';

export default function Uploader({ onFileSelected, disabled }: UploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<ApiError | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const maxSizeMb = Math.round(env.maxUploadSizeBytes / (1024 * 1024));

  const handleFile = useCallback(
    (file: File | undefined) => {
      if (!file) return;
      const validationError = validateImageFile(file);
      if (validationError) {
        setError(validationError);
        return;
      }
      setError(null);
      onFileSelected(file);
    },
    [onFileSelected],
  );

  function handleDrop(e: React.DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;
    handleFile(e.dataTransfer.files?.[0]);
  }

  return (
    <div className="w-full">
      <div
        role="button"
        tabIndex={disabled ? -1 : 0}
        aria-disabled={disabled}
        aria-label="Upload an image to remove its background"
        onClick={() => !disabled && inputRef.current?.click()}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !disabled) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`glass relative flex cursor-pointer flex-col items-center justify-center gap-4 rounded-xl2 border-2 border-dashed px-8 py-16 text-center transition-colors duration-300 ease-cut ${
          isDragging ? 'border-brand-sky bg-brand-sky/5' : 'border-line'
        } ${disabled ? 'cursor-not-allowed opacity-60' : 'hover:border-brand-sky/40'}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={ACCEPTED_EXTENSIONS}
          className="sr-only"
          disabled={disabled}
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <motion.div
          animate={isDragging ? { scale: 1.08 } : { scale: 1 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-sky/10 text-brand-sky"
        >
          {isDragging ? <ImageIcon size={28} /> : <UploadCloud size={28} />}
        </motion.div>

        <div>
          <p className="font-display text-lg text-ink">
            {isDragging ? 'Drop it right here' : 'Drop your image here'}
          </p>
          <p className="mt-1 text-sm text-ink-dim">
            or <span className="text-brand-sky underline underline-offset-2">browse files</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-xs text-ink-faint">
          <span>PNG · JPEG · WEBP</span>
          <span className="h-1 w-1 rounded-full bg-ink-faint" />
          <span>Up to {maxSizeMb}MB</span>
          <span className="h-1 w-1 rounded-full bg-ink-faint" />
          <span>High-resolution supported</span>
        </div>
      </div>

      <AnimatePresence>
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            role="alert"
            className="mt-4 flex items-start gap-2 rounded-xl border border-danger/30 bg-danger/10 px-4 py-3 text-sm text-danger"
          >
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            <span>{error.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}