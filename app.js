const STORE_PHONE = "917982239378";
const STORE_NAME = "Winwon Accessories Store";

const CATEGORIES = [
  "All",
  "Audio & Speakers",
  "Cables & Stands",
  "Smart Gadgets & Solar",
  "3D Magnifier",
  "Gents Wallets & Belts",
  "Artificial Jewellery"
];

// Clean inline SVG fallbacks for items without dedicated photo files
const SVGS = {
  solarLamp: `
    <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Solar Rechargeable LED Lamp">
      <rect width="240" height="180" rx="14" fill="#F1F5F9"/>
      <circle cx="120" cy="96" r="56" fill="#FEF3C7"/>
      <rect x="82" y="28" width="76" height="14" rx="5" fill="#1E293B"/>
      <path d="M90 32H150" stroke="#38BDF8" stroke-width="2" stroke-dasharray="6 4"/>
      <rect x="78" y="42" width="84" height="84" rx="16" fill="#FDE68A" stroke="#F59E0B" stroke-width="3"/>
      <circle cx="120" cy="84" r="22" fill="#FFFBEB" stroke="#F59E0B" stroke-width="2.5"/>
      <path d="M120 68V100M104 84H136" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="74" y="124" width="92" height="22" rx="8" fill="#0F172A"/>
      <circle cx="120" cy="135" r="4" fill="#22C55E"/>
      <path d="M92 28C92 18 148 18 148 28" stroke="#475569" stroke-width="4" stroke-linecap="round"/>
    </svg>`,
  smartGadget: `
    <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Smart Gadget Watch & Power Bank">
      <rect width="240" height="180" rx="14" fill="#F1F5F9"/>
      <rect x="46" y="42" width="66" height="96" rx="12" fill="#0F172A"/>
      <rect x="54" y="52" width="50" height="70" rx="6" fill="#1E293B"/>
      <circle cx="79" cy="87" r="16" stroke="#38BDF8" stroke-width="3"/>
      <path d="M79 77V88L86 92" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="134" y="34" width="54" height="112" rx="10" fill="#334155"/>
      <rect x="142" y="46" width="38" height="22" rx="4" fill="#0F172A"/>
      <text x="161" y="61" text-anchor="middle" fill="#22C55E" font-size="11" font-family="sans-serif" font-weight="bold">100%</text>
      <circle cx="161" cy="128" r="7" fill="#F59E0B"/>
    </svg>`,
  powerAdapter: `
    <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fast Charger and Mobile Accessories">
      <rect width="240" height="180" rx="14" fill="#F1F5F9"/>
      <rect x="78" y="48" width="84" height="84" rx="18" fill="#0F172A"/>
      <rect x="92" y="64" width="56" height="32" rx="6" fill="#1E293B"/>
      <path d="M124 68L114 81H122L118 92L129 79H121L124 68Z" fill="#F59E0B"/>
      <rect x="104" y="106" width="32" height="10" rx="4" fill="#38BDF8"/>
      <rect x="96" y="30" width="10" height="18" rx="3" fill="#94A3B8"/>
      <rect x="134" y="30" width="10" height="18" rx="3" fill="#94A3B8"/>
    </svg>`,
  neckband: `
    <svg viewBox="0 0 240 180" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bluetooth Neckband Earphone">
      <rect width="240" height="180" rx="14" fill="#F1F5F9"/>
      <path d="M72 44C52 68 54 112 76 130C88 140 100 132 100 120" stroke="#0F172A" stroke-width="11" stroke-linecap="round"/>
      <path d="M168 44C188 68 186 112 164 130C152 140 140 132 140 120" stroke="#0F172A" stroke-width="11" stroke-linecap="round"/>
      <path d="M72 44C92 22 148 22 168 44" stroke="#334155" stroke-width="12" stroke-linecap="round"/>
      <circle cx="102" cy="120" r="10" fill="#F59E0B"/>
      <circle cx="138" cy="120" r="10" fill="#F59E0B"/>
      <circle cx="70" cy="108" r="4" fill="#38BDF8"/>
    </svg>`
};

const PRODUCTS = [
  {
    id: "bt-speaker-01",
    name: "Winwon BassPro Portable Bluetooth Speaker",
    category: "Audio & Speakers",
    tag: "Bluetooth Speaker",
    price: 699,
    mrp: 1299,
    image: "images/bluetooth-audio.jpg",
    shortDesc: "Deep punchy bass, wireless Bluetooth 5.3, FM/USB/TF card support & long battery backup.",
    specs: [
      "10W High-Bass Dynamic Driver",
      "Up to 6-8 Hours Playtime",
      "Bluetooth, Aux, USB & SD Card Support",
      "Compact Travel-Friendly Fabric Design"
    ]
  },
  {
    id: "bt-tws-02",
    name: "Winwon AirBeat TWS Bluetooth Earphones",
    category: "Audio & Speakers",
    tag: "Bluetooth Earphone",
    price: 599,
    mrp: 1199,
    image: "images/bluetooth-audio.jpg",
    shortDesc: "True wireless earbuds with charging case, touch controls, clear mic & fast Type-C charging.",
    specs: [
      "Bluetooth 5.3 Instant Auto-Pairing",
      "20+ Hours Combined Backup with Case",
      "HD Calling Mic & Touch Control",
      "Sweat-Resistant Daily Fit"
    ]
  },
  {
    id: "bt-neckband-03",
    name: "Winwon Pro Magnetic Bluetooth Neckband",
    category: "Audio & Speakers",
    tag: "Bluetooth Earphone",
    price: 499,
    mrp: 999,
    svg: SVGS.neckband,
    shortDesc: "Lightweight magnetic earbuds neckband with extra bass and all-day battery life.",
    specs: [
      "Magnetic On/Off Earbuds",
      "Up to 24 Hours Music & Talktime",
      "Flexible Soft Silicone Neckband",
      "Fast Charge Support"
    ]
  },
  {
    id: "wire-earphone-04",
    name: "Winwon HD Bass Wired Earphone (3.5mm / Type-C)",
    category: "Audio & Speakers",
    tag: "Wire Earphone",
    price: 199,
    mrp: 399,
    image: "images/cable-earphone.jpg",
    shortDesc: "Tangle-free wired earphone with inline mic, call button & crisp stereo sound.",
    specs: [
      "Available in 3.5mm Jack & Type-C",
      "In-Line Microphone & Call Control",
      "Noise-Isolating Soft Ear Tips",
      "Strong Strain-Relief Cable"
    ]
  },
  {
    id: "data-cable-05",
    name: "Winwon 65W Braided Fast Data Cable",
    category: "Cables & Stands",
    tag: "Data Cable",
    price: 149,
    mrp: 299,
    image: "images/cable-earphone.jpg",
    shortDesc: "Heavy-duty nylon braided USB cable for super-fast charging and high-speed data sync.",
    specs: [
      "Supports Type-C, Micro USB & iPhone",
      "Up to 65W Fast Charge Compatible",
      "1.2m Tangle-Free Nylon Braided Wire",
      "Reinforced Metal Connectors"
    ]
  },
  {
    id: "mobile-stand-06",
    name: "Winwon 360° Foldable Metal Mobile Stand",
    category: "Cables & Stands",
    tag: "Mobile Stand",
    price: 179,
    mrp: 399,
    image: "images/stand-magnifier.jpg",
    shortDesc: "Sturdy adjustable desk stand for smartphones & tablets — ideal for study, office & reels.",
    specs: [
      "Heavy Anti-Slip Base with Silicone Pads",
      "Dual-Angle Adjustable Height & Tilt",
      "Pocket-Size Foldable Design",
      "Works with All 4\" to 11\" Devices"
    ]
  },
  {
    id: "3d-magnifier-07",
    name: "Winwon 12-Inch 3D Mobile Screen Magnifier",
    category: "3D Magnifier",
    tag: "3D Mobile Magnifier",
    price: 249,
    mrp: 599,
    image: "images/stand-magnifier.jpg",
    shortDesc: "Enlarges your phone screen 3X–4X in crisp HD for comfortable movies, cricket & kids' study.",
    specs: [
      "12-Inch HD Acrylic Fresnel Lens",
      "Reduces Eye Strain from Small Screens",
      "Foldable & Lightweight (No Battery Needed)",
      "Universal Phone Holder Slot"
    ]
  },
  {
    id: "solar-lamp-08",
    name: "Winwon Solar Rechargeable LED Camping & Study Lamp",
    category: "Smart Gadgets & Solar",
    tag: "Solar Lamp",
    price: 399,
    mrp: 799,
    svg: SVGS.solarLamp,
    shortDesc: "Dual-charging solar + USB emergency lantern with bright 360° LED light and hanging hook.",
    specs: [
      "Built-in Top Solar Panel + USB Port",
      "6–10 Hours Backup on Full Charge",
      "Multi-Mode Brightness Control",
      "Ideal for Home Backup, Shop & Outdoor"
    ]
  },
  {
    id: "smart-gadget-09",
    name: "Winwon Smart Calling Watch & Fitness Band",
    category: "Smart Gadgets & Solar",
    tag: "Smart Gadget",
    price: 899,
    mrp: 1799,
    image: "images/smart-gadgets.jpg",
    shortDesc: "Full-touch smart gadget watch with Bluetooth calling, notifications, step tracker & sleek straps.",
    specs: [
      "HD Full-Touch Display",
      "Bluetooth Call & WhatsApp Alerts",
      "Heart Rate, Steps & Sleep Tracking",
      "Works with Android & iPhone"
    ]
  },
  {
    id: "mobile-acc-10",
    name: "Winwon Fast Mobile Charger & 10000mAh Accessories",
    category: "Cables & Stands",
    tag: "Mobile Accessories",
    price: 449,
    mrp: 899,
    image: "images/smart-gadgets.jpg",
    shortDesc: "High-speed mobile wall adapter, power bank, car holders, OTG connectors, tempered glass & daily essentials.",
    specs: [
      "Over-Voltage & Short-Circuit Protection",
      "Fast USB / Type-C Output",
      "Compact Travel-Ready Body",
      "All Mobile Accessory Varieties Available"
    ]
  },
  {
    id: "wallet-belt-11",
    name: "Winwon Gents Leather Wallet & Belt Combo",
    category: "Gents Wallets & Belts",
    tag: "Gents Wallets & Belts",
    price: 549,
    mrp: 1099,
    image: "images/wallets-belts.jpg",
    shortDesc: "Stylish men's bifold wallet paired with a durable formal/casual belt — great for daily use & gifting.",
    specs: [
      "Multiple Card Slots & Cash Compartments",
      "Smooth Heavy-Duty Metal Buckle Belt",
      "Available Individually or as Gift Combo",
      "Classic Black & Tan Brown Shades"
    ]
  },
  {
    id: "jewellery-12",
    name: "Winwon Royal Kundan & Gold-Plated Artificial Jewellery",
    category: "Artificial Jewellery",
    tag: "Artificial Jewellery",
    price: 449,
    mrp: 999,
    image: "images/artificial-jewellery.jpg",
    shortDesc: "Elegant wedding, festive & party-wear necklace set with matching jhumka earrings & bangles.",
    specs: [
      "Skin-Friendly Micro Gold-Plated Finish",
      "Includes Necklace, Jhumkas & Matching Details",
      "Lightweight & Comfortable All-Day Wear",
      "Daily Wear & Bridal Styles Available"
    ]
  }
];
let activeCategory = "All";
let searchQuery = "";
let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("winwon_cart_v1") || "[]");
} catch (err) {
  cart = [];
}

const productsGrid = document.getElementById("productsGrid");
const categoryPills = document.getElementById("categoryPills");
const searchInput = document.getElementById("searchInput");
const resultCount = document.getElementById("resultCount");
const cartCountEl = document.getElementById("cartCount");
const cartItemsEl = document.getElementById("cartItems");
const cartTotalEl = document.getElementById("cartTotal");
const cartDrawer = document.getElementById("cartDrawer");
const productModal = document.getElementById("productModal");
const modalContent = document.getElementById("modalContent");
const modalCategory = document.getElementById("modalCategory");
const overlay = document.getElementById("overlay");
const toastEl = document.getElementById("toast");

document.getElementById("yearNow").textContent = new Date().getFullYear();

function formatINR(amount) {
  return "₹" + Number(amount).toLocaleString("en-IN");
}

function getDiscountPercent(price, mrp) {
  return Math.round(((mrp - price) / mrp) * 100);
}

function renderVisual(product) {
  if (product.image) {
    const src =
      (window.WINWON_EMBEDDED_IMAGES && window.WINWON_EMBEDDED_IMAGES[product.image]) ||
      product.image;
    return `<img src="${src}" alt="${product.name}" loading="lazy" />`;
  }
  return product.svg || SVGS.smartGadget;
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
}

function renderCategories() {
  categoryPills.innerHTML = CATEGORIES.map(
    (cat) => `
      <button
        type="button"
        class="cat-pill ${cat === activeCategory ? "active" : ""}"
        data-cat="${cat}"
      >
        ${cat}
      </button>
    `
  ).join("");
}

function getFilteredProducts() {
  const q = searchQuery.trim().toLowerCase();
  return PRODUCTS.filter((p) => {
    const catMatch = activeCategory === "All" || p.category === activeCategory;
    if (!catMatch) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.tag.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.shortDesc.toLowerCase().includes(q)
    );
  });
}

function makeWhatsappLink(text) {
  return `https://wa.me/${STORE_PHONE}?text=${encodeURIComponent(text)}`;
}

function renderProducts() {
  const list = getFilteredProducts();
  resultCount.textContent = `Showing ${list.length} of ${PRODUCTS.length} items`;

  if (!list.length) {
    productsGrid.innerHTML = `
      <div class="empty-state">
        <h3 style="margin-bottom: 8px;">No matching product found</h3>
        <p style="margin-bottom: 14px;">Try another keyword or message us directly on WhatsApp for any custom item.</p>
        <a href="${makeWhatsappLink(`Hello ${STORE_NAME}, I am looking for: ${searchQuery}`)}" target="_blank" rel="noopener" class="btn btn-whatsapp btn-sm">
          💬 Ask on WhatsApp (+91 7982239378)
        </a>
      </div>
    `;
    return;
  }

  productsGrid.innerHTML = list
    .map((p) => {
      const off = getDiscountPercent(p.price, p.mrp);
      const waMsg = `Hello ${STORE_NAME}! I want to order / know more about:\n• ${p.name}\n• Price: ${formatINR(p.price)}`;
      return `
        <article class="product-card">
          <div class="product-thumb" data-view-id="${p.id}">
            ${renderVisual(p)}
            <span class="discount-badge">${off}% OFF</span>
            <span class="category-badge">${p.tag}</span>
          </div>
          <div class="product-body">
            <h3 class="product-title" data-view-id="${p.id}">${p.name}</h3>
            <p class="product-desc">${p.shortDesc}</p>
            <div class="product-price-row">
              <span class="price-now">${formatINR(p.price)}</span>
              <span class="price-mrp">${formatINR(p.mrp)}</span>
            </div>
            <div class="product-actions">
              <button type="button" class="btn btn-primary btn-sm" data-add-id="${p.id}">
                + Add to Cart
              </button>
              <a
                href="${makeWhatsappLink(waMsg)}"
                target="_blank"
                rel="noopener"
                class="btn btn-whatsapp btn-sm"
                title="Order this item directly on WhatsApp"
              >
                💬 Buy
              </a>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function saveCart() {
  try {
    localStorage.setItem("winwon_cart_v1", JSON.stringify(cart));
  } catch (err) {
    // Ignore storage errors on restricted file:// contexts
  }
}

function addToCart(productId) {
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ id: productId, qty: 1 });
  }
  saveCart();
  renderCart();
  const prod = PRODUCTS.find((p) => p.id === productId);
  showToast(`Added "${prod.name}" to cart`);
}

function updateQty(productId, delta) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter((i) => i.id !== productId);
  }
  saveCart();
  renderCart();
}

function renderCart() {
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = totalQty;

  if (!cart.length) {
    cartItemsEl.innerHTML = `
      <div style="text-align:center; padding: 36px 12px; color: var(--ink-muted);">
        <div style="font-size: 2.2rem; margin-bottom: 8px;">🛒</div>
        <p style="font-weight: 700;">Your cart is empty</p>
        <p style="font-size: 0.85rem; margin-top: 4px;">Add products from the catalog to order easily on WhatsApp.</p>
      </div>
    `;
    cartTotalEl.textContent = "₹0";
    return;
  }
  let subtotal = 0;
  cartItemsEl.innerHTML = cart
    .map((entry) => {
      const p = PRODUCTS.find((prod) => prod.id === entry.id);
      if (!p) return "";
      const lineTotal = p.price * entry.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <div class="cart-item-thumb">${renderVisual(p)}</div>
          <div>
            <div style="font-weight: 700; font-size: 0.9rem;">${p.name}</div>
            <div style="color: var(--ink-muted); font-size: 0.82rem;">${formatINR(p.price)} each</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="-1">−</button>
              <strong style="min-width: 18px; text-align: center; font-size: 0.9rem;">${entry.qty}</strong>
              <button type="button" class="qty-btn" data-qty-id="${p.id}" data-delta="1">+</button>
            </div>
          </div>
          <div style="text-align: right; font-weight: 800; font-size: 0.92rem;">
            ${formatINR(lineTotal)}
          </div>
        </div>
      `;
    })
    .join("");

  cartTotalEl.textContent = formatINR(subtotal);
}

function openCart() {
  productModal.classList.remove("open");
  cartDrawer.classList.add("open");
  overlay.classList.add("open");
}

function openProductModal(productId) {
  const p = PRODUCTS.find((item) => item.id === productId);
  if (!p) return;
  const off = getDiscountPercent(p.price, p.mrp);
  const waMsg = `Hello ${STORE_NAME}! I want to order:\n• ${p.name}\n• Price: ${formatINR(p.price)}`;

  modalCategory.textContent = `${p.category} • ${p.tag}`;
  modalContent.innerHTML = `
    <div class="modal-visual">${renderVisual(p)}</div>
    <div>
      <h2 id="modalTitle" style="font-size: 1.35rem; font-weight: 800; margin-bottom: 8px;">${p.name}</h2>
      <p style="color: var(--ink-muted); font-size: 0.92rem; margin-bottom: 12px;">${p.shortDesc}</p>
      <div class="product-price-row">
        <span class="price-now">${formatINR(p.price)}</span>
        <span class="price-mrp">${formatINR(p.mrp)}</span>
        <span style="color: #dc2626; font-weight: 800; font-size: 0.85rem;">Save ${off}%</span>
      </div>
      <ul class="modal-specs">
        ${p.specs.map((s) => `<li>${s}</li>`).join("")}
      </ul>
      <div style="display: flex; gap: 10px; flex-wrap: wrap;">
        <button type="button" class="btn btn-primary" data-modal-add="${p.id}">+ Add to Cart</button>
        <a href="${makeWhatsappLink(waMsg)}" target="_blank" rel="noopener" class="btn btn-whatsapp">
          💬 Order on WhatsApp
        </a>
      </div>
    </div>
  `;

  cartDrawer.classList.remove("open");
  productModal.classList.add("open");
  overlay.classList.add("open");
}

function closeOverlays() {
  cartDrawer.classList.remove("open");
  productModal.classList.remove("open");
  overlay.classList.remove("open");
}

// Event Listeners
categoryPills.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-cat]");
  if (!btn) return;
  activeCategory = btn.dataset.cat;
  renderCategories();
  renderProducts();
});

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderProducts();
});

productsGrid.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-add-id]");
  if (addBtn) {
    addToCart(addBtn.dataset.addId);
    return;
  }
  const viewEl = e.target.closest("[data-view-id]");
  if (viewEl) {
    openProductModal(viewEl.dataset.viewId);
  }
});

modalContent.addEventListener("click", (e) => {
  const addBtn = e.target.closest("[data-modal-add]");
  if (addBtn) {
    addToCart(addBtn.dataset.modalAdd);
    closeOverlays();
    openCart();
  }
});

cartItemsEl.addEventListener("click", (e) => {
  const qtyBtn = e.target.closest("[data-qty-id]");
  if (!qtyBtn) return;
  updateQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
});

document.getElementById("openCartBtn").addEventListener("click", openCart);
document.getElementById("closeCartBtn").addEventListener("click", closeOverlays);
document.getElementById("closeModalBtn").addEventListener("click", closeOverlays);
overlay.addEventListener("click", closeOverlays);

document.getElementById("clearCartBtn").addEventListener("click", () => {
  cart = [];
  saveCart();
  renderCart();
  showToast("Cart cleared");
});

document.getElementById("checkoutWhatsappBtn").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Please add at least one item to cart");
    return;
  }
  const custName = document.getElementById("custName").value.trim();
  const custAddress = document.getElementById("custAddress").value.trim();

  let total = 0;
  const lines = cart.map((entry, idx) => {
    const p = PRODUCTS.find((item) => item.id === entry.id);
    const sub = p.price * entry.qty;
    total += sub;
    return `${idx + 1}. ${p.name} x ${entry.qty} = ${formatINR(sub)}`;
  });

  let message = `Hello ${STORE_NAME}! I want to place an order:\n\n${lines.join("\n")}\n\nEstimated Total: ${formatINR(total)}`;
  if (custName) message += `\nName: ${custName}`;
  if (custAddress) message += `\nAddress: ${custAddress}`;

  window.open(makeWhatsappLink(message), "_blank", "noopener");
});

document.getElementById("inquiryForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("inqName").value.trim();
  const cat = document.getElementById("inqCategory").value;
  const msg = document.getElementById("inqMessage").value.trim();

  const text = `Hello ${STORE_NAME}!\nInquiry from: ${name}\nCategory: ${cat}\nRequirement: ${msg}`;
  window.open(makeWhatsappLink(text), "_blank", "noopener");
});

document.querySelectorAll("[data-jump-category], [data-footer-cat]").forEach((el) => {
  el.addEventListener("click", () => {
    const cat = el.dataset.jumpCategory || el.dataset.footerCat;
    activeCategory = cat;
    renderCategories();
    renderProducts();
    document.getElementById("catalog").scrollIntoView({ behavior: "smooth" });
  });
});

// Initialize
renderCategories();
renderProducts();
renderCart();
