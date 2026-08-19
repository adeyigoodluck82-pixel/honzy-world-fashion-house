const products = [
  {
    id: 1,
    name: 'Classic Tailored Sneaker',
    category: 'Fashion',
    price: 18500,
    emoji: '👟',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85',
    rating: '4.8',
    tag: 'Best seller'
  },
  {
    id: 2,
    name: 'Silk Edit Scarf',
    category: 'Accessories',
    price: 22000,
    emoji: '🧣',
    image: 'https://images.unsplash.com/photo-1601924994987-69e26d50dc26?auto=format&fit=crop&w=900&q=85',
    rating: '4.9',
    tag: 'New'
  },
  {
    id: 3,
    name: 'Poedgar Wrist Watch',
    category: 'Accessories',
    price: 50000,
    emoji: '⌚',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85',
    rating: '4.7',
    tag: 'Trending'
  },
  {
    id: 4,
    name: 'Structured Leather Bag',
    category: 'Accessories',
    price: 24000,
    emoji: '🎒',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=85',
    rating: '4.6',
    tag: 'Hot deal'
  },
  {
    id: 5,
    name: 'Satin Slip Dress',
    category: 'Fashion',
    price: 16800,
    emoji: '👗',
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=900&q=85',
    rating: '4.5',
    tag: 'Eco'
  },
  {
    id: 6,
    name: 'Noir Statement Heels',
    category: 'Footwear',
    price: 27000,
    emoji: '👠',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=900&q=85',
    rating: '4.8',
    tag: 'Popular'
  },
  {
    id: 7,
    name: 'Essential Cotton Tee',
    category: 'Fashion',
    price: 9500,
    emoji: '👕',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85',
    rating: '4.7',
    tag: 'Style'
  },
  {
    id: 8,
    name: 'Atelier Linen Set',
    category: 'Fashion',
    price: 32000,
    emoji: '🧥',
    image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=900&q=85',
    rating: '4.9',
    tag: 'Fresh'
  }
];

const cart = [];
const deliveryFee = 2500;

const productGrid = document.getElementById('productGrid');
const searchInput = document.getElementById('searchInput');
const categoryFilter = document.getElementById('categoryFilter');
const cartPanel = document.getElementById('cartPanel');
const overlay = document.getElementById('overlay');
const cartItemsEl = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const totalPriceEl = document.getElementById('totalPrice');
const checkoutForm = document.getElementById('checkoutForm');

function formatCurrency(value) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    maximumFractionDigits: 0
  }).format(value);
}

function populateCategories() {
  const categories = [...new Set(products.map((product) => product.category))];

  categories.forEach((category) => {
    const option = document.createElement('option');
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function getFilteredProducts() {
  const query = searchInput.value.trim().toLowerCase();
  const activeCategory = categoryFilter.value;

  return products.filter((product) => {
    const matchesText =
      product.name.toLowerCase().includes(query) || product.category.toLowerCase().includes(query);
    const matchesCategory = activeCategory === 'all' || product.category === activeCategory;

    return matchesText && matchesCategory;
  });
}

function renderProducts() {
  const filteredProducts = getFilteredProducts();

  if (!filteredProducts.length) {
    productGrid.innerHTML = '<div class="empty-cart" style="grid-column: 1 / -1;">No products match your search.</div>';
    return;
  }

  productGrid.innerHTML = filteredProducts
    .map(
      (product) => `
        <article class="product-card">
          <span class="product-badge">${product.tag}</span>
          <div class="product-visual">
            <img src="${product.image}" alt="${product.name}" loading="lazy" />
          </div>
          <h3>${product.name}</h3>
          <div class="product-meta">
            <span>${product.category}</span>
            <span>⭐ ${product.rating}</span>
          </div>
          <p class="product-price">${formatCurrency(product.price)}</p>
          <button type="button" data-id="${product.id}">Add to cart</button>
        </article>
      `
    )
    .join('');

  productGrid.querySelectorAll('button[data-id]').forEach((button) => {
    button.addEventListener('click', () => addToCart(Number(button.dataset.id)));
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);
  if (!product) return;

  const existingItem = cart.find((item) => item.id === productId);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  openCart();
}

function updateCartItem(productId, change) {
  const item = cart.find((cartItem) => cartItem.id === productId);
  if (!item) return;

  item.quantity += change;

  if (item.quantity <= 0) {
    const index = cart.findIndex((cartItem) => cartItem.id === productId);
    cart.splice(index, 1);
  }

  renderCart();
}

function getCartSubtotal() {
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
}

function renderCart() {
  if (!cart.length) {
    cartItemsEl.innerHTML = '<div class="empty-cart">Your cart is empty.<br />Add a few essentials to get started.</div>';
    cartCount.textContent = '0';
    subtotalEl.textContent = formatCurrency(0);
    totalPriceEl.textContent = formatCurrency(deliveryFee);
    return;
  }

  const phoneNumber = '09044876532';
  document.getElementById('customerPhone').value = phoneNumber;

  cartItemsEl.innerHTML = cart
    .map(
      (item) => `
        <div class="cart-item">
          <div class="cart-item-emoji">${item.emoji}</div>
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <p>${formatCurrency(item.price)} each</p>
            <div class="qty-control">
              <button type="button" data-action="decrease" data-id="${item.id}">−</button>
              <span>${item.quantity}</span>
              <button type="button" data-action="increase" data-id="${item.id}">+</button>
            </div>
          </div>
        </div>
      `
    )
    .join('');

  cartItemsEl.querySelectorAll('button[data-id]').forEach((button) => {
    const productId = Number(button.dataset.id);
    const action = button.dataset.action;

    button.addEventListener('click', () => {
      if (action === 'increase') {
        updateCartItem(productId, 1);
      } else {
        updateCartItem(productId, -1);
      }
    });
  });

  const subtotal = getCartSubtotal();
  const total = subtotal + deliveryFee;

  cartCount.textContent = String(cart.reduce((count, item) => count + item.quantity, 0));
  subtotalEl.textContent = formatCurrency(subtotal);
  totalPriceEl.textContent = formatCurrency(total);
}

function openCart() {
  cartPanel.classList.add('open');
  overlay.classList.add('show');
}

function closeCart() {
  cartPanel.classList.remove('open');
  overlay.classList.remove('show');
}

document.querySelector('.cart-button').addEventListener('click', openCart);
document.getElementById('closeCart').addEventListener('click', closeCart);
overlay.addEventListener('click', closeCart);
searchInput.addEventListener('input', renderProducts);
categoryFilter.addEventListener('change', renderProducts);

checkoutForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (!cart.length) {
    alert('Your cart is empty. Add a product before checking out.');
    return;
  }

  const name = document.getElementById('customerName').value.trim();
  const phone = document.getElementById('customerPhone').value.trim();
  const address = document.getElementById('customerAddress').value.trim();

  if (!name || !phone || !address) {
    alert('Please complete your checkout form before placing the order.');
    return;
  }

  alert(`Thank you, ${name}! Your order has been placed successfully. We will contact you on ${phone}.`);
  cart.length = 0;
  checkoutForm.reset();
  renderCart();
  closeCart();
});

populateCategories();
renderProducts();
renderCart();

const portalGate = document.getElementById('portalGate');
const portalForm = document.getElementById('portalForm');
const portalName = document.getElementById('portalName');
const portalPassword = document.getElementById('portalPassword');
const portalError = document.getElementById('portalError');
const logoutButton = document.getElementById('logoutButton');

function setPortalAccess(isAuthenticated) {
  portalGate.classList.toggle('hidden', isAuthenticated);
  document.body.classList.toggle('portal-locked', !isAuthenticated);
}

setPortalAccess(localStorage.getItem('honzyPortalAccess') === 'granted');

portalForm.addEventListener('submit', (event) => {
  event.preventDefault();

  if (portalName.value.trim().toLowerCase() === 'admin' && portalPassword.value === 'honzy2026') {
    localStorage.setItem('honzyPortalAccess', 'granted');
    portalError.textContent = '';
    portalForm.reset();
    setPortalAccess(true);
    return;
  }

  portalError.textContent = 'Incorrect name or password.';
});

logoutButton.addEventListener('click', () => {
  localStorage.removeItem('honzyPortalAccess');
  setPortalAccess(false);
  portalName.focus();
});
