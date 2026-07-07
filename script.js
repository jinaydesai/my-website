/* =====================================================
   PORTFOLIO SCRIPT
   Vanilla JS only — no external libraries
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ---------------------------------------------------
     1. LOADING SCREEN
  --------------------------------------------------- */
  const loadingScreen = document.getElementById('loading-screen');

  window.addEventListener('load', () => {
    setTimeout(() => {
      loadingScreen.classList.add('loaded');
    }, 600);
  });

  /* ---------------------------------------------------
     2. NAVBAR: background on scroll + active link highlight
  --------------------------------------------------- */
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleNavbarScroll() {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  function handleActiveLink() {
    let currentSection = '';
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPos >= top && scrollPos < top + height) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.dataset.section === currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', () => {
    handleNavbarScroll();
    handleActiveLink();
    toggleBackToTop();
  });

  handleNavbarScroll();
  handleActiveLink();

  /* ---------------------------------------------------
     3. MOBILE HAMBURGER MENU
  --------------------------------------------------- */
  const hamburger = document.getElementById('hamburger');
  const navLinksList = document.getElementById('nav-links');

  hamburger.addEventListener('click', () => {
    const isActive = navLinksList.classList.toggle('active');
    hamburger.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isActive ? 'true' : 'false');
  });

  // Close mobile menu when a link is clicked
  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinksList.classList.remove('active');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  /* ---------------------------------------------------
     4. TYPING ANIMATION (Hero)
  --------------------------------------------------- */
  const typingTextEl = document.getElementById('typing-text');
  const rolesToType = ['Web Developer', 'UI/UX Designer', 'JavaScript Developer', 'Freelancer'];
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function typeLoop() {
    const currentRole = rolesToType[roleIndex];
    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && charIndex <= currentRole.length) {
      typingTextEl.textContent = currentRole.substring(0, charIndex);
      charIndex++;
    } else if (isDeleting && charIndex >= 0) {
      typingTextEl.textContent = currentRole.substring(0, charIndex);
      charIndex--;
    }

    if (!isDeleting && charIndex === currentRole.length + 1) {
      isDeleting = true;
      typingSpeed = 1400; // pause at full word
    } else if (isDeleting && charIndex === -1) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % rolesToType.length;
      charIndex = 0;
      typingSpeed = 300;
    }

    setTimeout(typeLoop, typingSpeed);
  }

  typeLoop();

  /* ---------------------------------------------------
     5. SCROLL REVEAL ANIMATIONS (IntersectionObserver)
  --------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal');

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }
  );

  revealEls.forEach((el, i) => {
    el.style.setProperty('--stagger', i % 6);
    revealObserver.observe(el);
  });

  /* ---------------------------------------------------
     6. ANIMATED COUNTERS (About stats)
  --------------------------------------------------- */
  const statNumbers = document.querySelectorAll('.stat-number');

  function animateCounter(el) {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1600;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.floor(eased * target);
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(update);
  }

  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach((el) => counterObserver.observe(el));

  /* ---------------------------------------------------
     7. SKILL PROGRESS BAR ANIMATION
  --------------------------------------------------- */
  const skillCards = document.querySelectorAll('.skill-card');

  function animateSkillBar(card) {
    const fill = card.querySelector('.progress-fill');
    const percentLabel = card.querySelector('.skill-percent');
    const target = parseInt(card.dataset.percent, 10);

    fill.style.width = target + '%';

    let current = 0;
    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      current = Math.floor(progress * target);
      percentLabel.textContent = current + '%';
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        percentLabel.textContent = target + '%';
      }
    }

    requestAnimationFrame(update);
  }

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkillBar(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillCards.forEach((card) => skillObserver.observe(card));

  /* ---------------------------------------------------
     8. BACK TO TOP BUTTON
  --------------------------------------------------- */
  const backToTopBtn = document.getElementById('back-to-top');

  function toggleBackToTop() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------------------------------------------------
     9. CONTACT FORM VALIDATION
  --------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  const formSuccess = document.getElementById('form-success');
  const formErrorBanner = document.getElementById('form-error');

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('name-error'),
      validate: (value) => value.trim().length >= 2,
      message: 'Please enter your name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('email-error'),
      validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()),
      message: 'Please enter a valid email address.'
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subject-error'),
      validate: (value) => value.trim().length >= 3,
      message: 'Please enter a subject (at least 3 characters).'
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('message-error'),
      validate: (value) => value.trim().length >= 10,
      message: 'Your message should be at least 10 characters.'
    }
  };

  function validateField(fieldKey) {
    const field = fields[fieldKey];
    const value = field.input.value;
    const isValid = field.validate(value);
    const group = field.input.closest('.form-group');

    if (!isValid) {
      group.classList.add('invalid');
      field.error.textContent = field.message;
    } else {
      group.classList.remove('invalid');
      field.error.textContent = '';
    }

    return isValid;
  }

  // Live validation on blur
  Object.keys(fields).forEach((key) => {
    fields[key].input.addEventListener('blur', () => validateField(key));
    fields[key].input.addEventListener('input', () => {
      const group = fields[key].input.closest('.form-group');
      if (group.classList.contains('invalid')) {
        validateField(key);
      }
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    formSuccess.hidden = true;
    formErrorBanner.hidden = true;

    let allValid = true;
    Object.keys(fields).forEach((key) => {
      if (!validateField(key)) {
        allValid = false;
      }
    });

    if (allValid) {
      // Simulate sending — no backend attached.
      formSuccess.hidden = false;
      contactForm.reset();

      // Scroll success message into view on small screens
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      setTimeout(() => {
        formSuccess.hidden = true;
      }, 6000);
    } else {
      formErrorBanner.hidden = false;
    }
  });

  /* ---------------------------------------------------
     10. FOOTER YEAR
  --------------------------------------------------- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---------------------------------------------------
     11. CURSOR GLOW (decorative, desktop only)
  --------------------------------------------------- */
  const cursorGlow = document.querySelector('.cursor-glow');

  if (window.matchMedia('(min-width: 992px)').matches && cursorGlow) {
    document.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = e.clientX + 'px';
      cursorGlow.style.top = e.clientY + 'px';
    });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  /* ---------------------------------------------------
     12. SMOOTH SCROLL FOR IN-PAGE ANCHORS (fallback for
         browsers/edge cases where CSS scroll-behavior
         might be overridden)
  --------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });
  });

});
