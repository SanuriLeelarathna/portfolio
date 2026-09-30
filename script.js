/**
 * SANURI LEELARATHNA PORTFOLIO - JAVASCRIPT LOGIC
 * Navbar Sticky scroll, Mobile hamburger menu toggle, & smooth scroll highlights
 */

document.addEventListener('DOMContentLoaded', () => {
  // Elements
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('nav-mobile-menu');
  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  const downloadCvBtn = document.getElementById('download-cv-btn');

  /* --------------------------------------------------------------------------
     1. STICKY NAVBAR SCROLL DETECTOR
     -------------------------------------------------------------------------- */
  function handleScroll() {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  // Initial check and event listener
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });

  /* --------------------------------------------------------------------------
     2. MOBILE MENU HAMBURGER TOGGLE
     -------------------------------------------------------------------------- */
  function toggleMobileMenu() {
    const isOpen = hamburger.classList.contains('open');

    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  function openMobileMenu() {
    hamburger.classList.add('open');
    mobileMenu.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    mobileMenu.setAttribute('aria-hidden', 'false');
  }

  function closeMobileMenu() {
    hamburger.classList.remove('open');
    mobileMenu.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    mobileMenu.setAttribute('aria-hidden', 'true');
  }

  if (hamburger) {
    hamburger.addEventListener('click', toggleMobileMenu);
  }

  // Close menu when clicking any mobile nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  // Close mobile menu when clicking outside of header
  document.addEventListener('click', (e) => {
    if (!navbar.contains(e.target) && mobileMenu.classList.contains('open')) {
      closeMobileMenu();
    }
  });

  /* --------------------------------------------------------------------------
     3. ACTIVE SECTION HIGHLIGHT ON SCROLL
     -------------------------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');

  function updateActiveNavLink() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        document.querySelectorAll(`.nav-link[href*="${sectionId}"], .mobile-nav-link[href*="${sectionId}"]`).forEach(link => {
          link.classList.add('active');
        });
      } else {
        document.querySelectorAll(`.nav-link[href*="${sectionId}"], .mobile-nav-link[href*="${sectionId}"]`).forEach(link => {
          link.classList.remove('active');
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });

  /* --------------------------------------------------------------------------
     4. CONTACT FORM SUBMISSION HANDLER
     -------------------------------------------------------------------------- */
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      submitBtn.innerHTML = `<span>Sending...</span>`;
      submitBtn.disabled = true;

      setTimeout(() => {
        // Show success notification toast
        const toast = document.createElement('div');
        toast.className = 'cv-toast-notice';
        toast.innerHTML = `
          <div style="position: fixed; bottom: 24px; right: 24px; z-index: 9999; background: #111726; color: #f8fafc; padding: 16px 24px; border-radius: 14px; border: 1px solid #10b981; box-shadow: 0 10px 30px rgba(0,0,0,0.6); font-family: sans-serif; font-size: 0.95rem; display: flex; align-items: center; gap: 12px;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
            <div>
              <strong style="display: block; color: #ffffff;">Message Sent!</strong>
              <span style="color: #94a3b8; font-size: 0.85rem;">Thank you for contacting Sanuri. She will respond shortly!</span>
            </div>
          </div>
        `;
        document.body.appendChild(toast);

        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;

        setTimeout(() => {
          toast.remove();
        }, 5000);
      }, 1000);
    });
  }
});

