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
  },
  {
    id: 5,
    name: "Wireless Gaming Mouse RGB",
    price: 1950,
    oldPrice: 3200,
    discount: "-39%",
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=400"
  },
  {
    id: 6,
    name: "Women's Floral Summer Dress",
    price: 2850,
    oldPrice: 4500,
    discount: "-37%",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400"
  },
  {
    id: 7,
    name: "LED Desk Lamp with USB",
    price: 1650,
    oldPrice: 2800,
    discount: "-41%",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400"
  },
  {
    id: 8,
    name: "Men's Leather Wallet RFID",
    price: 1350,
    oldPrice: 2200,
    discount: "-39%",
    image: "https://images.unsplash.com/photo-1627123424575-188b556a8eb6?w=400"
  },
  {
    id: 9,
    name: "Portable Bluetooth Speaker Mini",
    price: 1850,
    oldPrice: 3000,
    discount: "-38%",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400"
  },
  {
    id: 10,
    name: "Stainless Steel Water Bottle",
    price: 950,
    oldPrice: 1600,
    discount: "-41%",
    image: "https://images.unsplash.com/photo-1602143407151-cd19b576c1de?w=400"
  },
  {
    id: 11,
    name: "Kids Educational Robot Toy",
    price: 3500,
    oldPrice: 5800,
    discount: "-40%",
    image: "https://images.unsplash.com/photo-1535378917042-10f27f69fa46?w=400"
  },
  {
    id: 12,
    name: "Ladies Perfume Gift Set",
    price: 2250,
    oldPrice: 3800,
    discount: "-41%",
    image: "https://images.unsplash.com/photo-1541643600914-78b0843814bd?w=400"
  },
  {
    id: 13,
    name: "Car Phone Holder Magnetic",
    price: 750,
    oldPrice: 1300,
    discount: "-42%",
    image: "https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=400"
  },
  {
    id: 14,
    name: "Kitchen Knife Set 5 Pieces",
    price: 3200,
    oldPrice: 5000,
    discount: "-36%",
    image: "https://images.unsplash.com/photo-1593618998190-e752c8b5e395?w=400"
  },
  {
    id: 15,
    name: "Men's Sports Running Jacket",
    price: 4500,
    oldPrice: 7200,
    discount: "-37%",
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400"
  },
  {
    id: 16,
    name: "Cotton Bed Sheet Queen Size",
    price: 2650,
    oldPrice: 4200,
    discount: "-37%",
    image: "https://images.unsplash.com/photo-1522771739844-2a97cd45552d?w=400"
  },
  {
    id: 17,
    name: "Motorcycle Helmet Lock for Handlebars, Keyed",
    price: 572,
    oldPrice: 650,
    discount: "-12%",
    image: "https://m.media-amazon.com/images/I/710lU7v6ouL._AC_UF1000,1000_QL80_FMwebp_.webp",
    fallbackImage: "images/helmet-lock.svg"
  }
];

const WHATSAPP_ORDER_NUMBER = "94785967983";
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
    const orderLink = document.createElement("a");
    const message = `Hello, I would like to order: ${item.name} (Rs. ${item.price.toLocaleString()}).`;
    orderLink.className = "whatsapp-order";
    orderLink.href = `https://wa.me/${WHATSAPP_ORDER_NUMBER}?text=${encodeURIComponent(message)}`;
    orderLink.target = "_blank";
    orderLink.rel = "noopener noreferrer";
    orderLink.textContent = "Order on WhatsApp";
    card.appendChild(orderLink);

    const productImage = card.querySelector(".product-img");
    if (item.fallbackImage) {
      productImage.addEventListener("error", () => {
        productImage.src = item.fallbackImage;
      }, { once: true });
    }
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

// Automatic Hero Offer Carousel
function startBannerCarousel() {
  const carousel = document.getElementById("bannerCarousel");
  if (!carousel) return;

  const slides = Array.from(carousel.querySelectorAll(".banner-slide"));
  const dotsContainer = carousel.querySelector(".carousel-dots");
  let currentSlide = 0;
  let timer;

  slides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot${index === 0 ? " active" : ""}`;
    dot.setAttribute("aria-label", `Show offer ${index + 1}`);
    dot.addEventListener("click", () => showSlide(index, true));
    dotsContainer.appendChild(dot);
  });

  const dots = Array.from(dotsContainer.children);

  function showSlide(index, restartTimer = false) {
    slides[currentSlide].classList.remove("active");
    dots[currentSlide].classList.remove("active");

    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dots[currentSlide].classList.add("active");

    if (restartTimer) {
      clearInterval(timer);
      timer = setInterval(() => showSlide(currentSlide + 1), 4000);
    }
  }

  carousel.querySelector(".carousel-prev").addEventListener("click", () => {
    showSlide(currentSlide - 1, true);
  });

  carousel.querySelector(".carousel-next").addEventListener("click", () => {
    showSlide(currentSlide + 1, true);
  });

  timer = setInterval(() => showSlide(currentSlide + 1), 4000);
}

startBannerCarousel();

function startSnowfall() {
  const snowfall = document.getElementById("snowfall");
  if (!snowfall || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const snowColors = ["#ffffff", "#b8f2ff", "#a7f3d0", "#fde68a", "#fbcfe8", "#c4b5fd", "#bfdbfe"];
  const flakeCount = 56;
  for (let index = 0; index < flakeCount; index++) {
    const dot = document.createElement("span");
    dot.className = "snow-dot";
    dot.style.setProperty("--snow-x", `${Math.random() * 100}%`);
    dot.style.setProperty("--snow-size", `${4 + Math.random() * 6}px`);
    dot.style.setProperty("--snow-color", snowColors[index % snowColors.length]);
    dot.style.setProperty("--snow-duration", `${8 + Math.random() * 12}s`);
    dot.style.setProperty("--snow-delay", `${-Math.random() * 20}s`);
    dot.style.setProperty("--snow-drift", `${-50 + Math.random() * 100}px`);
    dot.style.setProperty("--snow-opacity", `${0.6 + Math.random() * 0.35}`);
    snowfall.appendChild(dot);
  }
}

startSnowfall();
