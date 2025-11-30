import { getProducts } from "./storage.js";
import { addItemToCart } from "./cart.js";

export function renderProductDetail(productId) {
  const content = document.getElementById("detail-content");
  const empty = document.getElementById("detail-empty");
  if (!content && !empty) return;

  const product = getProducts().find((p) => p.id === productId);

  if (!product) {
    if (content) content.style.display = "none";
    if (empty) empty.style.display = "block";
    return;
  }

  if (empty) empty.style.display = "none";
  if (content) content.style.display = "grid";

  const image = document.getElementById("detail-image");
  const category = document.getElementById("detail-category");
  const title = document.getElementById("detail-title");
  const price = document.getElementById("detail-price");
  const stock = document.getElementById("detail-stock");
  const idLabel = document.getElementById("detail-id");

  if (image) {
    image.src = product.image;
    image.alt = product.name;
  }
  if (category) category.textContent = product.category;
  if (title) title.textContent = product.name;
  if (price) price.textContent = `$${Number(product.price).toFixed(2)}`;
  if (stock) stock.textContent = `${product.stock} in stock`;
  if (idLabel) idLabel.textContent = `Product ID: ${product.id}`;

  const addBtn = document.getElementById("detail-add-to-cart");
  if (addBtn && !addBtn.dataset.bound) {
    addBtn.addEventListener("click", () => {
      addItemToCart(product);
    });
    addBtn.dataset.bound = "true";
  }
}
