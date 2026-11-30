import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgDesktop from '../assets/hero-bg-8k.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[750px] sm:min-h-[850px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#1E293B]"
    >
      {/* ── Background Image with Responsive Art Direction ── */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgDesktop}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-top sm:object-[center_24%] lg:object-[center_28%]"
          />
        </picture>

        {/* Top Vignette so White Navbar is always visible & crisp */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-32 bg-gradient-to-b from-black/45 via-black/15 to-transparent" />

        {/* Bottom Smooth Gradient for High Contrast & Text Legibility */}
        <div className="absolute inset-x-0 bottom-0 h-[64%] sm:h-[58%] lg:h-[62%] bg-gradient-to-t from-[#0b101c]/98 via-[#0b101c]/75 to-transparent" />
      </div>

      {/* ── Main Hero Content ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-14 sm:pb-20 lg:pb-24 pt-32 sm:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Primary Headline */}
          <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight leading-[1.14] drop-shadow-md">
            <span className="text-[#B388FF]">Elevate your child&apos;s future </span>
            <span className="text-[#FF7E47]">with world-class </span>
            <span className="text-[#FFC94A]">creative education.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-xl drop-shadow-sm">
            Join Little Flowers Academy to discover child-centered Montessori learning,
            abacus arithmetic, and personalized academic tutoring from compassionate educators.
            Build a foundation that demands confidence.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center bg-white/95 hover:bg-white text-[#1E293B] text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-black/20 border border-white/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Enquire for Admission</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
