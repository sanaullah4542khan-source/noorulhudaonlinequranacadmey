import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';

interface AdmissionFormModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Premium admission-form modal (owner correction 2027-01-01).
 * Every "Book Free Trial" button site-wide opens THIS modal, which embeds
 * the same premium form served at /admission-form.html — one source of
 * truth for fields, prices ($40/$59/$85) and the WhatsApp funnel.
 */
export const AdmissionFormModal: React.FC<AdmissionFormModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-stretch sm:items-center justify-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label="Book your free trial class"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close form"
        onClick={onClose}
        className="absolute inset-0 bg-[#011f17]/80 backdrop-blur-md cursor-pointer"
      />

      {/* Gold-framed premium card — full-screen on mobile */}
      <div className="premium-modal-in relative w-full sm:max-w-2xl h-full sm:h-[92vh] flex flex-col bg-white sm:rounded-[1.75rem] overflow-hidden border border-[#D4AF37]/60 shadow-[0_50px_110px_-30px_rgba(0,0,0,0.75),0_0_0_6px_rgba(212,175,55,0.08)]">
        {/* Header bar */}
        <div className="premium-emerald relative flex items-center justify-between gap-3 px-4 sm:px-6 py-3.5 text-white shrink-0">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] font-nav font-semibold">
              Noor Ul Huda Online Quran Academy
            </p>
            <h2 className="font-display text-lg sm:text-2xl font-semibold leading-tight truncate">
              Book Your <span className="text-gold-gradient italic">Free Trial</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/admission-form.html"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-nav font-medium text-white/85 hover:text-[#D4AF37] border border-white/25 hover:border-[#D4AF37]/70 rounded-full px-3 py-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Open full page
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#022C22] border border-[#D4AF37]/50 text-white flex items-center justify-center transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="absolute bottom-0 inset-x-0 gold-hairline" />
        </div>

        {/* The same premium form */}
        <iframe
          src="/admission-form.html"
          title="Book your free trial class — Noor Ul Huda Online Quran Academy"
          className="flex-1 w-full border-0 bg-white"
          loading="eager"
        />
      </div>
    </div>
  );
};
