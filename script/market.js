// Market page logic: render products, filtering, simple cart count
(function () {
  const productsEl = document.getElementById('products');
  const cartCountEl = document.getElementById('cartCount');
  const searchInput = document.getElementById('searchInput');
  const sortSelect = document.getElementById('sortSelect');
  const typeSelect = document.getElementById('typeSelect');

  if (!productsEl) return;

  const products = [
    { id: 1, name: '80 Robux', price: 15000, type: 'direct', popular: true },
    { id: 2, name: '400 Robux', price: 70000, type: 'direct', popular: true },
    { id: 3, name: '800 Robux', price: 135000, type: 'direct' },
    { id: 4, name: '1700 Robux', price: 275000, type: 'direct' },
    { id: 5, name: 'Gift Card 10 USD', price: 165000, type: 'gift', popular: true },
    { id: 6, name: 'Gift Card 25 USD', price: 390000, type: 'gift' },
  ];

  let cartCount = 0;

  function formatIDR(num) {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(num);
  }

  function createCard(product) {
    const card = document.createElement('div');
    card.className = 'card product-card';
    const tags = [];
    tags.push(`<span class=\"tag-badge tag-${product.type === 'gift' ? 'gift' : 'topup'}\">${product.type === 'gift' ? 'Gift Card' : 'Top Up'}</span>`);
    if (product.popular) tags.push(`<span class=\"tag-badge tag-popular\">Populer</span>`);
    card.innerHTML = `
      <div class="thumb">[ image ${product.name} ]</div>
      <div class="mt-16">
        <div class="card-title">${product.name}</div>
        <div class="price mt-8">${formatIDR(product.price)}</div>
        <div class="tags-inline mt-8">${tags.join('')}</div>
      </div>
      <div class="mt-16">
        <button class="btn btn-primary shadow-brutal btn-block" data-id="${product.id}">Tambah ke Keranjang</button>
      </div>
    `;
    return card;
  }

  function render(list) {
    productsEl.innerHTML = '';
    list.forEach(p => productsEl.appendChild(createCard(p)));
  }

  function applyFilters() {
    const q = (searchInput?.value || '').toLowerCase();
    const type = typeSelect?.value || 'all';
    let list = products.filter(p => p.name.toLowerCase().includes(q));
    if (type !== 'all') list = list.filter(p => p.type === type);

    const sort = sortSelect?.value || 'popular';
    if (sort === 'popular') list = list.sort((a, b) => (b.popular === true) - (a.popular === true));
    if (sort === 'price-asc') list = list.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') list = list.sort((a, b) => b.price - a.price);
    render(list);
  }

  function handleAddToCart(e) {
    const btn = e.target.closest('button[data-id]');
    if (!btn) return;
    cartCount += 1;
    if (cartCountEl) cartCountEl.textContent = String(cartCount);
    try { showToast('Ditambahkan ke keranjang'); } catch (e) {}
  }

  productsEl.addEventListener('click', handleAddToCart);
  searchInput?.addEventListener('input', applyFilters);
  sortSelect?.addEventListener('change', applyFilters);
  typeSelect?.addEventListener('change', applyFilters);

  render(products);
})();


