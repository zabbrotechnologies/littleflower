import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgDesktop from '../assets/hero-bg-8k.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[660px] sm:min-h-[760px] lg:min-h-[90vh] w-full flex flex-col justify-end overflow-hidden bg-white"
    >
      {/* ── Background Image (Natural, Zoomed Out & Full View) ── */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgDesktop}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-[50%_10%] sm:object-[center_20%] lg:object-[center_28%]"
          />
        </picture>

        {/* Subtle white soft fade only at the very bottom edge so content blends into next section */}
        <div className="absolute inset-x-0 bottom-0 h-44 sm:h-52 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
      </div>

      {/* ── Main Hero Content (Elevated Higher Up on Mobile) ── */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pb-8 sm:pb-12 lg:pb-16 pt-20 sm:pt-28">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl text-left"
        >
          {/* Primary Headline with Rich Purple & Vivid Accents */}
          <h1 className="font-headline text-[1.75rem] leading-[1.18] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight">
            <span className="text-[#48215F] drop-shadow-sm">Elevate your child&apos;s future </span>
            <span className="text-[#E2703A] drop-shadow-sm">with world-class </span>
            <span className="text-[#F59E0B] drop-shadow-sm">creative education.</span>
          </h1>

          {/* Subtitle */}
          <p className="mt-2.5 sm:mt-3.5 text-xs sm:text-base md:text-lg text-[#334155] font-medium leading-relaxed max-w-xl">
            Join Little Flowers Academy to discover child-centered Montessori learning,
            abacus arithmetic, and personalized academic tutoring from compassionate educators.
            Build a foundation that demands confidence.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#programs"
              className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-xs sm:text-base font-bold px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl shadow-lg shadow-[#E91E63]/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Explore Programs</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center bg-white/95 hover:bg-white text-[#48215F] text-xs sm:text-base font-bold px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl shadow-md border-2 border-[#E5DACD] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
            >
              <span>Enquire for Admission</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
