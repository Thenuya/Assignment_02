const experienceCards = [...document.querySelectorAll('.experience-card')];
const experienceSelect = document.querySelector('#studio-experience');
const totalLabel = document.querySelector('#studio-total');
const bookingForm = document.querySelector('#studio-booking-form');
const bookingList = document.querySelector('#studio-bookings-list');
const formMessage = document.querySelector('#studio-form-message');
const dateInput = document.querySelector('#studio-date');

function setExperience(name) {
  const card = experienceCards.find((item) => item.dataset.experience === name);
  experienceCards.forEach((item) => item.classList.toggle('is-selected', Boolean(card) && item === card));
  experienceSelect.value = card ? name : '';
  totalLabel.textContent = `$${card ? Number(card.dataset.price).toFixed(0) : 0}`;
}

experienceCards.forEach((card) => card.addEventListener('click', () => {
  setExperience(card.dataset.experience);
  document.querySelector('#booking').scrollIntoView({ behavior: 'smooth', block: 'start' });
}));
experienceSelect.addEventListener('change', () => setExperience(experienceSelect.value));

const today = new Date();
const localDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
dateInput.min = localDate;

function loadBookings() {
  try {
    const bookings = JSON.parse(localStorage.getItem('citra-studio-bookings') || '[]');
    return Array.isArray(bookings) ? bookings : [];
  } catch {
    return [];
  }
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function renderBookings() {
  const bookings = loadBookings();
  const count = document.querySelector('#studio-booking-count');
  count.textContent = bookings.length;
  count.setAttribute('aria-label', `${bookings.length} ${bookings.length === 1 ? 'booking' : 'bookings'}`);
  if (!bookings.length) {
    bookingList.innerHTML = '<p class="studio-empty-bookings">No bookings yet.<br>Pick an experience to get started.</p>';
    return;
  }
  bookingList.innerHTML = bookings.map((booking, index) => {
    const date = new Date(`${booking.date}T12:00:00`).toLocaleDateString('en-US', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    }).toUpperCase();
    const guests = Number(booking.guests) || 1;
    return `<article class="studio-booking-item">
      <div class="studio-booking-item-head"><strong>${escapeHTML(booking.experience)}</strong><b class="studio-booking-price">$${escapeHTML(booking.price)}</b></div>
      <span>${date}<br>${escapeHTML(booking.time)} · ${guests} ${guests === 1 ? 'guest' : 'guests'} · ${escapeHTML(booking.name)}</span>
      <button type="button" class="studio-cancel-booking" data-cancel-booking="${index}">CANCEL BOOKING</button>
    </article>`;
  }).join('');
}

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!bookingForm.reportValidity()) return;
  const values = Object.fromEntries(new FormData(bookingForm));
  const selected = experienceCards.find((card) => card.dataset.experience === values.experience);
  const booking = {
    name: values.name.trim(), experience: values.experience, date: values.date,
    time: values.time, guests: values.guests, price: selected?.dataset.price || '0'
  };
  const bookings = loadBookings();
  bookings.push(booking);
  localStorage.setItem('citra-studio-bookings', JSON.stringify(bookings));
  renderBookings();
  formMessage.textContent = 'Your visit is saved on this device. We’ll be in touch to confirm it.';
  bookingForm.reset();
  setExperience('');
});

bookingList.addEventListener('click', (event) => {
  const cancelButton = event.target.closest('[data-cancel-booking]');
  if (!cancelButton) return;
  const bookings = loadBookings();
  bookings.splice(Number(cancelButton.dataset.cancelBooking), 1);
  localStorage.setItem('citra-studio-bookings', JSON.stringify(bookings));
  renderBookings();
});

renderBookings();
