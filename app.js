let allProducts = [];
let activeCategory = "الكل";

const productsGrid = document.getElementById("productsGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");

// Modal elements
const modal = document.getElementById("productModal");
const modalBackdrop = document.getElementById("modalBackdrop");
const closeModalBtn = document.getElementById("closeModal");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalFeatures = document.getElementById("modalFeatures");
const modalPrice = document.getElementById("modalPrice");
const modalNote = document.getElementById("modalNote");
const modalCta = document.getElementById("modalCta");

document.getElementById("year").textContent = new Date().getFullYear();

async function loadProducts() {
  try {
    const res = await fetch("products.json");
    if (!res.ok) throw new Error("تعذر تحميل ملف المنتجات");
    allProducts = await res.json();
    renderFilters();
    renderProducts();
  } catch (err) {
    productsGrid.innerHTML = `<div class="empty-state glass">حدث خطأ أثناء تحميل البيانات: ${err.message}</div>`;
  }
}

function renderFilters() {
  const categories = ["الكل", ...new Set(allProducts.map((p) => p.category))];
  categoryFilters.innerHTML = "";

  categories.forEach((cat) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${cat === activeCategory ? "active" : ""}`;
    btn.textContent = cat;
    btn.addEventListener("click", () => {
      activeCategory = cat;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = allProducts.filter((item) => {
    const matchesCat = activeCategory === "الكل" || item.category === activeCategory;
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      item.shortDesc.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? "أداة" : "أدوات"}`;
  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((product) => {
    const card = document.createElement("article");
    card.className = "card glass";
    card.innerHTML = `
      <div class="card-top">
        <span class="tag">${product.category}</span>
        ${product.badge ? `<span class="badge-hot">${product.badge}</span>` : ""}
      </div>
      <h4>${product.name}</h4>
      <p>${product.shortDesc}</p>
      <div class="card-meta">
        <span>${product.priceLabel}</span>
        <span>${product.note}</span>
      </div>
      <div class="card-actions">
        <a href="${product.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary">
          جرّب الأداة ↗
        </a>
        <button class="btn-secondary" data-id="${product.id}">التفاصيل</button>
      </div>
    `;

    card.querySelector(".btn-secondary").addEventListener("click", () => openModal(product));
    productsGrid.appendChild(card);
  });
}

function openModal(product) {
  modalCategory.textContent = product.category;
  modalTitle.textContent = product.name;
  modalDesc.textContent = product.shortDesc;
  modalPrice.textContent = product.priceLabel;
  modalNote.textContent = product.note;
  modalCta.href = product.affiliateUrl;

  modalFeatures.innerHTML = "";
  product.features.forEach((feat) => {
    const li = document.createElement("li");
    li.textContent = feat;
    modalFeatures.appendChild(li);
  });

  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

searchInput.addEventListener("input", renderProducts);
closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

loadProducts();
