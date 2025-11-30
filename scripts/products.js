export function renderProducts(products, { onAddToCart, onViewDetails } = {}) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  grid.innerHTML = "";
  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="card-body">
        <div class="badge">${product.category}</div>
        <h3>${product.name}</h3>
        <div class="price">$${Number(product.price).toFixed(2)}</div>
        <div class="muted">${product.stock} in stock</div>
        <div class="card-actions">
          <button class="btn secondary" data-detail-id="${product.id}" type="button">View Details</button>
          <button class="btn primary" data-product-id="${product.id}" type="button">Add to Cart</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });

  grid.querySelectorAll("button[data-product-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-product-id");
      if (onAddToCart) onAddToCart(id);
    });
  });

  grid.querySelectorAll("button[data-detail-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-detail-id");
      if (onViewDetails) {
        onViewDetails(id);
      } else {
        window.location.href = `product-details.html?id=${id}`;
      }
    });
  });
}
