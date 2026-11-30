import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-full.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[620px] sm:min-h-[720px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden"
    >
      {/* ── Background Image: Matching exact reference composition ── */}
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
        <div className="absolute inset-x-0 top-0 h-20 sm:h-32 bg-gradient-to-b from-black/35 via-black/10 to-transparent" />

        {/* Gradient Overlay Matching Reference:
            Upper half stays bright & visible with educator's face prominent.
            Dark gradient begins smoothly right above the laptop area and deepens towards the bottom
            to provide clean contrast for the heading, paragraph, and buttons. */}
        <div className="absolute inset-x-0 bottom-0 h-[64%] sm:h-[58%] lg:h-[60%] bg-gradient-to-t from-black/95 via-black/75 to-transparent" />
      </div>

      {/* ── Hero Content Overlay ──
          Positioned upward so heading starts across the lower laptop / upper-body transition zone,
          exactly matching the second reference image composition. */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-28 sm:pt-36 pb-8 sm:pb-16 lg:pb-24">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Primary Heading: Two-Tone Colorful Fredoka Styling matching reference */}
          <h1 className="font-headline text-[1.85rem] sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.12] drop-shadow-md">
            <span className="text-[#A855F7]">Elevate your child&apos;s future </span>
            <span className="text-[#FF7E47]">with world-class </span>
            <span className="text-[#FBBF24]">creative education.</span>
          </h1>

          {/* Subtitle / Paragraph immediately below heading */}
          <p className="mt-3 sm:mt-5 text-[13px] sm:text-base md:text-lg text-white font-normal leading-relaxed max-w-xl drop-shadow">
            Join Little Flowers Academy to discover child-centered Montessori learning,
            abacus arithmetic, and personalized academic tutoring from compassionate educators.
            Build a foundation that demands confidence.
          </p>

          {/* Dual Action CTA Buttons */}
          <div className="mt-5 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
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
