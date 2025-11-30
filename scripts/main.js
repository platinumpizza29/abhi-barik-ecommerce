import { defaultProducts, analytics } from "./data.js";
import { seedProducts, getProducts, saveProducts } from "./storage.js";
import { renderProducts } from "./products.js";
import { renderAdminTable, setupAddProductForm } from "./admin.js";
import {
  renderStats,
  renderTopSelling,
  renderLocations,
  drawPieChart,
  drawLineChart,
} from "./analytics.js";
import { setupAuthForm } from "./auth.js";
import { initNav } from "./nav.js";
import { initCart, addItemToCart } from "./cart.js";
import { renderProductDetail } from "./details.js";

function handleAddToCart(productId) {
  const product = getProducts().find((p) => p.id === productId);
  if (product) {
    addItemToCart(product);
  }
}

function renderCatalog() {
  const products = getProducts();
  renderProducts(products, {
    onAddToCart: handleAddToCart,
    onViewDetails: handleViewDetails,
  });
  renderAdminTable(products, { onDelete: handleDelete });
}

function handleDelete(productId) {
  const filtered = getProducts().filter((p) => p.id !== productId);
  saveProducts(filtered);
  renderCatalog();
}

function handleViewDetails(productId) {
  window.location.href = `product-details.html?id=${productId}`;
}

function setupAddProduct() {
  setupAddProductForm({
    onAdd: (product) => {
      const products = [...getProducts(), product];
      saveProducts(products);
      renderCatalog();
      alert(`Product "${product.name}" added (mock only).`);
    },
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const activePage = document.body.dataset.page || "";

  seedProducts(defaultProducts);
  initNav(activePage);
  initCart();

  renderCatalog();
  setupAddProduct();
  setupAuthForm("login-form", "Login");
  setupAuthForm("signup-form", "Signup");

  if (activePage === "product-detail") {
    const params = new URLSearchParams(window.location.search);
    renderProductDetail(params.get("id"));
  }

  renderStats(analytics.totals);
  renderTopSelling(analytics.topSelling);
  renderLocations(analytics.locations);
  drawPieChart("sales-pie", analytics.salesShare, "pie-legend");
  drawLineChart("revenue-line", analytics.revenueByMonth, "line-legend");
});
