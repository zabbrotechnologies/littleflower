/**
 * Little Flower Academy — Main Application Script
 * Navigation, Modal Management, Form Submissions, and Global Handlers
 */

document.addEventListener('DOMContentLoaded', () => {
  initStickyHeader();
  initMobileDrawer();
  initSmoothScroll();
  initActiveNavSpy();
  initGlobalModals();
  initForms();
});

/**
 * 01. Sticky Header on Scroll
 */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  function checkScroll() {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll();
}

/**
 * 02. Mobile Navigation Drawer
 */
function initMobileDrawer() {
  const toggleBtn = document.getElementById('mobileToggle');
  const drawer = document.getElementById('mobileDrawer');
  const backdrop = document.getElementById('drawerBackdrop');
  const closeBtn = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-nav .nav-link');

  if (!toggleBtn || !drawer || !backdrop) return;

  function openDrawer() {
    drawer.classList.add('open');
    backdrop.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    drawer.classList.remove('open');
    backdrop.classList.remove('open');
    document.body.style.overflow = '';
  }

  toggleBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  backdrop.addEventListener('click', closeDrawer);

  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });
}

/**
 * 03. Smooth Scroll to Sections
 */
function initSmoothScroll() {
  const scrollLinks = document.querySelectorAll('a[href^="#"]:not([href="#"])');

  scrollLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        e.preventDefault();
        const headerOffset = 90;
        const elementPosition = targetSection.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
}

/**
 * 04. Active Section Highlighting in Navbar
 */
function initActiveNavSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link');

  if (!sections.length || !navLinks.length) return;

  const observerOptions = {
    root: null,
    rootMargin: '-20% 0px -60% 0px',
    threshold: 0
  };

  const spyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          } else {
            link.classList.remove('active');
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => spyObserver.observe(section));
}

/**
 * 05. Global Modal Management
 */
function initGlobalModals() {
  const enrollModal = document.getElementById('enrollModal');
  const storyModal = document.getElementById('storyModal');
  const programModal = document.getElementById('programModal');

  const openEnrollBtns = document.querySelectorAll('.open-enroll-modal');
  const openStoryBtns = document.querySelectorAll('.open-story-modal');
  const modalOverlays = document.querySelectorAll('.modal-overlay');
  const closeBtns = document.querySelectorAll('.modal-close-btn');

  function openModal(modal) {
    if (!modal) return;
    // Dismiss any other active modal first so popups never hide or stack behind each other
    modalOverlays.forEach(m => {
      if (m !== modal) {
        m.classList.remove('active');
      }
    });
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    if (!modal) return;
    modal.classList.remove('active');
    // Check if any other modal is still active
    const activeModals = document.querySelectorAll('.modal-overlay.active');
    if (!activeModals.length) {
      document.body.style.overflow = '';
    }
  }

  openEnrollBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const parentModal = btn.closest('.modal-overlay');
      if (parentModal && parentModal !== enrollModal) {
        closeModal(parentModal);
      }
      openModal(enrollModal);
    });
  });

  openStoryBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal(storyModal);
    });
  });

  closeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const parentModal = btn.closest('.modal-overlay');
      closeModal(parentModal);
    });
  });

  modalOverlays.forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modalOverlays.forEach(overlay => closeModal(overlay));
    }
  });
}

/**
 * 06. Form Submissions (Enrollment & Newsletter)
 */
function initForms() {
  // Enrollment Form
  const enquiryForm = document.getElementById('enquiryForm');
  const formStatus = document.getElementById('formStatusMsg');

  if (enquiryForm) {
    enquiryForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = enquiryForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Submitting Application...';
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        enquiryForm.reset();

        if (formStatus) {
          formStatus.className = 'form-status-msg success';
          formStatus.innerHTML = `<strong>✨ Thank you for choosing Little Flower Academy!</strong><br>We have received your enquiry. Our Admissions Director will reach out to you within 24 hours to schedule your welcome visit.`;
          formStatus.style.display = 'block';

          setTimeout(() => {
            formStatus.style.display = 'none';
            const enrollModal = document.getElementById('enrollModal');
            if (enrollModal) enrollModal.classList.remove('active');
            document.body.style.overflow = '';
          }, 4500);
        }
      }, 900);
    });
  }

  // Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const btn = newsletterForm.querySelector('button');
      if (input && input.value) {
        const origText = btn.textContent;
        btn.textContent = 'Subscribed! 🌸';
        input.value = '';
        setTimeout(() => {
          btn.textContent = origText;
        }, 3000);
      }
    });
  }
}

