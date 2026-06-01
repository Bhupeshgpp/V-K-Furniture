// Checkout page functionality

document.addEventListener('DOMContentLoaded', function() {
    // Check if user is logged in
    if (!currentUser) {
        showNotification('Please login to proceed with checkout', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    // Check if cart has items
    if (cart.length === 0) {
        showNotification('Your cart is empty', 'error');
        setTimeout(() => {
            window.location.href = 'product.html';
        }, 2000);
        return;
    }

    loadOrderSummary();
    initializeCheckoutForm();
    setupPaymentMethodToggle();
});

function loadOrderSummary() {
    const orderItemsContainer = document.getElementById('order-items');
    let itemsHTML = '';

    cart.forEach(item => {
        itemsHTML += `
            <div class="d-flex justify-content-between align-items-center mb-2">
                <div class="d-flex align-items-center">
                    <img src="${item.image}" alt="${item.name}" style="width: 50px; height: 50px; object-fit: cover; border-radius: 5px; margin-right: 10px;">
                    <div>
                        <small class="fw-bold">${item.name}</small>
                        <br>
                        <small class="text-muted">Qty: ${item.quantity}</small>
                    </div>
                </div>
                <span class="fw-bold">₹${(item.price * item.quantity).toLocaleString('en-IN')}</span>
            </div>
        `;
    });

    orderItemsContainer.innerHTML = itemsHTML;

    // Calculate totals
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18); // 18% GST
    const shipping = subtotal > 10000 ? 0 : 500; // Free shipping over ₹10,000
    const total = subtotal + tax + shipping;

    document.getElementById('checkout-subtotal').textContent = '₹' + subtotal.toLocaleString('en-IN');
    document.getElementById('checkout-tax').textContent = '₹' + tax.toLocaleString('en-IN');
    document.getElementById('checkout-shipping').textContent = shipping === 0 ? 'Free' : '₹' + shipping.toLocaleString('en-IN');
    document.getElementById('checkout-total').textContent = '₹' + total.toLocaleString('en-IN');
}

function initializeCheckoutForm() {
    // Pre-fill user information if available
    if (currentUser) {
        document.getElementById('email').value = currentUser.email || '';
        if (currentUser.username) {
            const nameParts = currentUser.username.split(' ');
            document.getElementById('firstName').value = nameParts[0] || '';
            document.getElementById('lastName').value = nameParts.slice(1).join(' ') || '';
        }
    }

    // Form submission
    const checkoutForm = document.getElementById('checkout-form');
    checkoutForm.addEventListener('submit', function(e) {
        e.preventDefault();
        processOrder();
    });
}

function setupPaymentMethodToggle() {
    const paymentMethods = document.querySelectorAll('input[name="paymentMethod"]');
    const cardDetails = document.getElementById('card-details');

    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.style.display = 'block';
                // Make card fields required
                document.getElementById('cardNumber').required = true;
                document.getElementById('expiryDate').required = true;
                document.getElementById('cvv').required = true;
            } else {
                cardDetails.style.display = 'none';
                // Remove required from card fields
                document.getElementById('cardNumber').required = false;
                document.getElementById('expiryDate').required = false;
                document.getElementById('cvv').required = false;
            }
        });
    });
}

function processOrder() {
    // Validate form
    const form = document.getElementById('checkout-form');
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    // Show loading state
    const submitButton = form.querySelector('button[type="submit"]');
    const originalText = submitButton.innerHTML;
    submitButton.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Processing...';
    submitButton.disabled = true;

    // Simulate order processing
    setTimeout(async () => {
        const orderData = collectOrderData();
        saveOrder(orderData);

        // Send order confirmation email
        try {
            console.log('📧 Sending order confirmation email...');
            const emailResult = await window.sendOrderConfirmationEmail(orderData);

            if (emailResult.success) {
                console.log('✅ Order confirmation email sent successfully');
            } else {
                console.warn('⚠️ Order confirmation email failed, but order is still processed');
            }
        } catch (error) {
            console.error('❌ Error sending order confirmation email:', error);
        }

        // Clear cart
        cart = [];
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();

        // Redirect to success page
        localStorage.setItem('lastOrder', JSON.stringify(orderData));
        window.location.href = 'order-success.html';
    }, 2000);
}

function collectOrderData() {
    const subtotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const tax = Math.round(subtotal * 0.18);
    const shipping = subtotal > 10000 ? 0 : 500;
    const total = subtotal + tax + shipping;

    const orderData = {
        orderId: 'VKF' + Date.now(),
        userId: currentUser.id,
        orderDate: new Date().toISOString(),
        status: 'confirmed',
        items: [...cart],
        shipping: {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            state: document.getElementById('state').value,
            pincode: document.getElementById('pincode').value
        },
        payment: {
            method: document.querySelector('input[name="paymentMethod"]:checked').value,
            status: 'pending'
        },
        pricing: {
            subtotal: subtotal,
            tax: tax,
            shipping: shipping,
            total: total
        }
    };

    return orderData;
}

function saveOrder(orderData) {
    // Save to localStorage (in real app, this would be sent to server)
    let orders = JSON.parse(localStorage.getItem('orders')) || [];
    orders.push(orderData);
    localStorage.setItem('orders', JSON.stringify(orders));

    // Save to user's order history
    let userOrders = JSON.parse(localStorage.getItem(`orders_${currentUser.id}`)) || [];
    userOrders.push(orderData);
    localStorage.setItem(`orders_${currentUser.id}`, JSON.stringify(userOrders));
}

// Form validation helpers
function validatePincode(pincode) {
    return /^\d{6}$/.test(pincode);
}

function validatePhone(phone) {
    return /^\d{10}$/.test(phone.replace(/\D/g, ''));
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Real-time validation
document.addEventListener('DOMContentLoaded', function() {
    const pincodeInput = document.getElementById('pincode');
    const phoneInput = document.getElementById('phone');
    const emailInput = document.getElementById('email');

    if (pincodeInput) {
        pincodeInput.addEventListener('input', function() {
            if (this.value && !validatePincode(this.value)) {
                this.setCustomValidity('Please enter a valid 6-digit pincode');
            } else {
                this.setCustomValidity('');
            }
        });
    }

    if (phoneInput) {
        phoneInput.addEventListener('input', function() {
            if (this.value && !validatePhone(this.value)) {
                this.setCustomValidity('Please enter a valid 10-digit phone number');
            } else {
                this.setCustomValidity('');
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('input', function() {
            if (this.value && !validateEmail(this.value)) {
                this.setCustomValidity('Please enter a valid email address');
            } else {
                this.setCustomValidity('');
            }
        });
    }
});

// Format card number input
function formatCardNumber(input) {
    let value = input.value.replace(/\D/g, '');
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    input.value = value;
}

// Format expiry date input
function formatExpiryDate(input) {
    let value = input.value.replace(/\D/g, '');
    if (value.length >= 2) {
        value = value.substring(0, 2) + '/' + value.substring(2, 4);
    }
    input.value = value;
}

// Add event listeners for card formatting
document.addEventListener('DOMContentLoaded', function() {
    const cardNumberInput = document.getElementById('cardNumber');
    const expiryDateInput = document.getElementById('expiryDate');

    if (cardNumberInput) {
        cardNumberInput.addEventListener('input', function() {
            formatCardNumber(this);
        });
    }

    if (expiryDateInput) {
        expiryDateInput.addEventListener('input', function() {
            formatExpiryDate(this);
        });
    }
});
