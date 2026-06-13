document.addEventListener("DOMContentLoaded", () => {
    
    // --- Scroll Animations ---
    const faders = document.querySelectorAll('.fade-in');
    const appearOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => appearOnScroll.observe(fader));

    // --- Cart & E-commerce Logic ---
    let cart = [];
    const cartToggle = document.getElementById('cart-toggle');
    const closeCartBtn = document.getElementById('close-cart');
    const cartSidebar = document.getElementById('cart-sidebar');
    const cartOverlay = document.getElementById('cart-overlay');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotalAmount = document.getElementById('cart-total-amount');
    const cartCount = document.getElementById('cart-count');

    // Toggle Cart Functions
    const openCart = () => {
        cartSidebar.classList.add('active');
        cartOverlay.classList.add('active');
    };
    
    const closeCart = () => {
        cartSidebar.classList.remove('active');
        cartOverlay.classList.remove('active');
    };

    cartToggle.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    cartOverlay.addEventListener('click', closeCart);

    // Add to Cart Functionality
    const addToCartBtns = document.querySelectorAll('.add-to-cart');
    
    addToCartBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const selectId = e.target.getAttribute('data-id');
            const selectElement = document.getElementById(selectId);
            const selectedOption = selectElement.options[selectElement.selectedIndex];
            
            const productName = e.target.getAttribute('data-name');
            const price = parseInt(selectedOption.value);
            const size = selectedOption.getAttribute('data-size');

            const item = {
                id: Date.now(),
                name: productName,
                size: size,
                price: price
            };

            cart.push(item);
            updateCartUI();
            openCart();
        });
    });

    // Update Cart DOM
    const updateCartUI = () => {
        cartItemsContainer.innerHTML = ''; // Clear current
        let total = 0;

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = '<p class="empty-cart-msg">Your cart is beautifully empty.</p>';
        } else {
            cart.forEach(item => {
                total += item.price;
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <div>
                        <h4>${item.name}</h4>
                        <p>${item.size}</p>
                    </div>
                    <div style="text-align: right;">
                        <p>KES ${item.price.toLocaleString()}</p>
                        <span class="remove-item" onclick="removeItem(${item.id})">Remove</span>
                    </div>
                `;
                cartItemsContainer.appendChild(itemEl);
            });
        }

        cartTotalAmount.textContent = `KES ${total.toLocaleString()}`;
        cartCount.textContent