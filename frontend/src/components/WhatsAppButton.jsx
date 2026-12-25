import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function WhatsAppButton() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="fixed bottom-6 right-6 z-50"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Glass Tooltip */}
          <AnimatePresence>
            {isHovered && (
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.2 }}
                className="absolute right-full top-1/2 mr-3 -translate-y-1/2 whitespace-nowrap rounded-full bg-white/90 backdrop-blur-md px-3.5 py-1.5 text-xs font-bold text-[#1E293B] shadow-lg border border-white"
              >
                Chat with Admissions
              </motion.span>
            )}
          </AnimatePresence>

          {/* Pulse animation ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-35 animate-ping" />

          {/* Button */}
          <a
            href="https://wa.me/919489692431?text=Hello%2C%20I'm%20interested%20in%20Little%20Flowers%20Academy%20admissions"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat with Little Flowers Academy on WhatsApp"
            className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_28px_rgba(37,211,102,0.35)] border-2 border-white transition-all duration-300 hover:scale-108 hover:bg-[#20ba59] cursor-pointer"
          >
            <svg
              viewBox="0 0 32 32"
              className="h-7 w-7 fill-white"
              aria-hidden="true"
            >
              <path d="M16.002 2.667C8.638 2.667 2.667 8.638 2.667 16.002c0 2.348.613 4.642 1.778 6.663L2.55 29.585l7.084-1.858a13.275 13.275 0 0 0 6.368 1.61h.005c7.363 0 13.334-5.971 13.334-13.335 0-3.562-1.387-6.911-3.906-9.43a13.246 13.246 0 0 0-9.433-3.905zm0 24.422h-.004a11.05 11.05 0 0 1-5.635-1.542l-.404-.24-4.203 1.102 1.122-4.098-.263-.419a11.023 11.023 0 0 1-1.693-5.89c0-6.112 4.972-11.084 11.085-11.084 2.961 0 5.744 1.154 7.837 3.249a11.01 11.01 0 0 1 3.245 7.836c0 6.113-4.973 11.086-11.087 11.086zm6.08-8.303c-.333-.167-1.972-.973-2.278-1.084-.305-.111-.528-.167-.75.167-.222.333-.861 1.084-1.056 1.306-.194.223-.389.25-.722.084-.333-.167-1.407-.519-2.68-1.654-.991-.884-1.66-1.976-1.855-2.31-.194-.333-.021-.513.146-.68.15-.149.333-.389.5-.583.167-.195.222-.334.333-.556.111-.223.056-.417-.028-.584-.083-.167-.75-1.807-1.028-2.474-.27-.65-.546-.562-.75-.572-.194-.01-.417-.012-.639-.012s-.583.083-.889.417c-.305.333-1.167 1.14-1.167 2.779s1.195 3.224 1.362 3.446c.167.223 2.35 3.589 5.694 5.033.795.343 1.416.548 1.9.702.798.254 1.525.218 2.099.132.64-.096 1.972-.806 2.25-1.584.278-.778.278-1.445.195-1.584-.084-.139-.306-.223-.639-.39z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
