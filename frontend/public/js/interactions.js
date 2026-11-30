/**
 * Little Flower Academy — Interactions Module
 * Interactive Tree, Journey Stepping Stones Modal, and Testimonial Carousel.
 */

// Philosophy Values Database (Synchronized across Tree Tags, Sidebar Pills, and Dynamic Info Panel)
const philosophyValues = {
  learning: {
    badge: "Core Pillar",
    title: "Joyful Learning",
    icon: "📖",
    text: "Fostering lifelong curiosity through story-led discovery, scientific inquiry and spontaneous questions. We make knowledge a joyful adventure rather than a chore."
  },
  creativity: {
    badge: "Imagination & Arts",
    title: "Imagination in Bloom",
    icon: "🎨",
    text: "Encouraging children to express their ideas through painting, imaginative play, experimentation and creative exploration."
  },
  growth: {
    badge: "Personal Development",
    title: "Growing with Confidence",
    icon: "🌱",
    text: "Supporting children's independence, emotional development, resilience and confidence at every stage."
  },
  friendship: {
    badge: "Social & Empathy",
    title: "Growing Together",
    icon: "🤝",
    text: "Developing empathy, teamwork, communication and meaningful friendships through shared experiences."
  },
  values: {
    badge: "Character & Ethics",
    title: "Little Hearts, Strong Values",
    icon: "❤️",
    text: "Building kindness, honesty, gratitude and respect through everyday learning experiences."
  }
};

// Programs Details Database for Milestones
const programDetailsData = {
  early: {
    title: "Early Learning",
    age: "2 – 4 Years",
    tagline: "Where curiosity sprouts through gentle guidance, tactile wonders, and warm love.",
    highlights: [
      "Sensory & Tactile Exploration (textures, sounds, gentle rhythms)",
      "Daily Story Circle & Expressive Language Building",
      "Fine Motor Development through playdough and natural materials",
      "Loving 1:4 Educator-to-Child Care Ratio"
    ],
    schedule: "Half-Day (8:30 AM – 12:30 PM) & Full-Day (8:30 AM – 3:30 PM) Options",
    idealFor: "Toddlers taking their first cheerful steps into structured social discovery."
  },
  foundational: {
    title: "Foundational Skills",
    age: "4 – 6 Years",
    tagline: "Building solid cognitive bridges through phonics, numbers, and cooperative play.",
    highlights: [
      "Multi-sensory phonics and playful reading readiness",
      "Concrete number sense, patterns, and spatial reasoning",
      "Collaborative project stations and social conflict resolution",
      "Daily outdoor movement, balance, and athletic agility"
    ],
    schedule: "Full-Day Program (8:30 AM – 3:30 PM) with Extended Care until 6:00 PM",
    idealFor: "Kindergarten-ready children eager to ask 'why' and explore how things fit together."
  },
  creative: {
    title: "Creative Explorers",
    age: "6 – 8 Years",
    tagline: "Unleashing inventive thinking through arts, drama, design, and storytelling.",
    highlights: [
      "Visual arts studio: watercolors, clay sculpture, and printmaking",
      "Story crafting, creative writing, and reader's theater",
      "Curiosity workshops: cultural geography and living sciences",
      "Guided teamwork, presentation confidence, and critical reasoning"
    ],
    schedule: "Comprehensive Academy Day (8:30 AM – 3:30 PM) + Enrichment Clubs",
    idealFor: "Growing thinkers with active imaginations and a passion for creative expression."
  },
  stem: {
    title: "STEM Discoverers",
    age: "8+ Years",
    tagline: "Turning questions into scientific discoveries, logic challenges, and robotics.",
    highlights: [
      "Hands-on scientific investigations & physics experiments",
      "Beginner block-based coding, logic puzzles, and robotics kits",
      "Astronomy & Earth science using authentic observation tools",
      "Math problem-solving challenges and invention showcases"
    ],
    schedule: "Advanced Program (8:30 AM – 4:00 PM) + STEM Lab access",
    idealFor: "Ambitious young explorers who love experimenting, designing, and testing ideas."
  }
};

document.addEventListener('DOMContentLoaded', () => {
  initTreeInteractions();
  initTestimonialCarousel();
  initProgramModals();
  initInteractiveWaves();
  initBalloonInteraction();
});

/**
 * 01. The Learning Tree Interactive Wooden Tags & Pills Sync
 */
function initTreeInteractions() {
  const treeTags = document.querySelectorAll('.tree-tag');
  const pillBtns = document.querySelectorAll('.value-pill-btn');
  const activeCard = document.getElementById('treeActiveCard');
  const activeIcon = document.getElementById('treeActiveIcon');
  const activeTitle = document.getElementById('treeActiveTitle');
  const activeText = document.getElementById('treeActiveText');
  const activeBadge = document.getElementById('treeActiveBadge');

  if (!treeTags.length || !pillBtns.length) return;

  function getTopic(el) {
    return el.dataset.topic || el.dataset.value;
  }

  function setActiveValue(key) {
    const val = philosophyValues[key];
    if (!val) return;

    // Update active states on tree wooden tags
    treeTags.forEach(tag => {
      const isActive = getTopic(tag) === key;
      tag.classList.toggle('active', isActive);
      tag.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    // Update active states on sidebar pills
    pillBtns.forEach(btn => {
      const isActive = getTopic(btn) === key;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });

    // Update active info card with smooth transition
    if (activeCard && activeTitle && activeText && activeIcon) {
      activeCard.classList.add('updating');
      setTimeout(() => {
        activeIcon.textContent = val.icon;
        activeTitle.textContent = val.title;
        activeText.textContent = val.text;
        if (activeBadge && val.badge) {
          activeBadge.textContent = val.badge;
        }
        activeCard.classList.remove('updating');
      }, 140);
    }
  }

  // Bind tree tags events (click and hover)
  treeTags.forEach(tag => {
    const topic = getTopic(tag);
    tag.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveValue(topic);
    });
    tag.addEventListener('mouseenter', () => {
      setActiveValue(topic);
    });
  });

  // Bind sidebar pill events (click and hover)
  pillBtns.forEach(btn => {
    const topic = getTopic(btn);
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setActiveValue(topic);
    });
    btn.addEventListener('mouseenter', () => {
      setActiveValue(topic);
    });
  });
}

/**
 * 02. Testimonials Carousel
 */
function initTestimonialCarousel() {
  const track = document.getElementById('testimonialTrack');
  const slides = document.querySelectorAll('.testimonial-slide');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dots = document.querySelectorAll('.carousel-dot');

  if (!track || !slides.length) return;

  let currentIndex = 0;
  const totalSlides = slides.length;
  let autoTimer = null;

  function goToSlide(index) {
    if (index < 0) {
      currentIndex = totalSlides - 1;
    } else if (index >= totalSlides) {
      currentIndex = 0;
    } else {
      currentIndex = index;
    }

    track.style.transform = `translateX(-${currentIndex * 100}%)`;

    dots.forEach((dot, idx) => {
      if (idx === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      goToSlide(currentIndex - 1);
      resetAutoTimer();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      goToSlide(currentIndex + 1);
      resetAutoTimer();
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const idx = parseInt(dot.dataset.slide, 10);
      goToSlide(idx);
      resetAutoTimer();
    });
  });

  // Auto Advance every 7 seconds
  function startAutoTimer() {
    autoTimer = setInterval(() => {
      goToSlide(currentIndex + 1);
    }, 7000);
  }

  function resetAutoTimer() {
    clearInterval(autoTimer);
    startAutoTimer();
  }

  startAutoTimer();

  // Pause on hover
  const outerWrapper = document.querySelector('.carousel-outer-wrapper');
  if (outerWrapper) {
    outerWrapper.addEventListener('mouseenter', () => clearInterval(autoTimer));
    outerWrapper.addEventListener('mouseleave', () => startAutoTimer());
  }

  // Touch / Swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  track.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  track.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const diff = touchStartX - touchEndX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goToSlide(currentIndex + 1);
      } else {
        goToSlide(currentIndex - 1);
      }
      resetAutoTimer();
    }
  }
}

/**
 * 03. Program Details Modal for Stepping Stones
 */
function initProgramModals() {
  const exploreBtns = document.querySelectorAll('[data-program]');
  const programModal = document.getElementById('programModal');
  const programTitle = document.getElementById('programModalTitle');
  const programAge = document.getElementById('programModalAge');
  const programTagline = document.getElementById('programModalTagline');
  const programHighlights = document.getElementById('programModalHighlights');
  const programSchedule = document.getElementById('programModalSchedule');
  const programEnrollBtn = document.getElementById('programModalEnrollBtn');

  if (!exploreBtns.length || !programModal) return;

  exploreBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const progKey = btn.dataset.program;
      const data = programDetailsData[progKey];
      if (!data) return;

      if (programTitle) programTitle.textContent = data.title;
      if (programAge) programAge.textContent = data.age;
      if (programTagline) programTagline.textContent = data.tagline;
      if (programSchedule) programSchedule.textContent = data.schedule;

      if (programHighlights) {
        programHighlights.innerHTML = data.highlights
          .map(item => `<li><span style="color:var(--color-botanical-green)">✓</span> ${item}</li>`)
          .join('');
      }

      if (programEnrollBtn) {
        programEnrollBtn.setAttribute('data-target-program', data.title);
      }

      programModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });

  // From program modal to enrollment modal
  if (programEnrollBtn) {
    programEnrollBtn.addEventListener('click', () => {
      const targetProg = programEnrollBtn.getAttribute('data-target-program');
      programModal.classList.remove('active');

      const enrollModal = document.getElementById('enrollModal');
      const progSelect = document.getElementById('enquiryProgram');
      if (progSelect && targetProg) {
        for (let i = 0; i < progSelect.options.length; i++) {
          if (progSelect.options[i].text.includes(targetProg)) {
            progSelect.selectedIndex = i;
            break;
          }
        }
      }
      if (enrollModal) {
        enrollModal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  }
}

/**
 * 04. Multi-Layer Interactive Waves: Hover Response & Scroll Velocity Acceleration
 */
function initInteractiveWaves() {
  const waveDividers = document.querySelectorAll('.wave-divider');
  if (!waveDividers.length) return;

  // --- Scroll Velocity Tracking ---
  let lastScrollY = window.pageYOffset || document.documentElement.scrollTop;
  let lastScrollTime = performance.now();
  let currentMultiplier = 1;
  let targetMultiplier = 1;
  let isDecaying = false;

  function updateWaveSpeed() {
    // Smooth exponential approach towards target and resting speed (1.0)
    currentMultiplier += (targetMultiplier - currentMultiplier) * 0.18;
    targetMultiplier += (1 - targetMultiplier) * 0.08;

    // Apply speed multiplier to CSS custom property
    document.documentElement.style.setProperty('--wave-speed', currentMultiplier.toFixed(2));

    // Continue frame loop until velocity has fully relaxed back to resting speed
    if (Math.abs(currentMultiplier - 1) > 0.02 || Math.abs(targetMultiplier - 1) > 0.02) {
      requestAnimationFrame(updateWaveSpeed);
    } else {
      document.documentElement.style.setProperty('--wave-speed', '1');
      currentMultiplier = 1;
      targetMultiplier = 1;
      isDecaying = false;
    }
  }

  window.addEventListener('scroll', () => {
    const now = performance.now();
    const currentY = window.pageYOffset || document.documentElement.scrollTop;
    const dt = Math.max(12, now - lastScrollTime);
    const dy = Math.abs(currentY - lastScrollY);
    const speed = dy / dt; // pixels per millisecond

    // Quick scrolls range ~0.5 to ~4 px/ms -> map to 1.5x up to 5.5x speed boost
    const scrollBoost = Math.min(5.5, 1 + speed * 3.6);
    if (scrollBoost > targetMultiplier) {
      targetMultiplier = scrollBoost;
    }

    lastScrollY = currentY;
    lastScrollTime = now;

    if (!isDecaying) {
      isDecaying = true;
      requestAnimationFrame(updateWaveSpeed);
    }
  }, { passive: true });

  // --- Hover & Mouse Tracking per Wave Divider ---
  waveDividers.forEach(divider => {
    divider.addEventListener('mousemove', (e) => {
      const rect = divider.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) - 0.5; // -0.5 to 0.5
      const normY = ((e.clientY - rect.top) / rect.height) - 0.5; // -0.5 to 0.5

      divider.style.setProperty('--mouse-x', normX.toFixed(3));
      divider.style.setProperty('--mouse-y', normY.toFixed(3));
    });

    divider.addEventListener('mouseleave', () => {
      divider.style.setProperty('--mouse-x', '0');
      divider.style.setProperty('--mouse-y', '0');
    });
  });
}

/**
 * 05. Hot-Air Balloon Interactive Movement
 */
function initBalloonInteraction() {
  const balloon = document.getElementById('ctaBalloon');
  if (!balloon) return;

  // Cheerful click / tap launch reaction
  balloon.addEventListener('click', () => {
    balloon.classList.add('balloon-launch');
    setTimeout(() => {
      balloon.classList.remove('balloon-launch');
    }, 1100);
  });

  // Keyboard accessibility (Enter / Space to launch)
  balloon.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      balloon.classList.add('balloon-launch');
      setTimeout(() => {
        balloon.classList.remove('balloon-launch');
      }, 1100);
    }
  });
}

