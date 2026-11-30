import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import heroBgFull from '../assets/hero-bg-full.jpg';

export default function Hero({ onAdminClick, onMenuClick }) {
  return (
    <section
      id="home"
      className="relative w-full overflow-hidden bg-white pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* On mobile: Content on top or over image with zero cropping.
            Using responsive container layout so full 8k image is shown uncropped! */}
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          
          {/* ── Left Content (Text & CTAs) ── */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full text-left z-10 order-2 lg:order-1"
          >
            {/* Primary Headline with Rich Purple & Vivid Accents */}
            <h1 className="font-headline text-2xl sm:text-4xl md:text-5xl lg:text-5xl font-extrabold tracking-tight leading-[1.16]">
              <span className="text-[#48215F]">Elevate your child&apos;s future </span>
              <span className="text-[#E2703A]">with world-class </span>
              <span className="text-[#F59E0B]">creative education.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-3 sm:mt-4 text-xs sm:text-base md:text-lg text-[#334155] font-medium leading-relaxed max-w-xl">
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
                className="inline-flex items-center bg-white hover:bg-[#FAF8F5] text-[#48215F] text-xs sm:text-base font-bold px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-2xl shadow-md border-2 border-[#E5DACD] transition-all duration-200 hover:-translate-y-0.5 active:scale-[0.98] cursor-pointer"
              >
                <span>Enquire for Admission</span>
              </a>
            </div>
          </motion.div>

          {/* ── Right / Top Visual: 100% Full Uncropped Image ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full flex justify-center items-center order-1 lg:order-2"
          >
            <div className="relative w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl border border-[#F0E6D8] bg-[#FFF9EE]">
              <img
                src={heroBgFull}
                alt="Little Flowers Academy - Joyful Educator & Learning"
                className="w-full h-auto object-contain block"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
