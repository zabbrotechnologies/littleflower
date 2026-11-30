import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg-8k.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero() {
  const heroRef = useRef(null);

  // Parallax hook targeting the hero section ref
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Background Y translation & subtle zoom
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.08]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative min-h-[95vh] sm:min-h-screen w-full flex flex-col justify-end overflow-hidden"
    >
      {/* ── 100% Full Background Image Layer ── */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-[112%] -top-1 z-0 pointer-events-none will-change-transform select-none"
      >
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBg}
            alt="Little Flowers Academy - Creative Education"
            className="w-full h-full object-cover object-[50%_0%] sm:object-[center_18%] lg:object-[center_25%]"
          />
        </picture>

        {/* Top Vignette Layer: Keeps white navbar pristine & legible */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-black/45 via-black/15 to-transparent pointer-events-none" />

        {/* Focused Gradient Backdrop Behind Text:
            Provides high contrast so text is 100% clear & bold without losing the background image */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] sm:h-[58%] lg:h-[60%] bg-gradient-to-t from-black/95 via-black/65 to-transparent pointer-events-none" />
      </motion.div>

      {/* ── Hero Content (Enlarged & High-Contrast Typography) ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-24 sm:pt-36 pb-10 sm:pb-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          
          {/* Left Column — Headlines & CTA Buttons (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 max-w-2xl text-left"
          >
            {/* Primary Headline: Bigger, bolder with stronger drop-shadow */}
            <h1 className="font-headline text-[2.2rem] sm:text-5xl md:text-6xl lg:text-[4.3rem] font-extrabold tracking-tight leading-[1.12] drop-shadow-[0_4px_12px_rgba(0,0,0,0.85)]">
              <span className="text-[#B388FF]">Elevate your child&apos;s future </span>
              <span className="text-[#FF7E47]">with world-class </span>
              <span className="text-[#FBBF24]">creative education.</span>
            </h1>

            {/* Subtitle / Paragraph: Significantly larger (text-base sm:text-lg md:text-xl), bold & crisp */}
            <p className="mt-4 sm:mt-5 text-[15px] sm:text-lg md:text-xl text-white font-medium leading-relaxed max-w-xl drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual CTA Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {/* Button 1 (Explore Programs) */}
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-sm sm:text-base font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Button 2 (Enquire for Admission) */}
              <a
                href="#contact"
                className="inline-flex items-center bg-white hover:bg-[#F8F9FA] text-[#1E293B] text-sm sm:text-base font-bold px-6 sm:px-8 py-3.5 sm:py-4 rounded-2xl shadow-xl shadow-black/30 border border-white/80 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Glassmorphic Highlight Card (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:text-left flex flex-col justify-end"
          >
            <div className="bg-black/40 backdrop-blur-xl border border-white/25 rounded-2xl p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] animate-pulse" />
                <h2 className="font-headline text-lg sm:text-2xl font-bold text-white tracking-tight drop-shadow">
                  Global Platform
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-white/95 leading-relaxed font-normal drop-shadow">
                Curated curriculum designed to push creative boundaries, nurture self-confidence,
                and inspire joyful learning. every. single. time.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
