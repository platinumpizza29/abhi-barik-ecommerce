const STORAGE_KEY = "mockProducts";

const defaultProducts = [
  {
    id: "p-101",
    name: "Minimal Tee",
    price: 24,
    stock: 32,
    category: "Apparel",
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p-102",
    name: "Canvas Backpack",
    price: 68,
    stock: 18,
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p-103",
    name: "Stoneware Mug",
    price: 18,
    stock: 54,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p-104",
    name: "Desk Lamp",
    price: 42,
    stock: 23,
    category: "Home",
    image:
      "https://images.unsplash.com/photo-1505692069463-5e3405e3e7ee?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "p-105",
    name: "Wireless Headphones",
    price: 129,
    stock: 11,
    category: "Electronics",
    image:
      "https://images.unsplash.com/photo-1518441902117-f4a4c86fdbae?auto=format&fit=crop&w=900&q=80",
  },
];

const analytics = {
  totals: {
    sales: 1820,
    orders: 312,
    revenue: 48290,
    customers: 874,
  },
  topSelling: [
    { name: "Minimal Tee", sales: 420, revenue: 10080 },
    { name: "Canvas Backpack", sales: 310, revenue: 21080 },
    { name: "Wireless Headphones", sales: 185, revenue: 23865 },
    { name: "Desk Lamp", sales: 152, revenue: 6384 },
  ],
  salesShare: [
    { label: "Apparel", value: 32, color: "#2563eb" },
    { label: "Accessories", value: 24, color: "#f97316" },
    { label: "Electronics", value: 18, color: "#22c55e" },
    { label: "Home", value: 26, color: "#9333ea" },
  ],
  locations: [
    { region: "US West", orders: 120, revenue: 14500 },
    { region: "US East", orders: 94, revenue: 11900 },
    { region: "EU", orders: 58, revenue: 9300 },
    { region: "APAC", orders: 40, revenue: 7600 },
  ],
  revenueByMonth: [
    { month: "Jan", value: 5200 },
    { month: "Feb", value: 6100 },
    { month: "Mar", value: 7200 },
    { month: "Apr", value: 6800 },
    { month: "May", value: 8400 },
    { month: "Jun", value: 8550 },
    { month: "Jul", value: 9100 },
    { month: "Aug", value: 9650 },
    { month: "Sep", value: 10200 },
    { month: "Oct", value: 11000 },
    { month: "Nov", value: 12500 },
    { month: "Dec", value: 13200 },
  ],
};

function seedProducts() {
  if (!localStorage.getItem(STORAGE_KEY)) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultProducts));
  }
}

function getProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error("Failed to parse products", err);
    return [];
  }
}

function saveProducts(products) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(products));
}

function renderProducts() {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  const products = getProducts();
  grid.innerHTML = "";

  products.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <div class="card-body">
        <div class="badge">${product.category}</div>
        <h3>${product.name}</h3>
        <div class="price">$${product.price.toFixed(2)}</div>
        <div class="muted">${product.stock} in stock</div>
        <button class="btn primary" type="button">Add to Cart</button>
      </div>
    `;
    grid.appendChild(card);
  });
}

function renderAdminTable() {
  const body = document.getElementById("admin-table-body");
  const empty = document.getElementById("admin-empty");
  if (!body || !empty) return;

  const products = getProducts();
  body.innerHTML = "";
  empty.style.display = products.length ? "none" : "block";

  products.forEach((product) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${product.price.toFixed(2)}</td>
      <td>${product.stock}</td>
      <td>${product.id}</td>
      <td class="actions">
        <button class="btn secondary" data-id="${product.id}">Delete</button>
      </td>
    `;
    body.appendChild(row);
  });

  body.querySelectorAll("button[data-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-id");
      const filtered = getProducts().filter((p) => p.id !== id);
      saveProducts(filtered);
      renderAdminTable();
      renderProducts();
    });
  });
}

function renderStats() {
  const { totals } = analytics;
  const format = (value) => value.toLocaleString();
  const currency = (value) => `$${value.toLocaleString()}`;

  const ids = {
    "stat-sales": format(totals.sales),
    "stat-orders": format(totals.orders),
    "stat-revenue": currency(totals.revenue),
    "stat-customers": format(totals.customers),
  };

  Object.entries(ids).forEach(([id, value]) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  });
}

function renderTopSelling() {
  const body = document.getElementById("top-selling-body");
  if (!body) return;

  body.innerHTML = "";
  analytics.topSelling.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.sales}</td>
      <td>$${item.revenue.toLocaleString()}</td>
    `;
    body.appendChild(row);
  });
}

function renderLocations() {
  const body = document.getElementById("location-body");
  if (!body) return;

  body.innerHTML = "";
  analytics.locations.forEach((loc) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${loc.region}</td>
      <td>${loc.orders}</td>
      <td>$${loc.revenue.toLocaleString()}</td>
    `;
    body.appendChild(row);
  });
}

function drawPieChart(canvasId, data, legendId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;

  const ctx = canvas.getContext("2d");
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let startAngle = -Math.PI / 2;

  data.forEach((item) => {
    const sliceAngle = (item.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, canvas.height / 2);
    ctx.arc(
      canvas.width / 2,
      canvas.height / 2,
      Math.min(canvas.width, canvas.height) / 2.2,
      startAngle,
      startAngle + sliceAngle
    );
    ctx.closePath();
    ctx.fillStyle = item.color;
    ctx.fill();
    startAngle += sliceAngle;
  });

  if (legendId) {
    const legend = document.getElementById(legendId);
    if (legend) {
      legend.innerHTML = "";
      data.forEach((item) => {
        const entry = document.createElement("div");
        entry.className = "legend-item";
        entry.innerHTML = `
          <span class="legend-swatch" style="background:${item.color}"></span>
          <span>${item.label}: ${item.value}%</span>
        `;
        legend.appendChild(entry);
      });
    }
  }
}

function drawLineChart(canvasId, points, legendId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  canvas.width = canvas.clientWidth;
  canvas.height = canvas.clientHeight;
  const ctx = canvas.getContext("2d");
  const padding = 36;
  const maxValue = Math.max(...points.map((p) => p.value));
  const minValue = Math.min(...points.map((p) => p.value));
  const range = maxValue - minValue || 1;

  const xStep =
    points.length > 1
      ? (canvas.width - padding * 2) / (points.length - 1)
      : canvas.width - padding * 2;

  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(padding, padding);
  ctx.lineTo(padding, canvas.height - padding);
  ctx.lineTo(canvas.width - padding, canvas.height - padding);
  ctx.stroke();

  ctx.strokeStyle = "#2563eb";
  ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
  ctx.lineWidth = 2;
  ctx.beginPath();

  points.forEach((point, index) => {
    const x = padding + index * xStep;
    const y =
      canvas.height -
      padding -
      ((point.value - minValue) / range) * (canvas.height - padding * 2);
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();

  ctx.lineTo(canvas.width - padding, canvas.height - padding);
  ctx.lineTo(padding, canvas.height - padding);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#0f172a";
  ctx.font = "12px sans-serif";
  points.forEach((point, index) => {
    const x = padding + index * xStep;
    const y =
      canvas.height -
      padding -
      ((point.value - minValue) / range) * (canvas.height - padding * 2);
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fill();
  });

  if (legendId) {
    const legend = document.getElementById(legendId);
    if (legend) {
      legend.innerHTML = "";
      const item = document.createElement("div");
      item.className = "legend-item";
      item.innerHTML = `
        <span class="legend-swatch" style="background:#2563eb"></span>
        <span>Revenue</span>
      `;
      legend.appendChild(item);
    }
  }
}

function setupAddProductForm() {
  const form = document.getElementById("add-product-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const product = {
      id: `p-${Math.floor(Math.random() * 9000 + 1000)}`,
      name: data.get("name"),
      price: Number(data.get("price") || 0),
      stock: Number(data.get("stock") || 0),
      category: data.get("category") || "General",
      image:
        data.get("image") ||
        "https://images.unsplash.com/photo-1542293787938-4d272614d4d3?auto=format&fit=crop&w=900&q=80",
    };

    const products = getProducts();
    products.push(product);
    saveProducts(products);
    form.reset();
    renderAdminTable();
    renderProducts();
    alert(`Product "${product.name}" added (mock only).`);
  });
}

function setupAuthForm(formId, actionLabel) {
  const form = document.getElementById(formId);
  if (!form) return;

  const message = document.getElementById("auth-message");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const email = data.get("email");
    const name = data.get("name");
    const text =
      actionLabel === "Signup"
        ? `Signup successful for ${name || "new user"} (${email}).`
        : `Logged in as ${email}.`;
    if (message) {
      message.textContent = `${text} No backend is wired—this is a mock flow.`;
    } else {
      alert(text);
    }
    form.reset();
  });
}

function setupNavToggle() {
  const nav = document.getElementById("nav-links");
  const toggle = document.querySelector(".menu-toggle");
  const close = document.querySelector(".nav-close");
  if (!nav || !toggle) return;

  toggle.addEventListener("click", () => {
    nav.classList.toggle("open");
  });

  if (close) {
    close.addEventListener("click", () => nav.classList.remove("open"));
  }

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => nav.classList.remove("open"));
  });
}

function setupCartButtons() {
  document.querySelectorAll(".cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      alert("Cart is a mock in this demo. Add a backend or local cart to enable.");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  seedProducts();
  renderProducts();
  renderAdminTable();
  setupAddProductForm();
  setupAuthForm("login-form", "Login");
  setupAuthForm("signup-form", "Signup");
  renderStats();
  renderTopSelling();
  renderLocations();
  drawPieChart("sales-pie", analytics.salesShare, "pie-legend");
  drawLineChart("revenue-line", analytics.revenueByMonth, "line-legend");
  setupNavToggle();
  setupCartButtons();
});
