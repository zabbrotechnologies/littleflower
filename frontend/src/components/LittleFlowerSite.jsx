import { useEffect, useState } from 'react';
import Hero from './Hero';
import logoImg from '../assets/logo.png';

const REVIEW_IMAGES = [
  {
    src: '/reviews/review-1.jpg',
    alt: 'WhatsApp review from Subhavarun on 10-day Phonics Workshop',
  },
  {
    src: '/reviews/review-2.jpg',
    alt: 'WhatsApp reviews from Kanmani and Lf Vishnu Mam on 10-day Phonics Workshop',
  },
  {
    src: '/reviews/review-3.jpg',
    alt: 'WhatsApp review from Gregory Joshua on 10-day Phonics Training Programme',
  },
];

export default function LittleFlowerSite({ onOpenAdmin }) {
  const [activeReview, setActiveReview] = useState(null);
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
      foundation: {
        badge: 'Pillar 01',
        title: 'Strong Phonics Foundation',
        icon: '🔤',
        text: 'Building strong letter-sound knowledge and early reading skills.',
      },
      'step-by-step': {
        badge: 'Pillar 02',
        title: 'Step-by-Step Learning',
        icon: '🪜',
        text: 'Moving from basic sounds to fluent reading through structured lessons.',
      },
      confident: {
        badge: 'Pillar 03',
        title: 'Confident Reading',
        icon: '📖',
        text: 'Helping children read words, sentences, and stories independently.',
      },
      personalised: {
        badge: 'Pillar 04',
        title: 'Personalised Attention',
        icon: '🌟',
        text: "Supporting every child's individual learning pace and needs.",
      },
      educators: {
        badge: 'Pillar 05',
        title: 'Experienced Educators',
        icon: '👩‍🏫',
        text: 'Learning with trained and supportive phonics educators.',
      },
      support: {
        badge: 'Pillar 06',
        title: 'Teacher & Parent Support',
        icon: '🤝',
        text: 'Empowering parents and teachers with effective phonics teaching strategies.',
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
      'phonics-kg-2': {
        title: 'Phonics Class',
        age: 'KG to Grade 2',
        tagline: 'Building a strong foundation in letter sounds, blending, reading and spelling skills.',
        highlights: [
          'Letter sounds, phonemic awareness, and sound-to-print mastery',
          'Step-by-step blending and decoding for early readers',
          'Foundational reading fluency and spelling skills',
          'Personalised attention in small, supportive batches',
        ],
        schedule: 'Weekday & Weekend Batches Available',
      },
      'phonics-3-5': {
        title: 'Phonics Class for Kids',
        age: 'Grade 3 to 5',
        tagline: 'Strengthening phonics knowledge, reading fluency and spelling skills.',
        highlights: [
          'Advanced phonics patterns and multisyllabic word decoding',
          'Reading fluency, expression, and comprehension practice',
          'Spelling rules and vocabulary building',
          'Guided reading of sentences and stories independently',
        ],
        schedule: 'After-School & Weekend Batches Available',
      },
      'phonics-6-9': {
        title: 'Phonics Class',
        age: 'Grade 6 to 9',
        tagline: 'Developing strong reading, spelling, vocabulary and comprehension skills for higher grades.',
        highlights: [
          'Complex word attack, roots, prefixes, and suffixes',
          'Academic vocabulary expansion and spelling accuracy',
          'Deep reading comprehension and analytical reading',
          'Confident independent reading for higher-grade success',
        ],
        schedule: 'After-School & Weekend Mastery Sessions',
      },
      'workshop-teachers-parents': {
        title: 'Workshop for Teachers and Parents',
        age: 'Teachers & Parents',
        tagline: 'Practical phonics training with effective strategies, lesson ideas and teaching practice.',
        highlights: [
          'Structured phonics methodology and sound-to-print approach',
          'Hands-on lesson ideas, activities, and classroom games',
          'Effective strategies to support readers at home or school',
          'Guided teaching practice and educator mentorship',
        ],
        schedule: 'Weekend & Customised Workshop Batches',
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
           SECTION 01: SITE HEADER & NAVIGATION BAR
           ======================================================================== */}
      <header className="site-header" id="siteHeader">
        <div className="nav-container">
          {/* Brand Logo */}
          <a href="#home" className="brand-logo" aria-label="Little Flower Academy Home">
            <img
              src={logoImg}
              alt="Little Flowers Academy"
              className="brand-logo-img"
            />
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
              <img
                src={logoImg}
                alt="Little Flowers Academy"
                className="brand-logo-img"
              />
            </div>
            <button className="drawer-close" id="drawerClose" aria-label="Close Navigation Menu">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.2" fill="none">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          <nav className="drawer-nav">
            <a href="#home" className="nav-link">Home</a>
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
           SECTION 02: HERO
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
                <button className="value-pill-btn active" data-topic="foundation" data-value="foundation" role="tab" aria-selected="true" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🔤</div>
                  <div className="value-btn-text">
                    <h4>1. Strong Phonics Foundation</h4>
                    <p>Building strong letter-sound knowledge and early reading skills.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="step-by-step" data-value="step-by-step" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🪜</div>
                  <div className="value-btn-text">
                    <h4>2. Step-by-Step Learning</h4>
                    <p>Moving from basic sounds to fluent reading through structured lessons.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="confident" data-value="confident" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">📖</div>
                  <div className="value-btn-text">
                    <h4>3. Confident Reading</h4>
                    <p>Helping children read words, sentences, and stories independently.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="personalised" data-value="personalised" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🌟</div>
                  <div className="value-btn-text">
                    <h4>4. Personalised Attention</h4>
                    <p>Supporting every child&apos;s individual learning pace and needs.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="educators" data-value="educators" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">👩‍🏫</div>
                  <div className="value-btn-text">
                    <h4>5. Experienced Educators</h4>
                    <p>Learning with trained and supportive phonics educators.</p>
                  </div>
                  <div className="value-btn-indicator" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2.5" fill="none">
                      <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                  </div>
                </button>

                <button className="value-pill-btn" data-topic="support" data-value="support" role="tab" aria-selected="false" aria-controls="treeActiveCard">
                  <div className="value-btn-icon" aria-hidden="true">🤝</div>
                  <div className="value-btn-text">
                    <h4>6. Teacher &amp; Parent Support</h4>
                    <p>Empowering parents and teachers with effective phonics teaching strategies.</p>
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

                <button className="tree-tag tag-learning active" data-topic="foundation" aria-label="1. Strong Phonics Foundation">
                  <img src="/tag-1.png" alt="Strong Phonics Foundation" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '38% 10% 12%', background: '#F6D7A7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, color: '#3B1E08', lineHeight: 1.15, padding: '2px 4px', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }}>
                    1. Strong Phonics Foundation
                  </span>
                </button>

                <button className="tree-tag tag-creativity" data-topic="step-by-step" aria-label="2. Step-by-Step Learning">
                  <img src="/tag-2.png" alt="Step-by-Step Learning" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '38% 10% 12%', background: '#F6D7A7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, color: '#3B1E08', lineHeight: 1.15, padding: '2px 4px', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }}>
                    2. Step-by-Step Learning
                  </span>
                </button>

                <button className="tree-tag tag-growth" data-topic="confident" aria-label="3. Confident Reading">
                  <img src="/tag-4.png" alt="Confident Reading" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '38% 10% 12%', background: '#F6D7A7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, color: '#3B1E08', lineHeight: 1.15, padding: '2px 4px', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }}>
                    3. Confident Reading
                  </span>
                </button>

                <button className="tree-tag tag-friendship" data-topic="personalised" aria-label="4. Personalised Attention">
                  <img src="/tag-5.png" alt="Personalised Attention" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '38% 10% 12%', background: '#F6D7A7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, color: '#3B1E08', lineHeight: 1.15, padding: '2px 4px', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }}>
                    4. Personalised Attention
                  </span>
                </button>

                <button className="tree-tag tag-values" data-topic="educators" aria-label="5. Experienced Educators">
                  <img src="/tag-3.png" alt="Experienced Educators" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '38% 10% 12%', background: '#F6D7A7', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.62rem', fontWeight: 800, color: '#3B1E08', lineHeight: 1.15, padding: '2px 4px', textAlign: 'center', boxShadow: 'inset 0 1px 2px rgba(0,0,0,0.1)' }}>
                    5. Experienced Educators
                  </span>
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
            <h2 className="section-title">Our Learning Programs</h2>
            <p className="section-subtitle">
              Explore our specialized programs for children, parents, and teachers.
            </p>
          </div>

          <div className="journey-path-container">
            <div className="journey-stones-row">
              <div className="milestone-card reveal-fade-up">
                <div className="milestone-stone-visual">
                  <img src="/milestone-early-learning.png" alt="Phonics Class for Kids (KG to Grade 2)" width="220" height="154" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '34% 18% 20%', background: 'radial-gradient(ellipse at center, #F5E1C0 55%, rgba(245,225,192,0) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 800, color: '#3B1E66', padding: '4px 6px', textAlign: 'center', textShadow: '0 1px 0 rgba(255,255,255,0.65)' }}>
                    KG to Grade 2
                  </span>
                </div>
                <div className="milestone-body">
                  <div>
                    <h3 className="milestone-title">Phonics Class for Kids</h3>
                    <span className="milestone-age-tag" style={{ background: '#FFD93D', color: '#3B1E66', fontWeight: 700, borderRadius: '999px', padding: '4px 14px', display: 'inline-block', marginBottom: '10px' }}>KG to Grade 2</span>
                    <p className="milestone-desc">Building a strong foundation in letter sounds, blending, reading and spelling skills.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="phonics-kg-2">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-100">
                <div className="milestone-stone-visual">
                  <img src="/milestone-foundational-skills.png" alt="Phonics Class for Kids (Grade 3 to 5)" width="226" height="156" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '34% 18% 20%', background: 'radial-gradient(ellipse at center, #F5E1C0 55%, rgba(245,225,192,0) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 800, color: '#3B1E66', padding: '4px 6px', textAlign: 'center', textShadow: '0 1px 0 rgba(255,255,255,0.65)' }}>
                    Grade 3 to 5
                  </span>
                </div>
                <div className="milestone-body">
                  <div>
                    <h3 className="milestone-title">Phonics Class for Kids</h3>
                    <span className="milestone-age-tag" style={{ background: '#FFD93D', color: '#3B1E66', fontWeight: 700, borderRadius: '999px', padding: '4px 14px', display: 'inline-block', marginBottom: '10px' }}>Grade 3 to 5</span>
                    <p className="milestone-desc">Strengthening phonics knowledge, reading fluency and spelling skills.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="phonics-3-5">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-200">
                <div className="milestone-stone-visual">
                  <img src="/milestone-creative-explorers.png" alt="Reading Mastery (Grade 6 to 9)" width="236" height="156" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '34% 18% 20%', background: 'radial-gradient(ellipse at center, #F5E1C0 55%, rgba(245,225,192,0) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.78rem', fontWeight: 800, color: '#3B1E66', padding: '4px 6px', textAlign: 'center', textShadow: '0 1px 0 rgba(255,255,255,0.65)' }}>
                    Grade 6 to 9
                  </span>
                </div>
                <div className="milestone-body">
                  <div>
                    <h3 className="milestone-title">Reading Mastery</h3>
                    <span className="milestone-age-tag" style={{ background: '#FFD93D', color: '#3B1E66', fontWeight: 700, borderRadius: '999px', padding: '4px 14px', display: 'inline-block', marginBottom: '10px' }}>Grade 6 to 9</span>
                    <p className="milestone-desc">Developing strong reading, spelling, vocabulary and comprehension skills for higher grades.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="phonics-6-9">
                    Explore More →
                  </button>
                </div>
              </div>

              <div className="milestone-card reveal-fade-up delay-300">
                <div className="milestone-stone-visual">
                  <img src="/milestone-stem-discoverers.png" alt="Workshop for Teachers and Parents" width="236" height="158" loading="lazy" />
                  <span style={{ position: 'absolute', inset: '34% 18% 20%', background: 'radial-gradient(ellipse at center, #F5E1C0 55%, rgba(245,225,192,0) 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.74rem', fontWeight: 800, color: '#3B1E66', padding: '4px 6px', textAlign: 'center', textShadow: '0 1px 0 rgba(255,255,255,0.65)' }}>
                    Parents &amp; Teachers
                  </span>
                </div>
                <div className="milestone-body">
                  <div>
                    <h3 className="milestone-title">Workshop for Teachers and Parents</h3>
                    <p className="milestone-desc">Practical phonics training with effective strategies, lesson ideas and teaching practice.</p>
                  </div>
                  <button className="milestone-explore-btn" data-program="workshop-teachers-parents">
                    Explore More →
                  </button>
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

          <div className="reviews-marquee-wrapper reveal-fade-up">
            <div className="reviews-marquee-track">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  className="reviews-marquee-group"
                  aria-hidden={copyIdx === 1}
                >
                  {REVIEW_IMAGES.map((review, index) => (
                    <button
                      key={`${copyIdx}-${review.src}`}
                      type="button"
                      className="review-image-card review-marquee-card"
                      onClick={() => setActiveReview(review)}
                      tabIndex={copyIdx === 1 ? -1 : 0}
                      aria-label={`View review ${index + 1} full size`}
                    >
                      <img
                        src={review.src}
                        alt={copyIdx === 0 ? review.alt : ''}
                        loading="lazy"
                        className="review-screenshot-img"
                      />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeReview && (
        <div
          className="review-lightbox-overlay"
          onClick={() => setActiveReview(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Review screenshot preview"
        >
          <div className="review-lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="review-lightbox-close"
              onClick={() => setActiveReview(null)}
              aria-label="Close review preview"
            >
              ×
            </button>
            <img src={activeReview.src} alt={activeReview.alt} className="review-lightbox-img" />
          </div>
        </div>
      )}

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
                <img
                  src={logoImg}
                  alt="Little Flowers Academy"
                  className="brand-logo-img brand-logo-img-footer"
                />
              </div>

              <p>
                Planting Little Dreams, Growing Bright Futures. A joyful, child-centric early academy inspiring wonder, confidence, and foundational mastery.
              </p>

              <div className="footer-leadership" style={{ marginTop: '14px', marginBottom: '16px', fontSize: '0.88rem', color: '#D6CCE6', lineHeight: 1.6 }}>
                <div><strong style={{ color: '#FFFFFF' }}>Gowri Hari</strong> — Founder &amp; Academic Director</div>
                <div><strong style={{ color: '#FFFFFF' }}>Hari Jawahar</strong> — Managing Director</div>
              </div>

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
                <li><a href="#programs" className="milestone-explore-btn" data-program="phonics-kg-2">Phonics Class (KG to Grade 2)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="phonics-3-5">Phonics Class for Kids (Grade 3 to 5)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="phonics-6-9">Phonics Class (Grade 6 to 9)</a></li>
                <li><a href="#programs" className="milestone-explore-btn" data-program="workshop-teachers-parents">Workshop for Teachers and Parents</a></li>
              </ul>
            </div>

            <div>
              <h4 className="footer-col-title">Contact &amp; Visit</h4>
              <ul className="footer-contact-list">
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                  <span>American Church Street, Pattiveeranpatti, Dindigul - 624211</span>
                </li>
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                  <span>+91 94896 92431 / +91 93635 45334</span>
                </li>
                <li className="footer-contact-item">
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                  <span>littleflowersacademy24@gmail.com</span>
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
