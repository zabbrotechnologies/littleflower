import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles, Globe, Heart } from 'lucide-react';

const heroIllustration = '/hero-illustration.png';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-20 lg:pb-24 bg-[radial-gradient(ellipse_at_80%_20%,#FFF9EE_0%,#FFFEFC_65%)]"
    >
      {/* Ambient background decorative elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-br from-[#FFC94A]/15 via-[#E4F3E6]/25 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute top-1/3 right-[-100px] w-[450px] h-[450px] bg-gradient-to-br from-[#FF9800]/10 via-[#FCE4EC]/20 to-transparent rounded-full blur-3xl pointer-events-none -z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* ── LEFT COLUMN: Text Content & CTAs (7 cols) ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 flex flex-col items-start text-left"
          >
            {/* Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-[#F0E6D8] shadow-sm mb-5 text-xs sm:text-sm font-bold text-[#48215F]">
              <Sparkles className="w-4 h-4 text-[#FF9800]" />
              <span>Nurturing Young Minds & Curiosity</span>
            </div>

            {/* Headline */}
            <h1 className="font-headline text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.12] text-[#48215F] mb-5">
              <span>Elevate your child&apos;s future </span>
              <span className="text-[#E2703A]">with world-class </span>
              <span className="text-[#FF9800]">creative education.</span>
            </h1>

            {/* Description */}
            <p className="font-body text-sm sm:text-base md:text-lg text-[#555555] font-normal leading-relaxed max-w-xl mb-8">
              Join Little Flowers Academy to discover child-centered Montessori learning,
              abacus arithmetic, and personalized academic tutoring from compassionate educators.
              Build a foundation that demands confidence.
            </p>

            {/* Dual CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 sm:gap-4 mb-8">
              <a
                href="#programs"
                className="group inline-flex items-center gap-2 bg-[#E91E63] hover:bg-[#D81B60] text-white text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl shadow-lg shadow-[#E91E63]/30 transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Explore Programs</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center bg-white hover:bg-[#FDFBF7] text-[#48215F] text-sm sm:text-base font-bold px-6 sm:px-7 py-3 sm:py-3.5 rounded-2xl border-2 border-[#EADFD4] shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>

            {/* Trust Checklist Row */}
            <div className="w-full pt-6 border-t border-dashed border-[#E5DACD] flex flex-wrap items-center gap-4 sm:gap-6 text-xs sm:text-sm font-semibold text-[#666666]">
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>Montessori Certified</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>1:8 Educator Ratio</span>
              </div>
              <div className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>Safe & Caring Campus</span>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN: Playful Visual Composition (5 cols) ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative flex justify-center items-center mt-4 lg:mt-0"
          >
            {/* Center soft glow ring */}
            <div className="absolute w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-gradient-to-tr from-[#FFC94A]/25 to-[#E2703A]/20 blur-2xl -z-0" />

            {/* Main Storybook 3D School Hill Illustration */}
            <div className="relative z-10 w-full max-w-[420px] sm:max-w-[480px]">
              <img
                src={heroIllustration}
                alt="Little Flowers Academy Campus & Learning World"
                className="w-full h-auto drop-shadow-[0_16px_32px_rgba(72,33,95,0.14)] object-contain select-none"
              />

              {/* Floating Pill 1: Global Platform */}
              <div className="absolute -top-3 sm:top-2 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md border border-[#F0E6D8] rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-3 animate-float">
                <div className="w-8 h-8 rounded-full bg-[#E3F2FD] flex items-center justify-center text-[#1976D2]">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#48215F]">Global Platform</div>
                  <div className="text-[10px] text-[#777777]">Joyful Curated Learning</div>
                </div>
              </div>

              {/* Floating Pill 2: Certified Mentors */}
              <div className="absolute -bottom-3 sm:bottom-2 -right-2 sm:-right-4 bg-white/95 backdrop-blur-md border border-[#F0E6D8] rounded-2xl px-4 py-2.5 shadow-xl flex items-center gap-3 animate-float [animation-delay:1.5s]">
                <div className="w-8 h-8 rounded-full bg-[#FCE4EC] flex items-center justify-center text-[#E91E63]">
                  <Heart className="w-4 h-4 fill-[#E91E63]" />
                </div>
                <div>
                  <div className="text-xs font-bold text-[#48215F]">Certified Mentors</div>
                  <div className="text-[10px] text-[#777777]">Empathetic 1:1 Guidance</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
