
const PRODUCTS = [
  { id: "sp001", branch: "Premium Mall", name: "Áo Thun Unisex Basic 230gsm", salePrice: 189000, originalPrice: 259000, rating: 4.9, sold: 4200, badge: "Premium + Flash Sale", desc: "Áo thun cotton dày vừa, mềm, giữ form tốt. Phù hợp mặc hằng ngày.", colors: ["Đen", "Trắng", "Xám"], sizes: ["S", "M", "L", "XL"], stock: 46, material: "Cotton Compact 95%", fit: "Regular Fit", images: { front: "assets/products/sp001-front.svg", back: "assets/products/sp001-back.svg", detail: "assets/products/sp001-detail.svg" } },
  { id: "sp002", branch: "Premium Mall", name: "Áo Polo Nam Dệt Kim Premium", salePrice: 249000, originalPrice: 339000, rating: 4.8, sold: 2350, badge: "Top Choice", desc: "Polo co giãn 4 chiều, đường may chắc chắn, mặc lịch sự và trẻ trung.", colors: ["Trắng", "Đen", "Xanh Navy"], sizes: ["M", "L", "XL"], stock: 28, material: "Pique Cotton Blend", fit: "Slim Comfort", images: { front: "assets/products/sp002-front.svg", back: "assets/products/sp002-back.svg", detail: "assets/products/sp002-detail.svg" } },
  { id: "sp003", branch: "Premium Mall", name: "Áo Khoác Dù Local Brand", salePrice: 319000, originalPrice: 429000, rating: 4.9, sold: 1800, badge: "Freeship Xtra", desc: "Chống gió nhẹ, có mũ, form rộng streetwear dễ phối đồ.", colors: ["Đen", "Xanh Rêu", "Kem"], sizes: ["M", "L", "XL"], stock: 21, material: "Nylon Chống Gió", fit: "Relaxed Fit", images: { front: "assets/products/sp003-front.svg", back: "assets/products/sp003-back.svg", detail: "assets/products/sp003-detail.svg" } },
  { id: "sp004", branch: "Thời Trang Trend", name: "Áo Baby Tee Nữ Co Giãn", salePrice: 139000, originalPrice: 199000, rating: 4.7, sold: 3120, badge: "Bán chạy", desc: "Baby tee vải mịn, ôm nhẹ, phù hợp phong cách năng động.", colors: ["Trắng", "Hồng", "Đen"], sizes: ["S", "M", "L"], stock: 58, material: "Cotton Spandex", fit: "Slim Fit", images: { front: "assets/products/sp004-front.svg", back: "assets/products/sp004-back.svg", detail: "assets/products/sp004-detail.svg" } },
  { id: "sp005", branch: "Thời Trang Trend", name: "Sơ Mi Oversize Kẻ Sọc", salePrice: 219000, originalPrice: 289000, rating: 4.8, sold: 2760, badge: "Deal hot", desc: "Áo sơ mi form rộng unisex, vải nhẹ thoáng, phong cách Hàn Quốc.", colors: ["Xanh", "Đen", "Nâu"], sizes: ["M", "L", "XL"], stock: 34, material: "Poplin Premium", fit: "Oversize", images: { front: "assets/products/sp005-front.svg", back: "assets/products/sp005-back.svg", detail: "assets/products/sp005-detail.svg" } },
  { id: "sp006", branch: "Thời Trang Trend", name: "Áo Len Gân Tay Dài", salePrice: 209000, originalPrice: 279000, rating: 4.7, sold: 1670, badge: "Voucher 20K", desc: "Áo len gân co giãn tốt, giữ ấm nhẹ, mặc đẹp mùa se lạnh.", colors: ["Kem", "Nâu", "Xám"], sizes: ["S", "M", "L"], stock: 26, material: "Acrylic Knit", fit: "Body Comfort", images: { front: "assets/products/sp006-front.svg", back: "assets/products/sp006-back.svg", detail: "assets/products/sp006-detail.svg" } },
  { id: "sp007", branch: "Outlet Giá Tốt", name: "Áo Thun Cổ Tròn Giá Sinh Viên", salePrice: 99000, originalPrice: 149000, rating: 4.6, sold: 5400, badge: "Xả kho", desc: "Mẫu basic dễ mặc, giá tốt cho học sinh sinh viên.", colors: ["Đen", "Trắng", "Xám"], sizes: ["S", "M", "L", "XL"], stock: 80, material: "Cotton 2 Chiều", fit: "Regular Fit", images: { front: "assets/products/sp007-front.svg", back: "assets/products/sp007-back.svg", detail: "assets/products/sp007-detail.svg" } },
  { id: "sp008", branch: "Outlet Giá Tốt", name: "Áo Hoodie Nỉ Bông", salePrice: 259000, originalPrice: 359000, rating: 4.8, sold: 2230, badge: "Giảm sốc", desc: "Hoodie nỉ bông dày dặn, có túi trước, giữ ấm tốt.", colors: ["Đen", "Ghi", "Be"], sizes: ["M", "L", "XL"], stock: 22, material: "Nỉ Bông Dày", fit: "Relaxed Fit", images: { front: "assets/products/sp008-front.svg", back: "assets/products/sp008-back.svg", detail: "assets/products/sp008-detail.svg" } },
  { id: "sp009", branch: "Outlet Giá Tốt", name: "Set 2 Áo Tanktop Nam", salePrice: 149000, originalPrice: 229000, rating: 4.7, sold: 1930, badge: "Combo tiết kiệm", desc: "Combo 2 áo tanktop thấm hút, mặc tập gym hoặc mặc trong.", colors: ["Đen", "Trắng"], sizes: ["M", "L", "XL"], stock: 39, material: "Cotton Airy", fit: "Sport Fit", images: { front: "assets/products/sp009-front.svg", back: "assets/products/sp009-back.svg", detail: "assets/products/sp009-detail.svg" } }
];

const USER_IMAGE_MAP = {
  sp001: { front: "img/Áo Thun Unisex Basic 230gsm.jpg" },
  sp002: { front: "img/Áo Polo Nam Dệt Kim Premium.webp" },
  sp003: { front: "img/Áo Khoác Dù Local Brand.jpg" },
  sp004: { front: "img/Áo Baby Tee Nữ Co Giãn.jpg" },
  sp005: { front: "img/Sơ Mi Oversize Kẻ Sọc(font).jpg", back: "img/Sơ Mi Oversize Kẻ Sọc (back).jpg" },
  sp006: { front: "img/Áo Len Gân Tay Dài.webp" },
  sp007: { front: "img/Áo Thun Cổ Tròn Giá Sinh Viên.webp" },
  sp008: { front: "img/Áo Hoodie Nỉ Bông.webp" },
  sp009: { front: "img/Set 2 Áo Tanktop Nam.png" }
};

PRODUCTS.forEach((product) => {
  const userImages = USER_IMAGE_MAP[product.id];
  if (!userImages) return;

  product.images = {
    ...product.images,
    ...userImages,
    back: userImages.back || userImages.front || product.images.back,
    detail: userImages.detail || userImages.front || product.images.detail
  };
});
const STORAGE_KEYS = { cart: "monoWearCart", orders: "monoWearOrders", wishlist: "monoWearWishlist", compare: "monoWearCompare" };
const COUPONS = {
  PREMIUM10: { type: "percent", value: 10, minSubtotal: 200000 },
  VIP150: { type: "fixed", value: 150000, minSubtotal: 900000 },
  FREESHIP: { type: "freeship", value: 0, minSubtotal: 300000 }
};

const BRANCHES = ["Tất cả", ...new Set(PRODUCTS.map((item) => item.branch))];
const PRICE_MAX = Math.max(...PRODUCTS.map((item) => item.salePrice));
const PRICE_MIN = Math.min(...PRODUCTS.map((item) => item.salePrice));

const state = {
  selectedBranch: "Tất cả",
  activeProductId: PRODUCTS[0].id,
  selectedColor: "",
  selectedSize: "",
  quantity: 1,
  currentView: "front",
  searchQuery: "",
  sortBy: "popular",
  maxPrice: PRICE_MAX,
  showWishlistOnly: false,
  cart: loadJSON(STORAGE_KEYS.cart, []),
  orders: loadJSON(STORAGE_KEYS.orders, []),
  wishlist: loadJSON(STORAGE_KEYS.wishlist, []),
  compare: loadJSON(STORAGE_KEYS.compare, []),
  coupon: null
};

const refs = {
  branchFilters: document.getElementById("branchFilters"),
  productGrid: document.getElementById("productGrid"),
  resultCount: document.getElementById("resultCount"),
  detailBadge: document.getElementById("detailBadge"),
  detailName: document.getElementById("detailName"),
  detailMeta: document.getElementById("detailMeta"),
  detailDesc: document.getElementById("detailDesc"),
  detailMaterial: document.getElementById("detailMaterial"),
  detailFit: document.getElementById("detailFit"),
  detailStock: document.getElementById("detailStock"),
  stockBarFill: document.getElementById("stockBarFill"),
  mainImage: document.getElementById("mainImage"),
  mainImageTag: document.getElementById("mainImageTag"),
  salePrice: document.getElementById("salePrice"),
  originalPrice: document.getElementById("originalPrice"),
  discountLabel: document.getElementById("discountLabel"),
  colorOptions: document.getElementById("colorOptions"),
  sizeOptions: document.getElementById("sizeOptions"),
  qtyInput: document.getElementById("qtyInput"),
  qtyMinus: document.getElementById("qtyMinus"),
  qtyPlus: document.getElementById("qtyPlus"),
  addToCart: document.getElementById("addToCart"),
  addWishlist: document.getElementById("addWishlist"),
  toggleCompare: document.getElementById("toggleCompare"),
  clearCompare: document.getElementById("clearCompare"),
  compareList: document.getElementById("compareList"),
  recommendList: document.getElementById("recommendList"),
  clearCart: document.getElementById("clearCart"),
  cartItems: document.getElementById("cartItems"),
  subtotal: document.getElementById("subtotal"),
  discountValue: document.getElementById("discountValue"),
  shipping: document.getElementById("shipping"),
  total: document.getElementById("total"),
  cartCount: document.getElementById("cartCount"),
  wishlistCount: document.getElementById("wishlistCount"),
  message: document.getElementById("message"),
  checkoutMessage: document.getElementById("checkoutMessage"),
  checkoutForm: document.getElementById("checkoutForm"),
  orderHistory: document.getElementById("orderHistory"),
  cartToggle: document.getElementById("cartToggle"),
  wishlistToggle: document.getElementById("wishlistToggle"),
  countdown: document.getElementById("countdown"),
  thumbs: Array.from(document.querySelectorAll(".thumb")),
  searchInput: document.getElementById("searchInput"),
  sortSelect: document.getElementById("sortSelect"),
  priceRange: document.getElementById("priceRange"),
  priceRangeValue: document.getElementById("priceRangeValue"),
  resetFilters: document.getElementById("resetFilters"),
  couponInput: document.getElementById("couponInput"),
  applyCoupon: document.getElementById("applyCoupon"),
  toastContainer: document.getElementById("toastContainer")
};

init();

function init() {
  initFromQuery();
  normalizeCartImages();
  setupRange();
  bindEvents();
  renderBranchFilters();
  renderAll();
  startFlashSaleCountdown();
  initRevealAnimation();
  initPointerEffects();
  initShortcuts();
}

function initFromQuery() {
  const params = new URLSearchParams(window.location.search);
  const branch = params.get("branch");
  if (branch && BRANCHES.includes(branch)) state.selectedBranch = branch;
}

function setupRange() {
  refs.priceRange.min = String(PRICE_MIN);
  refs.priceRange.max = String(PRICE_MAX);
  refs.priceRange.value = String(state.maxPrice);
  refs.priceRangeValue.textContent = formatCurrency(state.maxPrice);
}
function bindEvents() {
  refs.qtyMinus.addEventListener("click", () => setQuantity(state.quantity - 1));
  refs.qtyPlus.addEventListener("click", () => setQuantity(state.quantity + 1));
  refs.qtyInput.addEventListener("change", () => setQuantity(Number(refs.qtyInput.value)));

  refs.addToCart.addEventListener("click", handleAddToCart);
  refs.addWishlist.addEventListener("click", () => { toggleWishlist(state.activeProductId); renderAll(); });
  refs.toggleCompare.addEventListener("click", () => { toggleCompare(state.activeProductId); renderAll(); });

  refs.clearCompare.addEventListener("click", () => {
    state.compare = [];
    persist(STORAGE_KEYS.compare, state.compare);
    renderComparePanel();
    showToast("Đã xóa danh sách so sánh.", "info");
  });

  refs.clearCart.addEventListener("click", () => {
    state.cart = [];
    persist(STORAGE_KEYS.cart, state.cart);
    renderCart();
    renderCounts();
    showToast("Đã xóa toàn bộ giỏ hàng.", "info");
  });

  refs.checkoutForm.addEventListener("submit", handleCheckout);

  refs.searchInput.addEventListener("input", () => {
    state.searchQuery = refs.searchInput.value.trim().toLowerCase();
    renderProductGrid();
    renderActiveProduct();
    renderRecommendPanel();
  });

  refs.sortSelect.addEventListener("change", () => {
    state.sortBy = refs.sortSelect.value;
    renderProductGrid();
    renderActiveProduct();
    renderRecommendPanel();
  });

  refs.priceRange.addEventListener("input", () => {
    state.maxPrice = Number(refs.priceRange.value);
    refs.priceRangeValue.textContent = formatCurrency(state.maxPrice);
    renderProductGrid();
    renderActiveProduct();
    renderRecommendPanel();
  });

  refs.resetFilters.addEventListener("click", () => {
    state.selectedBranch = "Tất cả";
    state.searchQuery = "";
    state.sortBy = "popular";
    state.maxPrice = PRICE_MAX;
    state.showWishlistOnly = false;
    refs.searchInput.value = "";
    refs.sortSelect.value = "popular";
    refs.priceRange.value = String(PRICE_MAX);
    refs.priceRangeValue.textContent = formatCurrency(PRICE_MAX);
    renderBranchFilters();
    renderProductGrid();
    renderActiveProduct();
    renderRecommendPanel();
    renderCounts();
  });

  refs.productGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const actionEl = target.closest("[data-action]");
    if (actionEl instanceof HTMLElement) {
      const action = actionEl.dataset.action;
      const productId = actionEl.dataset.id;
      if (!action || !productId) return;

      if (action === "wishlist") { toggleWishlist(productId); renderAll(); }
      if (action === "compare") { toggleCompare(productId); renderAll(); }
      if (action === "quick-add") quickAddToCart(productId);
      return;
    }

    const card = target.closest(".product-card");
    if (!(card instanceof HTMLElement)) return;
    const productId = card.dataset.id;
    if (!productId) return;
    setActiveProduct(productId);
    document.querySelector(".detail-card")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  refs.compareList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.dataset.action;
    const productId = target.dataset.id;
    if (!action || !productId) return;

    if (action === "open") setActiveProduct(productId);
    if (action === "remove-compare") {
      state.compare = state.compare.filter((id) => id !== productId);
      persist(STORAGE_KEYS.compare, state.compare);
      renderComparePanel();
      renderProductGrid();
      renderCounts();
    }
  });

  refs.recommendList.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.dataset.action;
    const productId = target.dataset.id;
    if (!action || !productId) return;

    if (action === "open") setActiveProduct(productId);
    if (action === "quick-add") quickAddToCart(productId);
  });

  refs.cartItems.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const action = target.dataset.action;
    const itemId = target.dataset.itemId;
    if (!action || !itemId) return;

    if (action === "remove") state.cart = state.cart.filter((item) => item.id !== itemId);
    if (action === "inc") {
      const item = state.cart.find((x) => x.id === itemId);
      if (item) item.qty = Math.min(10, item.qty + 1);
    }
    if (action === "dec") {
      const item = state.cart.find((x) => x.id === itemId);
      if (item) item.qty = Math.max(1, item.qty - 1);
    }

    persist(STORAGE_KEYS.cart, state.cart);
    renderCart();
    renderCounts();
  });

  refs.cartToggle.addEventListener("click", () => {
    document.getElementById("cartPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  refs.wishlistToggle.addEventListener("click", () => {
    state.showWishlistOnly = !state.showWishlistOnly;
    renderProductGrid();
    renderActiveProduct();
    renderRecommendPanel();
    renderCounts();
    if (state.showWishlistOnly && state.wishlist.length === 0) showToast("Bạn chưa có sản phẩm yêu thích nào.", "info");
    document.getElementById("catalog")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  refs.applyCoupon.addEventListener("click", applyCoupon);
  refs.couponInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") { event.preventDefault(); applyCoupon(); }
  });

  refs.thumbs.forEach((button) => {
    button.addEventListener("click", () => {
      state.currentView = button.dataset.view || "front";
      setThumbActive(state.currentView);
      updateMainImage();
    });
  });
}

function initShortcuts() {
  document.addEventListener("keydown", (event) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) return;
    if (event.key === "/") { event.preventDefault(); refs.searchInput.focus(); }
    if (event.key.toLowerCase() === "g") document.getElementById("cartPanel")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

function renderAll() {
  renderProductGrid();
  renderActiveProduct();
  renderComparePanel();
  renderRecommendPanel();
  renderCart();
  renderHistory();
  renderCounts();
}

function renderBranchFilters() {
  refs.branchFilters.innerHTML = BRANCHES.map((branch) => {
    const active = branch === state.selectedBranch ? "active" : "";
    return `<button type="button" class="branch-filter ${active}" data-branch="${branch}">${branch}</button>`;
  }).join("");

  refs.branchFilters.querySelectorAll(".branch-filter").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedBranch = button.dataset.branch || "Tất cả";
      renderBranchFilters();
      renderProductGrid();
      renderActiveProduct();
      renderRecommendPanel();
    });
  });
}
function renderProductGrid() {
  const products = getFilteredProducts();
  if (products.length > 0 && !products.some((x) => x.id === state.activeProductId)) {
    state.activeProductId = products[0].id;
    state.selectedColor = "";
    state.selectedSize = "";
    state.currentView = "front";
  }

  refs.resultCount.textContent = `${products.length} sản phẩm`;

  if (products.length === 0) {
    refs.productGrid.innerHTML = `<article class="info-card" style="grid-column:1/-1;"><h3>Không tìm thấy sản phẩm phù hợp</h3><p>Hãy nới điều kiện lọc hoặc bấm đặt lại bộ lọc.</p></article>`;
    return;
  }

  refs.productGrid.innerHTML = products.map((product, index) => {
    const activeClass = product.id === state.activeProductId ? "active" : "";
    const wishActive = state.wishlist.includes(product.id) ? "active" : "";
    const compareActive = state.compare.includes(product.id) ? "active" : "";
    const stockPercent = Math.min(100, Math.max(7, Math.round((product.stock / 80) * 100)));

    return `
      <article class="product-card ${activeClass}" data-id="${product.id}" style="--delay:${index * 60}ms;">
        <div class="product-actions">
          <button class="action-chip ${wishActive}" data-action="wishlist" data-id="${product.id}" type="button">❤</button>
          <button class="action-chip ${compareActive}" data-action="compare" data-id="${product.id}" type="button">CMP</button>
        </div>
        <div class="product-banner"><img src="${product.images.front}" alt="${product.name}" loading="lazy"></div>
        <p class="product-title">${product.name}</p>
        <p class="product-meta">⭐ ${product.rating} | Đã bán ${formatSold(product.sold)} | ${product.branch}</p>
        <p class="product-price">${formatCurrency(product.salePrice)}</p>
        <div class="stock-mini"><span style="width:${stockPercent}%"></span></div>
        <button class="ghost-btn" data-action="quick-add" data-id="${product.id}" type="button" style="margin-top:8px;width:100%;">Thêm nhanh</button>
      </article>
    `;
  }).join("");
}

function renderActiveProduct() {
  const product = getActiveProduct();
  if (!product) {
    refs.detailName.textContent = "Không có sản phẩm";
    refs.detailDesc.textContent = "Vui lòng điều chỉnh bộ lọc để xem sản phẩm.";
    refs.colorOptions.innerHTML = "";
    refs.sizeOptions.innerHTML = "";
    return;
  }

  refs.detailBadge.textContent = product.badge;
  refs.detailName.textContent = product.name;
  refs.detailMeta.textContent = `⭐ ${product.rating} | Đã bán ${formatSold(product.sold)} | ${product.branch}`;
  refs.detailDesc.textContent = product.desc;
  refs.detailMaterial.textContent = product.material;
  refs.detailFit.textContent = product.fit;
  refs.detailStock.textContent = `${product.stock} sản phẩm`;
  refs.stockBarFill.style.width = `${Math.min(100, Math.max(8, Math.round((product.stock / 80) * 100)))}%`;

  refs.salePrice.textContent = formatCurrency(product.salePrice);
  refs.originalPrice.textContent = formatCurrency(product.originalPrice);
  refs.discountLabel.textContent = `-${calcDiscount(product.salePrice, product.originalPrice)}%`;

  refs.colorOptions.innerHTML = product.colors.map((color) => `<button class="option" type="button" data-type="color" data-value="${color}">${color}</button>`).join("");
  refs.sizeOptions.innerHTML = product.sizes.map((size) => `<button class="option" type="button" data-type="size" data-value="${size}">${size}</button>`).join("");

  bindOptionClicks();
  refs.addWishlist.classList.toggle("active", state.wishlist.includes(product.id));
  refs.addWishlist.textContent = state.wishlist.includes(product.id) ? "♥" : "♡";
  refs.toggleCompare.classList.toggle("active", state.compare.includes(product.id));
  refs.toggleCompare.textContent = state.compare.includes(product.id) ? "Đã so sánh" : "So sánh";

  setThumbActive(state.currentView);
  updateMainImage();
}

function bindOptionClicks() {
  document.querySelectorAll("#colorOptions .option").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedColor = button.dataset.value || "";
      setSelected("#colorOptions .option", state.selectedColor);
    });
  });

  document.querySelectorAll("#sizeOptions .option").forEach((button) => {
    button.addEventListener("click", () => {
      state.selectedSize = button.dataset.value || "";
      setSelected("#sizeOptions .option", state.selectedSize);
    });
  });
}

function updateMainImage() {
  const product = getActiveProduct();
  if (!product) return;

  const src = product.images[state.currentView] || product.images.front;
  refs.mainImage.className = `product-main ${state.currentView}`;
  refs.mainImageTag.src = src;
  refs.mainImageTag.alt = `${product.name} - ${state.currentView}`;
}

function setThumbActive(view) {
  refs.thumbs.forEach((button) => {
    button.classList.toggle("active", button.dataset.view === view);
  });
}

function setSelected(selector, chosenValue) {
  document.querySelectorAll(selector).forEach((item) => {
    item.classList.toggle("selected", item.dataset.value === chosenValue);
  });
}

function setQuantity(value) {
  if (!Number.isInteger(value) || value < 1) state.quantity = 1;
  else if (value > 10) state.quantity = 10;
  else state.quantity = value;
  refs.qtyInput.value = String(state.quantity);
}

function quickAddToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const itemId = `${product.id}_${product.colors[0]}_${product.sizes[0]}`;
  const existing = state.cart.find((item) => item.id === itemId);
  if (existing) existing.qty = Math.min(10, existing.qty + 1);
  else {
    state.cart.push({ id: itemId, productId: product.id, name: product.name, color: product.colors[0], size: product.sizes[0], qty: 1, price: product.salePrice, image: product.images.front });
  }

  persist(STORAGE_KEYS.cart, state.cart);
  renderCart();
  renderCounts();
  showToast(`Đã thêm nhanh ${product.name} vào giỏ.`, "success");
}

function handleAddToCart() {
  const product = getActiveProduct();
  if (!product) return;

  if (!state.selectedColor) return showMessage(refs.message, "Vui lòng chọn màu.", "error");
  if (!state.selectedSize) return showMessage(refs.message, "Vui lòng chọn size.", "error");

  const itemId = `${product.id}_${state.selectedColor}_${state.selectedSize}`;
  const existing = state.cart.find((item) => item.id === itemId);
  if (existing) existing.qty = Math.min(10, existing.qty + state.quantity);
  else {
    state.cart.push({ id: itemId, productId: product.id, name: product.name, color: state.selectedColor, size: state.selectedSize, qty: state.quantity, price: product.salePrice, image: product.images.front });
  }

  persist(STORAGE_KEYS.cart, state.cart);
  renderCart();
  renderCounts();
  showMessage(refs.message, `Đã thêm ${state.quantity} sản phẩm vào giỏ hàng.`, "success");
  showToast("Sản phẩm đã được thêm vào giỏ.", "success");
  animatePill(refs.cartToggle);
}

function toggleWishlist(productId) {
  if (!productId) return;
  if (state.wishlist.includes(productId)) {
    state.wishlist = state.wishlist.filter((id) => id !== productId);
    showToast("Đã bỏ khỏi yêu thích.", "info");
  } else {
    state.wishlist.push(productId);
    showToast("Đã thêm vào yêu thích.", "success");
  }
  persist(STORAGE_KEYS.wishlist, state.wishlist);
  animatePill(refs.wishlistToggle);
}

function toggleCompare(productId) {
  if (!productId) return;
  if (state.compare.includes(productId)) {
    state.compare = state.compare.filter((id) => id !== productId);
    persist(STORAGE_KEYS.compare, state.compare);
    showToast("Đã bỏ khỏi so sánh.", "info");
    return;
  }

  if (state.compare.length >= 3) return showToast("Chỉ so sánh tối đa 3 sản phẩm.", "error");

  state.compare.push(productId);
  persist(STORAGE_KEYS.compare, state.compare);
  showToast("Đã thêm sản phẩm vào bảng so sánh.", "success");
}
function renderComparePanel() {
  const compareProducts = state.compare.map((id) => getProductById(id)).filter(Boolean);
  if (compareProducts.length === 0) {
    refs.compareList.innerHTML = "<p>Chưa có sản phẩm nào trong danh sách so sánh.</p>";
    return;
  }

  refs.compareList.innerHTML = compareProducts.map((product) => {
    return `
      <article class="compare-item">
        <img src="${product.images.front}" alt="${product.name}">
        <h4>${product.name}</h4>
        <p>Giá: ${formatCurrency(product.salePrice)}</p>
        <p>Đánh giá: ${product.rating} | Tồn: ${product.stock}</p>
        <div class="buy-row" style="margin-top:8px;">
          <button class="ghost-btn" data-action="open" data-id="${product.id}" type="button">Xem</button>
          <button class="text-btn" data-action="remove-compare" data-id="${product.id}" type="button">Xóa</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderRecommendPanel() {
  const active = getActiveProduct();
  if (!active) {
    refs.recommendList.innerHTML = "<p>Chưa có dữ liệu gợi ý.</p>";
    return;
  }

  const recommendations = PRODUCTS
    .filter((item) => item.id !== active.id)
    .map((item) => {
      let score = 0;
      if (item.branch === active.branch) score += 20;
      score += Math.max(0, 10 - Math.abs(item.salePrice - active.salePrice) / 30000);
      score += item.rating * 4;
      score += Math.min(15, item.sold / 300);
      return { item, score };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map((x) => x.item);

  refs.recommendList.innerHTML = recommendations.map((item) => {
    return `
      <article class="recommend-item">
        <img src="${item.images.front}" alt="${item.name}">
        <h4>${item.name}</h4>
        <p>${formatCurrency(item.salePrice)} | ⭐ ${item.rating}</p>
        <div class="buy-row" style="margin-top:8px;">
          <button class="ghost-btn" data-action="open" data-id="${item.id}" type="button">Xem ngay</button>
          <button class="primary-btn" data-action="quick-add" data-id="${item.id}" type="button">Thêm</button>
        </div>
      </article>
    `;
  }).join("");
}

function renderCart() {
  if (state.cart.length === 0) {
    refs.cartItems.innerHTML = "<p>Giỏ hàng đang trống.</p>";
  } else {
    refs.cartItems.innerHTML = state.cart.map((item) => {
      const lineTotal = item.price * item.qty;
      return `
        <article class="cart-item">
          <img src="${item.image}" alt="${item.name}">
          <div>
            <h4>${item.name}</h4>
            <p>${item.color} | Size ${item.size}</p>
            <p><strong>${formatCurrency(lineTotal)}</strong></p>
          </div>
          <div class="cart-item-actions">
            <div class="qty-mini">
              <button type="button" data-action="dec" data-item-id="${item.id}">-</button>
              <span>${item.qty}</span>
              <button type="button" data-action="inc" data-item-id="${item.id}">+</button>
            </div>
            <button class="remove-btn" type="button" data-action="remove" data-item-id="${item.id}">Xóa</button>
          </div>
        </article>
      `;
    }).join("");
  }

  const totals = computeTotals();
  refs.subtotal.textContent = formatCurrency(totals.subtotal);
  refs.discountValue.textContent = `-${formatCurrency(totals.discount)}`;
  refs.shipping.textContent = totals.shipping === 0 ? "Miễn phí" : formatCurrency(totals.shipping);
  refs.total.textContent = formatCurrency(totals.total);
}

function applyCoupon() {
  const raw = refs.couponInput.value.trim().toUpperCase();
  if (!raw) {
    state.coupon = null;
    renderCart();
    showToast("Đã xóa mã giảm giá.", "info");
    return;
  }

  const coupon = COUPONS[raw];
  if (!coupon) return showToast("Mã giảm giá không hợp lệ.", "error");

  const subtotal = calcSubtotal();
  if (subtotal < coupon.minSubtotal) {
    return showToast(`Đơn hàng cần từ ${formatCurrency(coupon.minSubtotal)} để dùng mã ${raw}.`, "error");
  }

  state.coupon = { code: raw, ...coupon };
  renderCart();
  showToast(`Áp dụng mã ${raw} thành công.`, "success");
}

function computeTotals() {
  const subtotal = calcSubtotal();
  const shippingBase = subtotal === 0 ? 0 : subtotal >= 600000 ? 0 : 30000;
  let discount = 0;
  let freeShip = false;

  if (state.coupon && subtotal >= state.coupon.minSubtotal) {
    if (state.coupon.type === "percent") discount = Math.round((subtotal * state.coupon.value) / 100);
    if (state.coupon.type === "fixed") discount = state.coupon.value;
    if (state.coupon.type === "freeship") freeShip = true;
  }

  if (discount > subtotal) discount = subtotal;
  const shipping = freeShip ? 0 : shippingBase;
  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, discount, shipping, total };
}

function handleCheckout(event) {
  event.preventDefault();
  if (state.cart.length === 0) return showMessage(refs.checkoutMessage, "Giỏ hàng trống, chưa thể đặt hàng.", "error");

  const fullName = refs.checkoutForm.fullName.value.trim();
  const phone = refs.checkoutForm.phone.value.trim();
  const address = refs.checkoutForm.address.value.trim();
  const payment = refs.checkoutForm.payment.value;

  if (!fullName || fullName.length < 3) return showMessage(refs.checkoutMessage, "Họ tên phải từ 3 ký tự trở lên.", "error");
  if (!/^(0|\+84)\d{9}$/.test(phone)) return showMessage(refs.checkoutMessage, "Số điện thoại không hợp lệ.", "error");
  if (address.length < 8) return showMessage(refs.checkoutMessage, "Địa chỉ nhận hàng quá ngắn.", "error");

  const totals = computeTotals();
  const order = {
    id: `DH${Date.now()}`,
    createdAt: new Date().toLocaleString("vi-VN"),
    customer: { fullName, phone, address, payment },
    items: state.cart,
    coupon: state.coupon?.code || null,
    ...totals
  };

  state.orders.unshift(order);
  state.orders = state.orders.slice(0, 12);
  persist(STORAGE_KEYS.orders, state.orders);

  state.cart = [];
  state.coupon = null;
  refs.couponInput.value = "";
  persist(STORAGE_KEYS.cart, state.cart);

  renderCart();
  renderHistory();
  renderCounts();
  refs.checkoutForm.reset();
  showMessage(refs.checkoutMessage, `Đặt hàng thành công. Mã đơn: ${order.id}`, "success");
  showToast("Đơn hàng đã được ghi nhận. Cảm ơn bạn đã mua sắm.", "success");
  launchCelebration();
}
function renderHistory() {
  if (state.orders.length === 0) {
    refs.orderHistory.innerHTML = "<p>Chưa có đơn hàng nào.</p>";
    return;
  }

  refs.orderHistory.innerHTML = state.orders.map((order) => {
    return `
      <article class="history-item">
        <strong>${order.id}</strong>
        <p>Khách: ${order.customer.fullName} - ${order.customer.phone}</p>
        <p>Thời gian: ${order.createdAt}</p>
        <p>Tổng thanh toán: <strong>${formatCurrency(order.total)}</strong>${order.coupon ? ` | Mã: ${order.coupon}` : ""}</p>
      </article>
    `;
  }).join("");
}

function renderCounts() {
  const cartCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
  refs.cartCount.textContent = String(cartCount);
  refs.wishlistCount.textContent = String(state.wishlist.length);
  refs.wishlistToggle.classList.toggle("active", state.showWishlistOnly);
}

function setActiveProduct(productId) {
  state.activeProductId = productId;
  state.selectedColor = "";
  state.selectedSize = "";
  state.quantity = 1;
  state.currentView = "front";
  refs.qtyInput.value = "1";
  renderProductGrid();
  renderActiveProduct();
  renderRecommendPanel();
}

function getFilteredProducts() {
  let list = [...PRODUCTS];
  if (state.selectedBranch !== "Tất cả") list = list.filter((item) => item.branch === state.selectedBranch);
  if (state.searchQuery) {
    list = list.filter((item) => `${item.name} ${item.desc} ${item.branch}`.toLowerCase().includes(state.searchQuery));
  }
  list = list.filter((item) => item.salePrice <= state.maxPrice);
  if (state.showWishlistOnly) list = list.filter((item) => state.wishlist.includes(item.id));

  if (state.sortBy === "popular") list.sort((a, b) => b.sold - a.sold);
  if (state.sortBy === "rating") list.sort((a, b) => b.rating - a.rating);
  if (state.sortBy === "priceAsc") list.sort((a, b) => a.salePrice - b.salePrice);
  if (state.sortBy === "priceDesc") list.sort((a, b) => b.salePrice - a.salePrice);

  return list;
}

function getActiveProduct() { return PRODUCTS.find((item) => item.id === state.activeProductId); }
function getProductById(id) { return PRODUCTS.find((item) => item.id === id); }
function normalizeCartImages() {
  let changed = false;
  state.cart = state.cart.map((item) => {
    const product = getProductById(item.productId);
    if (!product) return item;
    if (item.image !== product.images.front) {
      changed = true;
      return { ...item, image: product.images.front };
    }
    return item;
  });
  if (changed) persist(STORAGE_KEYS.cart, state.cart);
}
function calcSubtotal() { return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0); }
function persist(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

function calcDiscount(salePrice, originalPrice) { return Math.round((1 - salePrice / originalPrice) * 100); }
function formatSold(value) { return value >= 1000 ? `${(value / 1000).toFixed(1)}k+` : `${value}`; }

function formatCurrency(value) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value);
}

function showMessage(el, text, type) {
  el.textContent = text;
  el.className = `message ${type}`;
}

function showToast(text, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = text;
  refs.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function animatePill(el) {
  el.style.transform = "scale(1.07)";
  setTimeout(() => { el.style.transform = ""; }, 180);
}

function launchCelebration() {
  for (let i = 0; i < 18; i += 1) {
    const node = document.createElement("div");
    node.style.position = "fixed";
    node.style.left = `${Math.random() * 100}%`;
    node.style.top = "-12px";
    node.style.width = "9px";
    node.style.height = "14px";
    node.style.borderRadius = "2px";
    node.style.background = ["#f97316", "#22c55e", "#2563eb", "#a855f7"][i % 4];
    node.style.zIndex = "130";
    node.style.opacity = "0.9";
    node.style.transition = "transform 1s ease, opacity 1s ease";
    document.body.appendChild(node);
    requestAnimationFrame(() => {
      node.style.transform = `translateY(${window.innerHeight + 80}px) rotate(${Math.random() * 360}deg)`;
      node.style.opacity = "0";
    });
    setTimeout(() => node.remove(), 1050);
  }
}

function startFlashSaleCountdown() {
  updateCountdown();
  setInterval(updateCountdown, 1000);
}

function updateCountdown() {
  const now = new Date();
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  const diff = Math.max(0, end.getTime() - now.getTime());
  const totalSeconds = Math.floor(diff / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const seconds = String(totalSeconds % 60).padStart(2, "0");
  refs.countdown.textContent = `${hours}:${minutes}:${seconds}`;
}

function initRevealAnimation() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("revealed"); });
  }, { threshold: 0.15 });
  items.forEach((item) => observer.observe(item));
}

function initPointerEffects() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = [document.querySelector(".hero-art"), document.querySelector(".detail-card")];

  targets.forEach((el) => {
    if (!el) return;
    el.addEventListener("mousemove", (event) => {
      const rect = el.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(900px) rotateX(${(-y * 3.6).toFixed(2)}deg) rotateY(${(x * 3.6).toFixed(2)}deg)`;
    });
    el.addEventListener("mouseleave", () => { el.style.transform = ""; });
  });
}




