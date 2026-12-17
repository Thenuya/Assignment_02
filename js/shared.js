(() => {
  const BAG_KEY = 'citra-bag-items';
  const AUTH_KEY = 'citra-auth-user';
  const VALID_EMAIL = 'example@gmail.com';
  const VALID_PASSWORD = 'example1234';

  function loadAuthUser() {
    try {
      const parsed = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null');
      if (parsed && typeof parsed.email === 'string' && parsed.email.trim().toLowerCase() === VALID_EMAIL) {
        return {
          email: parsed.email.trim().toLowerCase(),
          name: String(parsed.name || 'Member')
        };
      }
      return null;
    } catch {
      return null;
    }
  }

  function saveAuthUser(user) {
    try {
      if (user) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(AUTH_KEY);
      }
    } catch {
      // Ignore storage errors.
    }
  }

  function loadBag() {
    try {
      const parsed = JSON.parse(localStorage.getItem(BAG_KEY) || '[]');
      if (!Array.isArray(parsed)) return [];
      return parsed
        .filter((item) => item && typeof item.title === 'string' && Number(item.qty) > 0)
        .map((item) => ({
          id: String(item.id || item.title),
          title: String(item.title),
          category: String(item.category || ''),
          price: Number(item.price) || 0,
          image: String(item.image || ''),
          alt: String(item.alt || item.title),
          qty: Math.max(1, Math.floor(Number(item.qty) || 1))
        }));
    } catch {
      return [];
    }
  }

  function saveBag(items) {
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage errors.
    }
  }

  function getTotalQuantity(items) {
    return items.reduce((sum, item) => sum + item.qty, 0);
  }

  function getSubtotal(items) {
    return items.reduce((sum, item) => sum + item.price * item.qty, 0);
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

  function showToast(message, isError = false) {
    let container = document.getElementById('citra-toast-wrap');
    if (!container) {
      container = document.createElement('div');
      container.id = 'citra-toast-wrap';
      container.className = 'fixed bottom-[24px] left-1/2 -translate-x-1/2 z-[1200] pointer-events-none px-[16px] w-full max-w-[380px] flex flex-col items-center gap-[8px]';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.className = 'w-full px-[16px] py-[11px] rounded-[4px] bg-[#231f1c] text-white shadow-[0_12px_28px_rgba(20,20,20,0.28)] text-[12px] font-medium tracking-[0.02em] flex items-center gap-[10px] transition-opacity duration-200';
    toast.innerHTML = `
      <span class="w-[7px] h-[7px] rounded-full ${isError ? 'bg-[#e66858]' : 'bg-[#F28B2D]'} shrink-0"></span>
      <span class="flex-1 text-left">${escapeHTML(message)}</span>
    `;

    while (container.children.length >= 3) {
      container.removeChild(container.firstElementChild);
    }
    container.appendChild(toast);

    window.setTimeout(() => {
      toast.classList.add('opacity-0');
      window.setTimeout(() => toast.remove(), 220);
    }, 3400);
  }

  function setInputAlertState(inputEl, hasError) {
    if (!inputEl) return;
    inputEl.setAttribute('aria-invalid', hasError ? 'true' : 'false');
    inputEl.classList.toggle('!border-[#d94b3d]', hasError);
    inputEl.classList.toggle('bg-[#fff7f6]', hasError);
    inputEl.classList.toggle('ring-1', hasError);
    inputEl.classList.toggle('ring-[#d94b3d]/35', hasError);
  }

  function initBackToTopButton() {
    let btn = document.getElementById('citra-back-to-top');
    if (!btn) {
      btn = document.createElement('button');
      btn.id = 'citra-back-to-top';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'Back to top');
      btn.className = 'hidden fixed bottom-[22px] right-[22px] z-[900] w-[40px] h-[40px] rounded-full bg-[#F28B2D] text-white text-[16px] font-bold shadow-[0_6px_18px_rgba(242,139,45,0.36)] border-0 cursor-pointer items-center justify-center transition-transform duration-200 hover:-translate-y-[2px] hover:bg-[#D96B18]';
      btn.textContent = '↑';
      document.body.appendChild(btn);
    }

    const syncVisibility = () => {
      const show = window.scrollY > 220;
      btn.classList.toggle('hidden', !show);
      btn.classList.toggle('flex', show);
    };

    window.addEventListener('scroll', syncVisibility, { passive: true });
    syncVisibility();

    btn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function ensureSignInModal() {
    let modal = document.getElementById('sign-in');
    if (modal) return modal;

    modal = document.createElement('section');
    modal.id = 'sign-in';
    modal.className = 'hidden fixed inset-0 z-[1100] items-center justify-center p-[20px] bg-[rgba(35,33,30,0.46)]';
    modal.setAttribute('aria-label', 'Sign in');
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
      <div class="absolute inset-0" data-auth-close></div>
      <div class="relative z-[1] w-[min(100%,420px)] p-[36px] border border-[#E4E6E9] rounded-[12px] bg-white shadow-[0_20px_60px_rgba(30,30,30,0.18)]" role="dialog" aria-modal="true" aria-labelledby="sign-in-title">
        <button type="button" data-auth-close class="absolute top-[12px] right-[18px] text-[#7C8087] text-[28px] leading-none bg-transparent border-0 cursor-pointer hover:text-[#252729]" aria-label="Close">&times;</button>
        <p class="mb-[8px] text-[#F28B2D] text-[11px] font-bold tracking-[0.14em]">WELCOME TO CITRA &amp; CO.</p>
        <h2 id="sign-in-title" class="mb-[8px] text-[#252729] text-[26px] font-bold">SIGN IN</h2>
        <p id="sign-in-prompt" class="mb-[18px] text-[#7C8087] text-[13px] leading-[1.5]">Sign in to unlock shopping, wishlist, and studio bookings.</p>
        <form class="sign-in-form grid gap-[8px]" novalidate>
          <label for="sign-in-email" class="mt-[4px] text-[#252729] text-[13px] font-semibold">Email</label>
          <input id="sign-in-email" name="email" type="email" autocomplete="email" placeholder="example@gmail.com" class="w-full px-[13px] py-[12px] border border-[#E4E6E9] rounded-[5px] text-[13px] text-[#252729] focus:border-[#F28B2D] focus:outline-none">
          <p id="sign-in-email-error" class="min-h-[16px] text-[11.5px] text-[#d94b3d]"></p>
          <label for="sign-in-password" class="mt-[2px] text-[#252729] text-[13px] font-semibold">Password</label>
          <div class="relative">
            <input id="sign-in-password" name="password" type="password" autocomplete="current-password" placeholder="Enter your password" class="w-full pl-[13px] pr-[42px] py-[12px] border border-[#E4E6E9] rounded-[5px] text-[13px] text-[#252729] focus:border-[#F28B2D] focus:outline-none">
            <button type="button" id="sign-in-toggle-password" aria-label="Show password" aria-pressed="false" class="absolute right-[10px] top-1/2 -translate-y-1/2 w-[28px] h-[28px] flex items-center justify-center rounded-[4px] bg-transparent border-0 text-[#7C8087] cursor-pointer hover:text-[#252729]">
              <svg data-eye-show class="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12Z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
              <svg data-eye-hide class="hidden w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M3 3l18 18"/>
                <path d="M10.6 10.6a2.5 2.5 0 0 0 3.5 3.5"/>
                <path d="M9.9 5.2A10.6 10.6 0 0 1 12 5c6.5 0 10 7 10 7a18.2 18.2 0 0 1-4.1 4.9"/>
                <path d="M6.6 6.6A17.7 17.7 0 0 0 2 12s3.5 7 10 7a10.4 10.4 0 0 0 5.4-1.5"/>
              </svg>
            </button>
          </div>
          <p id="sign-in-password-error" class="min-h-[16px] text-[11.5px] text-[#d94b3d]"></p>
          <button class="mt-[8px] min-h-[44px] inline-flex items-center justify-center bg-[#F28B2D] text-white text-[11px] font-bold tracking-[0.12em] uppercase px-[28px] py-[13px] rounded-[3px] border-0 cursor-pointer transition-colors duration-200 hover:bg-[#D96B18]" type="submit">SIGN IN</button>
        </form>
        <p id="sign-in-status" class="mt-[14px] mb-0 text-[#7C8087] text-[11px] leading-[1.5]" aria-live="polite">Sign in with your Citra &amp; Co. account.</p>
      </div>
    `;
    document.body.appendChild(modal);
    return modal;
  }

  function openSignInModal(promptText) {
    const modal = ensureSignInModal();
    const promptEl = document.getElementById('sign-in-prompt');
    if (promptEl) {
      promptEl.textContent = promptText || 'Sign in to unlock shopping, wishlist, and studio bookings.';
    }
    const emailErr = document.getElementById('sign-in-email-error');
    const passErr = document.getElementById('sign-in-password-error');
    if (emailErr) emailErr.textContent = '';
    if (passErr) passErr.textContent = '';
    setInputAlertState(document.getElementById('sign-in-email'), false);
    setInputAlertState(document.getElementById('sign-in-password'), false);

    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');

    const emailInput = document.getElementById('sign-in-email');
    const passInput = document.getElementById('sign-in-password');
    const toggleBtn = document.getElementById('sign-in-toggle-password');
    if (passInput) passInput.type = 'password';
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-pressed', 'false');
      toggleBtn.setAttribute('aria-label', 'Show password');
      toggleBtn.querySelector('[data-eye-show]')?.classList.remove('hidden');
      toggleBtn.querySelector('[data-eye-hide]')?.classList.add('hidden');
    }
    window.setTimeout(() => emailInput?.focus(), 40);
  }

  function closeSignInModal() {
    const modal = document.getElementById('sign-in');
    if (!modal) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.setAttribute('aria-hidden', 'true');
    if (window.location.hash === '#sign-in') {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  function syncAuthUI() {
    const user = loadAuthUser();

    document.querySelectorAll('.sign-in-link').forEach((el) => {
      if (user) {
        el.textContent = `HI, ${user.name.toUpperCase()} · SIGN OUT`;
        el.setAttribute('data-signed-in', 'true');
        el.setAttribute('aria-label', `Signed in as ${user.email}. Click to sign out.`);
        el.classList.add('text-[#D96B18]');
        el.classList.remove('text-[#7C8087]');
      } else {
        el.textContent = 'SIGN IN';
        el.removeAttribute('data-signed-in');
        el.setAttribute('aria-label', 'Sign in');
        el.classList.remove('text-[#D96B18]');
        el.classList.add('text-[#7C8087]');
      }
    });

    document.querySelectorAll('[data-auth-gate-banner]').forEach((banner) => {
      banner.classList.toggle('hidden', Boolean(user));
    });

    document.querySelectorAll('[data-auth-protected]').forEach((section) => {
      section.classList.toggle('opacity-90', !user);
    });

    renderBagDrawer();
    document.dispatchEvent(new CustomEvent('citra:auth-changed', { detail: { user } }));
  }

  function signIn(email, password) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanPassword = String(password || '');
    const emailInput = document.getElementById('sign-in-email');
    const passInput = document.getElementById('sign-in-password');
    const emailErr = document.getElementById('sign-in-email-error');
    const passErr = document.getElementById('sign-in-password-error');

    let valid = true;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail);
    if (!emailValid) {
      valid = false;
      if (emailErr) emailErr.textContent = 'Enter a valid email address.';
      setInputAlertState(emailInput, true);
    } else if (cleanEmail !== VALID_EMAIL) {
      valid = false;
      if (emailErr) emailErr.textContent = 'Account email not recognized.';
      setInputAlertState(emailInput, true);
    } else {
      if (emailErr) emailErr.textContent = '';
      setInputAlertState(emailInput, false);
    }

    if (!cleanPassword) {
      valid = false;
      if (passErr) passErr.textContent = 'Please enter your password.';
      setInputAlertState(passInput, true);
    } else if (cleanPassword !== VALID_PASSWORD) {
      valid = false;
      if (passErr) passErr.textContent = 'Incorrect password.';
      setInputAlertState(passInput, true);
    } else {
      if (passErr) passErr.textContent = '';
      setInputAlertState(passInput, false);
    }

    if (!valid) {
      showToast('Invalid email or password. Please check the highlighted fields.', true);
      return false;
    }

    const displayName = 'Example';
    saveAuthUser({ email: VALID_EMAIL, name: displayName, signedInAt: Date.now() });
    closeSignInModal();
    syncAuthUI();
    showToast(`Welcome back! Signed in as ${VALID_EMAIL}.`);
    return true;
  }

  function signOut() {
    saveAuthUser(null);
    setDrawerOpen(false);
    syncAuthUI();
    showToast('Signed out. Sign in again to access bag, wishlist, or bookings.');
  }

  function requireAuth(message) {
    if (loadAuthUser()) return true;
    const prompt = message || 'Please sign in first to access this feature.';
    showToast(prompt, true);
    openSignInModal(prompt);
    return false;
  }

  function ensureDrawerElement() {
    let drawer = document.getElementById('bag-drawer');
    if (drawer) return drawer;

    drawer = document.createElement('aside');
    drawer.id = 'bag-drawer';
    drawer.className = 'hidden fixed inset-0 z-[1000] justify-end bg-[rgba(35,33,30,0.42)]';
    drawer.setAttribute('aria-label', 'Shopping bag');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.innerHTML = `
      <div class="absolute inset-0" data-bag-close></div>
      <div class="relative z-[1] w-full max-w-[390px] h-full bg-white border-l border-[#E4E6E9] shadow-[-12px_0_40px_rgba(30,30,30,0.14)] flex flex-col" role="dialog" aria-modal="true" aria-labelledby="bag-drawer-title">
        <div class="flex items-center justify-between px-[24px] py-[20px] border-b border-[#E4E6E9]">
          <div>
            <p class="text-[10px] font-bold tracking-[0.14em] text-[#F28B2D] uppercase">YOUR BAG</p>
            <h2 id="bag-drawer-title" class="text-[18px] font-semibold tracking-[0.04em] text-[#252729] uppercase">CART ITEMS (<span data-bag-drawer-count>0</span>)</h2>
          </div>
          <button type="button" data-bag-close aria-label="Close bag" class="w-[32px] h-[32px] flex items-center justify-center rounded-[3px] border border-[#E4E6E9] bg-white text-[#7C8087] text-[20px] leading-none cursor-pointer hover:text-[#252729]">&times;</button>
        </div>
        <div class="px-[24px] py-[10px] bg-[#FFF8F2] border-b border-[#E4E6E9]">
          <p class="text-[11px] font-semibold tracking-[0.04em] text-[#8c4c22] mb-[6px]" data-bag-shipping-note>Add $80 more for free shipping.</p>
          <div class="w-full h-[4px] bg-[#f3dfd0] rounded-full overflow-hidden">
            <div data-bag-shipping-bar class="h-full bg-[#F28B2D] transition-all duration-300" style="width: 0%"></div>
          </div>
        </div>
        <div class="flex-1 overflow-y-auto px-[24px] py-[16px]" data-bag-items></div>
        <div class="px-[24px] py-[20px] border-t border-[#E4E6E9] bg-[#FAFAFB]">
          <div class="flex items-center justify-between mb-[14px]">
            <span class="text-[11px] font-bold tracking-[0.12em] text-[#7C8087] uppercase">SUBTOTAL</span>
            <strong class="text-[18px] font-semibold text-[#D96B18]" data-bag-subtotal>$0</strong>
          </div>
          <div class="flex gap-[8px]">
            <button type="button" data-bag-clear class="px-[14px] py-[11px] border border-[#E4E6E9] rounded-[3px] bg-white text-[#7C8087] text-[11px] font-bold tracking-[0.1em] uppercase cursor-pointer hover:text-[#252729]">CLEAR</button>
            <button type="button" data-bag-checkout class="flex-1 inline-flex items-center justify-center bg-[#F28B2D] text-white text-[11px] font-bold tracking-[0.12em] uppercase px-[20px] py-[11px] rounded-[3px] border-0 cursor-pointer hover:bg-[#D96B18]">CHECKOUT</button>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(drawer);
    return drawer;
  }

  function updateBagBadges(items) {
    const user = loadAuthUser();
    const totalQty = user ? getTotalQuantity(items) : 0;
    document.querySelectorAll('.bag-btn').forEach((btn) => {
      const dot = btn.querySelector('.bag-dot');
      btn.textContent = '';
      if (dot) btn.appendChild(dot);
      btn.appendChild(document.createTextNode(`BAG (${totalQty})`));
      btn.setAttribute('aria-label', `Shopping bag, ${totalQty} ${totalQty === 1 ? 'item' : 'items'}`);
    });
  }

  function renderBagDrawer() {
    const items = loadBag();
    updateBagBadges(items);

    const drawer = document.getElementById('bag-drawer');
    if (!drawer) return;

    const totalQty = getTotalQuantity(items);
    const subtotal = getSubtotal(items);

    const countEl = drawer.querySelector('[data-bag-drawer-count]');
    if (countEl) countEl.textContent = String(totalQty);

    const subtotalEl = drawer.querySelector('[data-bag-subtotal]');
    if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(0)}`;

    const shippingNote = drawer.querySelector('[data-bag-shipping-note]');
    const shippingBar = drawer.querySelector('[data-bag-shipping-bar]');
    const progress = Math.min(100, Math.round((subtotal / 80) * 100));
    if (shippingBar) shippingBar.style.width = `${progress}%`;
    if (shippingNote) {
      if (subtotal >= 80) {
        shippingNote.textContent = 'You unlocked free shipping!';
      } else {
        const remaining = 80 - subtotal;
        shippingNote.textContent = `Add $${remaining.toFixed(0)} more for free shipping.`;
      }
    }

    const listEl = drawer.querySelector('[data-bag-items]');
    if (!listEl) return;

    if (!items.length) {
      listEl.innerHTML = '<div class="py-[36px] px-[16px] text-center border border-dashed border-[#E4E6E9] rounded-[4px] text-[#7C8087] text-[13px] leading-[1.6]">Your bag is empty.<br>Add handmade pieces from the shop to see them here.</div>';
      return;
    }

    listEl.innerHTML = items.map((item) => `
      <article class="flex gap-[12px] py-[12px] border-b border-[#E4E6E9] last:border-b-0" data-bag-id="${escapeHTML(item.id)}">
        <div class="w-[68px] h-[68px] shrink-0 rounded-[3px] bg-[#eef1f2] overflow-hidden flex items-center justify-center">
          ${item.image ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.alt)}" class="w-full h-full object-contain p-[4px]">` : ''}
        </div>
        <div class="flex-1 min-w-0">
          <div class="flex items-start justify-between gap-[8px]">
            <h3 class="text-[13px] font-semibold tracking-[0.03em] text-[#252729] truncate">${escapeHTML(item.title)}</h3>
            <strong class="text-[13px] font-semibold text-[#D96B18] shrink-0">$${(item.price * item.qty).toFixed(0)}</strong>
          </div>
          <p class="text-[11px] text-[#7C8087] mt-[2px]">$${item.price.toFixed(0)} each</p>
          <div class="flex items-center justify-between mt-[10px]">
            <div class="inline-flex items-center border border-[#E4E6E9] rounded-[3px]">
              <button type="button" data-bag-dec="${escapeHTML(item.id)}" aria-label="Decrease quantity of ${escapeHTML(item.title)}" class="w-[26px] h-[26px] flex items-center justify-center text-[13px] font-semibold text-[#252729] bg-white cursor-pointer hover:bg-[#F3F4F6]">−</button>
              <span class="px-[10px] text-[12px] font-semibold text-[#252729]" data-bag-qty>${item.qty}</span>
              <button type="button" data-bag-inc="${escapeHTML(item.id)}" aria-label="Increase quantity of ${escapeHTML(item.title)}" class="w-[26px] h-[26px] flex items-center justify-center text-[13px] font-semibold text-[#252729] bg-white cursor-pointer hover:bg-[#F3F4F6]">+</button>
            </div>
            <button type="button" data-bag-remove="${escapeHTML(item.id)}" class="text-[10.5px] font-bold tracking-[0.08em] text-[#7C8087] uppercase bg-transparent border-0 cursor-pointer hover:text-[#d94b3d]">REMOVE</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function setDrawerOpen(open) {
    if (open && !requireAuth('Please sign in first to view your shopping bag.')) return;
    const drawer = ensureDrawerElement();
    renderBagDrawer();
    drawer.classList.toggle('hidden', !open);
    drawer.classList.toggle('flex', open);
    drawer.setAttribute('aria-hidden', String(!open));
    document.querySelectorAll('.bag-btn').forEach((btn) => {
      btn.setAttribute('aria-expanded', String(open));
    });
  }

  function toggleDrawer() {
    if (!requireAuth('Please sign in first to view your shopping bag.')) return;
    const drawer = ensureDrawerElement();
    const isOpen = !drawer.classList.contains('hidden');
    setDrawerOpen(!isOpen);
  }

  function addItem(product, qty = 1) {
    if (!requireAuth('Please sign in first to add items to your bag.')) return null;
    const addQty = Math.max(1, Math.floor(Number(qty) || 1));
    const items = loadBag();
    const id = String(product.id || product.title);
    const existing = items.find((item) => item.id === id);
    if (existing) {
      existing.qty += addQty;
    } else {
      items.push({
        id,
        title: product.title,
        category: product.category || '',
        price: Number(product.price) || 0,
        image: product.image || '',
        alt: product.alt || product.title,
        qty: addQty
      });
    }
    saveBag(items);
    renderBagDrawer();
    showToast(`Added ${addQty} × ${product.title} to your bag.`);
    return items;
  }

  function updateItemQty(id, delta) {
    if (!requireAuth('Please sign in first to update your bag.')) return;
    const items = loadBag();
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return;
    items[index].qty += delta;
    if (items[index].qty <= 0) {
      items.splice(index, 1);
    }
    saveBag(items);
    renderBagDrawer();
  }

  function removeItem(id) {
    if (!requireAuth('Please sign in first to update your bag.')) return;
    const items = loadBag().filter((item) => item.id !== id);
    saveBag(items);
    renderBagDrawer();
    showToast('Item removed from bag.');
  }

  function clearBag() {
    if (!requireAuth('Please sign in first to clear your bag.')) return;
    saveBag([]);
    renderBagDrawer();
    showToast('Your shopping bag is now empty.');
  }

  function checkoutBag() {
    if (!requireAuth('Please sign in first to checkout.')) return;
    const items = loadBag();
    if (!items.length) {
      showToast('Add at least one item before checking out.', true);
      return;
    }
    const orderNum = `CITRA-${Math.floor(1000 + Math.random() * 9000)}`;
    saveBag([]);
    renderBagDrawer();
    setDrawerOpen(false);
    showToast(`Order ${orderNum} confirmed! Thank you for shopping with Citra & Co.`);
  }

  window.CitraAuth = {
    getUser: loadAuthUser,
    isSignedIn: () => Boolean(loadAuthUser()),
    openModal: openSignInModal,
    closeModal: closeSignInModal,
    requireAuth,
    signOut
  };

  window.CitraBag = {
    addItem,
    loadBag,
    open: () => setDrawerOpen(true),
    close: () => setDrawerOpen(false),
    toggle: toggleDrawer
  };

  window.CitraToast = showToast;
  window.CitraSetInputAlert = setInputAlertState;

  document.addEventListener('DOMContentLoaded', () => {
    ensureSignInModal();
    initBackToTopButton();
    syncAuthUI();

    document.querySelectorAll('[data-scroll-top]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    document.querySelectorAll('.sign-in-link').forEach((link) => {
      link.addEventListener('click', (event) => {
        event.preventDefault();
        if (loadAuthUser()) {
          signOut();
        } else {
          openSignInModal();
        }
      });
    });

    document.querySelectorAll('.bag-btn').forEach((btn) => {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', (event) => {
        event.preventDefault();
        toggleDrawer();
      });
    });

    document.addEventListener('input', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLInputElement)) return;
      if (target.id === 'sign-in-email') {
        setInputAlertState(target, false);
        const err = document.getElementById('sign-in-email-error');
        if (err) err.textContent = '';
      } else if (target.id === 'sign-in-password') {
        setInputAlertState(target, false);
        const err = document.getElementById('sign-in-password-error');
        if (err) err.textContent = '';
      }
    });

    document.addEventListener('submit', (event) => {
      const form = event.target;
      if (!(form instanceof HTMLFormElement)) return;
      if (!form.classList.contains('sign-in-form')) return;
      event.preventDefault();
      const email = form.querySelector('#sign-in-email')?.value;
      const password = form.querySelector('#sign-in-password')?.value;
      if (signIn(email, password)) {
        form.reset();
      }
    });

    document.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      if (target.closest('[data-auth-open]')) {
        event.preventDefault();
        openSignInModal();
        return;
      }

      if (target.closest('[data-auth-close]')) {
        event.preventDefault();
        closeSignInModal();
        return;
      }

      const eyeBtn = target.closest('#sign-in-toggle-password');
      if (eyeBtn) {
        const passInput = document.getElementById('sign-in-password');
        if (!passInput) return;
        const showPlain = passInput.type === 'password';
        passInput.type = showPlain ? 'text' : 'password';
        eyeBtn.setAttribute('aria-pressed', String(showPlain));
        eyeBtn.setAttribute('aria-label', showPlain ? 'Hide password' : 'Show password');
        eyeBtn.querySelector('[data-eye-show]')?.classList.toggle('hidden', showPlain);
        eyeBtn.querySelector('[data-eye-hide]')?.classList.toggle('hidden', !showPlain);
        return;
      }

      if (target.closest('[data-bag-close]')) {
        setDrawerOpen(false);
        return;
      }

      const incEl = target.closest('[data-bag-inc]');
      if (incEl) {
        updateItemQty(incEl.getAttribute('data-bag-inc'), 1);
        return;
      }

      const decEl = target.closest('[data-bag-dec]');
      if (decEl) {
        updateItemQty(decEl.getAttribute('data-bag-dec'), -1);
        return;
      }

      const removeEl = target.closest('[data-bag-remove]');
      if (removeEl) {
        removeItem(removeEl.getAttribute('data-bag-remove'));
        return;
      }

      if (target.closest('[data-bag-clear]')) {
        clearBag();
        return;
      }

      if (target.closest('[data-bag-checkout]')) {
        checkoutBag();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      const authModal = document.getElementById('sign-in');
      if (authModal && !authModal.classList.contains('hidden')) {
        closeSignInModal();
        return;
      }
      const drawer = document.getElementById('bag-drawer');
      if (drawer && !drawer.classList.contains('hidden')) {
        setDrawerOpen(false);
      }
    });

    if (window.location.hash === '#sign-in' && !loadAuthUser()) {
      openSignInModal();
    }
  });
})();
