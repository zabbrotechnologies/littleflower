import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-full.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[750px] sm:min-h-[850px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden"
    >
      {/* ── Background Image: Full uncropped panoramic framing matching reference ── */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgFull}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-[52%_15%] sm:object-[50%_20%] lg:object-[center_28%]"
          />
        </picture>

        {/* Top subtle vignette so white top bar stays distinct */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-black/40 via-black/15 to-transparent" />

        {/* Bottom smooth dark gradient for perfect readability without muddying the educator's face */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] sm:h-[58%] lg:h-[60%] bg-gradient-to-t from-black/90 via-black/65 to-transparent" />
      </div>

      {/* ── Hero Content Overlay (Aligned exactly like reference screenshot) ── */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pb-12 sm:pb-16 lg:pb-24 pt-32 sm:pt-40">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          
          {/* Left Side: Headline, Subtitle & Buttons (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 max-w-2xl text-left"
          >
            {/* Primary Headline: Vibrant 3-color fredoka styling */}
            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.12] drop-shadow-md">
              <span className="text-[#A855F7]">Elevate your child&apos;s </span>
              <span className="text-[#A855F7]">future </span>
              <span className="text-[#FF7E47]">with world-</span>
              <span className="text-[#FF7E47]">class </span>
              <span className="text-[#FBBF24]">creative </span>
              <span className="text-[#FBBF24]">education.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-4 sm:mt-5 text-xs sm:text-base md:text-lg text-white font-normal leading-relaxed max-w-xl drop-shadow">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual Action Buttons */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-xs sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center bg-white/95 hover:bg-white text-[#1E293B] text-xs sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-black/20 border border-white/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>
          </motion.div>

          {/* Right Side: "Global Platform" Frosted Glass Card (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-end text-left"
          >
            <div className="bg-white/15 backdrop-blur-xl border border-white/25 rounded-2xl p-5 shadow-2xl">
              <h2 className="font-headline text-lg sm:text-xl font-bold text-white tracking-tight mb-1.5 drop-shadow-sm">
                Global Platform
              </h2>
              <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-normal drop-shadow-sm">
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
