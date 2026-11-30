import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  const heroRef = useRef(null);

  // ── Parallax Scroll Effect for Hero Background ──
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <div className="min-h-screen text-[#252525] selection:bg-[#FCE4EC] selection:text-[#E91E63] font-body relative overflow-x-hidden antialiased bg-[#1E293B]">
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-[960px] sm:min-h-[900px] lg:min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#1E293B]"
      >
        {/* ── Parallax Background Image Container ── */}
        <motion.div
          style={{ y: bgY, scale: bgScale }}
          className="absolute inset-0 h-full lg:inset-x-0 lg:h-[110%] z-0 pointer-events-none will-change-transform"
        >
          <img
            src={heroBg}
            alt="Little Flowers Academy - Joyful, World-Class Early Learning"
            className="w-full h-full object-cover object-[52%_18%] sm:object-[center_24%] lg:object-[center_32%]"
          />

          {/* ── Cinematic Ambient Gradients for Crisp Readability ── */}
          {/* Top vignette */}
          <div className="absolute inset-x-0 top-0 h-28 sm:h-32 lg:h-36 bg-gradient-to-b from-black/70 via-black/30 to-transparent" />

          {/* Bottom deep gradient for headline and buttons */}
          <div className="absolute inset-x-0 bottom-0 h-[68%] sm:h-[65%] lg:h-[68%] bg-gradient-to-t from-[#0F172A]/98 via-[#0F172A]/80 to-transparent" />

          {/* Subtle overall dark film on desktop */}
          <div className="absolute inset-0 bg-black/10 lg:bg-black/15" />
        </motion.div>

        {/* ── Main Hero Content Overlay (Bottom-aligned with subtle parallax) ── */}
        <motion.div
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative z-10 w-full max-w-[1400px] mx-auto px-5 sm:px-10 lg:px-16 pt-[160px] sm:pt-[180px] lg:pt-0 pb-10 sm:pb-16 lg:pb-36 will-change-transform"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            {/* ── LEFT SIDE: Main Headline, Subtitle & Dual Buttons (8 cols) ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-8 max-w-2xl"
            >
              {/* Primary Headline (Two-Tone Colorful Fredoka Style) */}
              <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight leading-[1.14] drop-shadow-md">
                <span className="text-[#A855F7]">Elevate your child&apos;s future </span>
                <span className="text-[#FF7E47]">with world-class </span>
                <span className="text-[#FBBF24]">creative education.</span>
              </h1>

              {/* Subtitle */}
              <p className="mt-4 sm:mt-5 text-xs sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-xl">
                Join Little Flowers Academy to discover child-centered Montessori learning,
                abacus arithmetic, and personalized academic tutoring from compassionate educators.
                Build a foundation that demands confidence.
              </p>

              {/* Dual CTA Buttons (Matching Brand Palette) */}
              <div className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                {/* Button 1: Primary Brand Pink / Magenta #E91E63 with pulse glow */}
                <a
                  href="#programs"
                  className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-xs sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer animate-pulse-pink"
                >
                  <span>Explore Programs</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>

                {/* Button 2: Translucent White Glass Button */}
                <a
                  href="#contact"
                  className="inline-flex items-center bg-white/90 hover:bg-white text-[#1E293B] text-xs sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-xl shadow-black/20 border border-white/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer hover:shadow-2xl"
                >
                  <span>Enquire for Admission</span>
                </a>
              </div>
            </motion.div>

            {/* ── RIGHT SIDE: "Global Platform" Callout (4 cols with float gentle) ── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-4 lg:text-left flex flex-col justify-end"
            >
              <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-2xl p-5 shadow-lg animate-float">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] animate-ping" />
                  <h2 className="font-headline text-xl sm:text-2xl font-bold text-white tracking-tight">
                    Global Platform
                  </h2>
                </div>
                <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-normal">
                  Curated curriculum designed to push creative boundaries, nurture self-confidence,
                  and inspire joyful learning. every. single. time.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
