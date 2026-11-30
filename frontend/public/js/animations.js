/**
 * Little Flower Academy — Animations Module
 * Scroll-triggered entrances, gentle parallax, and motion orchestration.
 */

document.addEventListener('DOMContentLoaded', () => {
  initScrollObserver();
  initGentleParallax();
});

/**
 * Initializes IntersectionObserver for elements with reveal classes.
 */
function initScrollObserver() {
  const revealElements = document.querySelectorAll(
    '.reveal-fade-up, .reveal-fade-in, .reveal-scale-up, .reveal-left, .reveal-right'
  );

  if (!revealElements.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '50px 0px -20px 0px',
    threshold: 0.05
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    // If element is already in viewport or tall screen, reveal immediately
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 100) {
      el.classList.add('in-view');
    } else {
      observer.observe(el);
    }
  });
}

/**
 * Gentle cursor parallax for hero floating badges (subtle, non-distracting)
 */
function initGentleParallax() {
  const heroSection = document.querySelector('.hero-section');
  const floatingPills = document.querySelectorAll('.hero-floating-pill');

  if (!heroSection || !floatingPills.length) return;

  // Check prefers-reduced-motion
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let ticking = false;

  heroSection.addEventListener('mousemove', (e) => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const rect = heroSection.getBoundingClientRect();
        const mouseX = (e.clientX - rect.left) / rect.width - 0.5;
        const mouseY = (e.clientY - rect.top) / rect.height - 0.5;

        floatingPills.forEach((pill, idx) => {
          const depth = (idx + 1) * 12;
          const moveX = mouseX * depth;
          const moveY = mouseY * depth;
          pill.style.transform = `translate(${moveX}px, ${moveY}px)`;
        });

        ticking = false;
      });
      ticking = true;
    }
  });

  heroSection.addEventListener('mouseleave', () => {
    floatingPills.forEach(pill => {
      pill.style.transform = '';
    });
  });
}
