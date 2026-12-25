const yearEl = document.querySelector("#year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

themeToggle?.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
});

let stock = 12;
const stockCount = document.querySelector("#stock-count");
const stockMessage = document.querySelector("#stock-message");

function renderStock() {
  if (stockCount) stockCount.textContent = stock;
  if (!stockMessage) return;

  if (stock === 0) {
    stockMessage.textContent = "Out of stock — time to reorder.";
  } else if (stock <= 3) {
    stockMessage.textContent = "Low stock warning.";
  } else {
    stockMessage.textContent = "Stock looks healthy.";
  }
}

document.querySelector("#add-stock")?.addEventListener("click", () => {
  stock += 1;
  renderStock();
});

document.querySelector("#sell-stock")?.addEventListener("click", () => {
  stock = Math.max(0, stock - 1);
  renderStock();
});

renderStock();
