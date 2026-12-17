document.addEventListener('DOMContentLoaded', () => {
  const filterButtons = document.querySelectorAll('.shop-filter-buttons [data-category]');
  const products = document.querySelectorAll('.shop-product-card');
  const resultCount = document.querySelector('.shop-results > span');

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const category = button.dataset.category.toUpperCase();
      let visibleCount = 0;

      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });

      products.forEach((product) => {
        const matches = category === 'ALL' || product.querySelector('.product-category')?.textContent.trim().toUpperCase() === category;
        product.hidden = !matches;
        if (matches) visibleCount += 1;
      });

      if (resultCount) resultCount.textContent = `${visibleCount} OF 12 PIECES`;
    });
  });
});
