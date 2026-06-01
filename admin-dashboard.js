// ADMIN DASHBOARD FUNCTIONALITY - VK FURNITURE
// Complete admin dashboard management system

console.log('🔧 Loading Admin Dashboard...');

// Admin dashboard data management
class AdminDashboard {
    constructor() {
        this.currentSection = 'dashboard';
        this.users = [];
        this.orders = [];
        this.products = [];
        this.analytics = {};
    }

    // Initialize dashboard
    async init() {
        console.log('🚀 Initializing admin dashboard...');
        
        // Check admin authentication
        if (!window.AdminUtils || !window.AdminUtils.isAdmin()) {
            console.warn('🚫 Admin access required');
            window.location.href = 'admin-login.html';
            return;
        }
        
        console.log('✅ Admin authenticated');
        
        // Load all data
        await this.loadAllData();
        
        // Update dashboard
        this.updateDashboard();
        
        console.log('✅ Admin dashboard initialized');
    }

    // Load all data
    async loadAllData() {
        console.log('📊 Loading admin data...');
        
        try {
            // Load users
            this.users = this.getUsersFromStorage();
            console.log(`👥 Loaded ${this.users.length} users`);
            
            // Load orders
            this.orders = this.getOrdersFromStorage();
            console.log(`📦 Loaded ${this.orders.length} orders`);
            
            // Load products
            this.products = this.getProductsFromStorage();
            console.log(`📦 Loaded ${this.products.length} products`);
            
            // Calculate analytics
            this.analytics = this.calculateAnalytics();
            console.log('📈 Analytics calculated');
            
        } catch (error) {
            console.error('❌ Error loading admin data:', error);
        }
    }

    // Get users from storage
    getUsersFromStorage() {
        try {
            const users = JSON.parse(localStorage.getItem('vk_furniture_users_database')) || [];
            return users.map(user => ({
                ...user,
                signupDate: user.signupTime ? new Date(user.signupTime).toLocaleDateString() : 'Unknown',
                status: 'Active'
            }));
        } catch (error) {
            console.error('❌ Error loading users:', error);
            return [];
        }
    }

    // Get orders from storage
    getOrdersFromStorage() {
        try {
            const allOrders = [];
            
            // Get all user orders
            this.users.forEach(user => {
                const userOrders = JSON.parse(localStorage.getItem(`orders_${user.id}`)) || [];
                userOrders.forEach(order => {
                    allOrders.push({
                        ...order,
                        customerId: user.id,
                        customerName: user.username,
                        customerEmail: user.email
                    });
                });
            });
            
            return allOrders;
        } catch (error) {
            console.error('❌ Error loading orders:', error);
            return [];
        }
    }

    // Get products from storage
    getProductsFromStorage() {
        try {
            // Use the global products database
            return window.productDatabase || [];
        } catch (error) {
            console.error('❌ Error loading products:', error);
            return [];
        }
    }

    // Calculate analytics
    calculateAnalytics() {
        const totalUsers = this.users.length;
        const totalOrders = this.orders.length;
        const totalProducts = this.products.length;
        
        const totalRevenue = this.orders.reduce((sum, order) => {
            return sum + (order.total || 0);
        }, 0);
        
        const recentUsers = this.users
            .sort((a, b) => new Date(b.signupTime || 0) - new Date(a.signupTime || 0))
            .slice(0, 5);
            
        const recentOrders = this.orders
            .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0))
            .slice(0, 5);
        
        return {
            totalUsers,
            totalOrders,
            totalProducts,
            totalRevenue,
            recentUsers,
            recentOrders
        };
    }

    // Update dashboard display
    updateDashboard() {
        console.log('🔄 Updating dashboard display...');
        
        // Update stats
        document.getElementById('total-users').textContent = this.analytics.totalUsers;
        document.getElementById('total-orders').textContent = this.analytics.totalOrders;
        document.getElementById('total-products').textContent = this.analytics.totalProducts;
        document.getElementById('total-revenue').textContent = `₹${this.analytics.totalRevenue.toLocaleString()}`;
        
        // Update recent users
        this.updateRecentUsers();
        
        // Update recent orders
        this.updateRecentOrders();
        
        // Update current section
        this.updateCurrentSection();
    }

    // Update recent users display
    updateRecentUsers() {
        const container = document.getElementById('recent-users');
        
        if (this.analytics.recentUsers.length === 0) {
            container.innerHTML = '<p class="text-muted mb-0">No users found</p>';
            return;
        }
        
        const html = this.analytics.recentUsers.map(user => `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div>
                    <strong>${user.username}</strong><br>
                    <small class="text-muted">${user.email}</small>
                </div>
                <small class="text-muted">${user.signupDate}</small>
            </div>
        `).join('');
        
        container.innerHTML = html;
    }

    // Update recent orders display
    updateRecentOrders() {
        const container = document.getElementById('recent-orders');
        
        if (this.analytics.recentOrders.length === 0) {
            container.innerHTML = '<p class="text-muted mb-0">No orders found</p>';
            return;
        }
        
        const html = this.analytics.recentOrders.map(order => `
            <div class="d-flex justify-content-between align-items-center py-2 border-bottom">
                <div>
                    <strong>Order #${order.id}</strong><br>
                    <small class="text-muted">${order.customerName}</small>
                </div>
                <div class="text-end">
                    <strong>₹${(order.total || 0).toLocaleString()}</strong><br>
                    <small class="text-muted">${new Date(order.date || Date.now()).toLocaleDateString()}</small>
                </div>
            </div>
        `).join('');
        
        container.innerHTML = html;
    }

    // Update current section content
    updateCurrentSection() {
        switch (this.currentSection) {
            case 'users':
                this.updateUsersSection();
                break;
            case 'orders':
                this.updateOrdersSection();
                break;
            case 'products':
                this.updateProductsSection();
                break;
            case 'analytics':
                this.updateAnalyticsSection();
                break;
            case 'settings':
                this.updateSettingsSection();
                break;
        }
    }

    // Update users section
    updateUsersSection() {
        const tbody = document.getElementById('users-table-body');
        
        if (this.users.length === 0) {
            tbody.innerHTML = '<tr><td colspan="6" class="text-center">No users found</td></tr>';
            return;
        }
        
        const html = this.users.map(user => `
            <tr>
                <td>${user.id}</td>
                <td>${user.username}</td>
                <td>${user.email}</td>
                <td>${user.signupDate}</td>
                <td><span class="badge bg-success">${user.status}</span></td>
                <td>
                    <button onclick="viewUser('${user.id}')" class="btn btn-sm btn-outline-primary">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button onclick="deleteUser('${user.id}')" class="btn btn-sm btn-outline-danger ms-1">
                        <i class="fa-solid fa-trash"></i>
                    </button>
                </td>
            </tr>
        `).join('');
        
        tbody.innerHTML = html;
    }

    // Update orders section
    updateOrdersSection() {
        const tbody = document.getElementById('orders-table-body');
        
        if (this.orders.length === 0) {
            tbody.innerHTML = '<tr><td colspan="7" class="text-center">No orders found</td></tr>';
            return;
        }
        
        const html = this.orders.map(order => `
            <tr>
                <td>#${order.id}</td>
                <td>${order.customerName}</td>
                <td>${(order.items || []).length} items</td>
                <td>₹${(order.total || 0).toLocaleString()}</td>
                <td>${new Date(order.date || Date.now()).toLocaleDateString()}</td>
                <td><span class="badge bg-warning">Pending</span></td>
                <td>
                    <button onclick="viewOrder('${order.id}')" class="btn btn-sm btn-outline-primary">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                    <button onclick="updateOrderStatus('${order.id}')" class="btn btn-sm btn-outline-success ms-1">
                        <i class="fa-solid fa-check"></i>
                    </button>
                </td>
            </tr>
        `).join('');
        
        tbody.innerHTML = html;
    }

    // Update products section
    updateProductsSection() {
        const container = document.getElementById('products-content');
        
        if (this.products.length === 0) {
            container.innerHTML = '<p class="text-center">No products found</p>';
            return;
        }
        
        const html = `
            <div class="row">
                ${this.products.slice(0, 12).map(product => `
                    <div class="col-md-3 mb-3">
                        <div class="card">
                            <img src="${product.image}" class="card-img-top" style="height: 200px; object-fit: cover;">
                            <div class="card-body">
                                <h6 class="card-title">${product.name}</h6>
                                <p class="card-text">₹${product.price.toLocaleString()}</p>
                                <button onclick="editProduct('${product.id}')" class="btn btn-sm btn-outline-primary">
                                    <i class="fa-solid fa-edit"></i> Edit
                                </button>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
        
        container.innerHTML = html;
    }

    // Update analytics section
    updateAnalyticsSection() {
        const container = document.getElementById('analytics-content');
        
        const html = `
            <div class="row">
                <div class="col-md-6">
                    <h6>User Growth</h6>
                    <p>Total Users: ${this.analytics.totalUsers}</p>
                    <p>Recent Signups: ${this.analytics.recentUsers.length}</p>
                </div>
                <div class="col-md-6">
                    <h6>Sales Performance</h6>
                    <p>Total Orders: ${this.analytics.totalOrders}</p>
                    <p>Total Revenue: ₹${this.analytics.totalRevenue.toLocaleString()}</p>
                </div>
            </div>
            <div class="row mt-4">
                <div class="col-md-12">
                    <h6>Recent Activity</h6>
                    <p>Last 5 users and orders are shown on the dashboard.</p>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    }

    // Update settings section
    updateSettingsSection() {
        const container = document.getElementById('settings-content');
        
        const html = `
            <div class="row">
                <div class="col-md-6">
                    <h6>System Information</h6>
                    <p><strong>Admin Session:</strong> Active</p>
                    <p><strong>Database:</strong> localStorage</p>
                    <p><strong>Version:</strong> 1.0.0</p>
                </div>
                <div class="col-md-6">
                    <h6>Admin Actions</h6>
                    <button onclick="exportData()" class="btn btn-admin me-2">
                        <i class="fa-solid fa-download"></i> Export Data
                    </button>
                    <button onclick="clearData()" class="btn btn-outline-danger">
                        <i class="fa-solid fa-trash"></i> Clear Data
                    </button>
                </div>
            </div>
        `;
        
        container.innerHTML = html;
    }
}

// Global admin dashboard instance
let adminDashboard = null;

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🔧 Admin dashboard page loaded');
    
    adminDashboard = new AdminDashboard();
    await adminDashboard.init();
});

// Global admin functions
function showSection(sectionName) {
    console.log('📄 Switching to section:', sectionName);

    // Hide all sections
    const sections = document.querySelectorAll('[id^="section-"]');
    sections.forEach(section => {
        section.className = 'section-hidden';
    });

    // Show selected section
    const targetSection = document.getElementById(`section-${sectionName}`);
    if (targetSection) {
        targetSection.className = 'section-active';
    }

    // Update navigation
    const navItems = document.querySelectorAll('.sidebar-nav a');
    navItems.forEach(item => {
        item.classList.remove('active');
    });

    const activeNav = document.getElementById(`nav-${sectionName}`);
    if (activeNav) {
        activeNav.classList.add('active');
    }

    // Update current section
    if (adminDashboard) {
        adminDashboard.currentSection = sectionName;
        adminDashboard.updateCurrentSection();
    }
}

// Admin logout
function adminLogout() {
    console.log('🚪 Admin logout...');

    if (confirm('Are you sure you want to logout?')) {
        window.AdminUtils.adminLogout();
        window.location.href = 'admin-login.html';
    }
}

// Refresh functions
async function refreshUsers() {
    console.log('🔄 Refreshing users...');
    if (adminDashboard) {
        await adminDashboard.loadAllData();
        adminDashboard.updateUsersSection();
    }
}

async function refreshOrders() {
    console.log('🔄 Refreshing orders...');
    if (adminDashboard) {
        await adminDashboard.loadAllData();
        adminDashboard.updateOrdersSection();
    }
}

// User management functions
function viewUser(userId) {
    console.log('👤 Viewing user:', userId);

    const user = adminDashboard.users.find(u => u.id == userId);
    if (user) {
        alert(`User Details:\n\nID: ${user.id}\nUsername: ${user.username}\nEmail: ${user.email}\nSignup Date: ${user.signupDate}\nStatus: ${user.status}`);
    }
}

function deleteUser(userId) {
    console.log('🗑️ Deleting user:', userId);

    if (confirm('Are you sure you want to delete this user?')) {
        // Remove from users database
        const users = JSON.parse(localStorage.getItem('vk_furniture_users_database')) || [];
        const updatedUsers = users.filter(u => u.id != userId);
        localStorage.setItem('vk_furniture_users_database', JSON.stringify(updatedUsers));

        // Remove from registered emails
        const emails = JSON.parse(localStorage.getItem('vk_furniture_registered_emails')) || [];
        const user = users.find(u => u.id == userId);
        if (user) {
            const updatedEmails = emails.filter(e => e !== user.email);
            localStorage.setItem('vk_furniture_registered_emails', JSON.stringify(updatedEmails));
        }

        // Refresh display
        refreshUsers();

        console.log('✅ User deleted');
    }
}

// Order management functions
function viewOrder(orderId) {
    console.log('📦 Viewing order:', orderId);

    const order = adminDashboard.orders.find(o => o.id == orderId);
    if (order) {
        const itemsList = (order.items || []).map(item => `- ${item.name} (₹${item.price})`).join('\n');
        alert(`Order Details:\n\nOrder ID: ${order.id}\nCustomer: ${order.customerName}\nEmail: ${order.customerEmail}\nTotal: ₹${order.total}\nDate: ${new Date(order.date).toLocaleString()}\n\nItems:\n${itemsList}`);
    }
}

function updateOrderStatus(orderId) {
    console.log('📋 Updating order status:', orderId);
    alert('Order status update functionality would be implemented here.');
}

// Product management functions
function addProduct() {
    console.log('➕ Adding new product...');
    alert('Add product functionality would be implemented here.');
}

function editProduct(productId) {
    console.log('✏️ Editing product:', productId);
    alert('Edit product functionality would be implemented here.');
}

// Settings functions
function exportData() {
    console.log('📤 Exporting data...');

    const data = {
        users: adminDashboard.users,
        orders: adminDashboard.orders,
        products: adminDashboard.products,
        analytics: adminDashboard.analytics,
        exportDate: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vk-furniture-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);

    console.log('✅ Data exported');
}

function clearData() {
    console.log('🗑️ Clearing data...');

    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
        if (confirm('This will delete all users, orders, and settings. Are you absolutely sure?')) {
            localStorage.removeItem('vk_furniture_users_database');
            localStorage.removeItem('vk_furniture_registered_emails');

            // Clear all user orders
            adminDashboard.users.forEach(user => {
                localStorage.removeItem(`orders_${user.id}`);
            });

            // Refresh dashboard
            location.reload();

            console.log('✅ Data cleared');
        }
    }
}

console.log('✅ Admin Dashboard JavaScript loaded successfully');
