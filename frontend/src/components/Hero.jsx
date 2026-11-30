import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgDesktop from '../assets/hero-bg-8k.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[720px] sm:min-h-[800px] lg:min-h-[92vh] w-full flex flex-col justify-end overflow-hidden bg-white"
    >
      {/* ── Background Image (Natural, Clean, No Dark Overlay) ── */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgDesktop}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-[50%_15%] sm:object-[center_28%] lg:object-[center_32%]"
          />
        </picture>

        {/* Minimal soft light wash at bottom on mobile to ensure crisp text contrast without dark black gradient */}
        <div className="absolute inset-x-0 bottom-0 h-[52%] sm:h-[48%] lg:h-[45%] bg-gradient-to-t from-white/95 via-white/70 to-transparent sm:from-white/90 sm:via-white/50" />
      </div>

      {/* ── Main Hero Content (Elevated Higher) ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-12 sm:pb-16 lg:pb-20 pt-28 sm:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Primary Headline with Rich Purple, Vibrant Orange & Warm Gold */}
          <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.14]">
            <span className="text-[#48215F] drop-shadow-sm">Elevate your child&apos;s future </span>
            <span className="text-[#E2703A] drop-shadow-sm">with world-class </span>
            <span className="text-[#F59E0B] drop-shadow-sm">creative education.</span>
          </h1>

          {/* Subtitle with Dark Charcoal for Perfect Contrast on Light/Clean Background */}
          <p className="mt-3.5 sm:mt-4 text-sm sm:text-base md:text-lg text-[#334155] font-medium leading-relaxed max-w-xl">
            Join Little Flowers Academy to discover child-centered Montessori learning,
            abacus arithmetic, and personalized academic tutoring from compassionate educators.
            Build a foundation that demands confidence.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-lg shadow-[#E91E63]/35 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center bg-white hover:bg-[#FAF8F5] text-[#48215F] text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-md border-2 border-[#E5DACD] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Enquire for Admission</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
