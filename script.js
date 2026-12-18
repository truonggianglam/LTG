// ===============================
// Mộc An - cửa hàng bàn ghế
// ===============================

// ===============================
// DATA SẢN PHẨM
// ===============================

const products = [
  {
    id: 1,
    name: "Bộ bàn ăn gỗ sồi An Nhiên",
    category: "Bàn ăn gia đình",
    price: 12800000,
    oldPrice: 14900000,
    image: "assets/1797520484103_3604540254625797001_3604540254625797001_46aa58cc7d599992e49fa00c74e6dfb9.jpg",
    variants: ["Bàn 160 cm + 6 ghế", "Bàn 180 cm + 8 ghế"],
    description: "Bộ bàn ăn gỗ sáng màu với thiết kế thanh lịch, phù hợp cho phòng ăn gia đình và không gian tiếp khách."
  },
  {
    id: 2,
    name: "Bộ bàn ghế nhà hàng Sakura",
    category: "Bàn ghế nhà hàng",
    price: 9650000,
    image: "assets/1797520484123_3604540254625797001_3604540254625797001_41539ba3d48a3d62b91631f064216c5a.jpg",
    variants: ["Bàn 120 cm + 4 ghế"],
    description: "Bộ bàn ghế phong cách Nhật Bản, tông gỗ ấm và phần ghế bọc nệm phù hợp cho nhà hàng, quán ăn."
  },
  {
    id: 3,
    name: "Bộ sofa bàn ăn Lúa Mạch",
    category: "Sofa nhà hàng",
    price: 18900000,
    image: "assets/1797520484135_3604540254625797001_3604540254625797001_9aff954eb4f03fedf896c0afb2c2621d.jpg",
    variants: ["Bàn 120 cm + sofa + 2 ghế", "Bàn 160 cm + sofa + 4 ghế"],
    description: "Sofa băng êm ái phối cùng bàn gỗ tự nhiên, tạo điểm nhấn ấm cúng cho phòng ăn hoặc nhà hàng."
  },
  {
    id: 4,
    name: "Bộ bàn ghế cafe Mộc",
    category: "Bàn ghế quán cafe",
    price: 7250000,
    image: "assets/1797520484149_3604540254625797001_3604540254625797001_7ff594aa4070c7d7d4fafe270ec02a10.jpg",
    variants: ["Bàn 120 cm + ghế băng + 2 ghế"],
    description: "Bàn ghế cafe kiểu dáng gọn gàng, kết hợp ghế băng bọc nệm và khung gỗ, phù hợp quán nhỏ."
  },
  {
    id: 5,
    name: "Bộ bàn ăn tối giản Nắng",
    category: "Bàn ăn gia đình",
    price: 8900000,
    image: "assets/1797520484160_3604540254625797001_3604540254625797001_cea831fff8582f5188efc57046a81b66.jpg",
    variants: ["Bàn 120 cm + 4 ghế", "Bàn 140 cm + 6 ghế"],
    description: "Bộ bàn ăn với mặt bàn vân đá sáng và chân bàn chắc chắn, dễ phối với nhiều phong cách nội thất."
  },
  {
    id: 6,
    name: "Bộ bàn ghế mây Lộc",
    category: "Bàn ăn gia đình",
    price: 11200000,
    oldPrice: 12900000,
    image: "assets/1797520484170_3604540254625797001_3604540254625797001_87dbbe2ba9d743a6a8767bc6a3da3409.jpg",
    variants: ["Bàn 120 cm + 4 ghế mây"],
    description: "Ghế tựa đan mây phối khung gỗ nâu, mang nét tự nhiên và thoáng đãng cho phòng ăn."
  },
  {
    id: 7,
    name: "Bộ bàn ghế xanh Olive",
    category: "Sofa nhà hàng",
    price: 15800000,
    image: "assets/1797520484179_3604540254625797001_3604540254625797001_6f19ab521f251985d7a1a80a3f6888a5.jpg",
    variants: ["Bàn 120 cm + sofa băng + 2 ghế"],
    description: "Sofa băng bọc nệm xanh olive kết hợp bàn gỗ sáng màu, thích hợp cho quán cafe và khu vực ăn uống."
  },
  {
    id: 8,
    name: "Ghế cafe gỗ nệm da",
    category: "Ghế",
    price: 1850000,
    image: "assets/1797520484188_3604540254625797001_3604540254625797001_0fbfa49c0b79275c575a07f626f3c1fc.jpg",
    variants: ["Ghế đơn"],
    description: "Ghế cafe khung kim loại chắc chắn, đệm ngồi êm và tông màu nâu ấm, dễ kết hợp cùng bàn ăn."
  },
  {
    id: 9,
    name: "Bộ bàn tròn cafe Thanh Lịch",
    category: "Bàn ghế quán cafe",
    price: 6350000,
    image: "assets/1797520484195_3604540254625797001_3604540254625797001_bc74e1fef5a7b1a778e6e167e30bfd0b.jpg",
    variants: ["Bàn tròn 80 cm + 2 ghế"],
    description: "Bàn tròn mặt vân đá phối chân trụ cổ điển và ghế tựa mây, phù hợp quán cafe hoặc ban công."
  },
  {
    id: 10,
    name: "Bộ bàn ghế cafe Gọn",
    category: "Bàn ghế quán cafe",
    price: 5480000,
    image: "assets/1797520484203_3604540254625797001_3604540254625797001_783948a8e6fabd342014c34b88c7b097.jpg",
    variants: ["Bàn 120 cm + 4 ghế"],
    description: "Bộ bàn ghế nhỏ gọn với mặt bàn sáng màu và ghế nệm nâu, tối ưu diện tích cho quán ăn, quán cafe."
  }
];


// ===============================
// CART
// ===============================

let cart = JSON.parse(localStorage.getItem("furniCart")) || [];


// ===============================
// DOM
// ===============================

const productGrid = document.getElementById("productGrid");
const emptyProducts = document.getElementById("emptyProducts");

const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const searchInput = document.getElementById("searchInput");

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartDrawer = document.getElementById("cartDrawer");


// ===============================
// FORMAT TIỀN
// ===============================

function formatPrice(price) {
  return new Intl.NumberFormat("vi-VN").format(price) + "₫";
}


// ===============================
// PRODUCT IMAGE
// ===============================

function getProductImage(product) {
  return `
    <img
      src="${product.image}"
      alt="${product.name}"
      onerror="this.style.display='none'; this.parentElement.innerHTML='<div class=\\'product-placeholder\\'>🪑</div>'"
    >
  `;
}


// ===============================
// RENDER PRODUCTS
// ===============================

function renderProducts(list = products) {

  if (!productGrid) return;

  productGrid.innerHTML = "";

  if (!list.length) {
    if (emptyProducts) {
      emptyProducts.style.display = "block";
    }
    return;
  }

  if (emptyProducts) {
    emptyProducts.style.display = "none";
  }

  list.forEach(product => {

    const card = document.createElement("article");

    card.className = "product-card";

    card.innerHTML = `
      <div class="product-image">
        ${getProductImage(product)}

        ${
          product.oldPrice
            ? `<span class="product-badge">SALE</span>`
            : ""
        }
      </div>

      <div class="product-info">

        <span class="product-category">
          ${product.category}
        </span>

        <h3 class="product-name">
          ${product.name}
        </h3>

        <div class="product-price">

          <strong>
            ${formatPrice(product.price)}
          </strong>

          ${
            product.oldPrice
              ? `
                <del>
                  ${formatPrice(product.oldPrice)}
                </del>
              `
              : ""
          }

        </div>

      </div>
    `;

    card.addEventListener("click", () => {
      openProductModal(product.id);
    });

    productGrid.appendChild(card);
  });
}


// ===============================
// FILTER CATEGORY
// ===============================

function filterCategory(category) {

  if (categoryFilter) {
    categoryFilter.value = category;
  }

  const filtered = products.filter(
    product => product.category === category
  );

  renderProducts(filtered);

  const productsSection = document.getElementById("products");

  if (productsSection) {
    productsSection.scrollIntoView({
      behavior: "smooth"
    });
  }
}


// ===============================
// SEARCH + FILTER + SORT
// ===============================

function applyFilters() {

  let result = [...products];

  const category =
    categoryFilter
      ? categoryFilter.value
      : "all";

  const search =
    searchInput
      ? searchInput.value.trim().toLowerCase()
      : "";

  // CATEGORY

  if (category !== "all") {

    result = result.filter(
      product => product.category === category
    );

  }

  // SEARCH

  if (search) {

    result = result.filter(product =>
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search)
    );

  }

  // SORT

  if (sortSelect) {

    switch (sortSelect.value) {

      case "price-low":

        result.sort(
          (a, b) => a.price - b.price
        );

        break;

      case "price-high":

        result.sort(
          (a, b) => b.price - a.price
        );

        break;

      case "name":

        result.sort(
          (a, b) =>
            a.name.localeCompare(
              b.name,
              "vi"
            )
        );

        break;
    }

  }

  renderProducts(result);
}


// ===============================
// PRODUCT MODAL
// ===============================

function openProductModal(productId) {

  const product = products.find(
    p => p.id === productId
  );

  if (!product) return;

  const modal =
    document.getElementById("productModal");

  if (!modal) return;

  const modalImage =
    document.getElementById("modalImage");

  const modalName =
    document.getElementById("modalName");

  const modalCategory =
    document.getElementById("modalCategory");

  const modalPrice =
    document.getElementById("modalPrice");

  const modalOldPrice =
    document.getElementById("modalOldPrice");

  const modalDescription =
    document.getElementById("modalDescription");

  const sizeSelect =
    document.getElementById("sizeSelect");

  if (modalImage) {
    modalImage.src = product.image;
    modalImage.alt = product.name;
  }

  if (modalName) {
    modalName.textContent = product.name;
  }

  if (modalCategory) {
    modalCategory.textContent =
      product.category;
  }

  if (modalPrice) {
    modalPrice.textContent =
      formatPrice(product.price);
  }

  if (modalOldPrice) {

    if (product.oldPrice) {

      modalOldPrice.textContent =
        formatPrice(product.oldPrice);

      modalOldPrice.style.display =
        "inline";

    } else {

      modalOldPrice.style.display =
        "none";

    }

  }

  if (modalDescription) {

    modalDescription.textContent =
      product.description || "";

  }

  if (sizeSelect) {

    sizeSelect.innerHTML = `
      <option value="">
        Chọn kích thước / cấu hình
      </option>
    `;

    product.variants.forEach(variant => {

      sizeSelect.innerHTML += `
        <option value="${variant}">
          ${variant}
        </option>
      `;

    });

  }

  modal.dataset.productId =
    product.id;

  modal.classList.add("active");
  modal.setAttribute("aria-hidden", "false");

  document.body.classList.add("modal-open");
}


// ===============================
// CLOSE PRODUCT MODAL
// ===============================

function closeProductModal() {

  const modal =
    document.getElementById("productModal");

  if (!modal) return;

  modal.classList.remove("active");
  modal.setAttribute("aria-hidden", "true");

  document.body.classList.remove(
    "modal-open"
  );
}


// ===============================
// ADD TO CART
// ===============================

function addToCart(productId, size) {

  const product =
    products.find(
      p => p.id === productId
    );

  if (!product) return;

  if (!size) {

    alert("Vui lòng chọn kích thước hoặc cấu hình.");

    return;
  }

  const existing =
    cart.find(
      item =>
        item.productId === productId &&
        String(item.size) === String(size)
    );

  if (existing) {

    existing.quantity += 1;

  } else {

    cart.push({
      productId: productId,
      size: size,
      name: product.name,
      image: product.image,
      price: product.price,
      quantity: 1
    });

  }

  saveCart();

  renderCart();

  closeProductModal();

  alert("Đã thêm sản phẩm vào giỏ hàng.");
}


// ===============================
// SAVE CART
// ===============================

function saveCart() {

  localStorage.setItem(
    "furniCart",
    JSON.stringify(cart)
  );

}


// ===============================
// RENDER CART
// ===============================

function renderCart() {

  const cartItems =
    document.getElementById("cartItems");

  const cartEmpty =
    document.getElementById("cartEmpty");

  const cartFooter =
    document.getElementById("cartFooter");

  if (!cartItems) return;

  cartItems.innerHTML = "";

  if (!cart.length) {

    if (cartEmpty) {
      cartEmpty.style.display = "block";
    }

    if (cartFooter) {
      cartFooter.style.display = "none";
    }

    updateCartCount();

    return;
  }

  if (cartEmpty) {
    cartEmpty.style.display = "none";
  }

  if (cartFooter) {
    cartFooter.style.display = "block";
  }

  cart.forEach((item, index) => {

    const product =
      products.find(
        p => p.id === item.productId
      );

    if (!product) return;

    const cartItem =
      document.createElement("div");

    cartItem.className =
      "cart-item";

    cartItem.innerHTML = `

      <div class="cart-item-image">

        <img
          src="${product.image}"
          alt="${product.name}"
        >

      </div>

      <div class="cart-item-info">

        <h4>
          ${product.name}
        </h4>

        <p>
          ${item.size}
        </p>

        <strong>
          ${formatPrice(product.price)}
        </strong>

        <div class="cart-item-controls">

          <button
            onclick="changeQuantity(${index}, -1)"
          >
            −
          </button>

          <span>
            ${item.quantity}
          </span>

          <button
            onclick="changeQuantity(${index}, 1)"
          >
            +
          </button>

          <button
            class="cart-remove"
            onclick="removeFromCart(${index})"
          >
            ×
          </button>

        </div>

      </div>
    `;

    cartItems.appendChild(cartItem);
  });

  updateCartCount();

  updateCartTotal();
}


// ===============================
// CHANGE QUANTITY
// ===============================

function changeQuantity(index, change) {

  if (!cart[index]) return;

  cart[index].quantity += change;

  if (cart[index].quantity <= 0) {

    cart.splice(index, 1);

  }

  saveCart();

  renderCart();
}


// ===============================
// REMOVE CART ITEM
// ===============================

function removeFromCart(index) {

  if (!cart[index]) return;

  cart.splice(index, 1);

  saveCart();

  renderCart();
}


// ===============================
// CART COUNT
// ===============================

function updateCartCount() {

  if (!cartCount) return;

  const count =
    cart.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );

  cartCount.textContent = count;
}


// ===============================
// CART TOTAL
// ===============================

function updateCartTotal() {

  const cartSubtotal =
    document.getElementById(
      "cartSubtotal"
    );

  const cartTotal =
    document.getElementById(
      "cartTotal"
    );

  let total = 0;

  cart.forEach(item => {

    const product =
      products.find(
        p => p.id === item.productId
      );

    if (product) {

      total +=
        product.price *
        item.quantity;

    }

  });

  if (cartSubtotal) {

    cartSubtotal.textContent =
      formatPrice(total);

  }

  if (cartTotal) {

    cartTotal.textContent =
      formatPrice(total);

  }
}


// ===============================
// OPEN CART
// ===============================

function openCart() {

  if (!cartDrawer) return;

  cartDrawer.classList.add("active");
  const cartOverlay =
    document.getElementById("cartOverlay");

  if (cartOverlay) {
    cartOverlay.classList.add("active");
  }

  document.body.classList.add(
    "cart-open"
  );

  renderCart();
}


// ===============================
// CLOSE CART
// ===============================

function closeCart() {

  if (!cartDrawer) return;

  cartDrawer.classList.remove("active");
  const cartOverlay =
    document.getElementById("cartOverlay");

  if (cartOverlay) {
    cartOverlay.classList.remove("active");
  }

  document.body.classList.remove(
    "cart-open"
  );
}


// ===============================
// CHECKOUT
// ===============================

function checkout() {

  if (!cart.length) {

    alert("Giỏ hàng đang trống.");

    return;
  }

  window.location.href =
    "products.html";
}


// ===============================
// HOME
// ===============================

function goHome() {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// ===============================
// SEARCH BOX
// ===============================

function openSearch() {

  const searchBox =
    document.getElementById(
      "searchBox"
    );

  if (!searchBox) return;

  searchBox.classList.add("active");

  if (searchInput) {
    searchInput.focus();
  }

}


function closeSearchBox() {

  const searchBox =
    document.getElementById(
      "searchBox"
    );

  if (!searchBox) return;

  searchBox.classList.remove(
    "active"
  );

}

// ===============================
// MOBILE MENU
// ===============================

function setupMobileMenu() {

  const headerInner =
    document.querySelector(
      ".header-inner"
    );

  const nav =
    document.querySelector(".nav");

  if (!headerInner || !nav) return;

  // Tránh tạo menu nhiều lần

  if (
    document.querySelector(
      ".mobile-menu-btn"
    )
  ) {
    return;
  }

  const menuButton =
    document.createElement(
      "button"
    );

  menuButton.className =
    "mobile-menu-btn";

  menuButton.type = "button";

  menuButton.setAttribute(
    "aria-label",
    "Mở menu"
  );

  menuButton.setAttribute(
    "aria-expanded",
    "false"
  );

  menuButton.textContent = "☰";

  const headerActions =
    headerInner.querySelector(
      ".header-actions"
    );

  if (headerActions) {

    headerInner.insertBefore(
      menuButton,
      headerActions
    );

  } else {

    headerInner.appendChild(
      menuButton
    );

  }

  // Mở / đóng menu

  menuButton.addEventListener(
    "click",
    () => {

      const isOpen =
        nav.classList.toggle(
          "mobile-open"
        );

      menuButton.textContent =
        isOpen ? "✕" : "☰";

      menuButton.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

    }
  );

  // Bấm menu thì tự đóng

  nav.querySelectorAll("a")
    .forEach(link => {

      link.addEventListener(
        "click",
        () => {

          nav.classList.remove(
            "mobile-open"
          );

          menuButton.textContent =
            "☰";

          menuButton.setAttribute(
            "aria-expanded",
            "false"
          );

        }
      );

    });
}


// ===============================
// INIT
// ===============================

document.addEventListener(
  "DOMContentLoaded",
  () => {

    // Hiển thị sản phẩm
    renderProducts(products);

    // Hiển thị giỏ hàng
    renderCart();

    // Menu mobile
    setupMobileMenu();

    // Nút giỏ hàng
    if (cartBtn) {

      cartBtn.addEventListener(
        "click",
        openCart
      );

    }

    const closeCartButton =
      document.getElementById("closeCart");

    if (closeCartButton) {
      closeCartButton.addEventListener("click", closeCart);
    }

    const cartOverlay =
      document.getElementById("cartOverlay");

    if (cartOverlay) {
      cartOverlay.addEventListener("click", closeCart);
    }

    // Nút tìm kiếm
    const searchBtn =
      document.getElementById(
        "searchBtn"
      );

    if (searchBtn) {

      searchBtn.addEventListener(
        "click",
        openSearch
      );

    }

    // Đóng tìm kiếm
    const closeSearch =
      document.getElementById(
        "closeSearch"
      );

    if (closeSearch) {

      closeSearch.addEventListener(
        "click",
        closeSearchBox
      );

    }

    // Tìm kiếm realtime
    if (searchInput) {

      searchInput.addEventListener(
        "input",
        applyFilters
      );

    }

    // Category
    if (categoryFilter) {

      categoryFilter.addEventListener(
        "change",
        applyFilters
      );

    }

    // Sort
    if (sortSelect) {

      sortSelect.addEventListener(
        "change",
        applyFilters
      );

    }

    // ESC để đóng modal / cart / search

    document.addEventListener(
      "keydown",
      event => {

        if (event.key !== "Escape") {
          return;
        }

        closeProductModal();

        closeCart();

        closeSearchBox();

      }
    );

  }
);