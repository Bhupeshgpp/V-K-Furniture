// Cart page specific functionality

document.addEventListener('DOMContentLoaded', function() {
    loadCartItems();
    updateCartSummary();
    
    // Checkout button event
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', function() {
            if (currentUser) {
                window.location.href = 'checkout.html';
            } else {
                showNotification('Please login to proceed with checkout', 'error');
                setTimeout(() => {
                    window.location.href = 'login.html';
                }, 2000);
            }
        });
    }
});

function loadCartItems() {
    const cartContainer = document.getElementById('cart-container');
    const emptyCart = document.getElementById('empty-cart');
    const cartSummary = document.getElementById('cart-summary');
    
    if (cart.length === 0) {
        emptyCart.style.display = 'block';
        cartSummary.style.display = 'none';
        cartContainer.innerHTML = '';
        return;
    }
    
    emptyCart.style.display = 'none';
    cartSummary.style.display = 'block';
    
    let cartHTML = '';
    
    cart.forEach(item => {
        cartHTML += `
            <div class="card mb-3" data-product-id="${item.id}">
                <div class="row g-0">
                    <div class="col-md-3">
                        <img src="${item.image}" class="img-fluid rounded-start" alt="${item.name}" style="height: 200px; object-fit: cover;">
                    </div>
                    <div class="col-md-9">
                        <div class="card-body">
                            <div class="row">
                                <div class="col-md-6">
                                    <h5 class="card-title" style="color: #1c1c50;">${item.name}</h5>
                                    <p class="card-text">${item.description || 'Premium quality furniture'}</p>
                                    <div class="star mb-2">
                                        ${generateStars(item.rating || 5)}
                                    </div>
                                </div>
                                <div class="col-md-3">
                                    <div class="quantity-controls">
                                        <label class="form-label">Quantity:</label>
                                        <div class="input-group" style="width: 120px;">
                                            <button class="btn btn-outline-secondary btn-sm" type="button" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                                            <input type="number" class="form-control text-center" value="${item.quantity}" min="1" onchange="updateQuantity(${item.id}, this.value)">
                                            <button class="btn btn-outline-secondary btn-sm" type="button" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                                        </div>
                                    </div>
                                </div>
                                <div class="col-md-3 text-end">
                                    <div class="price-section">
                                        <h5 style="color: #1c1c50; font-weight: bold;">₹${(item.price * item.quantity).toLocaleString('en-IN')}</h5>
                                        ${item.originalPrice ? `<small class="text-muted"><strike>₹${(item.originalPrice * item.quantity).toLocaleString('en-IN')}</strike></small>` : ''}
                                        <div class="mt-2">
                                            <button class="btn btn-danger btn-sm" onclick="removeFromCartPage(${item.id})">
                                                <i class="fa-solid fa-trash"></i> Remove
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartContainer.innerHTML = cartHTML;
}

function generateStars(rating) {
    let stars = '';
    for (let i = 0; i < 5; i++) {
        if (i < rating) {
            stars += '<i class="fas fa-star checked"></i>';
        } else {
            stars += '<i class="fas fa-star"></i>';
        }
    }
    return stars;
}

function updateQuantity(productId, newQuantity) {
    newQuantity = parseInt(newQuantity);
    
    if (newQuantity < 1) {
        removeFromCartPage(productId);
        return;
    }
    
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartSummary();
        updateCartCount();
        showNotification('Quantity updated!');
    }
}

function removeFromCartPage(productId) {
    if (confirm('Are you sure you want to remove this item from your cart?')) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        loadCartItems();
        updateCartSummary();
        updateCartCount();
        showNotification('Item removed from cart!');
    }
}

function updateCartSummary() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shipping = subtotal > 10000 ? 0 : 500; // Free shipping over ₹10,000
    const total = subtotal + tax + shipping;
    
    document.getElementById('subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
    document.getElementById('tax').textContent = '₹' + tax.toLocaleString('en-IN');
    document.getElementById('shipping').textContent = shipping === 0 ? 'Free' : '₹' + shipping.toLocaleString('en-IN');
    document.getElementById('total').textContent = '₹' + total.toLocaleString('en-IN');
}

// Continue shopping button
function continueShopping() {
    window.location.href = 'product.html';
}

// Save for later functionality (future enhancement)
function saveForLater(productId) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        let savedItems = JSON.parse(localStorage.getItem('savedItems')) || [];
        savedItems.push(item);
        localStorage.setItem('savedItems', JSON.stringify(savedItems));
        
        removeFromCartPage(productId);
        showNotification('Item saved for later!');
    }
}

// Apply coupon functionality (future enhancement)
function applyCoupon() {
    const couponCode = document.getElementById('coupon-code').value;
    
    // Sample coupon codes
    const coupons = {
        'SAVE10': 0.10,
        'WELCOME20': 0.20,
        'FURNITURE15': 0.15
    };
    
    if (coupons[couponCode.toUpperCase()]) {
        const discount = coupons[couponCode.toUpperCase()];
        showNotification(`Coupon applied! ${discount * 100}% discount`);
        // Apply discount logic here
    } else {
        showNotification('Invalid coupon code', 'error');
    }
}
