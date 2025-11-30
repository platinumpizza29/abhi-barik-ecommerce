export function renderAdminTable(products, { onDelete } = {}) {
  const body = document.getElementById("admin-table-body");
  const empty = document.getElementById("admin-empty");
  if (!body || !empty) return;

  body.innerHTML = "";
  empty.style.display = products.length ? "none" : "block";

  products.forEach((product) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${product.name}</td>
      <td>${product.category}</td>
      <td>$${Number(product.price).toFixed(2)}</td>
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
      if (onDelete) onDelete(id);
    });
  });
}

export function setupAddProductForm({ onAdd } = {}) {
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

    if (onAdd) {
      onAdd(product);
    }
    form.reset();
  });
}
