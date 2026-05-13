// =============================================
// BBF — MAIN JS
// =============================================

(function () {
  "use strict";

  // ---------- State ----------
  let cart = []; // { product, size, qty }
  let currentProduct = null;
  let selectedSizes = [];

  // ---------- DOM ----------
  const btnShop        = document.getElementById("btn-shop");
  const shopLogoBtn    = document.getElementById("shop-logo");
  const cartBtn        = document.getElementById("cart-btn");
  const cartCountEl    = document.getElementById("cart-count");
  const catBtns        = document.querySelectorAll(".cat-btn");
  const productsGrid   = document.getElementById("products-grid");
  const modalOverlay   = document.getElementById("modal-overlay");
  const modalClose     = document.getElementById("modal-close");
  const modalThumbs    = document.getElementById("modal-thumbs");
  const modalMainImg   = document.getElementById("modal-main-img");
  const modalTitle     = document.getElementById("modal-title");
  const modalPrice     = document.getElementById("modal-price");
  const sizesRow       = document.getElementById("sizes-row");
  const modalDesc      = document.getElementById("modal-desc");
  const btnAddToCart   = document.getElementById("btn-add-to-cart");
  const cartOverlay    = document.getElementById("cart-overlay");
  const cartSidebar    = document.getElementById("cart-sidebar");
  const cartClose      = document.getElementById("cart-close");
  const cartItemsEl    = document.getElementById("cart-items");
  const cartFooter     = document.getElementById("cart-footer");
  const cartTotalPrice = document.getElementById("cart-total-price");
  const btnCheckout    = document.getElementById("btn-checkout");

  // ---------- Hero → Shop ----------
  btnShop.addEventListener("click", function (e) {
    e.preventDefault();
    const hero = document.getElementById("hero");
    const shop = document.getElementById("shop");

    shop.scrollTop = 0; // сбрасываем скролл магазина на верх
    hero.classList.add("slide-up");

    hero.addEventListener("transitionend", function () {
      hero.style.display = "none";
    }, { once: true });
  });


  // Logo on shop → back to hero
  shopLogoBtn.addEventListener("click", function () {
    const hero = document.getElementById("hero");
    hero.style.display = "";
    // Небольшая задержка чтобы display успел примениться до анимации
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        hero.classList.remove("slide-up");
      });
    });
  });

  // ---------- Render Products ----------
  function formatPrice(p) {
    return p.toLocaleString("ru-RU") + " ₽";
  }

  function renderProducts(cat) {
    const filtered = cat === "all"
      ? PRODUCTS
      : PRODUCTS.filter(p => p.cat === cat);

    productsGrid.innerHTML = "";

    if (filtered.length === 0) {
      productsGrid.innerHTML = '<p class="no-products">Товаров нет</p>';
      return;
    }

    filtered.forEach(function (product) {
      const card = document.createElement("div");
      card.className = "product-card";
      card.dataset.id = product.id;

      const imgSrc = product.imgs[0];
      card.innerHTML = `
        <div class="product-img-wrap">
          <img src="${imgSrc}" alt="${product.name}" 
               onerror="this.src='img/placeholder.jpg'"
               loading="lazy" />
        </div>
        <div class="product-info">
          <p class="product-name">${product.name}</p>
          <p class="product-price">${formatPrice(product.price)}</p>
        </div>
      `;

      card.addEventListener("click", function () {
        openModal(product);
      });

      productsGrid.appendChild(card);
    });
  }

  // ---------- Category Buttons ----------
  catBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      catBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProducts(btn.dataset.cat);
    });
  });

  // ---------- Product Modal ----------
  function openModal(product) {
    currentProduct = product;
    selectedSizes = [];

    modalTitle.textContent = product.name;
    modalPrice.textContent = formatPrice(product.price);
    modalDesc.innerHTML = product.desc.replace(/\n/g, "<br>");

    // Gallery
    modalThumbs.innerHTML = "";
    product.imgs.forEach(function (src, i) {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = product.name;
      thumb.className = "thumb" + (i === 0 ? " active" : "");
      thumb.onerror = function () { this.src = "img/placeholder.jpg"; };
      thumb.addEventListener("click", function () {
        modalMainImg.src = src;
        document.querySelectorAll(".thumb").forEach(t => t.classList.remove("active"));
        thumb.classList.add("active");
      });
      modalThumbs.appendChild(thumb);
    });
    modalMainImg.src = product.imgs[0];
    modalMainImg.onerror = function () { this.src = "img/placeholder.jpg"; };

    // Sizes
    sizesRow.innerHTML = "";
    const sizesLabel = document.querySelector(".sizes-label");
    if (product.sizes[0] === "ONE SIZE") {
      sizesLabel.style.display = "none";
      sizesRow.style.display = "none";
    } else {
      sizesLabel.style.display = "";
      sizesRow.style.display = "";
      product.sizes.forEach(function (sz) {
        const btn = document.createElement("button");
        btn.className = "size-btn";
        btn.textContent = sz;
        btn.addEventListener("click", function () {
          btn.classList.toggle("selected");
          if (btn.classList.contains("selected")) {
            if (!selectedSizes.includes(sz)) selectedSizes.push(sz);
          } else {
            selectedSizes = selectedSizes.filter(s => s !== sz);
          }
        });
        sizesRow.appendChild(btn);
      });
    }

    // Reset add button
    resetAddBtn();

    modalOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalOverlay.classList.remove("active");
    document.body.style.overflow = "";
    currentProduct = null;
    selectedSizes = [];
  }

  modalClose.addEventListener("click", closeModal);
  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) closeModal();
  });

  // ---------- Add to Cart Button Behaviour ----------
  function resetAddBtn() {
  btnAddToCart.classList.remove("added");
  btnAddToCart.querySelector(".add-to-cart-text").textContent = "ДОБАВИТЬ В КОРЗИНУ";
  }

  btnAddToCart.addEventListener("click", function () {
    if (!currentProduct) return;

    // If has sizes and none selected — shake
    if (
      currentProduct.sizes[0] !== "ONE SIZE" &&
      selectedSizes.length === 0
    ) {
      sizesRow.classList.add("shake");
      setTimeout(() => sizesRow.classList.remove("shake"), 500);
      return;
    }

    const sizesToAdd = currentProduct.sizes[0] === "ONE SIZE"
      ? ["ONE SIZE"]
      : [...selectedSizes];

    sizesToAdd.forEach(function (sz) {
      addToCart(currentProduct, sz);
    });

    // Animation
    btnAddToCart.classList.add("added");
    btnAddToCart.querySelector(".add-to-cart-text").textContent = "ДОБАВЛЕНО!";
    setTimeout(resetAddBtn, 2000);
  });

  // ---------- Cart Logic ----------
  function addToCart(product, size) {
    const existing = cart.find(
      item => item.product.id === product.id && item.size === size
    );
    if (existing) {
      existing.qty++;
    } else {
      cart.push({ product, size, qty: 1 });
    }
    updateCartUI();
  }

  function removeFromCart(productId, size) {
    cart = cart.filter(
      item => !(item.product.id === productId && item.size === size)
    );
    updateCartUI();
  }

  function updateCartUI() {
    const total = cart.reduce((s, i) => s + i.qty, 0);
    if (total > 0) {
      cartCountEl.textContent = total;
      cartCountEl.style.display = "inline-flex";
    } else {
      cartCountEl.style.display = "none";
    }

    renderCartItems();
  }

  function renderCartItems() {
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Корзина пуста :(</p>';
      cartFooter.style.display = "none";
      return;
    }

    cartFooter.style.display = "flex";

    let totalSum = 0;
    cartItemsEl.innerHTML = "";

    cart.forEach(function (item) {
      totalSum += item.product.price * item.qty;
      const row = document.createElement("div");
      row.className = "cart-item";
      const imgSrc = item.product.imgs[0];
      row.innerHTML = `
        <img class="cart-item-img" src="${imgSrc}" alt="${item.product.name}"
             onerror="this.src='img/placeholder.jpg'" />
        <div class="cart-item-info">
          <p class="cart-item-name">${item.product.name}</p>
          <p class="cart-item-size">Размер: ${item.size}</p>
          <p class="cart-item-price">${formatPrice(item.product.price)}</p>
          <div class="cart-item-qty">
            <button class="qty-btn" data-id="${item.product.id}" data-size="${item.size}" data-action="dec">−</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-id="${item.product.id}" data-size="${item.size}" data-action="inc">+</button>
          </div>
        </div>
        <button class="cart-item-remove" data-id="${item.product.id}" data-size="${item.size}">✕</button>
      `;
      cartItemsEl.appendChild(row);
    });

    cartTotalPrice.textContent = formatPrice(totalSum);

    // Qty and remove buttons
    cartItemsEl.querySelectorAll(".qty-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const id = parseInt(btn.dataset.id);
        const size = btn.dataset.size;
        const action = btn.dataset.action;
        const item = cart.find(i => i.product.id === id && i.size === size);
        if (!item) return;
        if (action === "inc") {
          item.qty++;
        } else {
          item.qty--;
          if (item.qty <= 0) {
            cart = cart.filter(i => !(i.product.id === id && i.size === size));
          }
        }
        updateCartUI();
      });
    });

    cartItemsEl.querySelectorAll(".cart-item-remove").forEach(function (btn) {
      btn.addEventListener("click", function () {
        removeFromCart(parseInt(btn.dataset.id), btn.dataset.size);
      });
    });
  }

  // ---------- Cart Sidebar Open/Close ----------
  function openCart() {
    cartSidebar.classList.add("open");
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    cartSidebar.classList.remove("open");
    cartOverlay.classList.remove("active");
    document.body.style.overflow = "";
  }

  cartBtn.addEventListener("click", openCart);
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);

  // ---------- Checkout Button ----------
  let checkoutDone = false;
  btnCheckout.addEventListener("click", function () {
    if (!checkoutDone) {
      btnCheckout.classList.add("confirmed");
      btnCheckout.querySelector(".checkout-text").textContent = "Оформлено!";
      checkoutDone = true;
      setTimeout(function () {
        btnCheckout.classList.remove("confirmed");
        btnCheckout.querySelector(".checkout-text").textContent = "ОФОРМИТЬ ЗАКАЗ";
        checkoutDone = false;
      }, 2500);
    }
  });

  // ---------- Init ----------
  renderProducts("all");

})();
