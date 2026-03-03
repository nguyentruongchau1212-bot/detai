const branches = [
  {
    city: "TP.HCM",
    name: "Flagship Center",
    address: "98 Nguyễn Trãi, Quận 1",
    hours: "08:00 - 22:00",
    status: "normal",
    note: "Kho chính miền Nam, giao trong ngày khu vực nội thành.",
    branchQuery: "Premium Mall"
  },
  {
    city: "Hà Nội",
    name: "Premium Hub North",
    address: "120 Cầu Giấy, Cầu Giấy",
    hours: "08:00 - 21:30",
    status: "busy",
    note: "Đơn miền Bắc tăng cao buổi tối, ưu tiên thanh toán online.",
    branchQuery: "Thời Trang Trend"
  },
  {
    city: "Đà Nẵng",
    name: "Central Fulfillment",
    address: "15 Lê Duẩn, Hải Châu",
    hours: "08:00 - 21:00",
    status: "normal",
    note: "Phục vụ miền Trung, tối ưu đơn combo giá tốt.",
    branchQuery: "Outlet Giá Tốt"
  }
];

const refs = {
  branchGrid: document.getElementById("branchGrid"),
  branchSearch: document.getElementById("branchSearch"),
  branchStatus: document.getElementById("branchStatus"),
  cartCount: document.getElementById("cartCount")
};

init();

function init() {
  bindEvents();
  renderBranches();
  updateCartCount();
  initRevealAnimation();
}

function bindEvents() {
  refs.branchSearch.addEventListener("input", renderBranches);
  refs.branchStatus.addEventListener("change", renderBranches);
}

function renderBranches() {
  const query = refs.branchSearch.value.trim().toLowerCase();
  const status = refs.branchStatus.value;

  const list = branches.filter((branch) => {
    const matchedText = `${branch.city} ${branch.name} ${branch.address} ${branch.note}`.toLowerCase().includes(query);
    const matchedStatus = status === "all" || branch.status === status;
    return matchedText && matchedStatus;
  });

  if (list.length === 0) {
    refs.branchGrid.innerHTML = "<p>Không tìm thấy chi nhánh phù hợp.</p>";
    return;
  }

  refs.branchGrid.innerHTML = list.map((branch) => {
    const statusText = branch.status === "busy" ? "Đang cao tải" : "Hoạt động ổn định";
    const statusColor = branch.status === "busy" ? "#b45309" : "#0a7c45";

    return `
      <article class="branch-card">
        <h3>${branch.city} - ${branch.name}</h3>
        <p>${branch.address}</p>
        <small>${branch.hours}</small>
        <p style="margin-top:8px; color:${statusColor}; font-weight:700;">${statusText}</p>
        <p style="margin-top:6px;">${branch.note}</p>
        <p style="margin-top:10px;">
          <a class="primary-btn" href="index.html?branch=${encodeURIComponent(branch.branchQuery)}#catalog">Xem sản phẩm nhánh này</a>
        </p>
      </article>
    `;
  }).join("");
}

function updateCartCount() {
  try {
    const cart = JSON.parse(localStorage.getItem("monoWearCart") || "[]");
    const count = Array.isArray(cart) ? cart.reduce((sum, item) => sum + (item.qty || 0), 0) : 0;
    refs.cartCount.textContent = String(count);
  } catch {
    refs.cartCount.textContent = "0";
  }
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
