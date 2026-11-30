import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-full.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[720px] sm:min-h-[780px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden"
    >
      {/* ── Background Image ──
          Mobile: Full-width, teacher centrally aligned (object-[50%_0%]), head comfortably lowered.
          Desktop: Unchanged, wide panoramic view. */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgFull}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-[50%_0%] sm:object-[68%_18%] lg:object-[60%_25%]"
          />
        </picture>

        {/* Top subtle vignette so white navbar remains crisp and pristine */}
        <div className="absolute inset-x-0 top-0 h-24 sm:h-32 bg-gradient-to-b from-black/35 via-black/10 to-transparent" />

        {/* Bottom smooth dark gradient overlay:
            Keeps upper image bright and visible for teacher's face,
            gradually increasing in darkness towards the bottom for high-contrast readability of heading, paragraph & CTAs. */}
        <div className="absolute inset-x-0 bottom-0 h-[62%] sm:h-[58%] lg:h-[60%] bg-gradient-to-t from-black/95 via-black/75 to-transparent" />
      </div>

      {/* ── Hero Content Overlay ──
          On mobile: Content moved significantly upward, heading starts around the middle portion overlapping the image naturally,
          paragraph directly below, and both CTA buttons below with generous spacing. */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pb-12 sm:pb-16 lg:pb-24 pt-20 sm:pt-36">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Primary Heading: Preserving existing 3-color Fredoka styling and exact wording */}
          <h1 className="font-headline text-[1.85rem] sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.14] drop-shadow-md">
            <span className="text-[#A855F7]">Elevate your child&apos;s </span>
            <span className="text-[#A855F7]">future </span>
            <span className="text-[#FF7E47]">with world-</span>
            <span className="text-[#FF7E47]">class </span>
            <span className="text-[#FBBF24]">creative </span>
            <span className="text-[#FBBF24]">education.</span>
          </h1>

          {/* Paragraph directly below heading with proper spacing */}
          <p className="mt-3.5 sm:mt-5 text-[13px] sm:text-base md:text-lg text-white font-normal leading-relaxed max-w-xl drop-shadow">
            Join Little Flowers Academy to discover child-centered Montessori learning,
            abacus arithmetic, and personalized academic tutoring from compassionate educators.
            Build a foundation that demands confidence.
          </p>

          {/* Dual Action CTA Buttons below paragraph */}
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
      </div>
    </section>
  );
}
