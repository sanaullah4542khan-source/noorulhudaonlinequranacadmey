import React, { useEffect, useState } from 'react';
import { BookOpen, Sparkles, CheckCircle2, ArrowRight, ShieldCheck, Award, Star, Users, Video, MessageCircle } from 'lucide-react';
import { SAFIR_CONTACT, getSafirWhatsAppUrl } from '../data/safirData';
import { useLanguage } from '../context/LanguageContext';

interface SafirHeroProps {
  onOpenFreeTrial: () => void;
  onExploreCourses: () => void;
}

export const SafirHero: React.FC<SafirHeroProps> = ({
  onOpenFreeTrial,
  onExploreCourses
}) => {
  const { t, isRtl, isArabic, isUrdu } = useLanguage();
  const [heroImage, setHeroImage] = useState<string>('');
  useEffect(() => {
    let alive = true;
    import('../data/heroImage').then(m => { if (alive) setHeroImage(m.HERO_IMAGE); }).catch(() => {});
    return () => { alive = false; };
  }, []);

  return (
    <section className="relative bg-[#022C22] text-white pt-4 sm:pt-8 lg:pt-10 pb-12 sm:pb-16 lg:pb-24 overflow-hidden border-b border-[#065F46]">
      {/* Background Subtle Islamic Geometric Lattice Pattern */}
      <div className="absolute inset-0 opacity-[0.07] pointer-events-none">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="islamic-geo-pattern" width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M30 0 L60 30 L30 60 L0 30 Z M30 10 L50 30 L30 50 L10 30 Z"
                fill="none"
                stroke="#D4AF37"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#islamic-geo-pattern)" />
        </svg>
      </div>

      {/* Subtle emerald and gold ambient tones */}
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full max-w-[850px] h-[380px] bg-gradient-to-b from-[#064E3B]/40 via-[#065F46]/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        
        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            BISMILLAH: ELEGANT NASTALEEQ CALLIGRAPHIC HEADER
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="flex flex-col items-center justify-center text-center mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-2 sm:gap-3 px-5 sm:px-8 py-1.5 sm:py-2.5 rounded-full bg-white/5 backdrop-blur-md border border-[#D4AF37]/40 shadow-lg max-w-full">
            <span className="text-[#D4AF37] text-[10px] sm:text-xs select-none">✦</span>
            <p
              className="font-nastaliq text-lg sm:text-3xl lg:text-4xl text-[#D4AF37] tracking-normal sm:tracking-wide leading-relaxed drop-shadow-sm truncate"
              dir="rtl"
              style={{ fontFamily: "'Noto Nastaliq Urdu', 'Amiri', 'Traditional Arabic', serif" }}
            >
              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
            </p>
            <span className="text-[#D4AF37] text-[10px] sm:text-xs select-none">✦</span>
          </div>
          <span className="text-[10px] sm:text-xs text-[#F8F7F1]/80 uppercase tracking-wider sm:tracking-widest font-nav font-medium mt-1.5 sm:mt-2 text-center px-2">
            {isArabic ? 'بسم الله الرحمن الرحيم' : isUrdu ? 'اللہ کے نام سے جو بڑا مہربان نہایت رحم والا ہے' : 'In the Name of Allah, the Most Gracious, the Most Merciful'}
          </span>
        </div>

        {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
            HERO MAIN GRID: 2 COLUMNS
            ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* Left Column: Text & Features (lg:col-span-7) */}
          <div className="lg:col-span-7 text-left rtl:text-right space-y-4 sm:space-y-6">
            
            {/* Academy Certification Pill with Official Logo */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#064E3B] border border-[#D4AF37]/50 shadow-md max-w-full">
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-white p-0.5 flex-shrink-0 flex items-center justify-center overflow-hidden">
                <img
                  src="/noor-ul-huda-logo.svg"
                  alt="Noor Ul Huda Academy Emblem"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-[10.5px] sm:text-xs font-nav font-medium text-[#D4AF37] tracking-wide truncate">
                {isArabic
                  ? 'أكاديمية نور الهدى لتعليم القرآن • حصص فردية مباشرة 100%'
                  : isUrdu
                  ? 'نور الہدیٰ آن لائن قرآن اکیڈمی • سند یافتہ اساتذہ'
                  : 'Noor Ul Huda Quran Academy • 100% Live 1-on-1 Sessions'}
              </span>
            </div>

            {/* Main Headline (Bold, elegant white headings with tasteful gold accents) */}
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-heading font-semibold tracking-tight text-white leading-tight sm:leading-[1.15]">
              {isArabic ? (
                <>
                  تعلم القرآن الكريم عبر الإنترنت مع <span className="text-[#D4AF37] relative inline-block">
                    نخبة المعلمين المجازين
                    <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#D4AF37]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10, 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                    </svg>
                  </span>
                </>
              ) : isUrdu ? (
                <>
                  ون ٹو ون آن لائن قرآن کلاسز — جہاں آپ کا بچہ <span className="text-[#D4AF37]">واقعی ترقی کرے</span>
                </>
              ) : (
                <>
                  1-on-1 Online Quran Classes Where Your Child <span className="text-[#D4AF37] relative inline-block">
                    Actually Progresses
                    <svg className="absolute -bottom-1 left-0 w-full h-2 text-[#D4AF37]/40" viewBox="0 0 100 10" preserveAspectRatio="none">
                      <path d="M0 5 Q 50 10, 100 5" stroke="currentColor" strokeWidth="3" fill="none" />
                    </svg>
                  </span>
                </>
              )}
            </h1>

            {/* Sub-headline */}
            <p className="font-body font-normal text-xs sm:text-base lg:text-lg text-[#F8F7F1]/90 leading-relaxed max-w-2xl">
              {isArabic
                ? 'حصص تفاعلية فردية ومباشرة (1-لـ-1) للأطفال والكبار والمهتدين الجدد. أتقن تلاوة القرآن بأحكام التجويد ومخارج الحروف، واحفظ السور وفق جدول منظم بأوقات مرنة على مدار 24 ساعة من راحة منزلك.'
                : isUrdu
                ? 'بچوں اور بڑوں کے لیے سند یافتہ مرد و خواتین اساتذہ کے ساتھ لائیو ون ٹو ون کلاسز، آپ کے اپنے ٹائم زون میں۔ مفت ٹرائل سے شروع کریں، پھر ہر ہفتے واٹس ایپ پر بچے کی ترقی کی رپورٹ پائیں۔'
                : 'Live 1-on-1 classes for kids and adults with certified male and female teachers, at your time zone in the USA, UK, Canada and Australia. Start with a free trial, then get a weekly progress report on WhatsApp, so you always know what your child learned.'}
            </p>

            {/* 4 Feature Points Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-3 pt-1">
              {[
                {
                  en: 'Live 1-on-1 Interactive Video Sessions',
                  ur: '100% لائیو پرائیویٹ ون ٹو ون کلاسز',
                  ar: 'حصص فيديو تفاعلية فردية ومباشرة 100%'
                },
                {
                  en: 'Certified Male & Female Teachers',
                  ur: 'سند یافتہ مرد و خواتین اساتذہ',
                  ar: 'معلمون ومعلمات من الحفاظ وأصحاب الإجازات'
                },
                {
                  en: 'Weekly Progress Report on WhatsApp',
                  ur: 'ہر ہفتے واٹس ایپ پر ترقی کی رپورٹ',
                  ar: 'مواعيد مرنة 24/7 تلائم كافة الدول والمناطق'
                },
                {
                  en: '3-Day Free Trial — No Credit Card Needed',
                  ur: '3 دن کا مفت ٹرائل — مکمل اطمینان کی ضمانت',
                  ar: 'تجربة مجانية 3 أيام — دون بطاقة بنكية'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-2 sm:gap-2.5">
                  <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm text-white/95 font-body font-normal">
                    {isArabic ? item.ar : isUrdu ? item.ur : item.en}
                  </span>
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              {/* Primary Golden CTA Button */}
              <button
                onClick={onOpenFreeTrial}
                className="btn-gold-cta w-full sm:w-auto px-6 sm:px-8 py-3.5 rounded-xl text-[#17211D] font-nav font-semibold text-xs sm:text-base flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{isArabic ? 'احجز تجربة مجانية 3 أيام' : isUrdu ? '3 روزہ مفت ٹرائل حاصل کریں' : 'Book 3-Day Free Trial'}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" />
              </button>

              {/* Secondary Course Explore Button */}
              <button
                onClick={onExploreCourses}
                className="w-full sm:w-auto px-5 sm:px-6 py-3.5 rounded-xl bg-[#064E3B] hover:bg-[#065F46] text-white font-nav font-medium text-xs sm:text-sm border border-[#D4AF37]/50 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4 text-[#D4AF37]" />
                <span>{isArabic ? 'استكشف كافة الدورات' : isUrdu ? 'تمام کورسز دیکھیں' : 'Explore Courses'}</span>
              </button>
            </div>

            {/* Quick WhatsApp Connect */}
            <div className="pt-0.5">
              <a
                href={getSafirWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center sm:justify-start gap-2.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white text-[11.5px] sm:text-sm font-nav font-medium transition-all shadow-sm"
                title="Direct WhatsApp Support"
                dir="ltr"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-[#25D366] flex-shrink-0" />
                <span className="truncate">
                  {isArabic ? 'تواصل عبر واتساب:' : isUrdu ? 'واٹس ایپ رابطہ:' : 'WhatsApp Support:'}{' '}
                  <strong className="text-[#D4AF37] font-semibold">{SAFIR_CONTACT.phone}</strong>
                </span>
              </a>
            </div>

            {/* Trust bar — real facts only */}
            <div className="pt-3 border-t border-white/10 grid grid-cols-3 gap-2 sm:gap-4 max-w-lg text-center sm:text-left rtl:sm:text-right">
              <div>
                <div className="text-lg sm:text-2xl font-display font-semibold text-gold-gradient">1-on-1</div>
                <div className="text-[10px] sm:text-[11px] text-[#F8F7F1]/85 font-body">
                  {isArabic ? 'حصص فردية مباشرة' : isUrdu ? 'لائیو انفرادی کلاسز' : 'Live Private Classes'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-display font-semibold text-gold-gradient">{isArabic ? 'مجانية' : isUrdu ? 'مفت' : 'Free'}</div>
                <div className="text-[10px] sm:text-[11px] text-[#F8F7F1]/85 font-body">
                  {isArabic ? 'الحصة التجريبية الأولى' : isUrdu ? 'پہلی ٹرائل کلاس' : 'First Trial Class'}
                </div>
              </div>
              <div>
                <div className="text-lg sm:text-2xl font-display font-semibold text-gold-gradient">{isArabic ? 'أسبوعياً' : isUrdu ? 'ہر ہفتے' : 'Weekly'}</div>
                <div className="text-[10px] sm:text-[11px] text-[#F8F7F1]/85 font-body">
                  {isArabic ? 'تقرير تقدم عبر واتساب' : isUrdu ? 'واٹس ایپ ترقی رپورٹ' : 'WhatsApp Progress Report'}
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Hero Visual with Quran on Wooden Rehal & Islamic Mosque Arch (lg:col-span-5) */}
          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Decorative Backing Frame with Gold Accent Glow */}
              <div className="absolute -inset-1 sm:-inset-2 rounded-3xl bg-gradient-to-tr from-[#D4AF37]/25 via-transparent to-[#065F46]/30 blur-xl pointer-events-none" />
              
              {/* Islamic Mosque Arch Container */}
              <div className="relative rounded-t-[3.5rem] rounded-b-2xl overflow-hidden bg-[#022C22] border-2 border-[#D4AF37]/60 shadow-2xl group">
                {/* Visual Image: Holy Quran on Wooden Rehal */}
                <img
                  src={heroImage || undefined}
                  alt="Mother and child in a live online Quran class for kids at Noor Ul Huda Online Quran Academy"
                  className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  width={640}
                  height={427}
                />

                {/* Islamic Geometric Frame Header Overlay */}
                <div className="absolute top-0 inset-x-0 h-12 bg-gradient-to-b from-[#022C22]/80 to-transparent pointer-events-none" />

                {/* Live Session Active Indicator Overlay */}
                <div className="absolute top-3 left-3 rtl:left-auto rtl:right-3 inline-flex items-center gap-1.5 sm:gap-2 px-3 py-1.5 rounded-full bg-[#064E3B]/95 backdrop-blur-md border border-[#D4AF37]/60 text-[10px] sm:text-xs font-nav font-semibold text-white shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                  <span>{isArabic ? '● حصة مباشرة 1-لـ-1' : isUrdu ? '● لائیو کلاس' : '● Live 1-on-1'}</span>
                </div>

                {/* Floating Certificate / Sanad Badge */}
                <div className="absolute bottom-3 left-3 rtl:left-auto rtl:right-3 bg-white text-[#17211D] rounded-xl p-2 sm:p-2.5 shadow-xl border border-[#D4AF37] flex items-center gap-2 max-w-[210px] sm:max-w-[250px]">
                  <div className="w-8 h-8 rounded-lg bg-[#064E3B] text-[#D4AF37] flex items-center justify-center flex-shrink-0">
                    <Award className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10.5px] sm:text-[11.5px] font-bold font-heading leading-tight text-[#064E3B] truncate">
                      {isArabic ? 'شهادة تجويد وسند متصل' : isUrdu ? 'مستند تجوید سرٹیفکیٹ' : 'Tajweed & Sanad Ijazah'}
                    </span>
                    <span className="block text-[8.5px] sm:text-[9.5px] text-[#53655D] font-body truncate">
                      {isArabic ? 'معتمدة عالمياً' : isUrdu ? 'عالمی سطح پر تسلیم شدہ' : 'Internationally Accredited'}
                    </span>
                  </div>
                </div>

                {/* Floating Student Badge in corner */}
                <div className="absolute top-3 right-3 rtl:right-auto rtl:left-3 hidden sm:flex items-center gap-1.5 bg-[#064E3B]/90 backdrop-blur-md border border-[#D4AF37]/50 rounded-full py-1 px-2.5 shadow-lg">
                  <BookOpen className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span className="text-[10px] text-white font-nav font-medium pr-0.5">
                    {isArabic ? 'تلاوة بالرحال والتجويد' : isUrdu ? 'قرآن بمع رحال' : 'Authentic Quran on Rehal'}
                  </span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
