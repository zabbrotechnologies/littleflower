import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBg from '../assets/hero-bg-8k.jpg';

export default function Hero() {
  const heroRef = useRef(null);

  // Parallax hook targeting the hero section ref
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Background Y translation [0, 1] -> ['0%', '28%']
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);

  // Background Zoom/Scale [0, 1] -> [1.02, 1.14]
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.14]);

  // Content Fade & Lift
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);

  return (
    <section
      id="home"
      ref={heroRef}
      className="min-h-screen w-full flex flex-col justify-end overflow-hidden bg-[#1E293B] relative"
    >
      {/* 2. Parallax Background & Responsive Image Layer */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 h-full lg:-top-[10%] lg:inset-x-0 lg:h-[125%] z-0 pointer-events-none will-change-transform"
      >
        <img
          src={heroBg}
          alt="Little Flowers Academy - Creative Education"
          className="w-full h-full object-cover object-[68%_15%] lg:object-center select-none"
        />

        {/* Top soft shadow vignette */}
        <div className="absolute inset-x-0 top-0 h-28 lg:h-36 bg-gradient-to-b from-black/60 to-transparent pointer-events-none" />

        {/* Bottom deep gradient for maximum contrast and readability */}
        <div className="absolute inset-x-0 bottom-0 h-[65%] sm:h-[68%] lg:h-[72%] bg-gradient-to-t from-[#0F172A]/95 via-black/60 to-transparent pointer-events-none" />

        {/* Ambient tint overlay */}
        <div className="absolute inset-0 bg-black/10 lg:bg-black/20 pointer-events-none" />
      </motion.div>

      {/* 3. Hero Content Grid (Bottom Overlay) */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 w-full max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 pt-24 pb-12 sm:pb-16 lg:pb-24 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          
          {/* Left Column — Headlines & CTA Buttons (8 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 max-w-2xl text-left"
          >
            {/* Three-Tone Colorful Headline */}
            <h1 className="font-headline text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight leading-[1.12] drop-shadow-md">
              <span className="text-[#A855F7]">Elevate your child&apos;s future </span>
              <span className="text-[#FF7E47]">with world-class </span>
              <span className="text-[#FBBF24]">creative education.</span>
            </h1>

            {/* Sub-headline */}
            <p className="mt-5 text-sm sm:text-base md:text-lg text-white/90 font-normal leading-relaxed max-w-xl">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:gap-4">
              {/* Button 1 (Explore Programs) */}
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-sm sm:text-base font-bold px-7 py-3.5 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/25 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Button 2 (Enquire for Admission) */}
              <a
                href="#contact"
                className="inline-flex items-center bg-white/90 hover:bg-white text-[#1E293B] text-sm sm:text-base font-bold px-7 py-3.5 rounded-2xl shadow-xl shadow-black/20 border border-white/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Glassmorphic Highlight Card (4 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 lg:text-left flex flex-col justify-end"
          >
            <div className="bg-white/15 backdrop-blur-xl border border-white/30 rounded-2xl p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] animate-pulse" />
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
  );
}
