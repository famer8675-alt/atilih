/* ==========================================================================
   1. إعدادات الأتيليه والكتالوج (CONFIG)
   عدّل اسم الأتيليه، رقم الواتساب، والفساتين هنا لأي عميل في دقيقتين
   ========================================================================== */
const ATELIER_CONFIG = {
  nameAr: "أتيليه النخبة",
  nameEn: "L'ÉTOILE HAUTE COUTURE",
  address: "القاهرة - التجمع الخامس / المعادي",
  whatsappNumber: "201044304188",
  description:
    "تصميمات ملكية راقية ومحتشمة بالحجاب من أرقى الخامات والتطريز اليدوي، متاحة للبيع أو الإيجار أول لبسة مع خدمة تعديل المقاسات مجاناً."
};

// قائمة الفساتين (زفاف بحجاب، خطوبة بحجاب، سواريه محتشم، ومانيكانات أتيليه)
const DRESSES_DATA = [
  {
    id: 101,
    code: "#101",
    title: "فستان زفاف رويال كوين بالحجاب (Royal Queen)",
    category: "wedding",
    categoryLabel: "فساتين زفاف 👰",
    badge: "الأكثر طلباً 👑",
    rentPrice: 6500,
    salePrice: 18500,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["أبيض ملكي", "أوف وايت"],
    description:
      "فستان زفاف محتشم كامل بالحجاب وتطريز هاند ميد كريستال ودانتيل فرنسي فاخر بأكمام طويلة وطرحة مطرزة هدية.",
    images: [
      "https://unsplash.com/photos/_G7UyLmY1tc/download?force=true&w=800",
      "https://unsplash.com/photos/wFlgMiIT0fg/download?force=true&w=800"
    ]
  },
  {
    id: 102,
    code: "#102",
    title: "فستان خطوبة رويال بلو بالحجاب (Royal Blue)",
    category: "soiree",
    categoryLabel: "سواريه وخطوبة 💫",
    badge: "كولكشن 2027 ✨",
    rentPrice: 3200,
    salePrice: 8500,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["أزرق ملكي", "كحلي لامع"],
    description:
      "فستان خطوبة ملكي محتشم كامل بالحجاب، مرصع بالترتر والخرز اليدوي الفاخر مع طرحة ستان متناسقة.",
    images: [
      "https://unsplash.com/photos/OI791ckZptE/download?force=true&w=800",
      "https://unsplash.com/photos/wFlgMiIT0fg/download?force=true&w=800"
    ]
  },
  {
    id: 103,
    code: "#103",
    title: "فستان زفاف أبيض ملكي بتاج وطرحة حنة",
    category: "wedding",
    categoryLabel: "فساتين زفاف 👰",
    badge: "إيجار أول لبسة",
    rentPrice: 5800,
    salePrice: 16500,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["أبيض ناصع", "أوف وايت لؤلؤي"],
    description:
      "تصميم زفاف محتشم متكامل بالحجاب والتاج الملكي وتطريزات اللؤلؤ الناعمة على الأكمام والصدر.",
    images: [
      "https://unsplash.com/photos/wFlgMiIT0fg/download?force=true&w=800",
      "https://unsplash.com/photos/_G7UyLmY1tc/download?force=true&w=800"
    ]
  },
  {
    id: 104,
    code: "#104",
    title: "فستان سهرة محجبات بلاك & مينت الفاخر",
    category: "hijab",
    categoryLabel: "فساتين محجبات 👑",
    badge: "تصميم حصري",
    rentPrice: 1800,
    salePrice: 4900,
    availableFor: ["rent", "sale"],
    sizes: ["M", "L", "XL", "XXL"],
    colors: ["أسود مع أخضر مينت", "أخضر زمردي"],
    description:
      "فستان سواريه محتشم كامل بأكمام طويلة وتطريز راقي على الصدر والأكمام، مصمم خصيصاً لإطلالة محجبات فخمة ومريحة.",
    images: [
      "https://unsplash.com/photos/ymeiwQZXUhw/download?force=true&w=800",
      "https://unsplash.com/photos/hsABRnlscx0/download?force=true&w=800"
    ]
  },
  {
    id: 105,
    code: "#105",
    title: "فستان سواريه وخطوبة سيج جرين المطرز",
    category: "soiree",
    categoryLabel: "سواريه وخطوبة 💫",
    badge: "جديد الأتيليه",
    rentPrice: 2100,
    salePrice: 5400,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["أسود وبيستاشيو", "ذهبي هادي"],
    description:
      "فستان خطوبة وسهرة محتشم بقصة واسعة مريحة وتطريز هاند ميد أنيق يليق بالمحجبات والسهرات الراقية.",
    images: [
      "https://unsplash.com/photos/hsABRnlscx0/download?force=true&w=800",
      "https://unsplash.com/photos/4MfcOKOgIZo/download?force=true&w=800"
    ]
  },
  {
    id: 106,
    code: "#106",
    title: "فستان زفاف دانتيل فرنسي (كولكشن الأتيليه)",
    category: "wedding",
    categoryLabel: "فساتين زفاف 👰",
    badge: "تفصيل حسب المقاس",
    rentPrice: 5200,
    salePrice: 15000,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL"],
    colors: ["أبيض", "أوف وايت"],
    description:
      "موديل زفاف راقي من الدانتيل الفرنسي الفاخر مع إمكانية تقفيل الأكمام والرقبة بالكامل للمحجبات مجاناً.",
    images: [
      "https://unsplash.com/photos/TZrIcCaAZFk/download?force=true&w=800",
      "https://unsplash.com/photos/iCLQzQN7mXA/download?force=true&w=800"
    ]
  },
  {
    id: 107,
    code: "#107",
    title: "فستان سهرة محجبات أسود ملكي مطرز",
    category: "hijab",
    categoryLabel: "فساتين محجبات 👑",
    badge: "خصم 15%",
    rentPrice: 1600,
    salePrice: 4300,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: ["أسود فحمي مطرز", "كحلي داكن"],
    description:
      "فستان سهرة محتشم بأكمام واسعة وتطريز يدوي لامع على الصدر والأكمام للمناسبات المسائية وكتب الكتاب.",
    images: [
      "https://unsplash.com/photos/4MfcOKOgIZo/download?force=true&w=800",
      "https://unsplash.com/photos/ymeiwQZXUhw/download?force=true&w=800"
    ]
  },
  {
    id: 108,
    code: "#108",
    title: "فستان زفاف كلاسيك فينتاج (Boutique Edition)",
    category: "wedding",
    categoryLabel: "فساتين زفاف 👰",
    badge: "ستايل هادي",
    rentPrice: 4800,
    salePrice: 13500,
    availableFor: ["rent", "sale"],
    sizes: ["S", "M", "L"],
    colors: ["أوف وايت", "عاجي"],
    description:
      "فستان زفاف كلاسيكي ناعم من التل والدانتيل مع طرحة طويلة وتقفيل كامل يناسب المحجبات.",
    images: [
      "https://unsplash.com/photos/iCLQzQN7mXA/download?force=true&w=800",
      "https://unsplash.com/photos/TZrIcCaAZFk/download?force=true&w=800"
    ]
  }
];

/* ==========================================================================
   2. حالة التطبيق والمتغيرات العامة
   ========================================================================== */
let activeCategory = "all";
let activeType = "all";
let activeSort = "featured";
let searchQuery = "";
let showOnlyFavorites = false;
let favorites = new Set(JSON.parse(localStorage.getItem("atelier_favs") || "[]"));

let currentDress = null;
let selectedOrderType = "إيجار";
let selectedSize = "";
let selectedColor = "";

/* ==========================================================================
   3. تهيئة البيانات وعرض الكروت
   ========================================================================== */
function initAtelier() {
  document.getElementById("atelier-name").textContent = ATELIER_CONFIG.nameAr;
  document.getElementById("atelier-en").textContent = ATELIER_CONFIG.nameEn;
  document.getElementById("atelier-desc").textContent = ATELIER_CONFIG.description;
  document.getElementById("atelier-address").textContent = ATELIER_CONFIG.address;
  document.getElementById("footer-name").textContent = ATELIER_CONFIG.nameAr;

  updateFavCounter();
  renderDresses();
  setupEvents();
}

function getFilteredDresses() {
  let list = [...DRESSES_DATA];

  if (showOnlyFavorites) {
    list = list.filter((d) => favorites.has(d.id));
  }

  if (activeCategory !== "all") {
    list = list.filter((d) => d.category === activeCategory);
  }

  if (activeType !== "all") {
    list = list.filter((d) => d.availableFor.includes(activeType));
  }

  if (searchQuery.trim() !== "") {
    const q = searchQuery.trim().toLowerCase();
    list = list.filter(
      (d) =>
        d.title.toLowerCase().includes(q) ||
        d.code.toLowerCase().includes(q) ||
        d.colors.some((c) => c.toLowerCase().includes(q)) ||
        d.description.toLowerCase().includes(q)
    );
  }

  if (activeSort === "price-asc") {
    list.sort((a, b) => a.rentPrice - b.rentPrice);
  } else if (activeSort === "price-desc") {
    list.sort((a, b) => b.rentPrice - a.rentPrice);
  }

  return list;
}

function renderDresses() {
  const grid = document.getElementById("dresses-grid");
  const dresses = getFilteredDresses();

  document.getElementById("results-count").textContent = `عرض ${dresses.length} موديل متاح`;

  if (dresses.length === 0) {
    grid.innerHTML = `
      <div class="glass-panel" style="grid-column: 1 / -1; text-align:center; padding:40px; border-radius:20px;">
        <h3 style="color:var(--champagne-gold); margin-bottom:8px;">مفيش فساتين مطابقة لبحثك حالياً</h3>
        <p style="color:var(--text-dim);">جربي تغيري القسم أو تمسحي كلمة البحث لعرض كل الكولكشن.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = dresses
    .map((dress) => {
      const isLiked = favorites.has(dress.id);
      return `
        <article class="dress-card" data-id="${dress.id}">
          <div class="card-badges">
            <span class="badge-pill badge-code">${dress.code}</span>
            ${dress.badge ? `<span class="badge-pill badge-hot">${dress.badge}</span>` : ""}
          </div>

          <button class="fav-card-btn ${isLiked ? "liked" : ""}" data-fav-id="${dress.id}" title="إضافة للمفضلة">
            ${isLiked ? "❤️" : "🤍"}
          </button>

          <div class="card-img-wrap">
            <img src="${dress.images[0]}" alt="${dress.title}" loading="lazy" />
          </div>

          <div class="card-body">
            <span class="card-cat">${dress.categoryLabel}</span>
            <h3 class="card-title">${dress.title}</h3>

            <div class="dual-price-row">
              <div class="p-col">
                <small>سعر الإيجار</small>
                <strong>${dress.rentPrice.toLocaleString()} ج.م</strong>
              </div>
              <div class="p-col sale-col">
                <small>سعر الشراء</small>
                <strong>${dress.salePrice.toLocaleString()} ج.م</strong>
              </div>
            </div>

            <div class="card-sizes-preview">
              <span>المقاسات: ${dress.sizes.join(" • ")}</span>
              <span style="color:var(--champagne-gold); font-weight:700;">التفاصيل ←</span>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".dress-card").forEach((card) => {
    const id = Number(card.dataset.id);

    card.addEventListener("click", (e) => {
      if (e.target.closest(".fav-card-btn")) return;
      openDressModal(id);
    });

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateY(-6px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  document.querySelectorAll(".fav-card-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(Number(btn.dataset.favId));
    });
  });
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  localStorage.setItem("atelier_favs", JSON.stringify([...favorites]));
  updateFavCounter();
  renderDresses();
}

function updateFavCounter() {
  document.getElementById("fav-count").textContent = favorites.size;
}

/* ==========================================================================
   4. نافذة تفاصيل الفستان والحجز على واتساب
   ========================================================================== */
function openDressModal(id) {
  const dress = DRESSES_DATA.find((d) => d.id === id);
  if (!dress) return;
  currentDress = dress;

  document.getElementById("m-code").textContent = dress.code;
  document.getElementById("m-cat-label").textContent = dress.categoryLabel;
  document.getElementById("m-title").textContent = dress.title;
  document.getElementById("m-desc").textContent = dress.description;
  document.getElementById("m-rent-price").textContent = `${dress.rentPrice.toLocaleString()} ج.م`;
  document.getElementById("m-sale-price").textContent = `${dress.salePrice.toLocaleString()} ج.م`;

  const mainImg = document.getElementById("m-main-img");
  const zoomWrap = document.getElementById("zoom-container");
  zoomWrap.classList.remove("zoomed");
  mainImg.src = dress.images[0];

  const thumbsRow = document.getElementById("m-thumbs");
  thumbsRow.innerHTML = dress.images
    .map(
      (src, i) =>
        `<img src="${src}" class="thumb-img ${i === 0 ? "active" : ""}" data-src="${src}" alt="زاوية ${i + 1}" />`
    )
    .join("");

  thumbsRow.querySelectorAll(".thumb-img").forEach((t) => {
    t.addEventListener("click", () => {
      thumbsRow.querySelectorAll(".thumb-img").forEach((el) => el.classList.remove("active"));
      t.classList.add("active");
      mainImg.src = t.dataset.src;
      zoomWrap.classList.remove("zoomed");
    });
  });

  selectedOrderType = "إيجار";
  document.querySelectorAll("#order-type-options .opt-pill").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === 0);
  });

  selectedSize = dress.sizes[0];
  const sizeWrap = document.getElementById("size-options");
  sizeWrap.innerHTML = dress.sizes
    .map((s, i) => `<button type="button" class="opt-pill ${i === 0 ? "active" : ""}" data-val="${s}">${s}</button>`)
    .join("");
  bindOptionGroup(sizeWrap, (val) => (selectedSize = val));

  selectedColor = dress.colors[0];
  const colorWrap = document.getElementById("color-options");
  colorWrap.innerHTML = dress.colors
    .map((c, i) => `<button type="button" class="opt-pill ${i === 0 ? "active" : ""}" data-val="${c}">${c}</button>`)
    .join("");
  bindOptionGroup(colorWrap, (val) => (selectedColor = val));

  document.getElementById("dress-modal").classList.remove("hidden");
}

function bindOptionGroup(container, onSelect) {
  container.querySelectorAll(".opt-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      container.querySelectorAll(".opt-pill").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      onSelect(btn.dataset.val);
    });
  });
}

function sendWhatsAppMessage(text) {
  const url = `https://wa.me/${ATELIER_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank");
}

/* ==========================================================================
   5. ربط جميع الأحداث
   ========================================================================== */
function setupEvents() {
  document.querySelectorAll("#category-tabs .tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#category-tabs .tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.cat;
      showOnlyFavorites = false;
      document.getElementById("fav-filter-btn").classList.remove("active");
      renderDresses();
    });
  });

  document.getElementById("type-filter").addEventListener("change", (e) => {
    activeType = e.target.value;
    renderDresses();
  });

  document.getElementById("sort-filter").addEventListener("change", (e) => {
    activeSort = e.target.value;
    renderDresses();
  });

  const searchInput = document.getElementById("search-input");
  const clearBtn = document.getElementById("clear-search");

  searchInput.addEventListener("input", () => {
    searchQuery = searchInput.value;
    clearBtn.classList.toggle("hidden", searchQuery === "");
    renderDresses();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearBtn.classList.add("hidden");
    renderDresses();
  });

  document.getElementById("fav-filter-btn").addEventListener("click", (e) => {
    showOnlyFavorites = !showOnlyFavorites;
    e.currentTarget.classList.toggle("active", showOnlyFavorites);
    renderDresses();
  });

  bindOptionGroup(document.getElementById("order-type-options"), (val) => {
    selectedOrderType = val;
  });

  const zoomWrap = document.getElementById("zoom-container");
  zoomWrap.addEventListener("click", () => {
    zoomWrap.classList.toggle("zoomed");
  });

  document.getElementById("wa-fitting-btn").addEventListener("click", () => {
    if (!currentDress) return;
    const msg = `أهلاً ${ATELIER_CONFIG.nameAr} 👑\nعايزة أحجز ميعاد بروفة للفستان:\n• الموديل: ${currentDress.title} (${currentDress.code})\n• المقاس المطلوب: ${selectedSize}\n• اللون: ${selectedColor}\n• النظام: ${selectedOrderType}`;
    sendWhatsAppMessage(msg);
  });

  document.getElementById("wa-order-btn").addEventListener("click", () => {
    if (!currentDress) return;
    const price =
      selectedOrderType === "إيجار"
        ? `${currentDress.rentPrice.toLocaleString()} ج.م (إيجار)`
        : `${currentDress.salePrice.toLocaleString()} ج.م (شراء)`;
    const msg = `مساء الخير ${ATELIER_CONFIG.nameAr} ✨\nحابّة أستفسر / أطلب الفستان ده:\n• الموديل: ${currentDress.title} (${currentDress.code})\n• نوع الطلب: ${selectedOrderType}\n• السعر المعروض: ${price}\n• المقاس: ${selectedSize} | اللون: ${selectedColor}`;
    sendWhatsAppMessage(msg);
  });

  document.getElementById("book-general-btn").addEventListener("click", () => {
    sendWhatsAppMessage(`أهلاً ${ATELIER_CONFIG.nameAr} 👑\nحابّة أحجز ميعاد زيارة وبروفة في الأتيليه لمشاهدة الكولكشن الجديد.`);
  });

  const closeDress = () => document.getElementById("dress-modal").classList.add("hidden");
  document.getElementById("close-dress-btn").addEventListener("click", closeDress);
  document.getElementById("close-dress-backdrop").addEventListener("click", closeDress);

  const sizeModal = document.getElementById("size-modal");
  document.getElementById("size-guide-btn").addEventListener("click", () => sizeModal.classList.remove("hidden"));
  document.getElementById("close-size-btn").addEventListener("click", () => sizeModal.classList.add("hidden"));
  document.getElementById("close-size-backdrop").addEventListener("click", () => sizeModal.classList.add("hidden"));
}

document.addEventListener("DOMContentLoaded", initAtelier);