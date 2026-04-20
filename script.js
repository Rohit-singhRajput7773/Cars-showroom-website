/* ===== HERO SLIDER ===== */
    const heroSlider = document.getElementById('heroSlider');
    const heroImgs = heroSlider.querySelectorAll('.hero-img');
    const dotsContainer = document.getElementById('heroDots');
    let currentSlide = 0;
    let autoSlide;

    // Build dots
    heroImgs.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = 'hero-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', 'Slide ' + (i + 1));
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });

    function goToSlide(n) {
      currentSlide = (n + heroImgs.length) % heroImgs.length;
      heroSlider.style.transform = `translateX(-${currentSlide * 100}%)`;
      document.querySelectorAll('.hero-dot').forEach((d, i) => {
        d.classList.toggle('active', i === currentSlide);
      });
    }

    function nextHero() { goToSlide(currentSlide + 1); resetAuto(); }
    function prevHero() { goToSlide(currentSlide - 1); resetAuto(); }

    function startAuto() { autoSlide = setInterval(() => goToSlide(currentSlide + 1), 4500); }
    function resetAuto() { clearInterval(autoSlide); startAuto(); }

    startAuto();

    /* ===== HAMBURGER MENU ===== */
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('open');
      hamburger.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    });

    function closeMob() {
      mobileMenu.classList.remove('open');
      hamburger.classList.remove('open');
      hamburger.setAttribute('aria-label', 'Open menu');
    }

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
        closeMob();
      }
    });

    // Close on resize to desktop
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) closeMob();
    });

    /* ===== THEME TOGGLE ===== */
    const themeToggle = document.getElementById('themeToggle');
    const savedTheme = localStorage.getItem('theme') || 'dark';
    if (savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
      themeToggle.textContent = '🌙';
    }

    themeToggle.addEventListener('click', () => {
      const isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        themeToggle.textContent = '☀️';
        localStorage.setItem('theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        themeToggle.textContent = '🌙';
        localStorage.setItem('theme', 'light');
      }
    });

    /* ===== CAROUSEL SCROLL ===== */
    function scrollCarousel(id, dir) {
      const el = document.getElementById(id);
      el.scrollBy({ left: dir * 220, behavior: 'smooth' });
    }

    /* ===== FORM SUBMIT ===== */
    function handleSubmit(e) {
      e.preventDefault();
      const btn = e.target.querySelector('button[type="submit"]');
      const toast = document.getElementById('formSuccess');
      btn.textContent = 'Sending...';
      btn.disabled = true;
      setTimeout(() => {
        toast.classList.add('visible');
        btn.textContent = 'Submit Inquiry →';
        btn.disabled = false;
        e.target.reset();
        setTimeout(() => toast.classList.remove('visible'), 5000);
      }, 1200);
    }

    /* ===== NAVBAR SCROLL SHADOW ===== */
    window.addEventListener('scroll', () => {
      const nav = document.getElementById('mainNav');
      nav.style.boxShadow = window.scrollY > 20 ? '0 4px 24px rgba(0,0,0,0.4)' : 'none';
    });

    /* ===== SCROLL REVEAL (cards fade-in) ===== */
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.card').forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(24px)';
      card.style.transition = 'opacity 0.5s ease, transform 0.5s ease, box-shadow 0.28s ease';
      observer.observe(card);
    });