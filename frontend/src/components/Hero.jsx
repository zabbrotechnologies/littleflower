import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-full.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative min-h-[820px] sm:min-h-[860px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden"
    >
      {/* ── Background Image ──
          Mobile: Full view showing plant on top-right, teddy bear, centrally placed educator.
          Desktop: Wide panoramic view. */}
      <div className="absolute inset-0 w-full h-full z-0 pointer-events-none select-none">
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgFull}
            alt="Little Flowers Academy"
            className="w-full h-full object-cover object-[50%_0%] sm:object-[68%_18%] lg:object-[60%_25%]"
          />
        </picture>

        {/* Top subtle vignette so top navbar stays distinct */}
        <div className="absolute inset-x-0 top-0 h-28 sm:h-36 bg-gradient-to-b from-black/40 via-black/15 to-transparent" />

        {/* Bottom smooth dark gradient matching the reference screenshot:
            Starts right under teacher's chin/laptop area and darkens towards the bottom */}
        <div className="absolute inset-x-0 bottom-0 h-[65%] sm:h-[60%] lg:h-[62%] bg-gradient-to-t from-black/95 via-black/75 to-transparent" />
      </div>

      {/* ── Hero Content Overlay ──
          Positioned to match exact vertical alignment of media_1796029015899_48f633bc.jpg */}
      <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-32 sm:pt-40 pb-8 sm:pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
          
          {/* Main Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 max-w-2xl text-left"
          >
            {/* Primary Headline: 3-tone colorful Fredoka style overlapping lower-chest/laptop area */}
            <h1 className="font-headline text-[2.1rem] sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-tight leading-[1.12] drop-shadow-md">
              <span className="text-[#A855F7]">Elevate your child&apos;s </span>
              <span className="text-[#A855F7]">future </span>
              <span className="text-[#FF7E47]">with world-</span>
              <span className="text-[#FF7E47]">class </span>
              <span className="text-[#FBBF24]">creative </span>
              <span className="text-[#FBBF24]">education.</span>
            </h1>

            {/* Paragraph immediately below heading */}
            <p className="mt-3 sm:mt-5 text-[13.5px] sm:text-base md:text-lg text-white font-normal leading-relaxed max-w-xl drop-shadow">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual Action Buttons */}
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

          {/* "Global Platform" Frosted Glass Card (Visible below CTA buttons on mobile, right column on desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-end text-left mt-3 lg:mt-0"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-2xl">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                <h2 className="font-headline text-lg sm:text-xl font-bold text-white tracking-tight drop-shadow-sm">
                  Global Platform
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-normal drop-shadow-sm">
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
