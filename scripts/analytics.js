export function renderStats(totals) {
  if (!totals) return;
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

export function renderTopSelling(items) {
  const body = document.getElementById("top-selling-body");
  if (!body || !items) return;

  body.innerHTML = "";
  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.sales}</td>
      <td>$${item.revenue.toLocaleString()}</td>
    `;
    body.appendChild(row);
  });
}

export function renderLocations(locations) {
  const body = document.getElementById("location-body");
  if (!body || !locations) return;

  body.innerHTML = "";
  locations.forEach((loc) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${loc.region}</td>
      <td>${loc.orders}</td>
      <td>$${loc.revenue.toLocaleString()}</td>
    `;
    body.appendChild(row);
  });
}

export function drawPieChart(canvasId, data, legendId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !data) return;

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

export function drawLineChart(canvasId, points, legendId) {
  const canvas = document.getElementById(canvasId);
  if (!canvas || !points) return;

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
