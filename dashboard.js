// Dashboard functionality

document.addEventListener('DOMContentLoaded', function() {
    console.log('🏠 Dashboard loading...');

    // Initialize current user from localStorage
    if (!window.currentUser) {
        window.currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
    }

    console.log('👤 Current user:', window.currentUser);

    // Check if user is logged in
    if (!window.currentUser) {
        console.log('❌ No user logged in, redirecting to login');
        showLoginRequiredMessage();
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 3000);
        return;
    }

    console.log('✅ User authenticated, loading dashboard');
    loadUserProfile();
    loadUserOrders();
    updateDashboardUI();
});

// Show login required message
function showLoginRequiredMessage() {
    const mainContent = document.querySelector('.col-md-9');
    if (mainContent) {
        mainContent.innerHTML = `
            <div class="card">
                <div class="card-body text-center py-5">
                    <i class="fa-solid fa-user-lock" style="font-size: 60px; color: #dc3545; margin-bottom: 20px;"></i>
                    <h4>Login Required</h4>
                    <p class="text-muted">Please login to access your dashboard</p>
                    <a href="login.html" class="btn btn-primary" style="background-color: #1c1c50; border: none;">
                        <i class="fa-solid fa-sign-in-alt"></i> Login Now
                    </a>
                    <a href="signup.html" class="btn btn-outline-primary ms-2">
                        <i class="fa-solid fa-user-plus"></i> Sign Up
                    </a>
                </div>
            </div>
        `;
    }
}

// Update dashboard UI for logged in user
function updateDashboardUI() {
    // Show logout button instead of login/signup
    const loginBtn = document.getElementById('btn-login');
    const signupBtn = document.getElementById('btn-signup');
    const logoutBtn = document.getElementById('btn-logout');

    if (loginBtn) loginBtn.style.display = 'none';
    if (signupBtn) signupBtn.style.display = 'none';
    if (logoutBtn) logoutBtn.style.display = 'inline-block';

    // Update user icon
    const userIcon = document.querySelector('.fa-user');
    if (userIcon && window.currentUser) {
        userIcon.style.color = '#28a745';
        userIcon.title = `Logged in as ${window.currentUser.username}`;
    }
}

function loadUserProfile() {
    if (!window.currentUser) {
        console.error('❌ No current user to load profile');
        return;
    }

    console.log('📝 Loading user profile...');

    try {
        // Set profile fields
        const usernameField = document.getElementById('profile-username');
        const emailField = document.getElementById('profile-email');
        const memberSinceField = document.getElementById('profile-member-since');
        const totalOrdersField = document.getElementById('profile-total-orders');

        if (usernameField) usernameField.value = window.currentUser.username || '';
        if (emailField) emailField.value = window.currentUser.email || '';

        // Calculate member since date
        const memberSince = window.currentUser.signupTime || window.currentUser.loginTime;
        if (memberSince && memberSinceField) {
            const date = new Date(memberSince);
            memberSinceField.value = date.toLocaleDateString();
        }

        // Get total orders count
        const userOrders = JSON.parse(localStorage.getItem(`orders_${window.currentUser.id}`)) || [];
        if (totalOrdersField) totalOrdersField.value = userOrders.length;

        console.log('✅ User profile loaded successfully');

    } catch (error) {
        console.error('❌ Error loading user profile:', error);
    }
}

function loadUserOrders() {
    if (!window.currentUser) {
        console.error('❌ No current user to load orders');
        return;
    }

    console.log('📦 Loading user orders...');

    const userOrders = JSON.parse(localStorage.getItem(`orders_${window.currentUser.id}`)) || [];
    const ordersContainer = document.getElementById('orders-list');
    
    if (userOrders.length === 0) {
        ordersContainer.innerHTML = `
            <div class="text-center py-4">
                <i class="fa-solid fa-box-open" style="font-size: 60px; color: #ccc; margin-bottom: 20px;"></i>
                <h5>No orders yet</h5>
                <p class="text-muted">Start shopping to see your orders here!</p>
                <a href="product.html" class="btn btn-primary" style="background-color: #1c1c50; border: none;">
                    Start Shopping
                </a>
            </div>
        `;
        return;
    }
    
    let ordersHTML = '';
    
    // Sort orders by date (newest first)
    userOrders.sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate));
    
    userOrders.forEach(order => {
        const orderDate = new Date(order.orderDate).toLocaleDateString();
        const statusBadge = getStatusBadge(order.status);
        
        ordersHTML += `
            <div class="card mb-3">
                <div class="card-header d-flex justify-content-between align-items-center">
                    <div>
                        <strong>Order #${order.orderId}</strong>
                        <small class="text-muted ms-2">${orderDate}</small>
                    </div>
                    <div>
                        ${statusBadge}
                        <span class="ms-2 fw-bold">₹${order.pricing.total.toLocaleString('en-IN')}</span>
                    </div>
                </div>
                <div class="card-body">
                    <div class="row">
                        <div class="col-md-8">
                            <h6>Items (${order.items.length})</h6>
                            <div class="order-items">
                                ${order.items.map(item => `
                                    <div class="d-flex align-items-center mb-2">
                                        <img src="${item.image}" alt="${item.name}" style="width: 40px; height: 40px; object-fit: cover; border-radius: 5px; margin-right: 10px;">
                                        <div>
                                            <small class="fw-bold">${item.name}</small>
                                            <br>
                                            <small class="text-muted">Qty: ${item.quantity} × ₹${item.price.toLocaleString('en-IN')}</small>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>
                        </div>
                        <div class="col-md-4">
                            <h6>Delivery Address</h6>
                            <small class="text-muted">
                                ${order.shipping.firstName} ${order.shipping.lastName}<br>
                                ${order.shipping.address}<br>
                                ${order.shipping.city}, ${order.shipping.state} - ${order.shipping.pincode}
                            </small>
                        </div>
                    </div>
                    <div class="mt-3">
                        <button class="btn btn-outline-primary btn-sm" onclick="trackOrder('${order.orderId}')">
                            <i class="fa-solid fa-truck"></i> Track Order
                        </button>
                        <button class="btn btn-outline-secondary btn-sm ms-2" onclick="downloadInvoice('${order.orderId}')">
                            <i class="fa-solid fa-download"></i> Download Invoice
                        </button>
                        ${order.status === 'delivered' ? `
                            <button class="btn btn-outline-warning btn-sm ms-2" onclick="reorder('${order.orderId}')">
                                <i class="fa-solid fa-repeat"></i> Reorder
                            </button>
                        ` : ''}
                    </div>
                </div>
            </div>
        `;
    });
    
    ordersContainer.innerHTML = ordersHTML;
}

function getStatusBadge(status) {
    const statusConfig = {
        'confirmed': { class: 'bg-primary', text: 'Confirmed' },
        'processing': { class: 'bg-info', text: 'Processing' },
        'shipped': { class: 'bg-warning', text: 'Shipped' },
        'delivered': { class: 'bg-success', text: 'Delivered' },
        'cancelled': { class: 'bg-danger', text: 'Cancelled' }
    };
    
    const config = statusConfig[status] || { class: 'bg-secondary', text: 'Unknown' };
    return `<span class="badge ${config.class}">${config.text}</span>`;
}

function showSection(sectionName) {
    // Hide all sections
    const sections = document.querySelectorAll('.dashboard-section');
    sections.forEach(section => {
        section.style.display = 'none';
    });
    
    // Remove active class from all nav items
    const navItems = document.querySelectorAll('.list-group-item');
    navItems.forEach(item => {
        item.classList.remove('active');
    });
    
    // Show selected section
    const targetSection = document.getElementById(`${sectionName}-section`);
    if (targetSection) {
        targetSection.style.display = 'block';
    }
    
    // Add active class to clicked nav item
    event.target.classList.add('active');
}

function trackOrder(orderId) {
    // Simulate order tracking
    const trackingSteps = [
        { status: 'Order Confirmed', date: '2024-01-15', completed: true },
        { status: 'Processing', date: '2024-01-16', completed: true },
        { status: 'Shipped', date: '2024-01-17', completed: true },
        { status: 'Out for Delivery', date: '2024-01-18', completed: false },
        { status: 'Delivered', date: '2024-01-19', completed: false }
    ];
    
    let trackingHTML = `
        <div class="modal fade" id="trackingModal" tabindex="-1">
            <div class="modal-dialog">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title">Track Order #${orderId}</h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                    </div>
                    <div class="modal-body">
                        <div class="tracking-steps">
    `;
    
    trackingSteps.forEach((step, index) => {
        trackingHTML += `
            <div class="d-flex align-items-center mb-3">
                <div class="step-indicator ${step.completed ? 'completed' : ''}" style="
                    width: 30px; 
                    height: 30px; 
                    border-radius: 50%; 
                    background-color: ${step.completed ? '#28a745' : '#e9ecef'}; 
                    color: white; 
                    display: flex; 
                    align-items: center; 
                    justify-content: center; 
                    margin-right: 15px;
                ">
                    ${step.completed ? '<i class="fa-solid fa-check"></i>' : (index + 1)}
                </div>
                <div>
                    <h6 class="mb-1">${step.status}</h6>
                    <small class="text-muted">${step.date}</small>
                </div>
            </div>
        `;
    });
    
    trackingHTML += `
                        </div>
                    </div>
                    <div class="modal-footer">
                        <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    // Remove existing modal if any
    const existingModal = document.getElementById('trackingModal');
    if (existingModal) {
        existingModal.remove();
    }
    
    // Add modal to body
    document.body.insertAdjacentHTML('beforeend', trackingHTML);
    
    // Show modal
    const modal = new bootstrap.Modal(document.getElementById('trackingModal'));
    modal.show();
}

function downloadInvoice(orderId) {
    showNotification('Invoice download started!');
    // In a real application, this would generate and download a PDF invoice
    console.log(`Downloading invoice for order ${orderId}`);
}

function reorder(orderId) {
    const userOrders = JSON.parse(localStorage.getItem(`orders_${currentUser.id}`)) || [];
    const order = userOrders.find(o => o.orderId === orderId);
    
    if (order) {
        // Add all items from the order to cart
        order.items.forEach(item => {
            addToCart(item);
        });
        
        showNotification(`${order.items.length} items added to cart!`);
        
        setTimeout(() => {
            window.location.href = 'cart.html';
        }, 1500);
    }
}

// Add some dashboard-specific styles
const dashboardStyles = `
    <style>
        .dashboard-section {
            animation: fadeIn 0.3s ease-in-out;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .order-items {
            max-height: 200px;
            overflow-y: auto;
        }
        
        .list-group-item {
            transition: all 0.3s ease;
        }
        
        .list-group-item:hover {
            background-color: #f8f9fa;
        }
        
        .list-group-item.active {
            background-color: #1c1c50;
            border-color: #1c1c50;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', dashboardStyles);

// Notification function for dashboard
function showNotification(message, type = 'success') {
    console.log(`📢 Notification: ${message}`);

    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'error' ? '#dc3545' : '#28a745'};
        color: white;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 300px;
    `;
    notification.innerHTML = `
        <i class="fa-solid fa-${type === 'error' ? 'exclamation-triangle' : 'check-circle'}"></i> ${message}
    `;

    document.body.appendChild(notification);

    // Remove after 4 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 4000);
}
