(() => {
  const BOOKINGS_KEY = 'citra-studio-bookings';
  const OPEN_DAYS = new Set([0, 4, 5, 6]); // Sunday, Thursday, Friday, Saturday

  function isSignedIn() {
    return Boolean(window.CitraAuth && window.CitraAuth.isSignedIn());
  }

  function requireSignIn(message) {
    if (!window.CitraAuth) return true;
    return window.CitraAuth.requireAuth(message);
  }

  function loadBookings() {
    if (!isSignedIn()) return [];
    try {
      const bookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]');
      return Array.isArray(bookings) ? bookings : [];
    } catch {
      return [];
    }
  }

  function saveBookings(bookings) {
    try {
      localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
    } catch {
      // Ignore storage errors.
    }
  }

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function getLocalISODate(dateObj = new Date()) {
    return new Date(dateObj.getTime() - dateObj.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  }

  function updateOpeningHours() {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours() + now.getMinutes() / 60;
    const isOpenDay = OPEN_DAYS.has(day);
    const isOpenNow = isOpenDay && hour >= 10 && hour < 18;

    const badge = document.getElementById('studio-status-badge');
    const note = document.getElementById('studio-hours-note');

    if (badge) {
      if (isOpenNow) {
        badge.className = 'px-[10px] py-[6px] rounded-[20px] bg-[#eaf6ee] text-[#286c40] text-[10px] font-bold tracking-[0.1em]';
        badge.innerHTML = '<i class="inline-block w-[6px] h-[6px] mr-[5px] rounded-full bg-[#38a169]"></i>OPEN NOW';
      } else {
        badge.className = 'px-[10px] py-[6px] rounded-[20px] bg-[#fff4eb] text-[#D96B18] text-[10px] font-bold tracking-[0.1em]';
        badge.innerHTML = '<i class="inline-block w-[6px] h-[6px] mr-[5px] rounded-full bg-[#F28B2D]"></i>CLOSED';
      }
    }

    if (note) {
      if (isOpenNow) {
        note.textContent = hour >= 17 ? 'Closing soon · closes at 6pm' : 'Open today · closes at 6pm';
      } else if (isOpenDay && hour < 10) {
        note.textContent = 'Opens today at 10am';
      } else if (day === 3 || (isOpenDay && day !== 0 && hour >= 18)) {
        note.textContent = 'Opens tomorrow at 10am';
      } else {
        note.textContent = 'Opens Thursday at 10am';
      }
    }

    const rows = document.querySelectorAll('#studio-hours-list > div[data-day]');
    rows.forEach((row) => {
      const rowDay = Number(row.dataset.day);
      const dt = row.querySelector('dt');
      const dd = row.querySelector('dd');
      const existingBadge = dt?.querySelector('.studio-today-badge');
      if (existingBadge) existingBadge.remove();

      if (rowDay === day) {
        dt?.classList.add('text-[#252729]', 'font-semibold');
        if (dt) {
          const badgeSpan = document.createElement('span');
          badgeSpan.className = 'studio-today-badge inline-block ml-[7px] px-[6px] py-[3px] rounded-[2px] bg-[#F28B2D] text-white text-[9.5px] font-bold tracking-[0.1em] align-[1px]';
          badgeSpan.textContent = 'TODAY';
          dt.appendChild(badgeSpan);
        }
        if (dd) {
          dd.classList.remove('text-[#d94b3d]', 'text-[#286c40]', 'font-semibold');
          dd.classList.add(OPEN_DAYS.has(rowDay) ? 'text-[#286c40]' : 'text-[#d94b3d]', 'font-semibold');
        }
      } else {
        dt?.classList.remove('text-[#252729]', 'font-semibold');
        dd?.classList.remove('text-[#d94b3d]', 'text-[#286c40]', 'font-semibold');
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const experienceCards = [...document.querySelectorAll('.experience-card')];
    const experienceSelect = document.getElementById('studio-experience');
    const guestsInput = document.getElementById('studio-guests');
    const totalLabel = document.getElementById('studio-total');
    const bookingForm = document.getElementById('studio-booking-form');
    const bookingList = document.getElementById('studio-bookings-list');
    const formMessage = document.getElementById('studio-form-message');
    const dateInput = document.getElementById('studio-date');
    const timeSelect = document.getElementById('studio-time');
    const notesInput = document.getElementById('studio-notes');
    const notesCount = document.getElementById('studio-notes-count');
    const heroBookBtn = document.getElementById('studio-hero-book');
    const faqList = document.getElementById('studio-faq-list');
    const faqToggleBtn = document.getElementById('studio-faq-toggle');

    updateOpeningHours();

    if (dateInput) {
      dateInput.min = getLocalISODate();
    }

    function setFieldError(fieldName, message) {
      const errorEl = bookingForm?.querySelector(`[data-field-error="${fieldName}"]`);
      const inputEl = bookingForm?.querySelector(`[name="${fieldName}"]`);
      if (errorEl) errorEl.textContent = message || '';
      if (window.CitraSetInputAlert) {
        window.CitraSetInputAlert(inputEl, Boolean(message));
      } else if (inputEl) {
        inputEl.classList.toggle('!border-[#d94b3d]', Boolean(message));
        inputEl.classList.toggle('bg-[#fff7f6]', Boolean(message));
      }
    }

    function clearAllErrors() {
      ['name', 'email', 'phone', 'experience', 'guests', 'date', 'time'].forEach((field) => {
        setFieldError(field, '');
      });
    }

    function updatePastTimeOptions() {
      if (!dateInput || !timeSelect) return;
      const todayStr = getLocalISODate();
      const now = new Date();
      const currentHour = now.getHours() + now.getMinutes() / 60;
      const isToday = dateInput.value === todayStr;

      [...timeSelect.options].forEach((opt) => {
        const slotHour = Number(opt.dataset.hour);
        if (!opt.value || Number.isNaN(slotHour)) return;
        const disabled = isToday && slotHour <= currentHour;
        opt.disabled = disabled;
        if (disabled && timeSelect.value === opt.value) {
          timeSelect.value = '';
        }
      });
    }

    function setExperience(name) {
      const card = experienceCards.find((item) => item.dataset.experience === name);
      experienceCards.forEach((item) => {
        const active = Boolean(card) && item === card;
        item.classList.toggle('is-selected', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (experienceSelect) {
        experienceSelect.value = card ? name : '';
      }
      if (guestsInput && name === 'Pottery for Two') {
        guestsInput.value = '2';
      }
      if (totalLabel) {
        totalLabel.textContent = `$${card ? Number(card.dataset.price).toFixed(0) : 0}`;
      }
    }

    function renderBookings() {
      const count = document.getElementById('studio-booking-count');
      if (!isSignedIn()) {
        if (count) {
          count.textContent = '0';
          count.setAttribute('aria-label', 'Sign in to view bookings');
        }
        if (bookingList) {
          bookingList.innerHTML = '<p class="p-[22px] border border-dashed border-[#e1e3e3] rounded-[4px] text-[#7C8087] text-center text-[13px] leading-[1.6]">Sign in to view and manage your studio bookings.<br><button type="button" data-auth-open class="mt-[10px] inline-flex items-center justify-center bg-[#F28B2D] text-white text-[10.5px] font-bold tracking-[0.12em] uppercase px-[16px] py-[8px] rounded-[3px] border-0 cursor-pointer hover:bg-[#D96B18]">SIGN IN</button></p>';
        }
        return;
      }

      const bookings = loadBookings().slice().sort((a, b) => String(a.date).localeCompare(String(b.date)));
      if (count) {
        count.textContent = String(bookings.length);
        count.setAttribute('aria-label', `${bookings.length} ${bookings.length === 1 ? 'booking' : 'bookings'}`);
      }
      if (!bookingList) return;
      if (!bookings.length) {
        bookingList.innerHTML = '<p class="studio-empty-bookings p-[22px] border border-dashed border-[#e1e3e3] rounded-[4px] text-[#a0a2a3] text-center text-[13px] leading-[1.6]">No bookings yet.<br>Pick an experience to get started.</p>';
        return;
      }

      bookingList.innerHTML = bookings.map((booking) => {
        const parsedDate = new Date(`${booking.date}T12:00:00`);
        const dateLabel = Number.isNaN(parsedDate.getTime())
          ? escapeHTML(booking.date)
          : parsedDate.toLocaleDateString('en-US', {
              weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
            }).toUpperCase();
        const guests = Number(booking.guests) || 1;
        return `<article class="studio-booking-item mb-[10px] p-[15px] border border-[#f4b17c] rounded-[4px] text-[13px]">
          <div class="studio-booking-item-head flex justify-between gap-[12px] mb-[6px]"><strong class="text-[#D96B18] text-[11px] tracking-[0.12em]">${escapeHTML(booking.experience)}</strong><b class="studio-booking-price px-[8px] py-[4px] bg-[#F28B2D] text-white text-[11px] font-bold">$${escapeHTML(booking.price)}</b></div>
          <span class="block text-[#7C8087] leading-[1.6]">${dateLabel}<br>${escapeHTML(booking.time)} · ${guests} ${guests === 1 ? 'guest' : 'guests'} · ${escapeHTML(booking.name)}</span>
          <button type="button" class="studio-cancel-booking mt-[8px] p-0 border-0 bg-transparent text-[#a5a5a5] text-[10.5px] font-semibold tracking-[0.12em] cursor-pointer hover:text-[#d94b3d]" data-cancel-booking="${escapeHTML(booking.id || booking.date)}">CANCEL BOOKING</button>
        </article>`;
      }).join('');
    }

    heroBookBtn?.addEventListener('click', (event) => {
      if (!requireSignIn('Please sign in first to book a studio visit.')) {
        event.preventDefault();
      }
    });

    experienceCards.forEach((card) => card.addEventListener('click', () => {
      if (!requireSignIn('Please sign in first to choose a studio experience.')) return;
      setExperience(card.dataset.experience);
      setFieldError('experience', '');
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }));

    experienceSelect?.addEventListener('change', () => {
      if (!requireSignIn('Please sign in first to select an experience.')) {
        experienceSelect.value = '';
        return;
      }
      setExperience(experienceSelect.value);
      setFieldError('experience', '');
    });

    dateInput?.addEventListener('change', () => {
      updatePastTimeOptions();
      setFieldError('date', '');
    });

    notesInput?.addEventListener('input', () => {
      if (notesCount) {
        notesCount.textContent = `${notesInput.value.length} / 300`;
      }
    });

    bookingForm?.addEventListener('focusin', (event) => {
      if (isSignedIn()) return;
      const target = event.target;
      if (target instanceof HTMLElement && target.matches('input, select, textarea, button[type="submit"]')) {
        target.blur();
        requireSignIn('Please sign in first to fill out a studio booking.');
      }
    });

    bookingForm?.addEventListener('input', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.getAttribute('name')) {
        setFieldError(target.getAttribute('name'), '');
      }
    });

    bookingForm?.addEventListener('change', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.getAttribute('name')) {
        setFieldError(target.getAttribute('name'), '');
      }
    });

    bookingForm?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!requireSignIn('Please sign in first to confirm a studio booking.')) return;

      clearAllErrors();
      if (formMessage) formMessage.textContent = '';

      const values = Object.fromEntries(new FormData(bookingForm));
      const name = (values.name || '').trim();
      const email = (values.email || '').trim();
      const phone = (values.phone || '').trim();
      const experience = values.experience || '';
      const guests = Number(values.guests);
      const date = values.date || '';
      const time = values.time || '';

      let isValid = true;

      if (!/^[a-zA-Z\s'-]{2,}$/.test(name)) {
        setFieldError('name', 'Enter your name (letters only, at least 2 characters).');
        isValid = false;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setFieldError('email', 'That email address does not look right.');
        isValid = false;
      }

      if (phone) {
        const digits = phone.replace(/\D/g, '');
        if (digits.length < 9 || digits.length > 15) {
          setFieldError('phone', 'Enter a valid phone number (9–15 digits).');
          isValid = false;
        }
      }

      if (!experience) {
        setFieldError('experience', 'Please choose a studio experience.');
        isValid = false;
      }

      if (Number.isNaN(guests) || guests < 1 || guests > 6) {
        setFieldError('guests', 'Guests must be between 1 and 6.');
        isValid = false;
      } else if (experience === 'Pottery for Two' && guests !== 2) {
        setFieldError('guests', 'Pottery for Two sessions are for exactly 2 people.');
        isValid = false;
      }

      const todayStr = getLocalISODate();
      const existingBookings = loadBookings();
      if (!date) {
        setFieldError('date', 'Please pick a date.');
        isValid = false;
      } else if (date < todayStr) {
        setFieldError('date', 'Date cannot be in the past.');
        isValid = false;
      } else {
        const pickedDay = new Date(`${date}T12:00:00`).getDay();
        if (!OPEN_DAYS.has(pickedDay)) {
          setFieldError('date', 'We are closed Mon–Wed — choose Thursday to Sunday.');
          isValid = false;
        } else if (existingBookings.some((b) => b.date === date)) {
          setFieldError('date', 'You already have a booking on this date.');
          isValid = false;
        }
      }

      if (!time) {
        setFieldError('time', 'Please pick a time slot.');
        isValid = false;
      }

      if (!isValid) {
        window.CitraToast?.('Please fix the highlighted booking fields.', true);
        return;
      }

      const selected = experienceCards.find((card) => card.dataset.experience === experience);
      const booking = {
        id: `${date}-${Date.now()}`,
        name,
        email,
        phone,
        experience,
        date,
        time,
        guests,
        price: selected?.dataset.price || '0'
      };

      existingBookings.push(booking);
      saveBookings(existingBookings);
      renderBookings();

      const formattedDate = new Date(`${date}T12:00:00`).toLocaleDateString('en-US', {
        weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
      });
      if (formMessage) {
        formMessage.textContent = `Confirmed! See you on ${formattedDate}, ${name}.`;
      }
      window.CitraToast?.(`See you on ${formattedDate}, ${name}!`);
      bookingForm.reset();
      if (notesCount) notesCount.textContent = '0 / 300';
      setExperience('');
      updatePastTimeOptions();
    });

    bookingList?.addEventListener('click', (event) => {
      const cancelButton = event.target.closest('[data-cancel-booking]');
      if (!cancelButton) return;
      if (!requireSignIn('Please sign in first to cancel a booking.')) return;
      const targetId = cancelButton.getAttribute('data-cancel-booking');
      const updated = loadBookings().filter((b) => String(b.id || b.date) !== targetId);
      saveBookings(updated);
      renderBookings();
      window.CitraToast?.('Booking cancelled.');
    });

    // FAQ Accordion: one open at a time + Open All / Close All
    const faqItems = faqList ? [...faqList.querySelectorAll('details')] : [];
    function updateFaqToggleLabel() {
      if (!faqToggleBtn || !faqItems.length) return;
      const allOpen = faqItems.every((d) => d.open);
      faqToggleBtn.textContent = allOpen ? 'CLOSE ALL' : 'OPEN ALL';
    }

    let bulkToggling = false;
    faqItems.forEach((item) => {
      item.addEventListener('toggle', () => {
        if (!bulkToggling && item.open) {
          faqItems.forEach((other) => {
            if (other !== item) other.open = false;
          });
        }
        updateFaqToggleLabel();
      });
    });

    faqToggleBtn?.addEventListener('click', () => {
      const allOpen = faqItems.every((d) => d.open);
      bulkToggling = true;
      faqItems.forEach((item) => {
        item.open = !allOpen;
      });
      bulkToggling = false;
      updateFaqToggleLabel();
    });

    document.addEventListener('citra:auth-changed', () => {
      if (!isSignedIn()) {
        setExperience('');
        clearAllErrors();
      } else {
        const user = window.CitraAuth?.getUser();
        const emailEl = document.getElementById('studio-email');
        if (user && emailEl && !emailEl.value) {
          emailEl.value = user.email;
        }
      }
      renderBookings();
    });

    updateFaqToggleLabel();
    renderBookings();
  });
})();
