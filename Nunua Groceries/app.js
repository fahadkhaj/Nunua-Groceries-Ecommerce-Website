document.addEventListener('DOMContentLoaded', () => {
    // --- SHARED STATE & UTILITIES ---
    const cartKey = 'nunuaGroceriesCart';
    const wishlistKey = 'nunuaGroceriesWishlist';
    const userKey = 'nunuaGroceriesUser';
    let cart = JSON.parse(localStorage.getItem(cartKey)) || [];
    let wishlist = JSON.parse(localStorage.getItem(wishlistKey)) || [];
    let currentUser = JSON.parse(localStorage.getItem(userKey)) || null;

    const saveCart = () => localStorage.setItem(cartKey, JSON.stringify(cart));
    const saveWishlist = () => localStorage.setItem(wishlistKey, JSON.stringify(wishlist));
    const saveUser = () => localStorage.setItem(userKey, JSON.stringify(currentUser));
    const formatPrice = (price) => `${Math.round(price).toLocaleString()}/=`;

    // --- CORE APP LOGIC ---
    const updateHeader = () => {
        const userActions = document.getElementById('user-actions');
        if (!userActions) return;
        if (currentUser) {
            userActions.innerHTML = `
                <span id="welcome-msg">Welcome, ${currentUser.name}!</span>
                <a href="#" id="logout-btn" class="action-btn" title="Logout"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg></a>
            `;
        } else {
            userActions.innerHTML = `
                <a href="wishlist.html" class="action-btn" title="My Wishlist"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></a>
                <a href="#" id="login-btn" class="action-btn" title="Login / Sign Up"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg></a>
            `;
        }
    };
    
    const setActiveNav = () => {
        const currentPage = window.location.pathname.split('/').pop();
        if (currentPage === '') return;
        
        const navLinks = document.querySelectorAll('.nav-links a');
        navLinks.forEach(link => {
            if (link.getAttribute('href') === currentPage) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
        if (currentPage === 'index.html' || window.location.pathname === '/') {
             document.querySelector('.nav-links a[href="index.html"]').classList.add('active');
        }
    };

    const toggleWishlist = (productId) => {
        const index = wishlist.indexOf(productId);
        if (index > -1) {
            wishlist.splice(index, 1);
        } else {
            wishlist.push(productId);
        }
        saveWishlist();
        updateWishlistIcons();
        if(document.body.id === 'wishlist-page') initWishlistPage();
    };

    const updateWishlistIcons = () => {
        document.querySelectorAll('.wishlist-btn').forEach(btn => {
            const productId = parseInt(btn.dataset.id);
            if (wishlist.includes(productId)) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    };

    const updateCartUI = () => {
        const cartSidebar = document.getElementById('cart-sidebar');
        if (!cartSidebar) return;
        const cartItemsList = cartSidebar.querySelector('#cart-items');
        const totalItemsEl = cartSidebar.querySelector('#cart-total-items');
        const totalPriceEl = cartSidebar.querySelector('#cart-total-price');
        cartItemsList.innerHTML = '';
        let totalItems = 0;
        let totalPrice = 0;
        cart.forEach(item => {
            totalItems += item.qty;
            totalPrice += item.price * item.qty;
            const li = document.createElement('li');
            li.dataset.id = item.id;
            li.innerHTML = `
                <span class="item-title">${item.title}</span>
                <div class="item-controls">
                    <button class="qty-btn decrease-qty-btn" aria-label="Decrease quantity">-</button>
                    <span class="item-qty">${item.qty}</span>
                    <button class="qty-btn increase-qty-btn" aria-label="Increase quantity">+</button>
                </div>
            `;
            cartItemsList.appendChild(li);
        });
        totalItemsEl.textContent = totalItems;
        totalPriceEl.textContent = formatPrice(totalPrice);
    };
    
    const addToCart = (item) => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id);
        if (existingItem) {
            existingItem.qty += item.qty;
        } else {
            cart.push(item);
        }
        saveCart();
        updateCartUI();
        document.getElementById('cart-sidebar').classList.add('active');
    };
    
    const changeCartQty = (itemId, change) => {
        const itemInCart = cart.find(item => String(item.id) === String(itemId));
        if(itemInCart) {
            itemInCart.qty += change;
            if (itemInCart.qty <= 0) {
                cart = cart.filter(item => String(item.id) !== String(itemId));
            }
            saveCart();
            updateCartUI();
            if(document.body.id === 'checkout-page') initCheckoutPage();
        }
    };

    // --- UNIVERSAL FILTERING & PAGINATION LOGIC ---
    const setupFilterablePage = ({
        dataSource,
        gridId,
        paginationId,
        searchInputId,
        sortSelectId,
        categoryTabsId,
        productsPerPage,
        cardRenderer,
    }) => {
        const grid = document.getElementById(gridId);
        const paginationContainer = document.getElementById(paginationId);
        const searchInput = document.getElementById(searchInputId);
        const sortSelect = document.getElementById(sortSelectId);
        const categoryTabs = document.getElementById(categoryTabsId);

        if (!grid) return;

        let state = { category: 'all', searchTerm: '', sortBy: 'default', currentPage: 1 };

        const getStateFromURL = () => {
            const params = new URLSearchParams(window.location.search);
            state.category = params.get('category') || 'all';
            state.sortBy = params.get('sort') || 'default';
            state.searchTerm = params.get('search') || '';
            state.currentPage = parseInt(params.get('page')) || 1;
        };

        const updateURL = () => {
            const params = new URLSearchParams();
            if (state.category !== 'all') params.set('category', state.category);
            if (state.sortBy !== 'default') params.set('sort', state.sortBy);
            if (state.searchTerm) params.set('search', state.searchTerm);
            if (state.currentPage > 1) params.set('page', state.currentPage);
            const newUrl = `${window.location.pathname}?${params.toString()}`;
            history.pushState({}, '', newUrl);
        };
        
        const renderPagination = (totalItems) => {
            if (!paginationContainer) return;
            paginationContainer.innerHTML = '';
            const totalPages = Math.ceil(totalItems / productsPerPage);
            if (totalPages <= 1) return;
            for (let i = 1; i <= totalPages; i++) {
                const link = document.createElement('a');
                link.href = '#';
                link.dataset.page = i;
                link.textContent = i;
                if (i === state.currentPage) link.classList.add('active');
                paginationContainer.appendChild(link);
            }
        };

        const applyFiltersAndRender = () => {
            let filtered = [...dataSource];
            if (state.category !== 'all') filtered = filtered.filter(p => p.category === state.category);
            if (state.searchTerm) filtered = filtered.filter(p => p.title.toLowerCase().includes(state.searchTerm.toLowerCase()));
            
            switch (state.sortBy) {
                case 'price-asc': filtered.sort((a, b) => (a.bulkOptions ? a.bulkOptions[0].price : a.price) - (b.bulkOptions ? b.bulkOptions[0].price : b.price)); break;
                case 'price-desc': filtered.sort((a, b) => (b.bulkOptions ? b.bulkOptions[0].price : b.price) - (a.bulkOptions ? a.bulkOptions[0].price : a.price)); break;
                case 'name-asc': filtered.sort((a, b) => a.title.localeCompare(b.title)); break;
            }

            const startIndex = (state.currentPage - 1) * productsPerPage;
            const paginatedItems = filtered.slice(startIndex, startIndex + productsPerPage);
            renderGrid(gridId, paginatedItems, cardRenderer, 'No products match your criteria.');
            renderPagination(filtered.length);
            updateUIFromState();
        };

        const updateUIFromState = () => {
            if (searchInput) searchInput.value = state.searchTerm;
            if (sortSelect) sortSelect.value = state.sortBy;
            if (categoryTabs) {
                categoryTabs.querySelectorAll('button').forEach(btn => btn.classList.toggle('active', btn.dataset.category === state.category));
            }
        };

        if (searchInput) searchInput.addEventListener('input', e => { state.searchTerm = e.target.value; state.currentPage = 1; applyFiltersAndRender(); updateURL(); });
        if (sortSelect) sortSelect.addEventListener('change', e => { state.sortBy = e.target.value; state.currentPage = 1; applyFiltersAndRender(); updateURL(); });
        if (categoryTabs) categoryTabs.addEventListener('click', e => { if (e.target.tagName === 'BUTTON') { state.category = e.target.dataset.category; state.currentPage = 1; applyFiltersAndRender(); updateURL(); } });
        if (paginationContainer) paginationContainer.addEventListener('click', e => { e.preventDefault(); if (e.target.tagName === 'A') { state.currentPage = parseInt(e.target.dataset.page); applyFiltersAndRender(); updateURL(); window.scrollTo(0, 0); } });
        
        window.addEventListener('popstate', () => { getStateFromURL(); applyFiltersAndRender(); });
        getStateFromURL();
        applyFiltersAndRender();
    };

    // --- PAGE INITIALIZERS ---
    const initProductPage = () => {
        const urlParams = new URLSearchParams(window.location.search);
        const productId = parseInt(urlParams.get('id'));
        const product = masterProductList.find(p => p.id === productId);
        
        if (!product) {
            const container = document.querySelector('.container');
            if(container) container.innerHTML = '<h1>Product Not Found</h1>';
            return;
        }

        const isOutOfStock = product.stock === 0;

        document.title = `${product.title} | Nunua Groceries`;
        document.getElementById('product-title').textContent = product.title;
        document.getElementById('product-img').src = product.img;
        document.getElementById('product-price').textContent = formatPrice(product.price);
        document.getElementById('product-description').textContent = product.description;

        const actionsContainer = document.getElementById('product-actions');
        actionsContainer.innerHTML = `
            <button class="wishlist-btn" data-id="${product.id}" title="Add to Wishlist"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
            <div class="add-to-cart-controls">
                <input type="number" value="1" min="1" class="quantity-input" aria-label="Quantity" ${isOutOfStock ? 'disabled' : ''}>
                <button class="btn-primary add-to-cart-btn" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>Add to Cart</button>
            </div>
        `;
        
        const reviewsContainer = document.getElementById('reviews-container');
        reviewsContainer.innerHTML = product.reviews.length ? product.reviews.map(r => `
            <div class="review"><div class="review-header"><strong class="review-author">${r.author}</strong><span class="review-rating">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</span></div><p>${r.text}</p></div>`).join('') : '<p>No reviews yet.</p>';
        
        const relatedProducts = masterProductList.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
        renderGrid('related-products-grid', relatedProducts, createProductCard);
        updateWishlistIcons();
    };

    const initWishlistPage = () => {
        const wishlistItems = masterProductList.filter(p => wishlist.includes(p.id));
        renderGrid('wishlist-grid', wishlistItems, createProductCard, 'Your wishlist is empty.');
    };

    const initCheckoutPage = () => {
        const summaryItems = document.getElementById('summary-items');
        if (!summaryItems) return;

        if(cart.length === 0) {
            const layout = document.querySelector('.checkout-layout');
            if (layout) layout.innerHTML = '<h2>Your cart is empty. Nothing to check out.</h2>';
            return;
        }
        summaryItems.innerHTML = cart.map(item => `
            <div class="summary-item">
                <span>${item.title} (x${item.qty})</span>
                <strong>${formatPrice(item.price * item.qty)}</strong>
            </div>
        `).join('');
        
        const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const delivery = subtotal >= 20000 ? 0 : 3000;
        document.getElementById('summary-subtotal').textContent = formatPrice(subtotal);
        document.getElementById('summary-delivery').textContent = delivery === 0 ? 'FREE' : formatPrice(delivery);
        document.getElementById('summary-total').textContent = formatPrice(subtotal + delivery);
    };
    
    // --- RENDER FUNCTIONS ---
    const renderGrid = (containerId, products, cardRenderer, emptyMsg = 'No products found.') => {
        const grid = document.getElementById(containerId);
        if (!grid) return;
        grid.innerHTML = '';
        if (products.length === 0) {
            grid.innerHTML = `<p style="grid-column: 1 / -1;">${emptyMsg}</p>`;
            return;
        }
        products.forEach(p => grid.appendChild(cardRenderer(p)));
        updateWishlistIcons();
    };

    // --- CARD CREATION (FIXED) ---
    const createProductCard = (product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.productId = product.id;
        const isOutOfStock = product.stock === 0;

        card.innerHTML = `
            <a href="product.html?id=${product.id}" class="product-card-link">
                <div class="product-card-img-container">
                    <img src="${product.img}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-card-body">
                    <h3 class="title">${product.title}</h3>
                    <p class="description">${product.description}</p>
                </div>
            </a>
            <div class="product-card-footer">
                <p class="price">${formatPrice(product.price)}</p>
                <div class="add-to-cart-controls">
                    <input type="number" value="1" min="1" class="quantity-input" aria-label="Quantity" ${isOutOfStock ? 'disabled' : ''}>
                    <button class="btn-primary add-to-cart-btn" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>Add</button>
                </div>
            </div>
            ${isOutOfStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
            <button class="wishlist-btn" data-id="${product.id}" title="Add to Wishlist"><svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg></button>
        `;
        return card;
    };

    const createWholesaleCard = (product) => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.dataset.productId = product.id;
        const isOutOfStock = product.stock === 0;
        card.innerHTML = `
            <a href="wholesale-product.html?id=${product.id}" class="product-card-link">
                <div class="product-card-img-container">
                    <img src="${product.img}" alt="${product.title}" loading="lazy">
                </div>
                <div class="product-card-body">
                     <h3 class="title">${product.title}</h3>
                </div>
            </a>
            <div class="product-card-footer">
                 <div class="add-to-cart-controls">
                    <select class="bulk-options" ${isOutOfStock ? 'disabled' : ''}>
                        ${product.bulkOptions.map((opt, i) => `<option value="${i}">${opt.description} - ${formatPrice(opt.price)}</option>`).join('')}
                    </select>
                    <button class="btn-primary add-to-cart-btn" data-id="${product.id}" ${isOutOfStock ? 'disabled' : ''}>Add</button>
                </div>
            </div>
            ${isOutOfStock ? '<div class="out-of-stock-badge">Out of Stock</div>' : ''}
        `;
        return card;
    };


    // --- GLOBAL EVENT LISTENERS ---
    document.body.addEventListener('click', (e) => {
        const target = e.target;
        
        // Handle clicks on interactive elements within a product card
        if (target.closest('.wishlist-btn') || target.closest('.add-to-cart-btn') || target.closest('.quantity-input') || target.closest('.bulk-options')) {
             if (target.closest('.product-card-link')) {
                 // This case should not happen with the new structure, but as a fallback
                 e.preventDefault();
             }
        }
        
        const wishlistBtn = target.closest('.wishlist-btn');
        if (wishlistBtn) {
            toggleWishlist(parseInt(wishlistBtn.dataset.id));
        }

        const addToCartBtn = target.closest('.add-to-cart-btn');
        if (addToCartBtn) {
            const card = addToCartBtn.closest('.product-card') || document.body;
            const productId = parseInt(addToCartBtn.dataset.id);
            
            const retailProduct = masterProductList.find(p => p.id === productId);
            if (retailProduct) {
                const quantityInput = card.querySelector('.quantity-input');
                const qty = quantityInput ? parseInt(quantityInput.value) : 1;
                if (qty > 0) addToCart({id: retailProduct.id, title: retailProduct.title, price: retailProduct.price, qty: qty});
                return;
            }

            const wholesaleProduct = wholesaleProducts.find(p => p.id === productId);
            if(wholesaleProduct) {
                 const selectedOptEl = card.querySelector('.bulk-options');
                 const selectedOptIndex = selectedOptEl.value;
                 const selectedOpt = wholesaleProduct.bulkOptions[selectedOptIndex];
                 const cartItemId = `${wholesaleProduct.id}-${selectedOptIndex}`;
                 addToCart({id: cartItemId, title: `${wholesaleProduct.title} (${selectedOpt.description})`, price: selectedOpt.price, qty: 1});
            }
        }

        const cartItemControls = target.closest('.item-controls');
        if (cartItemControls) {
            const itemId = cartItemControls.closest('li').dataset.id;
            if (target.classList.contains('increase-qty-btn')) changeCartQty(itemId, 1);
            if (target.classList.contains('decrease-qty-btn')) changeCartQty(itemId, -1);
        }

        if (target.closest('#login-btn')) {
            const name = prompt("Please enter your name to log in:", "Guest");
            if (name) {
                currentUser = { name: name };
                saveUser();
                updateHeader();
            }
        }
        if (target.closest('#logout-btn')) {
            currentUser = null;
            saveUser();
            updateHeader();
        }
        
        if (target.closest('#cart-btn') || target.closest('#cart-sidebar .close-btn')) {
            document.getElementById('cart-sidebar').classList.toggle('active');
        }
        
        if(document.body.id === 'checkout-page'){
            const paymentMethod = target.closest('.payment-method');
            if(paymentMethod) {
                document.querySelectorAll('.payment-method').forEach(el => el.classList.remove('selected'));
                paymentMethod.classList.add('selected');
            }
            if(target.id === 'place-order-btn') {
                const form = document.getElementById('shipping-form');
                const selectedPaymentEl = document.querySelector('.payment-method.selected');

                if(form.checkValidity() && selectedPaymentEl) {
                    const name = document.getElementById('fullName').value;
                    const phone = document.getElementById('phone').value;
                    const address = document.getElementById('address').value;
                    const city = document.getElementById('city').value;
                    const itemsList = cart.map(item => `- ${item.title} (x${item.qty})`).join('\n');
                    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
                    const delivery = subtotal >= 20000 ? 0 : 3000;
                    const total = subtotal + delivery;
                    const paymentMethodText = selectedPaymentEl.querySelector('span').textContent;
                    const whatsappNumber = '255757838722';
                    let message = `*New Order from Nunua Groceries Website*\n\n*Customer Details:*\nName: ${name}\nPhone: ${phone}\nAddress: ${address}, ${city}\n\n*Order Summary:*\n${itemsList}\n\n*Subtotal:* ${formatPrice(subtotal)}\n*Delivery:* ${delivery === 0 ? 'FREE' : formatPrice(delivery)}\n*TOTAL:* *${formatPrice(total)}*\n\n*Payment Method:* ${paymentMethodText}`;
                    const encodedMessage = encodeURIComponent(message);
                    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
                    window.open(whatsappUrl, '_blank');
                    cart = [];
                    saveCart();
                    setTimeout(() => { window.location.href = 'index.html'; }, 500);
                } else {
                    alert('Please fill all shipping details and select a payment method.');
                }
            }
        }
    });

    // --- INITIALIZE PAGE ---
    const pageId = document.body.id;
    if (pageId === 'shop-page') {
        setupFilterablePage({ dataSource: masterProductList, gridId: 'shop-products-grid', paginationId: 'shop-pagination', searchInputId: 'search-input', sortSelectId: 'sort-select', categoryTabsId: 'shop-category-tabs', productsPerPage: 12, cardRenderer: createProductCard });
    } else if (pageId === 'wholesale-page') {
        setupFilterablePage({ dataSource: wholesaleProducts, gridId: 'wholesale-products-grid', paginationId: 'wholesale-pagination', searchInputId: 'wholesale-search-input', sortSelectId: 'wholesale-sort-select', categoryTabsId: 'wholesale-category-tabs', productsPerPage: 8, cardRenderer: createWholesaleCard });
    } else if (pageId === 'product-page') {
        initProductPage();
    } else if (pageId === 'wishlist-page') {
        initWishlistPage();
    } else if (pageId === 'checkout-page') {
        initCheckoutPage();
    }
    
    // Global initializers
    setActiveNav();
    updateHeader();
    updateCartUI();
});