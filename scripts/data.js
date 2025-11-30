export const defaultProducts = [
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

export const analytics = {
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
