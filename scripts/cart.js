const CART_KEY = "mockCart";

export function getCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to parse cart", err);
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

function getTotals(cart) {
  const items = cart.reduce((sum, item) => sum + item.quantity, 0);
  const value = cart.reduce((sum, item) => sum + item.quantity * item.price, 0);
  return { items, value };
}

export function renderCartCount(cart = getCart()) {
  const { items } = getTotals(cart);
  document.querySelectorAll(".cart-count").forEach((badge) => {
    badge.textContent = items.toString();
  });
}

export function renderCartPanel() {
  const cart = getCart();
  renderCartCount(cart);

  const panel = document.getElementById("cart-panel");
  if (!panel) return;

  const itemsContainer = document.getElementById("cart-items");
  const empty = document.getElementById("cart-empty");
  const totalEl = document.getElementById("cart-total");
  const clearBtn = document.getElementById("clear-cart");

  const { items, value } = getTotals(cart);

  if (empty) empty.style.display = cart.length ? "none" : "block";
  if (totalEl) totalEl.textContent = `Total: $${value.toFixed(2)} (${items} items)`;
  if (clearBtn) clearBtn.disabled = cart.length === 0;

  if (!itemsContainer) return;
  itemsContainer.innerHTML = "";

  cart.forEach((item) => {
    const row = document.createElement("div");
    row.className = "cart-item";
    row.innerHTML = `
      <div>
        <div class="cart-item-title">${item.name}</div>
        <div class="muted">$${item.price.toFixed(2)} each</div>
      </div>
      <div class="cart-item-actions">
        <button class="qty-btn" data-action="decrement" data-id="${item.id}" aria-label="Decrease quantity">-</button>
        <span>${item.quantity}</span>
        <button class="qty-btn" data-action="increment" data-id="${item.id}" aria-label="Increase quantity">+</button>
        <button class="btn secondary" data-action="remove" data-id="${item.id}" type="button">Remove</button>
      </div>
    `;
    itemsContainer.appendChild(row);
  });

  itemsContainer.querySelectorAll("button[data-action]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const action = btn.getAttribute("data-action");
      if (action === "increment") updateQuantity(id, 1);
      if (action === "decrement") updateQuantity(id, -1);
      if (action === "remove") removeItem(id);
    });
  });

  if (clearBtn && !clearBtn.dataset.bound) {
    clearBtn.addEventListener("click", () => {
      clearCart();
    });
    clearBtn.dataset.bound = "true";
  }
}

export function addItemToCart(product) {
  const cart = getCart();
  const existing = cart.find((item) => item.id === product.id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: Number(product.price),
      quantity: 1,
    });
  }
  saveCart(cart);
  renderCartPanel();
}

function updateQuantity(id, delta) {
  const cart = getCart();
  const item = cart.find((entry) => entry.id === id);
  if (!item) return;
  item.quantity = Math.max(1, item.quantity + delta);
  saveCart(cart);
  renderCartPanel();
}

function removeItem(id) {
  const filtered = getCart().filter((item) => item.id !== id);
  saveCart(filtered);
  renderCartPanel();
}

function clearCart() {
  saveCart([]);
  renderCartPanel();
}

function setupCartButtons() {
  const cartButtons = document.querySelectorAll(".cart-btn");
  if (!cartButtons.length) return;

  cartButtons.forEach((btn) => {
    btn.addEventListener("click", (event) => {
      const panel = document.getElementById("cart-panel");
      if (panel) {
        event.preventDefault();
        panel.scrollIntoView({ behavior: "smooth" });
        panel.classList.add("cart-panel--pulse");
        setTimeout(() => panel.classList.remove("cart-panel--pulse"), 900);
        return;
      }

      const isLink = btn.tagName && btn.tagName.toLowerCase() === "a" && btn.getAttribute("href");
      if (isLink) return;

      const cart = getCart();
      const { items, value } = getTotals(cart);
      const text = items
        ? `Cart has ${items} item(s) totaling $${value.toFixed(2)}. Open the Cart page to review.`
        : "Your cart is empty. Head to Products to add items.";
      alert(text);
    });
  });
}

export function initCart() {
  renderCartPanel();
  setupCartButtons();
}
