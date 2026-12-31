let allProducts = [];
let currentLang = localStorage.getItem("siteLang") || "ar";
let activeCategory = "ALL";

const i18n = {
  ar: {
    pageTitle: "دليل الأدوات الرقمية — مختارات SaaS ووكلاء الذكاء الاصطناعي",
    brandTitle: "مختارات رقمية",
    brandSubtitle: "أفضل أدوات SaaS ووكلاء الذكاء الاصطناعي للعمل أونلاين",
    navDisclosure: "شفافية الروابط",
    heroTitle: "أدوات مجرّبة تختصر وقتك وتبني مشروعك",
    heroDesc:
      "جمعنا لك أقوى برامج الاستضافة، التصميم، التسويق، ووكلاء الذكاء الاصطناعي في مكان واحد. اختر الفئة المناسبة لاحتياجك وانتقل مباشرة للعرض الرسمي.",
    searchPlaceholder: "ابحث عن أداة أو فئة (مثال: استضافة، فيديو، وكلاء)...",
    sectionTitle: "الأدوات الموصى بها",
    allCategory: "الكل",
    emptyState: 'لا توجد نتائج مطابقة لبحثك حالياً. جرّب كلمة أخرى أو اختر "الكل".',
    disclosureTitle: "إفصاح الشفافية (Affiliate Disclosure)",
    disclosureText:
      'بعض الروابط الموجودة في هذا الموقع هي روابط عمولة. عند اشتراكك أو شرائك من خلالها، قد نحصل على عمولة بسيطة <strong>دون أي تكلفة إضافية عليك</strong>. نحن نختار فقط الأدوات التي تقدم قيمة حقيقية.',
    footerSuffix: "مختارات رقمية — جميع الحقوق محفوظة.",
    tryBtn: "جرّب الأداة ↗",
    detailsBtn: "التفاصيل",
    modalCta: "انتقل إلى العرض الرسمي ↗",
    langBtn: "EN",
    countSingular: "أداة",
    countPlural: "أدوات",
    loadError: "حدث خطأ أثناء تحميل البيانات: "
  },
  en: {
    pageTitle: "Digital Picks — Top SaaS Tools & AI Agents Directory",
    brandTitle: "Digital Picks",
    brandSubtitle: "Top SaaS tools & AI agents to scale your online business",
    navDisclosure: "Affiliate Disclosure",
    heroTitle: "Proven tools that save time & build your business",
    heroDesc:
      "We curated the best hosting, marketing, video, and AI agent subscriptions in one place. Pick the category you need and go straight to the official offer.",
    searchPlaceholder: "Search tools or categories (e.g., hosting, video, AI agents)...",
    sectionTitle: "Recommended Tools",
    allCategory: "All",
    emptyState: 'No matching tools found right now. Try another keyword or select "All".',
    disclosureTitle: "Affiliate Disclosure",
    disclosureText:
      'Some links on this site are affiliate links. If you subscribe or purchase through them, we may earn a small commission <strong>at no extra cost to you</strong>. We only list tools that deliver real value.',
    footerSuffix: "Digital Picks — All rights reserved.",
    tryBtn: "Try Tool ↗",
    detailsBtn: "Details",
    modalCta: "Go to Official Offer ↗",
    langBtn: "عربي",
    countSingular: "tool",
    countPlural: "tools",
    loadError: "Error loading data: "
  }
};

const productsGrid = document.getElementById("productsGrid");
const categoryFilters = document.getElementById("categoryFilters");
const searchInput = document.getElementById("searchInput");
const resultsCount = document.getElementById("resultsCount");
const emptyState = document.getElementById("emptyState");
const langToggle = document.getElementById("langToggle");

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

function applyLanguage() {
  const t = i18n[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";
  document.title = t.pageTitle;

  document.getElementById("brandTitle").textContent = t.brandTitle;
  document.getElementById("brandSubtitle").textContent = t.brandSubtitle;
  document.getElementById("navDisclosure").textContent = t.navDisclosure;
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroDesc").textContent = t.heroDesc;
  searchInput.placeholder = t.searchPlaceholder;
  document.getElementById("sectionTitle").textContent = t.sectionTitle;
  emptyState.textContent = t.emptyState;
  document.getElementById("disclosureTitle").textContent = t.disclosureTitle;
  document.getElementById("disclosureText").innerHTML = t.disclosureText;
  document.getElementById("footerText").innerHTML = `© <span id="year">${new Date().getFullYear()}</span> ${t.footerSuffix}`;
  modalCta.textContent = t.modalCta;
  langToggle.textContent = t.langBtn;

  if (allProducts.length) {
    renderFilters();
    renderProducts();
  }
}

async function loadProducts() {
  try {
    const res = await fetch("products.json");
    if (!res.ok) throw new Error("Failed to load products.json");
    allProducts = await res.json();
    applyLanguage();
  } catch (err) {
    productsGrid.innerHTML = `<div class="empty-state glass">${i18n[currentLang].loadError}${err.message}</div>`;
  }
}

function getCategoryLabel(item) {
  return currentLang === "ar" ? item.category_ar : item.category_en;
}

function renderFilters() {
  const t = i18n[currentLang];
  const uniqueMap = new Map();
  uniqueMap.set("ALL", t.allCategory);
  allProducts.forEach((p) => {
    if (!uniqueMap.has(p.categoryKey)) {
      uniqueMap.set(p.categoryKey, getCategoryLabel(p));
    }
  });

  categoryFilters.innerHTML = "";
  uniqueMap.forEach((label, key) => {
    const btn = document.createElement("button");
    btn.className = `filter-btn ${key === activeCategory ? "active" : ""}`;
    btn.textContent = label;
    btn.addEventListener("click", () => {
      activeCategory = key;
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts();
    });
    categoryFilters.appendChild(btn);
  });
}

function renderProducts() {
  const t = i18n[currentLang];
  const query = searchInput.value.trim().toLowerCase();

  const filtered = allProducts.filter((item) => {
    const matchesCat = activeCategory === "ALL" || item.categoryKey === activeCategory;
    const desc = currentLang === "ar" ? item.shortDesc_ar : item.shortDesc_en;
    const catLabel = getCategoryLabel(item);
    const matchesQuery =
      !query ||
      item.name.toLowerCase().includes(query) ||
      desc.toLowerCase().includes(query) ||
      catLabel.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  resultsCount.textContent = `${filtered.length} ${filtered.length === 1 ? t.countSingular : t.countPlural}`;
  productsGrid.innerHTML = "";

  if (filtered.length === 0) {
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");

  filtered.forEach((product) => {
    const catLabel = getCategoryLabel(product);
    const badge = currentLang === "ar" ? product.badge_ar : product.badge_en;
    const desc = currentLang === "ar" ? product.shortDesc_ar : product.shortDesc_en;
    const price = currentLang === "ar" ? product.priceLabel_ar : product.priceLabel_en;
    const note = currentLang === "ar" ? product.note_ar : product.note_en;

    const card = document.createElement("article");
    card.className = "card glass";
    card.innerHTML = `
      <div class="card-top">
        <span class="tag">${catLabel}</span>
        ${badge ? `<span class="badge-hot">${badge}</span>` : ""}
      </div>
      <h4>${product.name}</h4>
      <p>${desc}</p>
      <div class="card-meta">
        <span>${price}</span>
        <span>${note}</span>
      </div>
      <div class="card-actions">
        <a href="${product.affiliateUrl}" target="_blank" rel="noopener noreferrer nofollow" class="btn-primary">
          ${t.tryBtn}
        </a>
        <button class="btn-secondary" data-id="${product.id}">${t.detailsBtn}</button>
      </div>
    `;

    card.querySelector(".btn-secondary").addEventListener("click", () => openModal(product));
    productsGrid.appendChild(card);
  });
}

function openModal(product) {
  modalCategory.textContent = getCategoryLabel(product);
  modalTitle.textContent = product.name;
  modalDesc.textContent = currentLang === "ar" ? product.shortDesc_ar : product.shortDesc_en;
  modalPrice.textContent = currentLang === "ar" ? product.priceLabel_ar : product.priceLabel_en;
  modalNote.textContent = currentLang === "ar" ? product.note_ar : product.note_en;
  modalCta.href = product.affiliateUrl;

  const features = currentLang === "ar" ? product.features_ar : product.features_en;
  modalFeatures.innerHTML = "";
  features.forEach((feat) => {
    const li = document.createElement("li");
    li.textContent = feat;
    modalFeatures.appendChild(li);
  });

  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
}

langToggle.addEventListener("click", () => {
  currentLang = currentLang === "ar" ? "en" : "ar";
  localStorage.setItem("siteLang", currentLang);
  applyLanguage();
});

searchInput.addEventListener("input", renderProducts);
closeModalBtn.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", closeModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});

loadProducts();
