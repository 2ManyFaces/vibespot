"use client";

import { motion, AnimatePresence } from 'motion/react';
import { AlertCircle, X, Trash2 } from 'lucide-react';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  loading?: boolean;
}

export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = "Confirm",
  cancelText = "Cancel",
  type = 'danger',
  loading = false
}: ConfirmModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={!loading ? onClose : undefined}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 z-[101] flex items-center justify-center p-3 sm:p-4 pointer-events-none">
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="w-full max-w-md max-h-[calc(100dvh-1.5rem)] overflow-y-auto surface-elevated rounded-2xl shadow-2xl pointer-events-auto border border-[var(--border)]"
            >
              <div className="relative p-5 sm:p-8">
                {/* Close Button */}
                <button
                  onClick={onClose}
                  disabled={loading}
                  aria-label="Close"
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2 rounded-full hover:bg-[var(--bg-default)] text-[var(--text-muted)] transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>

                {/* Icon & Content */}
                <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
                  <div className={`p-3.5 sm:p-4 rounded-2xl ${type === 'danger' ? 'bg-red-500/10 text-red-500' :
                    type === 'warning' ? 'bg-amber-500/10 text-amber-500' :
                      'bg-brand-500/10 text-brand-500'
                    }`}>
                    {type === 'danger' ? <Trash2 className="h-7 w-7 sm:h-8 sm:w-8" /> : <AlertCircle className="h-7 w-7 sm:h-8 sm:w-8" />}
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {title}
                    </h3>
                    <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-muted)]">
                      {message}
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col-reverse sm:flex-row gap-3 sm:gap-4 mt-6 sm:mt-8">
                  <button
                    onClick={onClose}
                    disabled={loading}
                    className="flex-1 px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl border border-[var(--border)] hover:bg-[var(--bg-default)] text-[var(--text-primary)] font-bold text-sm transition-all"
                  >
                    {cancelText}
                  </button>
                  <button
                    onClick={onConfirm}
                    disabled={loading}
                    className={`flex-1 px-4 sm:px-6 py-3 sm:py-3.5 rounded-2xl text-white font-bold text-sm transition-all shadow-lg ${type === 'danger' ? 'bg-red-500 hover:bg-red-600' :
                      type === 'warning' ? 'bg-amber-500 hover:bg-amber-600 shadow-amber-500/20' :
                        'bg-brand-500 hover:bg-brand-600'
                      }`}
                  >
                    {loading ? (
                      <div className="flex items-center justify-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      confirmText
                    )}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}

