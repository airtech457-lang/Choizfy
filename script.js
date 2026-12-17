// Sample Products (Replace image links & prices with your real products)
const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Earbuds Pro",
    price: 2450,
    oldPrice: 4500,
    discount: "-45%",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400"
  },
  {
    id: 2,
    name: "Smart Watch Fitness Tracker",
    price: 3890,
    oldPrice: 6000,
    discount: "-35%",
    image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400"
  },
  {
    id: 3,
    name: "Men's Casual Running Shoes",
    price: 4200,
    oldPrice: 7000,
    discount: "-40%",
    image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=400"
  },
  {
    id: 4,
    name: "Fast USB-C 20W Charger Adapter",
    price: 1250,
    oldPrice: 2500,
    discount: "-50%",
    image: "https://images.unsplash.com/photo-1583863788434-e5855657e2ca?w=400"
  }
];

let cartCount = 0;

// Render Products into Grid
function displayProducts(list) {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = "";

  if (list.length === 0) {
    grid.innerHTML = "<p style='grid-column: span 2; text-align:center; color:#666;'>No products found.</p>";
    return;
  }

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "product-card";
    card.innerHTML = `
      <div>
        <img src="${item.image}" alt="${item.name}" class="product-img" />
        <div class="product-title">${item.name}</div>
        <div class="product-price">Rs. ${item.price.toLocaleString()}</div>
        <div>
          <span class="old-price">Rs. ${item.oldPrice.toLocaleString()}</span>
          <span class="discount">${item.discount}</span>
        </div>
      </div>
      <button class="add-btn" onclick="addToCart('${item.name}')">Add to Cart</button>
    `;
    grid.appendChild(card);
  });
}

// Add to Cart + Toast Popup
function addToCart(productName) {
  cartCount++;
  document.getElementById("cartCount").textContent = cartCount;

  const toast = document.getElementById("toast");
  toast.textContent = `Added "${productName}" to cart!`;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

// Live Search Filter
document.getElementById("searchInput").addEventListener("input", function () {
  const query = this.value.toLowerCase().trim();
  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(query)
  );
  displayProducts(filtered);
});

// Flash Sale Countdown Timer (Resets daily at midnight)
function startFlashTimer() {
  function updateTimer() {
    const now = new Date();
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const diff = endOfDay - now;

    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("hours").textContent = String(hours).padStart(2, "0");
    document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
    document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

// Run on page load
displayProducts(products);
startFlashTimer();
