/**
 * script.js – Cake Corner
 * Dynamically renders cake cards from JSON data,
 * handles category filtering, mobile nav, modal, and contact form.
 */

/* ─────────────────────────────────────────────────────────
   1. CAKE DATASET (first 10 items with updated INR pricing)
───────────────────────────────────────────────────────── */
const CAKES = [
  {
    id: 1,
    name: "Classic Red Velvet Cake",
    category: "Classic Cakes",
    price: 289.00,
    image_url: "images/red-velvet.jpg",
    description: "Layers of rich, cocoa-infused red velvet cake paired with signature cream cheese frosting."
  },
  {
    id: 2,
    name: "Decadent Chocolate Fudge Cake",
    category: "Chocolate Lovers",
    price: 319.00,
    image_url: "images/chocolate-fudge.jpg",
    description: "Deep, dark chocolate sponge layers smothered in a velvety smooth chocolate fudge ganache."
  },
  {
    id: 3,
    name: "Fresh Strawberries & Cream",
    category: "Fruit & Light",
    price: 269.00,
    image_url: "images/strawberry-cream.jpg",
    description: "Light vanilla sponge filled with freshly whipped cream and juicy, sliced local strawberries."
  },
  {
    id: 4,
    name: "Salted Caramel Pecan Cake",
    category: "Gourmet Flavors",
    price: 349.00,
    image_url: "images/salted-caramel.jpg",
    description: "Brown sugar sponge layered with house-made salted caramel sauce and toasted, crunchy pecans."
  },
  {
    id: 5,
    name: "Zesty Lemon Blueberry Cake",
    category: "Fruit & Light",
    price: 299.00,
    image_url: "images/lemon-blueberry.jpg",
    description: "Tangy lemon-infused cake bursting with fresh wild blueberries and a light lemon curd filling."
  },
  {
    id: 6,
    name: "Classic Carrot & Walnut Cake",
    category: "Classic Cakes",
    price: 289.00,
    image_url: "images/carrot-cake.jpg",
    description: "Spiced carrot cake packed with walnuts and raisins, topped with a smooth vanilla bean frosting."
  },
  {
    id: 7,
    name: "Tropical Mango Passionfruit",
    category: "Fruit & Light",
    price: 329.00,
    image_url: "images/mango-passionfruit.jpg",
    description: "A sunny, refreshing cake featuring layers of vanilla sponge, sweet mango mousse, and passionfruit glaze."
  },
  {
    id: 8,
    name: "Cookies & Cream Dream",
    category: "Chocolate Lovers",
    price: 309.00,
    image_url: "images/cookies-cream.jpg",
    description: "Fluffy vanilla and chocolate marble cake studded with crushed Oreo cookies and Oreo buttercream."
  },
  {
    id: 9,
    name: "Tiramisu Elegance Cake",
    category: "Gourmet Flavors",
    price: 369.00,
    image_url: "images/tiramisu.jpg",
    description: "Espresso-soaked sponge cake layered with a luxurious whipped mascarpone cream and dusted with cocoa."
  },
  {
    id: 10,
    name: "Funfetti Celebration Cake",
    category: "Classic Cakes",
    price: 249.00,
    image_url: "images/funfetti.jpg",
    description: "A nostalgic, colorful vanilla sprinkle cake topped with rich buttercream and extra sprinkles."
  }
];

/* ─────────────────────────────────────────────────────────
   2. HELPERS
───────────────────────────────────────────────────────── */

/**
 * Map a category string to its CSS badge modifier class.
 * @param {string} category
 * @returns {string}
 */
function getCategoryClass(category) {
  const map = {
    "Classic Cakes": "badge-classic",
    "Chocolate Lovers": "badge-choc",
    "Fruit & Light": "badge-fruit",
    "Gourmet Flavors": "badge-gourmet"
  };
  return map[category] || "badge-classic";
}

/**
 * Format a number as an INR price string.
 * @param {number} price
 * @returns {string}  e.g. "₹3,499.00"
 */
function formatPrice(price) {
  return "₹" + price.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/**
 * Stagger animation delay for card entrance.
 * @param {number} index  zero-based index
 * @returns {string}  CSS value string, e.g. "0.15s"
 */
function cardDelay(index) {
  return (index * 0.08).toFixed(2) + "s";
}

/* ─────────────────────────────────────────────────────────
   3. RENDER CAKE CARDS
───────────────────────────────────────────────────────── */

/**
 * Build and insert one cake card element into the grid.
 * @param {Object} cake   - a CAKES[] item
 * @param {number} index  - positional index for animation
 * @param {HTMLElement} container
 */
function createCakeCard(cake, index, container) {
  const badgeClass = getCategoryClass(cake.category);

  const article = document.createElement("article");
  article.className = "cake-card";
  article.setAttribute("role", "listitem");
  article.setAttribute("data-category", cake.category);
  article.setAttribute("data-id", cake.id);
  article.style.animationDelay = cardDelay(index);

  article.innerHTML = `
    <div class="card-img-wrapper">
      <img
        class="card-img"
        src="${cake.image_url}"
        alt="Photo of ${cake.name}"
        loading="lazy"
        onerror="this.src='https://via.placeholder.com/400x300/fdf8f4/e8637a?text=🎂'; this.onerror=null;"
      />
      <span class="card-category-badge ${badgeClass}" aria-label="Category: ${cake.category}">
        ${cake.category}
      </span>
    </div>
    <div class="card-body">
      <h3 class="card-title">${cake.name}</h3>
      <p class="card-description">${cake.description}</p>
      <div class="card-footer">
        <span class="card-price" aria-label="Price: ${formatPrice(cake.price)}">
          ${formatPrice(cake.price)}
        </span>
        <button
          class="card-order-btn"
          id="order-btn-${cake.id}"
          aria-label="Order ${cake.name} for ${formatPrice(cake.price)}"
          data-cake-id="${cake.id}"
        >
          Order Now
        </button>
      </div>
    </div>
  `;

  container.appendChild(article);
}

/**
 * Render all cakes into #cake-container.
 */
function renderAllCakes() {
  const container = document.getElementById("cake-container");
  if (!container) return;

  container.innerHTML = "";

  CAKES.forEach((cake, index) => {
    createCakeCard(cake, index, container);
  });

  // Attach order button event listeners after DOM is built
  attachOrderListeners();
}

/* ─────────────────────────────────────────────────────────
   4. ORDER MODAL
───────────────────────────────────────────────────────── */
const modal = document.getElementById("order-modal");
const modalCakeName = document.getElementById("modal-cake-name");
const modalPrice = document.getElementById("modal-price-display");
const modalCloseBtn = document.getElementById("modal-close-btn");
const modalOkBtn = document.getElementById("modal-ok-btn");

/**
 * Open the order modal for a specific cake.
 * @param {Object} cake
 */
function openOrderModal(cake) {
  modalCakeName.textContent = cake.name;
  modalPrice.textContent = formatPrice(cake.price);
  modal.removeAttribute("hidden");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden"; // prevent background scroll

  // Focus management – move focus into the modal
  setTimeout(() => {
    if (modalCloseBtn) modalCloseBtn.focus();
  }, 50);

  // Log to console as well
  console.log(`🎂 Order placed: "${cake.name}" – ${formatPrice(cake.price)}`);
}

/**
 * Close the order modal.
 */
function closeOrderModal() {
  modal.setAttribute("hidden", "");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Close via button clicks
if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeOrderModal);
if (modalOkBtn) modalOkBtn.addEventListener("click", closeOrderModal);

// Close on overlay click (outside the card)
if (modal) {
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeOrderModal();
  });
}

// Close on Escape key
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && modal && !modal.hasAttribute("hidden")) {
    closeOrderModal();
  }
});

/**
 * Attach click listeners to all "Order Now" buttons in the grid.
 */
function attachOrderListeners() {
  const btns = document.querySelectorAll(".card-order-btn");

  btns.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation(); // don't bubble to card
      const id = parseInt(btn.getAttribute("data-cake-id"), 10);
      const cake = CAKES.find(function (c) { return c.id === id; });
      if (cake) openOrderModal(cake);
    });
  });
}

/* ─────────────────────────────────────────────────────────
   5. CATEGORY FILTER
───────────────────────────────────────────────────────── */

/**
 * Filter the visible cake cards by category.
 * @param {string} filterValue  "all" or a category string
 */
function filterCakes(filterValue) {
  const cards = document.querySelectorAll(".cake-card");
  const emptyState = document.getElementById("empty-state");
  let visibleCount = 0;

  cards.forEach(function (card, i) {
    const category = card.getAttribute("data-category");
    const match = filterValue === "all" || category === filterValue;

    if (match) {
      card.classList.remove("hidden");
      // Re-trigger entrance animation
      card.style.animation = "none";
      card.offsetHeight;  // reflow
      card.style.animation = "";
      card.style.animationDelay = cardDelay(visibleCount);
      visibleCount++;
    } else {
      card.classList.add("hidden");
    }
  });

  if (emptyState) {
    if (visibleCount === 0) {
      emptyState.removeAttribute("hidden");
    } else {
      emptyState.setAttribute("hidden", "");
    }
  }
}

/**
 * Initialise the filter bar buttons.
 */
function initFilters() {
  const filterBar = document.getElementById("filter-bar");
  if (!filterBar) return;

  filterBar.addEventListener("click", function (e) {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;

    // Update active state
    filterBar.querySelectorAll(".filter-btn").forEach(function (b) {
      b.classList.remove("active");
      b.setAttribute("aria-pressed", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-pressed", "true");

    // Filter cards
    filterCakes(btn.getAttribute("data-filter"));
  });
}

/* ─────────────────────────────────────────────────────────
   6. STICKY HEADER
───────────────────────────────────────────────────────── */
function initStickyHeader() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        header.classList.toggle("scrolled", !entry.isIntersecting);
      });
    },
    { threshold: 0, rootMargin: "-80px 0px 0px 0px" }
  );

  // Observe a sentinel element just below the header
  const sentinel = document.createElement("div");
  sentinel.style.cssText = "position:absolute; top:80px; left:0; height:1px; width:1px;";
  document.body.prepend(sentinel);
  observer.observe(sentinel);
}

/* ─────────────────────────────────────────────────────────
   7. MOBILE HAMBURGER NAV
───────────────────────────────────────────────────────── */
function initMobileNav() {
  const hamburger = document.getElementById("hamburger-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener("click", function () {
    const isOpen = hamburger.classList.toggle("open");
    mobileNav.classList.toggle("open", isOpen);
    hamburger.setAttribute("aria-expanded", String(isOpen));
    mobileNav.setAttribute("aria-hidden", String(!isOpen));
  });

  // Close when a link is clicked
  mobileNav.querySelectorAll(".mobile-nav-link").forEach(function (link) {
    link.addEventListener("click", function () {
      hamburger.classList.remove("open");
      mobileNav.classList.remove("open");
      hamburger.setAttribute("aria-expanded", "false");
      mobileNav.setAttribute("aria-hidden", "true");
    });
  });
}

/* ─────────────────────────────────────────────────────────
   8. ACTIVE NAV LINK (scroll-based)
───────────────────────────────────────────────────────── */
function initActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + id
            );
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach(function (section) {
    observer.observe(section);
  });
}

/* ─────────────────────────────────────────────────────────
   9. CONTACT FORM
───────────────────────────────────────────────────────── */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    // Simple client-side validation
    if (!name || !email || !message) {
      showFormNotification("Please fill in all fields.", "error");
      return;
    }
    if (!isValidEmail(email)) {
      showFormNotification("Please enter a valid email address.", "error");
      return;
    }

    // Simulate form submission
    console.log("📧 Contact form submitted:", { name, email, message });

    showFormNotification(
      `Thank you, ${name}! We'll reach out to you at ${email} shortly. 🎂`,
      "success"
    );

    form.reset();
  });
}

/**
 * Display an inline notification beneath the contact form.
 * @param {string} message
 * @param {"success"|"error"} type
 */
function showFormNotification(message, type) {
  // Remove any existing notification
  const existing = document.getElementById("form-notification");
  if (existing) existing.remove();

  const note = document.createElement("p");
  note.id = "form-notification";
  note.setAttribute("role", "alert");
  note.textContent = message;
  note.style.cssText = `
    margin-top: 0.75rem;
    padding: 0.75em 1.1em;
    border-radius: 12px;
    font-weight: 600;
    font-size: 0.9rem;
    background: ${type === "success" ? "#e8f5e9" : "#fdecea"} * 1;
    color:       ${type === "success" ? "#2e7d32" : "#c0392b"};
    border: 1.5px solid ${type === "success" ? "#a5d6a7" : "#f5c6cb"};
    animation: slideUp 0.3s ease-out both;
  `;

  const form = document.getElementById("contact-form");
  if (form) form.appendChild(note);

  // Auto-remove after 5 seconds
  setTimeout(function () {
    note.style.opacity = "0";
    note.style.transition = "opacity 0.4s";
    setTimeout(function () { note.remove(); }, 400);
  }, 5000);
}

/**
 * Basic email format validator.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ─────────────────────────────────────────────────────────
   10. FOOTER YEAR
───────────────────────────────────────────────────────── */
function setFooterYear() {
  const el = document.getElementById("footer-year");
  if (el) el.textContent = new Date().getFullYear();
}

/* ─────────────────────────────────────────────────────────
   11. SMOOTH REVEAL ON SCROLL (IntersectionObserver)
───────────────────────────────────────────────────────── */
function initScrollReveal() {
  // Add reveal class to key sections
  const targets = document.querySelectorAll(
    ".about-section, .contact-section, .section-header, .about-feature-item"
  );

  const style = document.createElement("style");
  style.textContent = `
    .reveal { opacity: 0; transform: translateY(30px); transition: opacity 0.6s ease, transform 0.6s ease; }
    .reveal.visible { opacity: 1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  targets.forEach(function (el) { el.classList.add("reveal"); });

  const observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach(function (el) { observer.observe(el); });
}

/* ─────────────────────────────────────────────────────────
   12. BOOTSTRAP – run on DOMContentLoaded
───────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", function () {
  renderAllCakes();     // Build cake cards first (so filter works)
  initFilters();        // Category filter bar
  initStickyHeader();   // Header scroll shadow
  initMobileNav();      // Hamburger menu
  initActiveNav();      // Highlight active nav link on scroll
  initContactForm();    // Contact form submit handler
  setFooterYear();      // Dynamic copyright year
  initScrollReveal();   // Scroll-based reveal animations
});