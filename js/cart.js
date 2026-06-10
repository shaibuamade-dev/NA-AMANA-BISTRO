document.addEventListener("DOMContentLoaded", () => {
    console.log("🚀 NA-AMANA Cart & Checkout Engine Active.");

    // ==========================================================================
    // 1. STATE CONFIGURATION & DOM CORE ELEMENTS
    // ==========================================================================
    let cart = [];
    try {
        const savedCart = localStorage.getItem("na_amana_cart");
        cart = savedCart ? JSON.parse(savedCart) : [];
    } catch (e) {
        cart = [];
    }

    const cartWrapper = document.querySelector(".cart-items-wrapper");
    const cartCountBadge = document.querySelector(".cart-count");
    const subtotalEl = document.getElementById("cart-subtotal");
    const totalEl = document.getElementById("cart-grand-total");
    const checkoutBtn = document.getElementById("checkout-trigger");
    const deliveryCost = 3500; // Lagos Central Flat Rate

    // Secure Checkout DOM Elements
    const checkoutOverlay = document.getElementById("checkout-overlay");
    const closeCheckoutBtn = document.getElementById("close-checkout");
    const checkoutItemsList = document.getElementById("checkout-items-list");
    const chkSubtotal = document.getElementById("chk-subtotal");
    const chkFinalTotal = document.getElementById("chk-final-total");
    const checkoutForm = document.getElementById("checkout-submission-form");
    const orderSuccessModal = document.getElementById("order-success-modal");
    const closeOrderSuccess = document.getElementById("close-order-success");

    // ==========================================================================
    // 2. MAIN SHOPPING CART RENDERING ENGINE
    // ==========================================================================
    function updateCartUI() {
        if (!cartWrapper) return;
        cartWrapper.innerHTML = "";
        
        if (cart.length === 0) {
            cartWrapper.innerHTML = '<p class="empty-cart-message">Your cart is currently empty.</p>';
            if (subtotalEl) subtotalEl.innerHTML = "&#8358;0";
            if (totalEl) totalEl.innerHTML = "&#8358;0";
            if (cartCountBadge) cartCountBadge.textContent = "0";
            if (checkoutBtn) checkoutBtn.disabled = true;
            localStorage.setItem("na_amana_cart", JSON.stringify(cart));
            return;
        }

        let subtotal = 0;
        let totalItemsCount = 0;

        cart.forEach(item => {
            subtotal += item.price * item.quantity;
            totalItemsCount += item.quantity;

            const row = document.createElement("div");
            row.classList.add("cart-item-row");
            row.innerHTML = `
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <span>&#8358;${(item.price * item.quantity).toLocaleString()}</span>
                </div>
                <div class="cart-qty-controls">
                    <button class="qty-btn minus" data-id="${item.id}">-</button>
                    <span style="margin: 0 8px; font-weight: 500;">${item.quantity}</span>
                    <button class="qty-btn plus" data-id="${item.id}">+</button>
                </div>
            `;
            cartWrapper.appendChild(row);
        });

        if (cartCountBadge) cartCountBadge.textContent = totalItemsCount;
        if (subtotalEl) subtotalEl.innerHTML = `&#8358;${subtotal.toLocaleString()}`;
        if (totalEl) totalEl.innerHTML = `&#8358;${(subtotal + deliveryCost).toLocaleString()}`;
        if (checkoutBtn) checkoutBtn.disabled = false;

        localStorage.setItem("na_amana_cart", JSON.stringify(cart));
    }

    // ==========================================================================
    // 3. INTERACTIVE SECURE CHECKOUT DRAWER MANAGEMENT
    // ==========================================================================
    function openSecureCheckout() {
        if (!cart || cart.length === 0) return;
        if (!checkoutItemsList) return;

        checkoutItemsList.innerHTML = "";
        let subtotalValue = 0;

        cart.forEach(item => {
            const row = document.createElement("div");
            row.className = "checkout-item-row";
            row.style.marginBottom = "12px";
            row.innerHTML = `
                <div><span class="qty" style="color: var(--primary-orange); font-weight:600; margin-right:5px;">${item.quantity}x</span> ${item.name}</div>
                <div>&#8358;${(item.price * item.quantity).toLocaleString()}</div>
            `;
            checkoutItemsList.appendChild(row);
            subtotalValue += item.price * item.quantity;
        });

        if (chkSubtotal) chkSubtotal.innerHTML = `&#8358;${subtotalValue.toLocaleString()}`;
        if (chkFinalTotal) chkFinalTotal.innerHTML = `&#8358;${(subtotalValue + deliveryCost).toLocaleString()}`;

        if (checkoutOverlay) checkoutOverlay.classList.add("active");
    }

    // ==========================================================================
    // 4. EVENT CONTROLLERS & DELEGATION ROUTERS
    // ==========================================================================
    
    // Catch click events globally on the document 
    window.addEventListener("click", (e) => {
        // Add to Cart Button clicks
        if (e.target && e.target.classList.contains("add-to-cart-btn")) {
            const card = e.target.closest(".order-card");
            if (!card) return;

            const id = card.getAttribute("data-id");
            const name = card.getAttribute("data-name");
            const price = parseInt(card.getAttribute("data-price"), 10);

            const existingItem = cart.find(item => item.id === id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({ id, name, price, quantity: 1 });
            }
            updateCartUI();
        }

        // Sidebar Quantity alteration Control buttons (+/-)
        if (e.target && e.target.classList.contains("qty-btn")) {
            const id = e.target.getAttribute("data-id");
            const item = cart.find(item => item.id === id);
            if (!item) return;

            if (e.target.classList.contains("plus")) {
                item.quantity += 1;
            } else if (e.target.classList.contains("minus")) {
                item.quantity -= 1;
                if (item.quantity === 0) {
                    cart = cart.filter(item => item.id !== id);
                }
            }
            updateCartUI();
        }
    });

    // Sidebar Container Checkout Action Trigger
    if (checkoutBtn) {
        checkoutBtn.addEventListener("click", (e) => {
            e.preventDefault();
            openSecureCheckout();
        });
    }

    // Close Checkout Panel Drawer Trigger Controls
    if (closeCheckoutBtn) {
        closeCheckoutBtn.addEventListener("click", () => {
            checkoutOverlay.classList.remove("active");
        });
    }

    if (checkoutOverlay) {
        checkoutOverlay.addEventListener("click", (e) => {
            if (e.target === checkoutOverlay) {
                checkoutOverlay.classList.remove("active");
            }
        });
    }

    // Final Order Form Dispatch Submissions
    if (checkoutForm) {
        checkoutForm.addEventListener("submit", (e) => {
            e.preventDefault();

            // Clear the local state array data
            cart = [];
            updateCartUI();

            // Dismount Drawer overlay layout and show success card
            if (checkoutOverlay) checkoutOverlay.classList.remove("active");
            if (orderSuccessModal) orderSuccessModal.classList.add("active");
        });
    }

    if (closeOrderSuccess) {
        closeOrderSuccess.addEventListener("click", () => {
            if (orderSuccessModal) orderSuccessModal.classList.remove("active");
            if (checkoutForm) checkoutForm.reset();
        });
    }

    // Initial load initialization render
    updateCartUI();
});