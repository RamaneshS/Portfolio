(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector('.theme-toggle');
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const backToTop = document.querySelector('.back-to-top');
  const navLinks = [...document.querySelectorAll('.nav-link')];
  const hero = document.querySelector('.hero');
  const profileImage = document.querySelector('.about-profile img');

  profileImage.addEventListener('error', () => {
    profileImage.hidden = true;
    profileImage.nextElementSibling.hidden = false;
  }, { once: true });
  if (profileImage.complete && profileImage.naturalWidth === 0) {
    profileImage.hidden = true;
    profileImage.nextElementSibling.hidden = false;
  }

  const setTheme = (theme) => {
    root.dataset.theme = theme;
    const light = theme === 'light';
    themeToggle.setAttribute('aria-label', light ? 'Switch to dark theme' : 'Switch to light theme');
    themeToggle.innerHTML = `<i class="fa-regular ${light ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
  };
  let savedTheme = 'dark';
  try {
    savedTheme = localStorage.getItem('ramanesh-portfolio-theme') || 'dark';
  } catch (error) {
    console.warn('Theme preference could not be loaded from local storage.', error);
  }
  setTheme(savedTheme === 'light' ? 'light' : 'dark');

  themeToggle.addEventListener('click', () => {
    const theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    setTheme(theme);
    try {
      localStorage.setItem('ramanesh-portfolio-theme', theme);
    } catch (error) {
      console.warn('Theme preference could not be saved to local storage.', error);
    }
  });

  const closeMenu = () => {
    navMenu.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Open navigation menu');
    menuToggle.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
  };
  menuToggle.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
    menuToggle.innerHTML = `<i class="fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars'}" aria-hidden="true"></i>`;
  });
  navLinks.forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.tab-button').forEach((tab) => {
        const selected = tab === button;
        tab.classList.toggle('active', selected);
        tab.setAttribute('aria-selected', String(selected));
        tab.tabIndex = selected ? 0 : -1;
      });
      document.querySelectorAll('.tab-panel').forEach((panel) => {
        panel.hidden = panel.id !== `panel-${button.dataset.tab}`;
      });
    });
  });
  document.querySelectorAll('[role="tablist"]').forEach((tablist) => {
    tablist.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
      const tabs = [...tablist.querySelectorAll('[role="tab"]')];
      const currentIndex = tabs.indexOf(document.activeElement);
      if (currentIndex < 0) return;
      event.preventDefault();
      const nextIndex = event.key === 'Home' ? 0
        : event.key === 'End' ? tabs.length - 1
          : (currentIndex + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length;
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    });
  });

  document.querySelectorAll('.filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      document.querySelectorAll('.filter-button').forEach((item) => {
        const selected = item === button;
        item.classList.toggle('active', selected);
        item.setAttribute('aria-pressed', String(selected));
      });
      document.querySelectorAll('.skill-card').forEach((card) => {
        const isVisible = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('is-hidden', !isVisible);
        if (isVisible) card.classList.add('is-visible');
      });
    });
  });

  const typingElement = document.querySelector('#typing-text');
  const phrases = ['Java Developer', 'BCA Student', 'Aspiring Software Developer'];
  let phraseIndex = 0;
  let characterIndex = phrases[0].length;
  let deleting = true;
  const typeNext = () => {
    const phrase = phrases[phraseIndex];
    if (deleting) {
      characterIndex -= 1;
      typingElement.textContent = phrase.slice(0, characterIndex);
      if (characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(typeNext, 350);
        return;
      }
    } else {
      const nextPhrase = phrases[phraseIndex];
      characterIndex += 1;
      typingElement.textContent = nextPhrase.slice(0, characterIndex);
      if (characterIndex === nextPhrase.length) {
        deleting = true;
        window.setTimeout(typeNext, 1700);
        return;
      }
    }
    window.setTimeout(typeNext, deleting ? 45 : 85);
  };
  window.setTimeout(typeNext, 1800);

  const revealItems = document.querySelectorAll('.reveal');
  const skillCards = document.querySelectorAll('.skill-card');
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => revealObserver.observe(item));
    const skillObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    skillCards.forEach((card) => skillObserver.observe(card));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
    skillCards.forEach((card) => card.classList.add('is-visible'));
  }

  const sections = document.querySelectorAll('main section[id], footer[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => link.classList.toggle('active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  let scrollFramePending = false;
  const updateScrollEffects = () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
    if (!reducedMotion) {
      hero.style.setProperty('--parallax-offset', `${Math.min(window.scrollY * 0.2, 140)}px`);
    }
    scrollFramePending = false;
  };
  const onScroll = () => {
    if (scrollFramePending) return;
    scrollFramePending = true;
    window.requestAnimationFrame(updateScrollEffects);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  document.querySelector('#current-year').textContent = new Date().getFullYear();

  const contactForm = document.querySelector('#contact-form');
  const formStatus = document.querySelector('#form-status');
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.classList.remove('error');
    if (!contactForm.checkValidity()) {
      contactForm.reportValidity();
      formStatus.textContent = 'Please check the highlighted fields and try again.';
      formStatus.classList.add('error');
      return;
    }
    const name = contactForm.elements.name.value.trim();
    formStatus.textContent = `Thanks, ${name}! Your message was validated. This demo form does not send data; please use “Send Email” to contact Ramanesh.`;
    contactForm.reset();
  });
})();
