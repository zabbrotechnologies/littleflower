import { useEffect } from 'react';
import Hero from './Hero';

export default function LittleFlowerSite({ onOpenAdmin }) {
  useEffect(() => {
    // 01. Sticky Header
    const header = document.querySelector('.site-header');
    function checkScroll() {
      if (!header) return;
      if (window.scrollY > 40) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }
    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();

    // 02. Mobile Drawer
    const toggleBtn = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeBtn = document.getElementById('drawerClose');
    const drawerLinks = document.querySelectorAll('.drawer-nav .nav-link');

    function openDrawer() {
      if (drawer && backdrop) {
        drawer.classList.add('open');
        backdrop.classList.add('open');
        document.body.style.overflow = 'hidden';
      }
    }

    function closeDrawer() {
      if (drawer && backdrop) {
        drawer.classList.remove('open');
        backdrop.classList.remove('open');
        document.body.style.overflow = '';
      }
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    drawerLinks.forEach((link) => link.addEventListener('click', closeDrawer));

    // 03. Smooth Scroll & Active Nav Spy
    const navLinks = document.querySelectorAll('.nav-menu .nav-link, .drawer-nav .nav-link');
    function updateActiveNav() {
      const scrollPos = window.scrollY + 120;
      const sections = ['hero', 'philosophy', 'programs', 'why-us', 'activities', 'approach', 'testimonials', 'contact'];
      for (let i = sections.length - 1; i >= 0; i--) {
        const sec = document.getElementById(sections[i]);
        if (sec && sec.offsetTop <= scrollPos) {
          navLinks.forEach((l) => {
            const href = l.getAttribute('href');
            if (href === `#${sections[i]}`) {
              l.classList.add('active');
            } else {
              l.classList.remove('active');
            }
          });
          break;
        }
      }
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    // 04. Modals
    const openEnrollBtns = document.querySelectorAll('.open-enroll-modal');
    const openStoryBtns = document.querySelectorAll('.open-story-modal');
    const modalOverlays = document.querySelectorAll('.modal-overlay');
    const modalCloseBtns = document.querySelectorAll('.modal-close-btn');

    function openModal(modal) {
      if (!modal) return;
      modalOverlays.forEach((m) => {
        if (m !== modal) m.classList.remove('active');
      });
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeModal(modal) {
      if (!modal) return;
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    const enrollModal = document.getElementById('enrollModal');
    const storyModal = document.getElementById('storyModal');
    const programModal = document.getElementById('programModal');

    openEnrollBtns.forEach((btn) => {
      btn.addEventListener('click', () => openModal(enrollModal));
    });
    openStoryBtns.forEach((btn) => {
      btn.addEventListener('click', () => openModal(storyModal));
    });
    modalCloseBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const parentModal = btn.closest('.modal-overlay');
        closeModal(parentModal);
      });
    });
    modalOverlays.forEach((overlay) => {
      overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal(overlay);
      });
    });

    // 05. The Learning Tree Interactions
    const philosophyValues = {
      learning: {
        badge: 'Core Pillar',
        title: 'Joyful Learning',
        icon: '📖',
        text: 'Fostering lifelong curiosity through story-led discovery, scientific inquiry and spontaneous questions. We make knowledge a joyful adventure rather than a chore.',
      },
      creativity: {
        badge: 'Imagination & Arts',
        title: 'Imagination in Bloom',
        icon: '🎨',
        text: 'Encouraging children to express their ideas through painting, imaginative play, experimentation and creative exploration.',
      },
      growth: {
        badge: 'Personal Development',
        title: 'Growing with Confidence',
        icon: '🌱',
        text: "Supporting children's independence, emotional development, resilience and confidence at every stage.",
      },
      friendship: {
        badge: 'Social & Empathy',
        title: 'Growing Together',
        icon: '🤝',
        text: 'Developing empathy, teamwork, communication and meaningful friendships through shared experiences.',
      },
      values: {
        badge: 'Character & Ethics',
        title: 'Little Hearts, Strong Values',
        icon: '❤️',
        text: 'Building kindness, honesty, gratitude and respect through everyday learning experiences.',
      },
    };

    const treeTags = document.querySelectorAll('.tree-tag');
    const pillBtns = document.querySelectorAll('.value-pill-btn');
    const activeIcon = document.getElementById('treeActiveIcon');
    const activeTitle = document.getElementById('treeActiveTitle');
    const activeText = document.getElementById('treeActiveText');
    const activeBadge = document.getElementById('treeActiveBadge');
    const activeCard = document.getElementById('treeActiveCard');

    function setActiveValue(key) {
      const val = philosophyValues[key];
      if (!val) return;

      treeTags.forEach((tag) => {
        const isAct = tag.getAttribute('data-topic') === key;
        tag.classList.toggle('active', isAct);
      });
      pillBtns.forEach((btn) => {
        const isAct = btn.getAttribute('data-topic') === key;
        btn.classList.toggle('active', isAct);
      });

      if (activeCard) activeCard.classList.add('updating');
      setTimeout(() => {
        if (activeIcon) activeIcon.textContent = val.icon;
        if (activeTitle) activeTitle.textContent = val.title;
        if (activeText) activeText.textContent = val.text;
        if (activeBadge) activeBadge.textContent = val.badge;
        if (activeCard) activeCard.classList.remove('updating');
      }, 150);
    }

    treeTags.forEach((tag) => {
      tag.addEventListener('click', (e) => {
        e.preventDefault();
        const key = tag.getAttribute('data-topic');
        if (key) setActiveValue(key);
      });
    });

    pillBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const key = btn.getAttribute('data-topic');
        if (key) setActiveValue(key);
      });
    });

    // 06. Programs Milestone Cards Modal
    const programDetailsData = {
      early: {
        title: 'Early Learning',
        age: '2 – 4 Years',
        tagline: 'Where curiosity sprouts through gentle guidance, tactile wonders, and warm love.',
        highlights: [
          'Sensory & Tactile Exploration (textures, sounds, gentle rhythms)',
          'Daily Story Circle & Expressive Language Building',
          'Fine Motor Development through playdough and natural materials',
          'Loving 1:4 Educator-to-Child Care Ratio',
        ],
        schedule: 'Half-Day (8:30 AM – 12:30 PM) & Full-Day (8:30 AM – 3:30 PM) Options',
      },
      foundational: {
        title: 'Foundational Skills',
        age: '4 – 6 Years',
        tagline: 'Building solid cognitive bridges through phonics, numbers, and cooperative play.',
        highlights: [
          'Multi-sensory phonics and playful reading readiness',
          'Concrete number sense, patterns, and spatial reasoning',
          'Collaborative project stations and social conflict resolution',
          'Daily outdoor movement, balance, and athletic agility',
        ],
        schedule: 'Full-Day Program (8:30 AM – 3:30 PM) with Extended Care until 6:00 PM',
      },
      creative: {
        title: 'Creative Explorers',
        age: '6 – 8 Years',
        tagline: 'Unleashing inventive thinking through arts, drama, design, and storytelling.',
        highlights: [
          'Visual arts studio: watercolors, clay sculpture, and printmaking',
          'Story crafting, creative writing, and reader’s theater',
          'Curiosity workshops: cultural geography and living sciences',
          'Guided teamwork, presentation confidence, and critical reasoning',
        ],
        schedule: 'School-Age After-School & Weekend Discovery Tracks',
      },
      stem: {
        title: 'STEM Discoverers',
        age: '8+ Years',
        tagline: 'Scientific observation, computational logic, and hands-on experimental mastery.',
        highlights: [
          'Young Astronomers Lab with real optical stargazing telescopes',
          'Junior robotics, circuit construction, and logical sequencing',
          'Eco-science botanical greenhouse and biological specimen studies',
          'Problem-solving challenges designed to foster analytical persistence',
        ],
        schedule: 'After-School STEM Club & Weekend Exploration Labs',
      },
    };

    const exploreBtns = document.querySelectorAll('.milestone-explore-btn');
    const programTitle = document.getElementById('programModalTitle');
    const programAge = document.getElementById('programModalAge');
    const programTagline = document.getElementById('programModalTagline');
    const programHighlights = document.getElementById('programModalHighlights');
    const programSchedule = document.getElementById('programModalSchedule');
    const programEnrollBtn = document.getElementById('programModalEnrollBtn');

    exploreBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.getAttribute('data-program');
        const data = programDetailsData[key];
        if (!data) return;

        if (programTitle) programTitle.textContent = data.title;
        if (programAge) programAge.textContent = data.age;
        if (programTagline) programTagline.textContent = data.tagline;
        if (programSchedule) programSchedule.textContent = data.schedule;

        if (programHighlights) {
          programHighlights.innerHTML = data.highlights
            .map((h) => `<li><span style="color:var(--color-botanical-green)">✓</span> ${h}</li>`)
            .join('');
        }

        if (programEnrollBtn) {
          programEnrollBtn.setAttribute('data-target-program', data.title);
        }

        openModal(programModal);
      });
    });

    if (programEnrollBtn) {
      programEnrollBtn.addEventListener('click', () => {
        closeModal(programModal);
        openModal(enrollModal);
      });
    }

    // 07. Testimonial Carousel
    const testimonialTrack = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('prevTestimonial');
    const nextBtn = document.getElementById('nextTestimonial');
    const dotBtns = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;
    const totalSlides = 3;

    function goToSlide(idx) {
      currentSlide = (idx + totalSlides) % totalSlides;
      if (testimonialTrack) {
        testimonialTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
      }
      dotBtns.forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentSlide - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentSlide + 1));
    dotBtns.forEach((dot) => {
      dot.addEventListener('click', () => {
        const i = parseInt(dot.getAttribute('data-slide') || '0', 10);
        goToSlide(i);
      });
    });

    // 08. Balloon Click Easter Egg
    const balloon = document.getElementById('ctaBalloon');
    if (balloon) {
      balloon.addEventListener('click', () => {
        balloon.style.transform = 'translateY(-24px) scale(1.08)';
        setTimeout(() => {
          balloon.style.transform = '';
        }, 1200);
      });
    }

    // 09. Reveal animations (Adds 'in-view' class used in animations.css)
    const revealEls = document.querySelectorAll('.reveal-fade-up, .reveal-fade-in, .reveal-scale-up, .reveal-left, .reveal-right');
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in-view');
            obs.unobserve(e.target);
          }
        });
      },
      { rootMargin: '50px 0px -20px 0px', threshold: 0.05 }
    );
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight + 100) {
        el.classList.add('in-view');
      } else {
        observer.observe(el);
      }
    });

    // 10. Forms Submission Feedback
    const enquiryForm = document.getElementById('enquiryForm');
    if (enquiryForm) {
      enquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you! Your application enquiry has been received. Our admissions coordinator will reach out shortly.');
        closeModal(enrollModal);
        enquiryForm.reset();
      });
    }

    const newsletterForm = document.getElementById('newsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for subscribing to our parent newsletter!');
        newsletterForm.reset();
      });
    }

    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('scroll', updateActiveNav);
    };
  }, []);

  return (
    <div className="little-flower-original-site">
      {/* ========================================================================
           SECTION 01: FLOATING PILL NAVBAR
           ======================================================================== */}
      <header className="site-header" id="siteHeader">
        <div className="nav-container">
          {/* Brand Logo */}
          <a href="#home" className="brand-logo" aria-label="Little Flower Academy Home">
            <div className="logo-symbol">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4 23C7.5 21.5 12 21.5 16 23.5C20 21.5 24.5 21.5 28 23V9C24.5 7.5 20 7.5 16 9.5C12 7.5 7.5 7.5 4 9V23Z" fill="#FFF9EE" stroke="#48215F" strokeWidth="1.8" strokeLinejoin="round" />
                <path d="M16 9.5V23.5" stroke="#48215F" strokeWidth="1.8" strokeLinecap="round" />
                <circle cx="16" cy="7" r="2.2" fill="#FFC94A" />
                <path d="M16 4.8C16 4.8 14.5 3 13 4C11.5 5 13.5 6.5 14.2 6.8" stroke="#F47778" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M16 4.8C16 4.8 17.5 3 19 4C20.5 5 18.5 6.5 17.8 6.8" stroke="#F47778" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M16 9.2C16 7.5 16 7 16 7" stroke="#72A96A" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </div>
            <div className="brand-text">
              <span className="brand-title">Little Flower</span>
              <span className="brand-subtitle">Academy</span>
            </div>
          </a>

          {/* Center Navigation Links */}
          <nav className="nav-menu" aria-label="Main Navigation">
            <a href="#home" className="nav-link active">Home</a>
            <a href="#philosophy" className="nav-link">About Us</a>
            <a href="#programs" className="nav-link">Programs</a>
            <a href="#why-us" className="nav-link">Why Us</a>
            <a href="#activities" className="nav-link">Activities</a>
            <a href="#approach" className="nav-link">Our Approach</a>
            <a href="#testimonials" className="nav-link">Reviews</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          {/* Right Action CTAs: Admin Login and Enroll Now */}
          <div className="nav-actions">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="btn btn-secondary btn-sm"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                borderColor: '#FFC94A',
                fontWeight: '700',
                color: '#48215F',
              }}
              title="Open Admin CRM and WhatsApp System"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.2" fill="none">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
              </svg>
              Admin Login
            </button>

            <button
              type="button"
              onClick={() => {
                const enroll = document.getElementById('enrollModal');
                if (enroll) enroll.classList.add('active');
              }}
              className="btn btn-primary btn-sm open-enroll-modal"
              aria-label="Enroll Now"
            >
              Enroll Now
              <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.2" fill="none">
                <line x1="5" y1="12" x2="19" y2="12"></line>
                <polyline points="12 5 19 12 12 19"></polyline>
              </svg>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              type="button"
              className="mobile-toggle"
              id="mobileToggle"
              aria-label="Open Navigation Menu"
              onClick={() => {
                const drawer = document.getElementById('mobileDrawer');
                const backdrop = document.getElementById('drawerBackdrop');
                if (drawer) drawer.classList.add('active');
                if (backdrop) backdrop.classList.add('active');
              }}
            >
              <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.2" fill="none">
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <div className="drawer-backdrop" id="drawerBackdrop"></div>
      <aside className="mobile-drawer" id="mobileDrawer" aria-label="Mobile Navigation">
        <div>
          <div className="drawer-header">
            <div className="brand-logo">
              <div className="logo-symbol">
                <svg viewBox="0 0 32 32" fill="none" width="24" height="24">
                  <path d="M4 23C7.5 21.5 12 21.5 16 23.5C20 21.5 24.5 21.5 28 23V9C24.5 7.5 20 7.5 16 9.5C12 7.5 7.5 7.5 4 9V23Z" fill="#FFF9EE" stroke="#48215F" strokeWidth="1.8" />
                  <circle cx="16" cy="7" r="2.2" fill="#FFC94A" />
                </svg>
              </div>
              <span className="brand-title">Little Flower</span>
            </div>
            <button className="drawer-close" id="drawerClose" aria-label="Close Navigation Menu">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.2" fill="none">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <nav className="drawer-nav">
            <a href="#hero" className="nav-link">Home</a>
            <a href="#philosophy" className="nav-link">About Us</a>
            <a href="#programs" className="nav-link">Programs</a>
            <a href="#why-us" className="nav-link">Why Us</a>
            <a href="#activities" className="nav-link">Activities</a>
            <a href="#approach" className="nav-link">Our Approach</a>
            <a href="#testimonials" className="nav-link">Reviews</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <button
            type="button"
            onClick={onOpenAdmin}
            className="btn btn-secondary"
            style={{ width: '100%', borderColor: '#FFC94A', color: '#48215F', fontWeight: 'bold' }}
          >
            Admin Portal 🔐
          </button>
          <button className="btn btn-primary open-enroll-modal" style={{ width: '100%' }}>
            Enroll Now →
          </button>
        </div>
      </aside>

      {/* ========================================================================
           SECTION 02: HERO — EXACT ORIGINAL HERO COMPONENT
           ======================================================================== */}
      <Hero
        onAdminClick={onOpenAdmin}
        onMenuClick={() => {
          const drawer = document.getElementById('mobileDrawer');
          const backdrop = document.getElementById('drawerBackdrop');
          if (drawer) drawer.classList.add('active');
          if (backdrop) backdrop.classList.add('active');
        }}
      />

      {/* Wave Divider */}
      <div className="wave-divider wave-from-white wave-to-mint" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 03: OUR PHILOSOPHY — THE LEARNING TREE
           ======================================================================== */}
      <section className="section-wrapper philosophy-section" id="philosophy">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>🌱</span> Our Philosophy
            </div>
            <h2 className="section-title">A World of Learning Under One Roof</h2>
            <p className="section-subtitle">
              More than a school — it is a playful learning ecosystem that nurtures curiosity, creativity, and character. Every child grows differently, beautifully.
            </p>
          </div>

          <div className="philosophy-layout">
            <div className="philosophy-content-col reveal-left">
              <div className="values-pills-list" role="tablist" aria-label="Little Flower Learning Principles">
                <button className="value-pill-btn active" data-topic="learning" data-value="learning" role="tab" aria-selected="true" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">📖</div>
                  <div className="value-btn-text">
                    <h4>Learning</h4>
                    <p>Curiosity-led questions, storytelling, and real discovery.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="creativity" data-value="creativity" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🎨</div>
                  <div className="value-btn-text">
                    <h4>Creativity</h4>
                    <p>Expressive painting, messy play, drama, and invention.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="growth" data-value="growth" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🌱</div>
                  <div className="value-btn-text">
                    <h4>Growth</h4>
                    <p>Self-paced confidence, emotional resilience, and patience.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="friendship" data-value="friendship" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🤝</div>
                  <div className="value-btn-text">
                    <h4>Friendship</h4>
                    <p>Empathy, teamwork, sharing, and lasting social bonds.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="values" data-value="values" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">❤️</div>
                  <div className="value-btn-text">
                    <h4>Values</h4>
                    <p>Kindness, honesty, gratitude, and respect for nature.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>
              </div>
            </div>

            <div className="tree-visual-container reveal-right delay-200">
              <div className="learning-tree-scene">
                <img
                  src="/tree_without_tag.png"
                  className="learning-tree-image"
                  alt="Little Flower Academy Learning Tree"
                  width="1536"
                  height="1024"
                  loading="lazy"
                />

                <button className="tree-tag tag-learning active" data-topic="learning" aria-label="Learning">
                  <img src="/tag-1.png" alt="Learning wooden hanging signboard" loading="lazy" />
                </button>

                <button className="tree-tag tag-creativity" data-topic="creativity" aria-label="Creativity">
                  <img src="/tag-2.png" alt="Creativity wooden hanging signboard" loading="lazy" />
                </button>

                <button className="tree-tag tag-growth" data-topic="growth" aria-label="Growth">
                  <img src="/tag-4.png" alt="Growth wooden hanging signboard" loading="lazy" />
                </button>

                <button className="tree-tag tag-friendship" data-topic="friendship" aria-label="Friendship">
                  <img src="/tag-5.png" alt="Friendship wooden hanging signboard" loading="lazy" />
                </button>

                <button className="tree-tag tag-values" data-topic="values" aria-label="Values">
                  <img src="/tag-3.png" alt="Values wooden hanging signboard" loading="lazy" />
                </button>
              </div>

              <div className="tree-active-card" id="treeActiveCard" role="region" aria-live="polite">
                <div className="tree-active-icon-wrap">
                  <div className="tree-active-icon" id="treeActiveIcon">📖</div>
                </div>
                <div className="tree-active-text">
                  <div className="tree-active-header">
                    <span className="tree-active-badge" id="treeActiveBadge">Core Pillar</span>
                    <h4 id="treeActiveTitle">Joyful Learning</h4>
                  </div>
                  <p id="treeActiveText">
                    Fostering lifelong curiosity through story-led discovery, scientific inquiry and spontaneous questions. We make knowledge a joyful adventure rather than a chore.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider wave-from-mint wave-to-white" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 04: PROGRAMS — STEPPING STONES MILESTONES
           ======================================================================== */}
      <section className="section-wrapper programs-section" id="programs">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>👣</span> Our Programs
            </div>
            <h2 className="section-title">A Learning Journey for Every Child</h2>
            <p className="section-subtitle">
              Every little step leads to something wonderful. Represented as milestones along your child's developmental path, each program nurtures key stages of growth.
            </p>
          </div>

          <div className="journey-path-container">
            <div className="journey-stones-row">
              <div className="milestone-card reveal-fade-up">
                <div className="milestone-stone-visual">
                  <img src="/milestone-early-learning.png" alt="Milestone Stone: Early Learning (2-4 Years)" width="220" height="154" loading="lazy" />
                </div>
                <div className="milestone-body">
                  <div>
                    <span className="milestone-age-tag">2 – 4 Years</span>
                    <h3 className="milestone-title">Early Learning</h3>
                    <p className="milestone-desc">Sensory exploration, gentle routines, language building, and motor joy.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="early">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-100">
                <div className="milestone-stone-visual">
                  <img src="/milestone-foundational-skills.png" alt="Milestone Stone: Foundational Skills (4-6 Years)" width="226" height="156" loading="lazy" />
                </div>
                <div className="milestone-body">
                  <div>
                    <span className="milestone-age-tag">4 – 6 Years</span>
                    <h3 className="milestone-title">Foundational Skills</h3>
                    <p className="milestone-desc">Early phonics, number sense, fine motor mastery, and collaborative play.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="foundational">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-200">
                <div className="milestone-stone-visual">
                  <img src="/milestone-creative-explorers.png" alt="Milestone Stone: Creative Explorers (6-8 Years)" width="236" height="156" loading="lazy" />
                </div>
                <div className="milestone-body">
                  <div>
                    <span className="milestone-age-tag">6 – 8 Years</span>
                    <h3 className="milestone-title">Creative Explorers</h3>
                    <p className="milestone-desc">Project-based learning, visual arts, theater, storytelling, and problem solving.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="creative">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-300">
                <div className="milestone-stone-visual">
                  <img src="/milestone-stem-discoverers.png" alt="Milestone Stone: STEM Discoverers (8+ Years)" width="236" height="158" loading="lazy" />
                </div>
                <div className="milestone-body">
                  <div>
                    <span className="milestone-age-tag">8+ Years</span>
                    <h3 className="milestone-title">STEM Discoverers</h3>
                    <p className="milestone-desc">Hands-on science experiments, robotics, logic puzzles, and astronomy.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="stem">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-signpost-card reveal-fade-up delay-400">
                <div className="milestone-signpost-visual">
                  <img src="/milestone-signpost.png" alt="Wooden milestone signpost pointing to Confident Learners Ahead" width="148" height="195" loading="lazy" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider wave-from-white wave-to-cream" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 05: WHY LITTLE FLOWER ACADEMY
           ======================================================================== */}
      <section className="section-wrapper why-us-section" id="why-us">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>🌸</span> Why Little Flower Academy
            </div>
            <h2 className="section-title">A Nurturing Space to Grow</h2>
            <p className="section-subtitle">
              A place where little hearts blossom. Four core pillars designed to make every child feel cherished, encouraged, and inspired every single day.
            </p>
          </div>

          <div className="why-us-grid">
            <div className="why-feature-card reveal-fade-up">
              <div className="feature-icon-wrapper">
                <img src="/feature-icon-compass.png" alt="Compass icon for Child-Centric Learning" width="180" height="118" loading="lazy" />
              </div>
              <h3 className="feature-title">Child-Centric Learning</h3>
              <p className="feature-desc">
                Guided exploration at their own pace. Every child receives personalized attention, customized pacing, and warm encouragement according to their unique style.
              </p>
            </div>

            <div className="why-feature-card reveal-fade-up delay-100">
              <div className="feature-icon-wrapper">
                <img src="/feature-icon-shield.png" alt="Shield with heart icon for Safe and Caring Environment" width="200" height="130" loading="lazy" />
              </div>
              <h3 className="feature-title">Safe & Caring Environment</h3>
              <p className="feature-desc">
                A secure, friendly, and inclusive space. Certified safety protocols, emotionally intelligent educators, and a welcoming second-home atmosphere.
              </p>
            </div>

            <div className="why-feature-card reveal-fade-up delay-200">
              <div className="feature-icon-wrapper">
                <img src="/feature-icon-plant.png" alt="Growing plant in pot icon for Holistic Development" width="195" height="130" loading="lazy" />
              </div>
              <h3 className="feature-title">Holistic Development</h3>
              <p className="feature-desc">
                Mind, body, creativity, and social skills nurtured together in balanced harmony. Preparing well-rounded children for both academic and personal life.
              </p>
            </div>

            <div className="why-feature-card reveal-fade-up delay-300">
              <div className="feature-icon-wrapper">
                <img src="/feature-icon-mountain.png" alt="Summit flag icon for Experienced Educators" width="185" height="118" loading="lazy" />
              </div>
              <h3 className="feature-title">Experienced Educators</h3>
              <p className="feature-desc">
                Supportive mentors for every learning step. Our educators hold specialized certifications in early childhood development and empathetic guidance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider wave-from-cream wave-to-white" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 06: OUR ACTIVITIES — THE EXPLORATION LAB
           ======================================================================== */}
      <section className="section-wrapper activities-section" id="activities">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>🔭</span> Our Activities
            </div>
            <h2 className="section-title">The Exploration Lab</h2>
            <p className="section-subtitle">
              Hands-on activities that turn curiosity into real learning experiences. Learning happens everywhere — from messy paint studios to outdoor discovery trails.
            </p>
          </div>

          <div className="exploration-lab-banner reveal-scale-up">
            <div className="lab-banner-content">
              <h3>Little Explorers, Endless Discoveries</h3>
              <p>
                Equipped with observation telescopes, interactive nature journals, and building workshops, our Exploration Lab invites children to hypothesize, build, and celebrate the world around them.
              </p>
              <a href="#contact" className="btn btn-primary" style={{ width: 'fit-content' }}>
                View Activity Schedule →
              </a>
            </div>

            <div className="lab-tent-visual">
              <img
                src="/exploration-tent.png"
                alt="Cozy exploration tent with glowing lantern, colorful books, globe, telescope"
                width="450"
                height="170"
                loading="lazy"
              />
            </div>
          </div>

          <div className="activity-gallery-grid">
            <div className="activity-photo-card reveal-fade-up">
              <div className="activity-photo-wrapper">
                <img src="/activity-creative-arts.png" alt="Young girl smiling while painting sunshine and flowers on an easel" width="228" height="190" loading="lazy" />
                <span className="activity-badge">Art & Imagination</span>
              </div>
              <div className="activity-card-body">
                <div>
                  <h4>Creative Arts</h4>
                  <p>Watercolors, tactile clay shaping, and open-ended collage that let self-expression flow freely without fear of mistakes.</p>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>Daily 10:00 AM – 11:30 AM</span>
              </div>
            </div>

            <div className="activity-photo-card reveal-fade-up delay-100">
              <div className="activity-photo-wrapper">
                <img src="/activity-skill-building.png" alt="Young boy focused on stacking colorful wooden building blocks" width="222" height="190" loading="lazy" />
                <span className="activity-badge">Tactile & Logic</span>
              </div>
              <div className="activity-card-body">
                <div>
                  <h4>Skill Building</h4>
                  <p>Tactile wooden block architecture, balance puzzles, and spatial reasoning that build foundational problem-solving mastery.</p>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>Daily 1:00 PM – 2:30 PM</span>
              </div>
            </div>

            <div className="activity-photo-card reveal-fade-up delay-200">
              <div className="activity-photo-wrapper">
                <img src="/activity-outdoor-play.png" alt="Two young boys running and playing soccer together on a lush green lawn" width="242" height="190" loading="lazy" />
                <span className="activity-badge">Movement & Nature</span>
              </div>
              <div className="activity-card-body">
                <div>
                  <h4>Outdoor Play</h4>
                  <p>Meadow obstacle trails, team soccer, sensory garden walks, and fresh-air games that boost physical vigor and teamwork.</p>
                </div>
                <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)' }}>Twice Daily Sessions</span>
              </div>
            </div>

            {/* What We Nurture Checklist Card */}
            <div className="activity-checklist-box reveal-fade-up delay-300">
              <h4 className="checklist-title">
                <span>📋</span> What We Nurture
              </h4>
              <div className="checklist-items-list">
                <div className="checklist-item">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.8" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Creative Arts</span>
                </div>
                <div className="checklist-item">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.8" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Outdoor Play</span>
                </div>
                <div className="checklist-item">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.8" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Skill Building</span>
                </div>
                <div className="checklist-item">
                  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.8" fill="none">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>Group Learning</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider wave-from-white wave-to-mint" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 07: OUR APPROACH
           ======================================================================== */}
      <section className="section-wrapper approach-section" id="approach">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>🧭</span> Our Approach
            </div>
            <h2 className="section-title">More Than Learning. A Journey of Growing.</h2>
            <p className="section-subtitle">
              A winding illustrated pathway that guides every child through four continuous stages of intellectual and personal confidence.
            </p>
          </div>

          <div className="approach-steps-grid">
            <div className="approach-step-card reveal-fade-up">
              <div className="step-num-badge">01</div>
              <h3 className="step-title">Discover</h3>
              <p className="step-desc">
                Children explore new ideas freely. Guided by wonder and spontaneous questioning, they discover that learning is an exciting journey of endless curiosity.
              </p>
            </div>

            <div className="approach-step-card reveal-fade-up delay-100">
              <div className="step-num-badge">02</div>
              <h3 className="step-title">Experience</h3>
              <p className="step-desc">
                Children learn through tactile activities and real sensory experiences. They touch, test, experiment, and collaborate in supportive small group circles.
              </p>
            </div>

            <div className="approach-step-card reveal-fade-up delay-200">
              <div className="step-num-badge">03</div>
              <h3 className="step-title">Create</h3>
              <p className="step-desc">
                Children experiment and express themselves through creative projects, stories, block architecture, and art without rigid constraints.
              </p>
            </div>

            <div className="approach-step-card reveal-fade-up delay-300">
              <div className="step-num-badge">04</div>
              <h3 className="step-title">Grow</h3>
              <p className="step-desc">
                Children build confidence, communication habits, and social empathy, blossoming into resilient thinkers who love school and welcome challenges.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Wave Divider */}
      <div className="wave-divider wave-from-mint wave-to-white" aria-hidden="true">
        <div className="wave-track">
          <div className="wave-layer wave-back">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,55 C 240,25 560,90 840,40 C 1060,0 1260,80 1440,55 C 1680,25 2000,90 2280,40 C 2500,0 2700,80 2880,55 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-mid">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,42 C 200,85 450,10 700,60 C 950,105 1200,15 1440,42 C 1640,85 1890,10 2140,60 C 2390,105 2640,15 2880,42 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
          <div className="wave-layer wave-front">
            <svg viewBox="0 0 2880 120" preserveAspectRatio="none">
              <path d="M 0,30 C 280,80 520,5 780,50 C 1040,95 1240,15 1440,30 C 1720,80 1960,5 2220,50 C 2480,95 2680,15 2880,30 L 2880,120 L 0,120 Z"></path>
            </svg>
          </div>
        </div>
      </div>

      {/* ========================================================================
           SECTION 08: TESTIMONIALS / PARENT VOICES
           ======================================================================== */}
      <section className="section-wrapper testimonials-section" id="testimonials">
        <div className="container">
          <div className="section-header reveal-fade-up">
            <div className="section-eyebrow">
              <span>💬</span> Parent Voices
            </div>
            <h2 className="section-title">From Our Learning Family</h2>
            <p className="section-subtitle">
              Little smiles, happy parents. Hear genuine feedback from families whose children bloom in our caring environment.
            </p>
          </div>

          <div className="carousel-outer-wrapper reveal-fade-up">
            <div className="carousel-viewport">
              <div className="carousel-track" id="testimonialTrack">
                <div className="testimonial-slide">
                  <div className="quote-icon-badge">“</div>
                  <p className="testimonial-quote-text">
                    Little Flower Academy has been a wonderful experience for our child. The teachers are caring, and the learning approach is so much fun! He wakes up every morning excited to go to school.
                  </p>
                  <div className="testimonial-author-row">
                    <div className="author-info-group">
                      <div className="author-avatar">
                        <img src="/avatar-priya.png" alt="Priya Raman, Parent at Little Flower Academy" width="50" height="50" />
                      </div>
                      <div className="author-meta">
                        <h5>Priya Raman</h5>
                        <p>Parent of 5-year-old (Foundational Skills)</p>
                      </div>
                    </div>
                    <div className="star-rating" aria-label="5 out of 5 stars">★★★★★</div>
                  </div>
                </div>

                <div className="testimonial-slide">
                  <div className="quote-icon-badge">“</div>
                  <p className="testimonial-quote-text">
                    The balance between gentle care and stimulating exploration is unmatched. Our toddler was initially shy, but within weeks blossomed into a confident, chatty explorer. The educators treat every child like family.
                  </p>
                  <div className="testimonial-author-row">
                    <div className="author-info-group">
                      <div className="author-avatar" style={{ background: '#FFE6B8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                        👨‍👩‍👧
                      </div>
                      <div className="author-meta">
                        <h5>David & Sarah Vance</h5>
                        <p>Parents of 3-year-old (Early Learning)</p>
                      </div>
                    </div>
                    <div className="star-rating" aria-label="5 out of 5 stars">★★★★★</div>
                  </div>
                </div>

                <div className="testimonial-slide">
                  <div className="quote-icon-badge">“</div>
                  <p className="testimonial-quote-text">
                    The STEM Discoverers and Creative Arts programs have ignited our daughter's fascination with science and astronomy. She comes home eager to share what she investigated with the telescope!
                  </p>
                  <div className="testimonial-author-row">
                    <div className="author-info-group">
                      <div className="author-avatar" style={{ background: '#E2F0D9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem' }}>
                        🌟
                      </div>
                      <div className="author-meta">
                        <h5>Anita & Marcus</h5>
                        <p>Parents of 8-year-old (STEM Discoverers)</p>
                      </div>
                    </div>
                    <div className="star-rating" aria-label="5 out of 5 stars">★★★★★</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="carousel-controls">
              <button className="carousel-nav-btn" id="prevTestimonial" aria-label="Previous Testimonial">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                  <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
              </button>

              <div className="carousel-dots" id="carouselDots" role="tablist">
                <button className="carousel-dot active" data-slide="0" role="tab" aria-selected="true" aria-label="Testimonial 1"></button>
                <button className="carousel-dot" data-slide="1" role="tab" aria-selected="false" aria-label="Testimonial 2"></button>
                <button className="carousel-dot" data-slide="2" role="tab" aria-selected="false" aria-label="Testimonial 3"></button>
              </div>

              <button className="carousel-nav-btn" id="nextTestimonial" aria-label="Next Testimonial">
                <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none">
                  <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================
           SECTION 09: STORYBOOK CTA WITH BALLOON & HILL SCHOOL
           ======================================================================== */}
      <section className="section-wrapper cta-section" id="enroll">
        <div className="container">
          <div className="cta-storybook-card reveal-fade-up">
            <h2 className="cta-title">Ready to Begin the Journey?</h2>
            <p className="cta-subtitle">
              Join Little Flower Academy and give your child a joyful start to a lifelong love of learning. Every big dream begins with a little step.
            </p>

            <div className="cta-buttons-row">
              <button className="btn btn-primary open-enroll-modal">
                Enroll Now
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.2" fill="none">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </button>

              <button className="btn btn-secondary open-story-modal">
                Schedule a Campus Tour
              </button>
            </div>
          </div>
        </div>

        <div className="cta-landscape-stage">
          <div className="cta-balloon-element animate-balloon" id="ctaBalloon" role="button" tabIndex="0" aria-label="Interactive hot-air balloon. Click to float!" title="Click to float! 🎈">
            <img
              src="/hot-air-balloon.png"
              alt="Two cheerful children waving from the wicker basket of a colorful hot-air balloon"
              width="340"
              height="276"
              loading="lazy"
            />
          </div>

          <div className="cta-school-element">
            <img
              src="/school-hill.png"
              alt="Cozy sunlit storybook schoolhouse atop rolling lush green hills with stone path and bright flowers"
              width="1440"
              height="360"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ========================================================================
           SECTION 10: SITE FOOTER
           ======================================================================== */}
      <footer className="site-footer" id="contact">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-brand-col">
              <div className="brand-logo" style={{ marginBottom: '16px' }}>
                <div className="logo-symbol">
                  <svg viewBox="0 0 32 32" fill="none" width="26" height="26">
                    <path d="M4 23C7.5 21.5 12 21.5 16 23.5C20 21.5 24.5 21.5 28 23V9C24.5 7.5 20 7.5 16 9.5C12 7.5 7.5 7.5 4 9V23Z" fill="#FFF9EE" stroke="#48215F" strokeWidth="1.8" />
                    <circle cx="16" cy="7" r="2.2" fill="#FFC94A" />
                  </svg>
                </div>
                <div className="brand-text">
                  <span className="brand-title" style={{ color: '#FFFFFF' }}>Little Flower</span>
                  <span className="brand-subtitle" style={{ color: 'var(--color-secondary)' }}>Academy</span>
                </div>
              </div>

              <p>
                Planting Little Dreams, Growing Bright Futures. A joyful, child-centric early academy inspiring wonder, confidence, and foundational mastery.
              </p>

              <div className="footer-social-links">
                <a href="#hero" className="social-icon-btn" aria-label="Facebook">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                  </svg>
                </a>
                <a href="#hero" className="social-icon-btn" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
                <a href="#hero" className="social-icon-btn" aria-label="YouTube">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" fill="#241733"></polygon>
                  </svg>
                </a>
              </div>
            </div>

            <div>
              <h4 className="footer-col-title">Explore</h4>
              <ul className="footer-links-list">
                <li><a href="#hero">Home</a></li>
                <li><a href="#philosophy">Our Philosophy</a></li>
                <li><a href="#programs">Learning Journey</a></li>
                <li><a href="#why-us">Why Little Flower</a></li>
                <li><a href="#activities">Exploration Lab</a></li>
                <li><a href="#testimonials">Parent Reviews</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Our Programs</h4>
              <ul className="footer-links-list">
                <li><a href="#programs" className="milestone-explore-btn" data-program="early">Early Learning (2–4 Yrs)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="foundational">Foundational Skills (4–6 Yrs)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="creative">Creative Explorers (6–8 Yrs)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="stem">STEM Discoverers (8+ Yrs)</a></li>
                <li><a href="#activities">Weekend Nature Trails</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Contact & Visit</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>124 Meadow Blossom Way, Sunnyvale, CA 94086</span>
                </li>
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span>+91 94437 29517 / (555) 349-2810</span>
                </li>
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  <span>hello@littlefloweracademy.edu</span>
                </li>
              </ul>

              <div className="footer-newsletter-box">
                <span style={{ fontSize: '0.85rem', color: '#B5AAC7', fontWeight: 600 }}>Join Our Parent Newsletter</span>
                <form className="newsletter-form" id="newsletterForm">
                  <input type="email" className="newsletter-input" placeholder="Enter your email" required aria-label="Email Address" />
                  <button type="submit" className="newsletter-btn">Join</button>
                </form>
              </div>
            </div>
          </div>

          <div className="footer-bottom-bar">
            <span>© {new Date().getFullYear()} Little Flower Academy. All Rights Reserved.</span>
            <span>Planting Little Dreams, Growing Bright Futures.</span>
          </div>
        </div>
      </footer>

      {/* ========================================================================
           MODALS (Enrollment, Program Details, Story)
           ======================================================================== */}
      {/* Modal 1: Enrollment / Parent Enquiry Modal */}
      <div className="modal-overlay" id="enrollModal" role="dialog" aria-modal="true" aria-labelledby="enrollModalTitle">
        <div className="modal-dialog">
          <button className="modal-close-btn" aria-label="Close Modal">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div className="modal-header">
            <h3 id="enrollModalTitle">Begin Your Child's Journey</h3>
            <p>Complete this quick form to schedule a private tour and receive our admissions packet.</p>
          </div>

          <form className="enquiry-form" id="enquiryForm">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="parentName">Parent / Guardian Name *</label>
                <input type="text" id="parentName" className="form-control" placeholder="e.g. Sarah Jenkins" required />
              </div>
              <div className="form-group">
                <label htmlFor="parentEmail">Email Address *</label>
                <input type="email" id="parentEmail" className="form-control" placeholder="e.g. sarah@example.com" required />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="parentPhone">Phone Number *</label>
                <input type="tel" id="parentPhone" className="form-control" placeholder="e.g. +91 94437 29517" required />
              </div>
              <div className="form-group">
                <label htmlFor="childAge">Child's Age / Grade</label>
                <input type="text" id="childAge" className="form-control" placeholder="e.g. 4 Years Old" />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="enquiryProgram">Interested Program *</label>
              <select id="enquiryProgram" className="form-control" required>
                <option value="">Select a Program</option>
                <option value="early">Early Learning (2 – 4 Years)</option>
                <option value="foundational">Foundational Skills (4 – 6 Years)</option>
                <option value="creative">Creative Explorers (6 – 8 Years)</option>
                <option value="stem">STEM Discoverers (8+ Years)</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="enquiryMessage">Questions or Special Notes</label>
              <textarea id="enquiryMessage" className="form-control" placeholder="Tell us about your child's favorite activities or questions..."></textarea>
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
              Submit Application Enquiry →
            </button>
          </form>
        </div>
      </div>

      {/* Modal 2: Program Curriculum Modal */}
      <div className="modal-overlay" id="programModal" role="dialog" aria-modal="true" aria-labelledby="programModalTitle">
        <div className="modal-dialog">
          <button className="modal-close-btn" aria-label="Close Modal">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div className="modal-header">
            <span className="milestone-age-tag" id="programModalAge">Age Group</span>
            <h3 id="programModalTitle">Program Title</h3>
            <p id="programModalTagline" style={{ fontWeight: 600, color: 'var(--color-primary)' }}></p>
          </div>

          <div style={{ margin: '20px 0', textAlign: 'left' }}>
            <h4 style={{ fontFamily: 'var(--font-heading)', color: 'var(--color-primary)', marginBottom: '10px' }}>Curriculum Highlights</h4>
            <ul id="programModalHighlights" style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.95rem', color: 'var(--color-text-muted)' }}>
            </ul>
          </div>

          <div style={{ background: 'var(--color-warm-cream)', borderRadius: 'var(--radius-sm)', padding: '14px 18px', marginBottom: '24px', textAlign: 'left' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--color-primary)', display: 'block', marginBottom: '4px' }}>Schedule & Hours:</span>
            <p id="programModalSchedule" style={{ fontSize: '0.92rem', color: 'var(--color-text-muted)' }}></p>
          </div>

          <button className="btn btn-primary" id="programModalEnrollBtn" style={{ width: '100%' }}>
            Enroll in This Program →
          </button>
        </div>
      </div>

      {/* Modal 3: Our Story / Campus Tour Modal */}
      <div className="modal-overlay" id="storyModal" role="dialog" aria-modal="true" aria-labelledby="storyModalTitle">
        <div className="modal-dialog">
          <button className="modal-close-btn" aria-label="Close Modal">
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>

          <div className="modal-header">
            <h3 id="storyModalTitle">The Little Flower Story</h3>
            <p>"Don't just design a school. Design a little world where learning comes alive."</p>
          </div>

          <div style={{ margin: '20px 0', textAlign: 'left', lineHeight: 1.8, color: 'var(--color-text-muted)', fontSize: '0.95rem' }}>
            <p style={{ marginBottom: '14px' }}>
              Founded in 2018 with a vision to replace rigid rote memorization with joyful experiential discovery, <strong>Little Flower Academy</strong> has grown into an acclaimed sanctuary for early childhood development.
            </p>
            <p style={{ marginBottom: '14px' }}>
              Our campus blends natural materials, child-sized botanical gardens, messy paint studios, and observation telescopes so children can touch, construct, hypothesize, and celebrate their daily discoveries.
            </p>
            <p>
              We maintain intimate educator ratios so every child's individual voice, curiosity, and pace are treasured every single day.
            </p>
          </div>

          <button className="btn btn-primary open-enroll-modal" style={{ width: '100%' }}>
            Schedule a Private Tour →
          </button>
        </div>
      </div>
    </div>
  );
}
