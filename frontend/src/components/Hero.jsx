import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck, Menu } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-8k.jpg';
import heroBgMobile from '../assets/hero-bg-mobile.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  const containerRef = useRef(null);

  // Parallax Scroll Tracking
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  // Subtle Parallax Y-axis shifts (0% to 24%) and scale zoom
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '24%']);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.12]);

  // Main content smooth fade-out and translation on deep scroll
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  return (
    <div
      ref={containerRef}
      id="home"
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#1E293B] text-white selection:bg-[#FCE4EC] selection:text-[#E91E63]"
    >
      {/* =========================================================================
          2. PARALLAX BACKGROUND IMAGE & CINEMATIC OVERLAY
          ========================================================================= */}
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        className="absolute inset-0 w-full h-[115%] -top-2 z-0 pointer-events-none will-change-transform select-none"
      >
        <picture>
          <source media="(max-width: 640px)" srcSet={heroBgMobile} />
          <img
            src={heroBgFull}
            alt="Little Flowers Academy - Nurturing Creative Minds"
            className="w-full h-full object-cover object-[50%_0%] sm:object-[68%_18%] lg:object-center"
          />
        </picture>

        {/* Top Vignette Layer: Keeps navbar ultra-crisp & readable */}
        <div className="absolute inset-x-0 top-0 h-24 sm:h-32 lg:h-44 bg-gradient-to-b from-black/75 via-black/30 to-transparent pointer-events-none" />

        {/* Bottom Deep Gradient Layer: Maximizes text contrast for headline, body & CTAs */}
        <div className="absolute inset-x-0 bottom-0 h-[65%] sm:h-[62%] lg:h-[65%] bg-gradient-to-t from-[#0F172A]/98 via-[#0F172A]/80 to-transparent pointer-events-none" />

        {/* Subtle Dark Ambient Film Overlay */}
        <div className="absolute inset-0 bg-black/15 pointer-events-none" />
      </motion.div>

      {/* =========================================================================
          3. GLASSMORPHIC NAVIGATION BAR (TOP)
          ========================================================================= */}
      <header className="relative z-30 w-full px-3 sm:px-8 lg:px-12 pt-3 sm:pt-6">
        <div className="max-w-[1400px] mx-auto flex items-center justify-between px-3 sm:px-6 py-2.5 sm:py-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 shadow-lg">
          {/* Left: Brand Logo & Title */}
          <a href="#home" className="flex items-center gap-2.5 group" aria-label="Little Flowers Academy">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white flex items-center justify-center shadow-md p-1 transition-transform duration-200 group-hover:scale-105">
              <svg viewBox="0 0 32 32" fill="none" className="w-full h-full">
                <path
                  d="M4 23C7.5 21.5 12 21.5 16 23.5C20 21.5 24.5 21.5 28 23V9C24.5 7.5 20 7.5 16 9.5C12 7.5 7.5 7.5 4 9V23Z"
                  fill="#FFF9EE"
                  stroke="#48215F"
                  strokeWidth="2"
                  strokeLinejoin="round"
                />
                <path d="M16 9.5V23.5" stroke="#48215F" strokeWidth="2" strokeLinecap="round" />
                <circle cx="16" cy="7" r="2.2" fill="#FFC94A" />
                <path d="M16 4.8C16 4.8 14.5 3 13 4C11.5 5 13.5 6.5 14.2 6.8" stroke="#F47778" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M16 4.8C16 4.8 17.5 3 19 4C20.5 5 18.5 6.5 17.8 6.8" stroke="#F47778" strokeWidth="1.5" strokeLinecap="round" />
                <path d="M16 9.2C16 7.5 16 7 16 7" stroke="#72A96A" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col text-left">
              <span className="font-headline font-bold text-white text-sm sm:text-lg leading-tight tracking-tight">
                Little Flowers
              </span>
              <span className="font-headline font-bold text-[#F59E0B] text-[9px] sm:text-xs tracking-widest uppercase">
                ACADEMY
              </span>
            </div>
          </a>

          {/* Center: Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-black/15 px-3 py-1.5 rounded-xl border border-white/10">
            {[
              { label: 'Home', href: '#home' },
              { label: 'About', href: '#philosophy' },
              { label: 'Philosophy', href: '#philosophy' },
              { label: 'Programs', href: '#programs' },
              { label: 'Why Us', href: '#why-us' },
              { label: 'Achievements', href: '#activities' },
              { label: 'Gallery', href: '#activities' },
              { label: 'Contact', href: '#contact' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold text-white/85 hover:text-white hover:bg-white/20 transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Admin Login & Mobile Trigger */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={onAdminClick}
              className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 rounded-xl bg-white/15 hover:bg-white/25 text-white font-bold text-xs sm:text-sm border border-white/30 backdrop-blur-md shadow-md transition-all duration-200 hover:-translate-y-0.5 active:scale-95 cursor-pointer"
              title="Open Admin CRM and WhatsApp System"
            >
              <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F59E0B]" />
              <span className="hidden xs:inline">Admin Login</span>
              <span className="xs:hidden">Admin</span>
            </button>

            {/* Mobile Hamburger Drawer Trigger */}
            <button
              type="button"
              onClick={onMenuClick}
              className="xl:hidden w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 flex items-center justify-center text-white transition-transform active:scale-95 cursor-pointer"
              aria-label="Open Mobile Menu"
            >
              <Menu className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Flexible Spacer for True Middle Viewport Distribution */}
      <div className="flex-1 min-h-[20px] sm:min-h-[60px]" />

      {/* =========================================================================
          4. MAIN HERO CONTENT ALIGNMENT & TYPOGRAPHY (BOTTOM-ALIGNED OVERLAY)
          ========================================================================= */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-20 w-full max-w-[1400px] mx-auto px-4 sm:px-10 lg:px-16 pb-8 sm:pb-16 lg:pb-24 pt-4 sm:pt-10 will-change-transform"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12 items-end">
          
          {/* ── LEFT SIDE (8 Columns): Main Copy & CTAs ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-8 max-w-2xl text-left"
          >
            {/* Primary Headline: Two-Tone Colorful Fredoka Styling */}
            <h1 className="font-headline text-[1.95rem] leading-[1.12] sm:text-5xl md:text-6xl lg:text-[4.2rem] font-bold tracking-tight drop-shadow-md">
              <span className="text-[#A855F7]">Elevate your child&apos;s future </span>
              <span className="text-[#FF7E47]">with world-class </span>
              <span className="text-[#FBBF24]">creative education.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 sm:mt-5 text-[13px] sm:text-base md:text-lg text-white/90 leading-relaxed max-w-xl font-normal drop-shadow">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual Action CTA Buttons */}
            <div className="mt-4 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              {/* Button 1: Primary Explore */}
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white font-bold text-xs sm:text-base px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl shadow-xl shadow-[#E91E63]/40 border border-white/20 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              {/* Button 2: Secondary Enquire */}
              <a
                href="#contact"
                className="inline-flex items-center bg-white/90 hover:bg-white text-[#1E293B] font-bold text-xs sm:text-base px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl shadow-xl shadow-black/20 border border-white/70 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>
          </motion.div>

          {/* ── RIGHT SIDE (4 Columns): Glassmorphic Feature Callout Card ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 flex flex-col justify-end text-left"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 sm:p-5 shadow-lg">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] animate-pulse" />
                <h2 className="font-headline text-base sm:text-xl font-bold text-white tracking-tight drop-shadow-sm">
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
      </motion.div>
    </div>
  );
}
