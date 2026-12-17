document.addEventListener('DOMContentLoaded', () => {
  const NEWSLETTER_KEY = 'citra-newsletter-emails';

  // 1. Dynamic time-of-day greeting
  const greetingEl = document.getElementById('hero-greeting');
  if (greetingEl) {
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'GOOD MORNING' : hour < 17 ? 'GOOD AFTERNOON' : 'GOOD EVENING';
    greetingEl.textContent = `${greeting} · AUTUMN EDIT 2026`;
  }

  // 2. Signature collection finish swatches
  const finishButtons = [...document.querySelectorAll('[data-finish]')];
  const finishLabel = document.getElementById('finish-label');
  finishButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      finishButtons.forEach((item) => {
        const active = item === btn;
        item.setAttribute('aria-pressed', String(active));
      });
      if (finishLabel) {
        finishLabel.textContent = `${btn.dataset.finish} · 3 finishes`;
      }
    });
  });

  // 3. Animated stats counters
  const statCounters = [...document.querySelectorAll('[data-count-target]')];
  if (statCounters.length && 'IntersectionObserver' in window) {
    const animateCounter = (el) => {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';
      const target = Number(el.dataset.countTarget) || 0;
      const suffix = el.dataset.countSuffix || '';
      const duration = 900;
      const start = performance.now();

      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    statCounters.forEach((el) => observer.observe(el));
  }

  // 4. Testimonial slider with autoplay & hover pause
  const TESTIMONIALS = [
    {
      quote: '“The peach vase changed the whole mood of our living room. It feels like golden hour all day long.”',
      author: '— AMARA L., COLOMBO'
    },
    {
      quote: '“Beautifully wrapped, and the dried orange peel in the box smelled amazing. A gift that felt like a hug.”',
      author: '— NIMAL P., GALLE'
    },
    {
      quote: '“Every piece feels calm and intentional. Our morning tea tastes better in the stoneware cup.”',
      author: '— DEVIKA S., KANDY'
    }
  ];
  const quoteText = document.getElementById('testimonial-quote');
  const quoteAuthor = document.getElementById('testimonial-author');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  const testimonialBox = document.getElementById('testimonial-box');
  let testimonialIndex = 0;

  function renderTestimonial() {
    const current = TESTIMONIALS[testimonialIndex];
    if (quoteText) quoteText.textContent = current.quote;
    if (quoteAuthor) quoteAuthor.textContent = current.author;
  }

  prevBtn?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
    renderTestimonial();
  });

  nextBtn?.addEventListener('click', () => {
    testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
    renderTestimonial();
  });

  let sliderTimer = window.setInterval(() => {
    testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
    renderTestimonial();
  }, 5000);

  testimonialBox?.addEventListener('mouseenter', () => {
    clearInterval(sliderTimer);
  });

  testimonialBox?.addEventListener('mouseleave', () => {
    clearInterval(sliderTimer);
    sliderTimer = window.setInterval(() => {
      testimonialIndex = (testimonialIndex + 1) % TESTIMONIALS.length;
      renderTestimonial();
    }, 5000);
  });

  // 5. Journal "Read more / Show less" toggle
  const readMoreBtn = document.getElementById('journal-read-more');
  const guideBtn = document.getElementById('journal-guide-btn');
  const extraTips = document.getElementById('journal-extra');
  const journalMeta = document.getElementById('journal-meta');

  function toggleJournalTips(forceOpen) {
    if (!extraTips || !readMoreBtn) return;
    const isHidden = extraTips.classList.contains('hidden');
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : isHidden;
    extraTips.classList.toggle('hidden', !shouldOpen);
    readMoreBtn.textContent = shouldOpen ? 'SHOW LESS' : 'READ THE JOURNAL';
    if (journalMeta) {
      journalMeta.textContent = shouldOpen ? 'JOURNAL · 07 MIN' : 'JOURNAL · 05 MIN';
    }
  }

  readMoreBtn?.addEventListener('click', (event) => {
    event.preventDefault();
    toggleJournalTips();
    document.getElementById('journal-article')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  guideBtn?.addEventListener('click', (event) => {
    event.preventDefault();
    toggleJournalTips(true);
    document.getElementById('journal-article')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  // 6. Newsletter form validation + duplicate check (requires sign-in)
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterMsg = document.getElementById('newsletter-message');

  function loadSubscribers() {
    try {
      const list = JSON.parse(localStorage.getItem(NEWSLETTER_KEY) || '[]');
      return Array.isArray(list) ? list.map((e) => String(e).toLowerCase()) : [];
    } catch {
      return [];
    }
  }

  newsletterEmail?.addEventListener('input', () => {
    window.CitraSetInputAlert?.(newsletterEmail, false);
    if (newsletterMsg) newsletterMsg.textContent = '';
  });

  newsletterForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (window.CitraAuth && !window.CitraAuth.requireAuth('Please sign in first to join The Citra Letter.')) {
      return;
    }
    const email = (newsletterEmail?.value || '').trim().toLowerCase();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      if (newsletterMsg) {
        newsletterMsg.textContent = 'Please enter a valid email address.';
        newsletterMsg.className = 'mt-[10px] text-[12px] text-[#d94b3d] font-medium';
      }
      window.CitraSetInputAlert?.(newsletterEmail, true);
      window.CitraToast?.('Please enter a valid email address.', true);
      return;
    }

    window.CitraSetInputAlert?.(newsletterEmail, false);
    const subscribers = loadSubscribers();
    if (subscribers.includes(email)) {
      if (newsletterMsg) {
        newsletterMsg.textContent = 'You are already on the list — look out for our next monthly note.';
        newsletterMsg.className = 'mt-[10px] text-[12px] text-[#D96B18] font-medium';
      }
      window.CitraToast?.('This email is already on the list.', true);
      return;
    }

    subscribers.push(email);
    try {
      localStorage.setItem(NEWSLETTER_KEY, JSON.stringify(subscribers));
    } catch {
      // Ignore storage errors.
    }
    if (newsletterMsg) {
      newsletterMsg.textContent = 'Welcome! You are subscribed to The Citra Letter.';
      newsletterMsg.className = 'mt-[10px] text-[12px] text-[#39724c] font-medium';
    }
    newsletterForm.reset();
    window.CitraToast?.('Subscribed to The Citra Letter!');
  });

  // 7. Dynamic footer year
  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
