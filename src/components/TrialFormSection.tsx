import React from 'react';
import { Sparkles, Video, Users, MessageCircle, ShieldCheck } from 'lucide-react';
import { getSafirWhatsAppUrl } from '../data/safirData';

/**
 * Premium "Book Your Free Trial" section (owner-ordered 2027-01-01).
 * Embeds the standalone admission form (/admission-form.html) so there is
 * one source of truth for fields, prices and the WhatsApp funnel.
 */
export const TrialFormSection: React.FC = () => {
  return (
    <section id="free-trial-form" className="premium-emerald relative overflow-hidden text-white py-14 sm:py-20 lg:py-24">
      <div className="premium-pattern absolute inset-0 pointer-events-none" aria-hidden="true" />
      <div className="gold-hairline absolute top-0 left-0 right-0" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Copy column */}
          <div className="lg:col-span-5 premium-rise lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-5">
              <span className="gold-hairline w-10" aria-hidden="true" />
              <span className="text-[11px] sm:text-xs font-nav font-semibold uppercase tracking-[0.28em] text-[#D4AF37]">
                Noor Ul Huda Online Quran Academy
              </span>
              <span className="gold-hairline w-10" aria-hidden="true" />
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] tracking-tight">
              Your Child&rsquo;s First Quran Class Is{' '}
              <span className="text-gold-gradient italic">Free</span>
            </h2>

            <p className="mt-5 text-base sm:text-lg text-[#F8F7F1]/90 leading-relaxed max-w-xl">
              Book a free 1-on-1 trial class with a qualified male or female teacher,
              at a time that suits your family — wherever you live. No payment, no
              obligation. Just fill the form and we continue on WhatsApp.
            </p>

            <ul className="mt-8 space-y-3.5 text-sm sm:text-base">
              {[
                { icon: Video, text: 'Live 1-on-1 classes — your child gets full attention' },
                { icon: Users, text: 'Male & female teachers for kids and adults' },
                { icon: MessageCircle, text: 'Weekly WhatsApp progress report for parents' },
                { icon: ShieldCheck, text: 'Monthly plans $40 / $59 / $85 — pay only if you continue' },
              ].map(({ icon: Icon, text }) => (
                <li key={text} className="glass-chip flex items-center gap-3 rounded-2xl px-4 py-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40">
                    <Icon className="h-4.5 w-4.5 text-[#D4AF37]" aria-hidden="true" />
                  </span>
                  <span className="text-[#F8F7F1]">{text}</span>
                </li>
              ))}
            </ul>

            <a
              href={getSafirWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-gold-cta mt-9 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Prefer WhatsApp? Message us directly
            </a>
          </div>

          {/* Form column — the same premium admission form, embedded */}
          <div className="lg:col-span-7 premium-rise" style={{ animationDelay: '120ms' }}>
            <div className="premium-frame">
              <iframe
                src="/admission-form.html"
                title="Book your free trial class — Noor Ul Huda Online Quran Academy"
                loading="lazy"
                className="block w-full h-[1420px] sm:h-[1320px] lg:h-[1280px] border-0 bg-white"
              />
            </div>
            <p className="mt-4 text-center text-xs sm:text-sm text-[#F8F7F1]/75">
              Form not loading?{' '}
              <a href="/admission-form.html" className="font-semibold text-[#D4AF37] underline underline-offset-4">
                Open the admission form directly
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="gold-hairline absolute bottom-0 left-0 right-0" aria-hidden="true" />
    </section>
  );
};
