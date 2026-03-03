
const STORAGE_KEYS = {
  cart: "monoWearCart",
  orders: "monoWearOrders"
};

const COUPONS = {
  PREMIUM10: { type: "percent", value: 10, minSubtotal: 200000 },
  VIP150: { type: "fixed", value: 150000, minSubtotal: 900000 },
  FREESHIP: { type: "freeship", value: 0, minSubtotal: 300000 }
};

const state = {
  cart: loadJSON(STORAGE_KEYS.cart, []),
  orders: loadJSON(STORAGE_KEYS.orders, []),
  coupon: null,
  delivery: "standard"
};

const refs = {
  cartItems: document.getElementById("cartItems"),
  subtotal: document.getElementById("subtotal"),
  discount: document.getElementById("discount"),
  shipping: document.getElementById("shipping"),
  total: document.getElementById("total"),
  cartCount: document.getElementById("cartCount"),
  clearCart: document.getElementById("clearCart"),
  couponInput: document.getElementById("couponInput"),
  applyCoupon: document.getElementById("applyCoupon"),
  checkoutForm: document.getElementById("checkoutForm"),
  checkoutMessage: document.getElementById("checkoutMessage"),
  orderHistory: document.getElementById("orderHistory"),
  delivery: document.getElementById("delivery"),
  estimate: document.getElementById("estimate"),
  toastContainer: document.getElementById("toastContainer")
};

init();

function init() {
  bindEvents();
  renderAll();
  initRevealAnimation();
}

function bindEvents() {
  refs.clearCart.addEventListener("click", () => {
    state.cart = [];
    persist(STORAGE_KEYS.cart, state.cart);
    renderAll();
    showToast("Đã xóa toàn bộ giỏ hàng.", "info");
  });

  refs.cartItems.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const itemId = target.dataset.itemId;
    const action = target.dataset.action;
    if (!itemId || !action) return;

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
    renderAll();
  });

  refs.applyCoupon.addEventListener("click", applyCoupon);
  refs.couponInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
      event.preventDefault();
      applyCoupon();
    }
  });

  refs.delivery.addEventListener("change", () => {
    state.delivery = refs.delivery.value;
    updateEstimate();
    renderTotals();
  });

  refs.checkoutForm.addEventListener("submit", handleCheckout);
}

function renderAll() {
  renderCart();
  renderTotals();
  renderHistory();
  updateEstimate();
}

function renderCart() {
  if (state.cart.length === 0) {
    refs.cartItems.innerHTML = "<p>Giỏ hàng đang trống.</p>";
  } else {
    refs.cartItems.innerHTML = state.cart.map((item) => {
      const lineTotal = item.price * item.qty;
      return `
        <article class="cart-item">
          <img src="${item.image || "assets/products/sp001-front.svg"}" alt="${item.name}">
          <div>
            <h4>${item.name}</h4>
            <p>${item.color} | Size ${item.size}</p>
            <p><strong>${formatCurrency(lineTotal)}</strong></p>
          </div>
          <div class="cart-item-actions">
            <div class="qty-mini">
              <button data-action="dec" data-item-id="${item.id}" type="button">-</button>
              <span>${item.qty}</span>
              <button data-action="inc" data-item-id="${item.id}" type="button">+</button>
            </div>
            <button class="remove-btn" data-action="remove" data-item-id="${item.id}" type="button">Xóa</button>
          </div>
        </article>
      `;
    }).join("");
  }

  refs.cartCount.textContent = String(state.cart.reduce((sum, item) => sum + item.qty, 0));
}

function applyCoupon() {
  const raw = refs.couponInput.value.trim().toUpperCase();
  if (!raw) {
    state.coupon = null;
    renderTotals();
    showToast("Đã xóa mã giảm giá.", "info");
    return;
  }

  const coupon = COUPONS[raw];
  if (!coupon) {
    showToast("Mã giảm giá không hợp lệ.", "error");
    return;
  }

  const subtotal = calcSubtotal();
  if (subtotal < coupon.minSubtotal) {
    showToast(`Cần đơn từ ${formatCurrency(coupon.minSubtotal)} để dùng mã ${raw}.`, "error");
    return;
  }

  state.coupon = { code: raw, ...coupon };
  renderTotals();
  showToast(`Áp dụng mã ${raw} thành công.`, "success");
}
function renderTotals() {
  const totals = computeTotals();
  refs.subtotal.textContent = formatCurrency(totals.subtotal);
  refs.discount.textContent = `-${formatCurrency(totals.discount)}`;
  refs.shipping.textContent = totals.shipping === 0 ? "Miễn phí" : formatCurrency(totals.shipping);
  refs.total.textContent = formatCurrency(totals.total);
}

function computeTotals() {
  const subtotal = calcSubtotal();
  const baseShipping = getShippingFee();
  let discount = 0;
  let freeShip = false;

  if (state.coupon && subtotal >= state.coupon.minSubtotal) {
    if (state.coupon.type === "percent") discount = Math.round((subtotal * state.coupon.value) / 100);
    if (state.coupon.type === "fixed") discount = state.coupon.value;
    if (state.coupon.type === "freeship") freeShip = true;
  }

  if (discount > subtotal) discount = subtotal;
  const shipping = freeShip ? 0 : baseShipping;
  const total = Math.max(0, subtotal - discount + shipping);
  return { subtotal, discount, shipping, total };
}

function getShippingFee() {
  if (state.cart.length === 0) return 0;
  if (state.delivery === "express") return 55000;
  const subtotal = calcSubtotal();
  return subtotal >= 700000 ? 0 : 30000;
}

function updateEstimate() {
  const now = new Date();
  const eta = new Date(now);
  if (state.delivery === "express") eta.setDate(now.getDate());
  else eta.setDate(now.getDate() + 3);

  refs.estimate.textContent = `Dự kiến giao: ${eta.toLocaleDateString("vi-VN")} (${state.delivery === "express" ? "Hỏa tốc" : "Tiêu chuẩn"})`;
}

function handleCheckout(event) {
  event.preventDefault();

  if (state.cart.length === 0) {
    showMessage("Giỏ hàng trống, chưa thể đặt hàng.", "error");
    return;
  }

  const fullName = refs.checkoutForm.fullName.value.trim();
  const phone = refs.checkoutForm.phone.value.trim();
  const address = refs.checkoutForm.address.value.trim();
  const payment = refs.checkoutForm.payment.value;
  const note = refs.checkoutForm.note.value.trim();

  if (!fullName || fullName.length < 3) return showMessage("Họ tên phải từ 3 ký tự trở lên.", "error");
  if (!/^(0|\+84)\d{9}$/.test(phone)) return showMessage("Số điện thoại không hợp lệ.", "error");
  if (address.length < 8) return showMessage("Địa chỉ nhận hàng quá ngắn.", "error");

  const totals = computeTotals();
  const order = {
    id: `DH${Date.now()}`,
    createdAt: new Date().toLocaleString("vi-VN"),
    customer: { fullName, phone, address, payment, note },
    delivery: state.delivery,
    coupon: state.coupon?.code || null,
    items: state.cart,
    ...totals
  };

  state.orders.unshift(order);
  state.orders = state.orders.slice(0, 12);
  persist(STORAGE_KEYS.orders, state.orders);

  state.cart = [];
  state.coupon = null;
  refs.couponInput.value = "";
  persist(STORAGE_KEYS.cart, state.cart);

  refs.checkoutForm.reset();
  refs.delivery.value = "standard";
  state.delivery = "standard";

  renderAll();
  showMessage(`Đặt hàng thành công. Mã đơn: ${order.id}`, "success");
  showToast("Đơn hàng đã được xác nhận.", "success");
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

function calcSubtotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function persist(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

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

function formatCurrency(value) {
  return new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 }).format(value);
}

function showMessage(text, type) {
  refs.checkoutMessage.textContent = text;
  refs.checkoutMessage.className = `message ${type}`;
}

function showToast(text, type = "info") {
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = text;
  refs.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 2600);
}

function initRevealAnimation() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("revealed");
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}
