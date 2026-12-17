(() => {
  const WISHLIST_KEY = 'citra-wishlist';

  const PRODUCTS = [
    {
      id: 'amber-bud-vase',
      name: 'AMBER BUD VASE',
      category: 'VASES',
      price: 48,
      rating: 4.8,
      badge: 'STUDIO PICK',
      description: 'Hand-glazed stoneware, 14cm. Perfect for a single stem or dried grass.',
      size: '14cm × 8cm',
      material: 'Glazed Stoneware',
      image: 'image/shop/amber-bud-vase.png',
      bgClass: 'bg-[#FDFDFD]',
      alt: 'Amber bud vase'
    },
    {
      id: 'chalk-moon-vase',
      name: 'CHALK MOON VASE',
      category: 'VASES',
      price: 64,
      rating: 4.8,
      badge: 'BESTSELLER',
      description: 'A round, chalky white vessel with a matte mineral glaze. Made for olive branches.',
      size: '22cm × 22cm',
      material: 'Matte Stoneware',
      image: 'image/shop/chalk-moon-vase.png',
      bgClass: 'bg-[#EFE7E1]',
      alt: 'Chalk moon vase with green leaves'
    },
    {
      id: 'peach-column-vase',
      name: 'PEACH COLUMN VASE',
      category: 'VASES',
      price: 42,
      rating: 4.8,
      badge: '',
      description: 'Tall and slender in soft peach clay. Lovely in pairs on a shelf.',
      size: '24cm × 9cm',
      material: 'Peach Terracotta',
      image: 'image/shop/peach-column-vase.png',
      bgClass: 'bg-[#EFE7E1]',
      alt: 'Peach column vase'
    },
    {
      id: 'citrus-fruit-bowl',
      name: 'CITRUS FRUIT BOWL',
      category: 'TABLEWARE',
      price: 56,
      rating: 4.8,
      badge: 'NEW',
      description: 'A wide, deep bowl thrown for piles of seasonal fruit on the kitchen table.',
      size: '26cm × 11cm',
      material: 'Wheel-Thrown Clay',
      image: 'image/shop/citrus-fruit-bowl.png',
      bgClass: 'bg-[#EEEFF2]',
      alt: 'Bowl of bright oranges'
    },
    {
      id: 'morning-cup',
      name: 'MORNING CUP',
      category: 'TABLEWARE',
      price: 18,
      rating: 4.7,
      badge: '',
      description: 'Holds a generous morning tea or coffee. Glazed inside, raw clay outside.',
      size: '9cm × 8.5cm',
      material: 'Raw & Glazed Clay',
      image: 'image/shop/morning-cup.png',
      bgClass: 'bg-[#FDFCFC]',
      alt: 'Cream handmade ceramic cup'
    },
    {
      id: 'trinket-dish',
      name: 'TRINKET DISH',
      category: 'TABLEWARE',
      price: 14,
      rating: 4.5,
      badge: '',
      description: 'A small shallow dish for rings, keys or a slice of something sweet.',
      size: '11cm × 2.5cm',
      material: 'Peach Stoneware',
      image: 'image/shop/trinket-dish.png',
      bgClass: 'bg-[#FDFDFD]',
      alt: 'Small peach ceramic dish'
    },
    {
      id: 'golden-hour-candle',
      name: 'GOLDEN HOUR CANDLE',
      category: 'CANDLES',
      price: 24,
      rating: 4.8,
      badge: 'BESTSELLER',
      description: 'Soy pillar candle with neroli, bergamot and warm amber.',
      size: '10cm × 8cm',
      material: 'Soy Wax & Ceramic',
      image: 'image/shop/golden-hour-candle.png',
      bgClass: 'bg-[#FDFCFC]',
      alt: 'Peach ceramic candle vessel'
    },
    {
      id: 'orange-peel-tin',
      name: 'ORANGE PEEL TIN',
      category: 'CANDLES',
      price: 16,
      rating: 4.4,
      badge: '',
      description: 'A travel tin candle that smells like peeling a fresh orange.',
      size: '7.5cm × 5.5cm',
      material: 'Soy Wax & Brushed Tin',
      image: 'image/shop/orange-peel-tin.png',
      bgClass: 'bg-[#FB8928]',
      alt: 'Orange peel candle tin'
    },
    {
      id: 'dried-pampas-bundle',
      name: 'DRIED PAMPAS BUNDLE',
      category: 'BOTANICALS',
      price: 22,
      rating: 4.8,
      badge: '',
      description: 'Fluffy, naturally dried pampas stems that last for years.',
      size: '45cm stems',
      material: 'Natural Dried Grass',
      image: 'image/shop/dried-pampas-bundle.png',
      bgClass: 'bg-[#EDEDEE]',
      alt: 'Dried pampas stems in a peach vase'
    },
    {
      id: 'olive-stem-bunch',
      name: 'OLIVE STEM BUNCH',
      category: 'BOTANICALS',
      price: 28,
      rating: 4.7,
      badge: 'NEW',
      description: 'Preserved olive branches with silvery green leaves.',
      size: '38cm stems',
      material: 'Preserved Olive',
      image: 'image/shop/olive-stem-bunch.png',
      bgClass: 'bg-[#EEE7E0]',
      alt: 'Olive green branches in a round vase'
    },
    {
      id: 'dried-citrus-garland',
      name: 'DRIED CITRUS GARLAND',
      category: 'BOTANICALS',
      price: 19,
      rating: 4.9,
      badge: '',
      description: 'Slow-dried orange slices strung on cotton twine. Smells like the holidays.',
      size: '150cm length',
      material: 'Dried Orange & Twine',
      image: 'image/shop/dried-citrus-garland.png',
      bgClass: 'bg-[#EBF0F7]',
      alt: 'Bright orange citrus slices'
    },
    {
      id: 'morning-set',
      name: 'MORNING SET',
      category: 'SETS',
      price: 96,
      rating: 5.0,
      badge: 'SAVE 15%',
      description: 'Two morning cups, a trinket dish and a candle — the full slow-morning ritual.',
      size: '4-Piece Set',
      material: 'Stoneware & Soy Wax',
      image: 'image/shop/morning-set.png',
      bgClass: 'bg-[#FDFCFD]',
      alt: 'Coordinated vase and citrus gift set'
    }
  ];

  function escapeHTML(value) {
    return String(value ?? '').replace(/[&<>"']/g, (char) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  }

  function highlightMatch(text, query) {
    const safeText = escapeHTML(text);
    const cleanQuery = String(query || '').trim();
    if (!cleanQuery) return safeText;
    const escapedQuery = cleanQuery.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return safeText.replace(new RegExp(`(${escapedQuery})`, 'gi'), '<mark class="bg-[#ffead8] text-[#D96B18] rounded-[2px] px-[2px]">$1</mark>');
  }

  function isSignedIn() {
    return Boolean(window.CitraAuth && window.CitraAuth.isSignedIn());
  }

  function requireSignIn(message) {
    if (!window.CitraAuth) return true;
    return window.CitraAuth.requireAuth(message);
  }

  function loadWishlist() {
    if (!isSignedIn()) return [];
    try {
      const saved = JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]');
      return Array.isArray(saved) ? saved.map(String) : [];
    } catch {
      return [];
    }
  }

  function saveWishlist(list) {
    try {
      localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    } catch {
      // Ignore storage failures.
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('product-grid');
    const filterButtons = [...document.querySelectorAll('.shop-filter-buttons [data-category]')];
    const searchInput = document.getElementById('shop-search');
    const sortSelect = document.getElementById('shop-sort');
    const priceRange = document.getElementById('shop-price-range');
    const priceLabel = document.getElementById('shop-price-label');
    const wishlistCheckbox = document.getElementById('shop-wishlist-only');
    const wishlistLabel = document.getElementById('shop-wishlist-count');
    const resultCount = document.getElementById('shop-result-count');
    const resetBtn = document.getElementById('shop-reset-btn');
    const shopSecondsBtn = document.getElementById('shop-seconds-btn');

    const modal = document.getElementById('quick-view-modal');
    const qvImage = document.getElementById('qv-image');
    const qvCategory = document.getElementById('qv-category');
    const qvRating = document.getElementById('qv-rating');
    const qvTitle = document.getElementById('qv-title');
    const qvPrice = document.getElementById('qv-price');
    const qvDesc = document.getElementById('qv-description');
    const qvSize = document.getElementById('qv-size');
    const qvMaterial = document.getElementById('qv-material');
    const qvQty = document.getElementById('qv-qty');
    const qvDec = document.getElementById('qv-dec');
    const qvInc = document.getElementById('qv-inc');
    const qvAdd = document.getElementById('qv-add');
    const qvWishlist = document.getElementById('qv-wishlist');

    const params = new URLSearchParams(window.location.search);
    const initialCat = (params.get('cat') || 'all').toLowerCase();
    const state = {
      category: filterButtons.some((btn) => btn.dataset.category === initialCat) ? initialCat : 'all',
      search: '',
      sort: 'featured',
      maxPrice: Number(priceRange?.value || 100),
      wishlistOnly: false
    };

    let activeModalProduct = null;
    let activeModalQty = 1;

    function syncCategoryButtons() {
      filterButtons.forEach((btn) => {
        const active = btn.dataset.category === state.category;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }

    function updateWishlistCountUI() {
      const count = loadWishlist().length;
      if (wishlistLabel) {
        wishlistLabel.textContent = `WISHLIST ONLY (${count})`;
      }
    }

    function updateQuickViewTotals() {
      if (!activeModalProduct) return;
      if (qvQty) qvQty.textContent = String(activeModalQty);
      if (qvAdd) qvAdd.textContent = `ADD — $${activeModalProduct.price * activeModalQty}`;
      if (qvWishlist) {
        const saved = loadWishlist().includes(activeModalProduct.id);
        qvWishlist.textContent = saved ? '♥' : '♡';
        qvWishlist.setAttribute('aria-pressed', String(saved));
        qvWishlist.setAttribute('aria-label', saved ? 'Remove from wishlist' : 'Save to wishlist');
      }
    }

    function openQuickView(productId) {
      if (!requireSignIn('Please sign in first to view product details.')) return;
      const product = PRODUCTS.find((item) => item.id === productId);
      if (!product || !modal) return;
      activeModalProduct = product;
      activeModalQty = 1;

      if (qvImage) {
        qvImage.src = product.image;
        qvImage.alt = product.alt;
        const stage = qvImage.parentElement;
        if (stage) {
          stage.className = `${product.bgClass} flex items-center justify-center p-[20px] min-h-[320px] max-[640px]:min-h-[220px]`;
        }
      }
      if (qvCategory) qvCategory.textContent = product.category;
      if (qvRating) qvRating.textContent = `★ ${product.rating.toFixed(1)}`;
      if (qvTitle) qvTitle.textContent = product.name;
      if (qvPrice) qvPrice.textContent = `$${product.price}`;
      if (qvDesc) qvDesc.textContent = product.description;
      if (qvSize) qvSize.textContent = product.size;
      if (qvMaterial) qvMaterial.textContent = product.material;

      updateQuickViewTotals();
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      modal.setAttribute('aria-hidden', 'false');
    }

    function closeQuickView() {
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
      modal.setAttribute('aria-hidden', 'true');
      activeModalProduct = null;
    }

    function toggleWishlist(productId) {
      if (!requireSignIn('Please sign in first to save items to your wishlist.')) return;
      const list = loadWishlist();
      const idx = list.indexOf(productId);
      if (idx >= 0) {
        list.splice(idx, 1);
        window.CitraToast?.('Removed from wishlist.');
      } else {
        list.push(productId);
        window.CitraToast?.('Saved to your wishlist.');
      }
      saveWishlist(list);
      updateWishlistCountUI();
      updateQuickViewTotals();
      renderProducts();
    }

    function getFilteredProducts() {
      const wishlist = loadWishlist();
      const query = state.search.trim().toLowerCase();

      const filtered = PRODUCTS.filter((product) => {
        if (state.category !== 'all' && product.category.toLowerCase() !== state.category) {
          return false;
        }
        if (product.price > state.maxPrice) {
          return false;
        }
        if (state.wishlistOnly && !wishlist.includes(product.id)) {
          return false;
        }
        if (query) {
          const haystack = `${product.name} ${product.category} ${product.description}`.toLowerCase();
          if (!haystack.includes(query)) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
      } else if (state.sort === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
      } else if (state.sort === 'rating-desc') {
        filtered.sort((a, b) => b.rating - a.rating);
      } else if (state.sort === 'name-asc') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
      }

      return filtered;
    }

    function renderProducts() {
      if (!grid) return;
      const items = getFilteredProducts();
      const wishlist = loadWishlist();

      if (resultCount) {
        resultCount.textContent = `${items.length} OF ${PRODUCTS.length} PIECES`;
      }

      if (resetBtn) {
        const hasFilters = state.category !== 'all' || state.search.trim() !== '' || state.sort !== 'featured' || state.maxPrice < 100 || state.wishlistOnly;
        resetBtn.classList.toggle('hidden', !hasFilters);
      }

      if (!items.length) {
        grid.innerHTML = `
          <div class="col-span-full py-[42px] px-[24px] text-center border border-dashed border-[#E4E6E9] rounded-[5px] bg-[#FAFAFB]">
            <p class="text-[14px] text-[#7C8087] mb-[14px]">No handmade pieces match these filters.</p>
            <button type="button" id="shop-clear-filters" class="inline-flex items-center justify-center bg-[#F28B2D] text-white text-[11px] font-bold tracking-[0.12em] uppercase px-[22px] py-[10px] rounded-[3px] border-0 cursor-pointer hover:bg-[#D96B18]">CLEAR FILTERS</button>
          </div>
        `;
        return;
      }

      const query = state.search.trim();
      grid.innerHTML = items.map((product) => {
        const isSaved = wishlist.includes(product.id);
        return `
          <article class="shop-product-card min-w-0 p-[12px] border border-[#e8e8e8] rounded-[5px] bg-white shadow-[0_2px_8px_rgba(25,30,35,0.04)]" data-product-id="${escapeHTML(product.id)}">
            <div class="relative h-[160px] max-[760px]:h-[140px] overflow-hidden rounded-[3px] ${product.bgClass}">
              ${product.badge ? `<span class="absolute z-[1] top-[8px] left-[8px] px-[8px] py-[4px] rounded-[2px] bg-white text-[#777] text-[10px] font-bold tracking-[0.08em] shadow-[0_1px_4px_rgba(0,0,0,0.06)]">${escapeHTML(product.badge)}</span>` : ''}
              <button type="button" data-wishlist-toggle="${escapeHTML(product.id)}" aria-pressed="${isSaved}" aria-label="${isSaved ? 'Remove from wishlist' : 'Save to wishlist'}" class="absolute z-[1] top-[8px] right-[8px] w-[26px] h-[26px] border-0 rounded-full bg-white text-[#F28B2D] text-[14px] leading-none flex items-center justify-center shadow-[0_1px_4px_rgba(0,0,0,0.08)] cursor-pointer hover:scale-105">${isSaved ? '♥' : '♡'}</button>
              <img class="w-full h-full block object-contain" src="${escapeHTML(product.image)}" alt="${escapeHTML(product.alt)}">
            </div>
            <div class="flex items-center justify-between mt-[10px] mb-[4px]">
              <p class="product-category m-0 text-[#9a9a9a] text-[10px] font-bold tracking-[0.14em] uppercase">${escapeHTML(product.category)}</p>
              <span class="text-[#F28B2D] text-[11px] font-semibold tracking-[0.05em]">★ ${product.rating.toFixed(1)}</span>
            </div>
            <h2 class="overflow-hidden mt-0 mb-[4px] text-[#252729] text-[14px] font-semibold tracking-[0.04em] text-ellipsis whitespace-nowrap">${highlightMatch(product.name, query)}</h2>
            <p class="min-h-[34px] mt-0 mb-[10px] text-[#7C8087] text-[12px] leading-[1.45]">${highlightMatch(product.description, query)}</p>
            <div class="product-card-bottom flex items-center gap-[8px]">
              <strong class="mr-auto text-[#D96B18] text-[13.5px]">$${product.price}</strong>
              <button type="button" data-quick-view="${escapeHTML(product.id)}" class="px-[11px] py-[6px] rounded-[3px] bg-[#ffead8] text-[#b56b37] text-[10.5px] font-bold tracking-[0.08em] border-0 cursor-pointer hover:bg-[#f9dcc2]">VIEW</button>
              <button type="button" data-add-product="${escapeHTML(product.id)}" class="add-product px-[11px] py-[6px] rounded-[3px] bg-[#F28B2D] text-white text-[10.5px] font-bold tracking-[0.08em] border-0 cursor-pointer hover:bg-[#D96B18]">ADD</button>
            </div>
          </article>
        `;
      }).join('');
    }

    filterButtons.forEach((button) => {
      button.addEventListener('click', () => {
        if (!requireSignIn('Please sign in first to filter the shop catalog.')) return;
        state.category = button.dataset.category;
        syncCategoryButtons();
        renderProducts();
      });
    });

    searchInput?.addEventListener('focus', () => {
      if (!isSignedIn()) {
        searchInput.blur();
        requireSignIn('Please sign in first to search the catalog.');
      }
    });

    searchInput?.addEventListener('input', () => {
      if (!requireSignIn('Please sign in first to search the catalog.')) {
        searchInput.value = '';
        return;
      }
      state.search = searchInput.value;
      renderProducts();
    });

    sortSelect?.addEventListener('change', () => {
      if (!requireSignIn('Please sign in first to sort products.')) {
        sortSelect.value = state.sort;
        return;
      }
      state.sort = sortSelect.value;
      renderProducts();
    });

    priceRange?.addEventListener('input', () => {
      if (!requireSignIn('Please sign in first to filter by price.')) {
        priceRange.value = String(state.maxPrice);
        return;
      }
      state.maxPrice = Number(priceRange.value);
      if (priceLabel) priceLabel.textContent = `$${state.maxPrice}`;
      renderProducts();
    });

    wishlistCheckbox?.addEventListener('change', () => {
      if (!requireSignIn('Please sign in first to filter your wishlist.')) {
        wishlistCheckbox.checked = false;
        return;
      }
      state.wishlistOnly = wishlistCheckbox.checked;
      renderProducts();
    });

    function resetAllFilters() {
      state.category = 'all';
      state.search = '';
      state.sort = 'featured';
      state.maxPrice = 100;
      state.wishlistOnly = false;
      if (searchInput) searchInput.value = '';
      if (sortSelect) sortSelect.value = 'featured';
      if (priceRange) priceRange.value = '100';
      if (priceLabel) priceLabel.textContent = '$100';
      if (wishlistCheckbox) wishlistCheckbox.checked = false;
      syncCategoryButtons();
      renderProducts();
    }

    resetBtn?.addEventListener('click', () => {
      if (!requireSignIn('Please sign in first to reset filters.')) return;
      resetAllFilters();
    });

    shopSecondsBtn?.addEventListener('click', (event) => {
      if (!requireSignIn('Please sign in first to browse seconds.')) {
        event.preventDefault();
      }
    });

    grid?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const clearBtn = target.closest('#shop-clear-filters');
      if (clearBtn) {
        if (!requireSignIn('Please sign in first to manage filters.')) return;
        resetAllFilters();
        return;
      }

      const wishlistBtn = target.closest('[data-wishlist-toggle]');
      if (wishlistBtn) {
        toggleWishlist(wishlistBtn.getAttribute('data-wishlist-toggle'));
        return;
      }

      const viewBtn = target.closest('[data-quick-view]');
      if (viewBtn) {
        openQuickView(viewBtn.getAttribute('data-quick-view'));
        return;
      }

      const addBtn = target.closest('[data-add-product]');
      if (addBtn) {
        if (!requireSignIn('Please sign in first to add items to your bag.')) return;
        const product = PRODUCTS.find((item) => item.id === addBtn.getAttribute('data-add-product'));
        if (!product || !window.CitraBag) return;

        window.CitraBag.addItem({
          id: product.id,
          title: product.name,
          category: product.category,
          price: product.price,
          image: product.image,
          alt: product.alt
        }, 1);

        addBtn.textContent = 'ADDED';
        clearTimeout(Number(addBtn.dataset.timerId));
        addBtn.dataset.timerId = String(window.setTimeout(() => {
          addBtn.textContent = 'ADD';
        }, 900));
      }
    });

    modal?.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof Element)) return;
      if (target.closest('[data-qv-close]')) {
        closeQuickView();
      }
    });

    qvDec?.addEventListener('click', () => {
      if (activeModalQty > 1) {
        activeModalQty -= 1;
        updateQuickViewTotals();
      }
    });

    qvInc?.addEventListener('click', () => {
      if (activeModalQty < 20) {
        activeModalQty += 1;
        updateQuickViewTotals();
      }
    });

    qvAdd?.addEventListener('click', () => {
      if (!activeModalProduct || !window.CitraBag) return;
      if (!requireSignIn('Please sign in first to add items to your bag.')) return;
      window.CitraBag.addItem({
        id: activeModalProduct.id,
        title: activeModalProduct.name,
        category: activeModalProduct.category,
        price: activeModalProduct.price,
        image: activeModalProduct.image,
        alt: activeModalProduct.alt
      }, activeModalQty);
      closeQuickView();
      window.CitraBag.open();
    });

    qvWishlist?.addEventListener('click', () => {
      if (!activeModalProduct) return;
      toggleWishlist(activeModalProduct.id);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && modal && !modal.classList.contains('hidden')) {
        closeQuickView();
      }
    });

    document.addEventListener('citra:auth-changed', () => {
      if (!isSignedIn()) {
        closeQuickView();
        state.wishlistOnly = false;
        if (wishlistCheckbox) wishlistCheckbox.checked = false;
      }
      updateWishlistCountUI();
      renderProducts();
    });

    syncCategoryButtons();
    updateWishlistCountUI();
    renderProducts();

    const urlProduct = params.get('product');
    if (urlProduct) {
      openQuickView(urlProduct);
    }
  });
})();
