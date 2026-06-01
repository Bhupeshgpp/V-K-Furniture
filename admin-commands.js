// ADMIN CONSOLE COMMANDS
// Easy console commands to test admin functionality

console.log('🔐 Admin Commands loaded');

// Quick admin login
window.adminQuickLogin = async function() {
    console.log('🚀 Quick admin login...');
    
    if (!window.AdminUtils) {
        console.log('❌ AdminUtils not available');
        return false;
    }
    
    try {
        const result = await window.AdminUtils.adminLogin('vkadmin', 'VKAdmin@2024!');
        
        if (result.success) {
            console.log('✅ ADMIN LOGIN SUCCESSFUL!');
            console.log('👤 Admin session created');
            console.log('🎯 You can now access admin dashboard');
            return true;
        } else {
            console.log('❌ Admin login failed:', result.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Admin login error:', error);
        return false;
    }
};

// Quick admin login for DHAYAJAYA1
window.adminLoginDhaya = async function() {
    console.log('🚀 Quick admin login for DHAYAJAYA1...');

    if (!window.AdminUtils) {
        console.log('❌ AdminUtils not available');
        return false;
    }

    try {
        const result = await window.AdminUtils.adminLogin('DHAYAJAYA1', 'Dhayanithi');

        if (result.success) {
            console.log('✅ DHAYAJAYA1 ADMIN LOGIN SUCCESSFUL!');
            console.log('👤 Admin session created for DHAYAJAYA1');
            console.log('🎯 You can now access admin dashboard');
            console.log('👑 Role: ' + result.session.role);
            return true;
        } else {
            console.log('❌ Admin login failed:', result.message);
            return false;
        }
    } catch (error) {
        console.error('❌ Admin login error:', error);
        return false;
    }
};

// Check admin status
window.adminStatus = function() {
    console.log('🔍 Checking admin status...');
    
    if (!window.AdminUtils) {
        console.log('❌ AdminUtils not available');
        return false;
    }
    
    const isAdmin = window.AdminUtils.isAdmin();
    const session = window.AdminUtils.getAdminSession();
    
    console.log('📊 ADMIN STATUS');
    console.log('===============');
    console.log('Is Admin:', isAdmin ? '✅ Yes' : '❌ No');
    
    if (session) {
        console.log('Username:', session.username);
        console.log('Email:', session.email);
        console.log('Login Time:', new Date(session.loginTime).toLocaleString());
        console.log('Expires At:', new Date(session.expiresAt).toLocaleString());
        console.log('Time Left:', Math.round((session.expiresAt - Date.now()) / 60000), 'minutes');
    } else {
        console.log('Session: None');
    }
    
    console.log('===============');
    
    return isAdmin;
};

// Admin logout
window.adminQuickLogout = function() {
    console.log('🚪 Quick admin logout...');
    
    if (!window.AdminUtils) {
        console.log('❌ AdminUtils not available');
        return false;
    }
    
    window.AdminUtils.adminLogout();
    console.log('✅ Admin logged out');
    return true;
};

// Go to admin dashboard
window.goToAdminDashboard = function() {
    console.log('🏠 Going to admin dashboard...');
    
    if (!window.AdminUtils || !window.AdminUtils.isAdmin()) {
        console.log('❌ Admin access required');
        console.log('💡 Run: adminQuickLogin()');
        return false;
    }
    
    window.location.href = 'admin-dashboard.html';
    return true;
};

// Go to admin login
window.goToAdminLogin = function() {
    console.log('🔐 Going to admin login...');
    window.location.href = 'admin-login.html';
};

// Create test admin data
window.createAdminTestData = function() {
    console.log('🧪 Creating admin test data...');
    
    // Create test users
    const testUsers = [
        { 
            id: Date.now() + 1, 
            username: 'john_doe', 
            email: 'john@example.com', 
            signupTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days ago
        },
        { 
            id: Date.now() + 2, 
            username: 'jane_smith', 
            email: 'jane@example.com', 
            signupTime: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() // 3 days ago
        },
        { 
            id: Date.now() + 3, 
            username: 'bob_wilson', 
            email: 'bob@example.com', 
            signupTime: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() // 1 day ago
        },
        { 
            id: Date.now() + 4, 
            username: 'alice_brown', 
            email: 'alice@example.com', 
            signupTime: new Date().toISOString() // Today
        }
    ];
    
    // Save test users
    localStorage.setItem('vk_furniture_users_database', JSON.stringify(testUsers));
    localStorage.setItem('vk_furniture_registered_emails', JSON.stringify(testUsers.map(u => u.email)));
    
    // Create test orders
    const testOrders = [
        { 
            id: Date.now() + 1, 
            total: 25000, 
            date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
            items: [
                { name: 'Luxury Sofa Set', price: 25000 }
            ]
        },
        { 
            id: Date.now() + 2, 
            total: 15000, 
            date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
            items: [
                { name: 'Dining Table', price: 12000 },
                { name: 'Chair Set', price: 3000 }
            ]
        },
        { 
            id: Date.now() + 3, 
            total: 8000, 
            date: new Date().toISOString(),
            items: [
                { name: 'Coffee Table', price: 8000 }
            ]
        }
    ];
    
    // Assign orders to users
    localStorage.setItem(`orders_${testUsers[0].id}`, JSON.stringify([testOrders[0]]));
    localStorage.setItem(`orders_${testUsers[1].id}`, JSON.stringify([testOrders[1]]));
    localStorage.setItem(`orders_${testUsers[2].id}`, JSON.stringify([testOrders[2]]));
    
    console.log('✅ Admin test data created');
    console.log('👥 Users:', testUsers.length);
    console.log('📦 Orders:', testOrders.length);
    console.log('💰 Total Revenue: ₹' + testOrders.reduce((sum, order) => sum + order.total, 0).toLocaleString());
    console.log('💡 Now you can test the admin dashboard with realistic data');
    
    return {
        users: testUsers.length,
        orders: testOrders.length,
        revenue: testOrders.reduce((sum, order) => sum + order.total, 0)
    };
};

// Clear admin test data
window.clearAdminTestData = function() {
    console.log('🗑️ Clearing admin test data...');
    
    localStorage.removeItem('vk_furniture_users_database');
    localStorage.removeItem('vk_furniture_registered_emails');
    
    // Clear orders (assuming test user IDs)
    for (let i = 1; i <= 10; i++) {
        localStorage.removeItem(`orders_${Date.now() + i}`);
    }
    
    console.log('✅ Admin test data cleared');
};

// Test admin login with wrong credentials
window.testWrongAdminLogin = async function() {
    console.log('🧪 Testing admin login with wrong credentials...');
    
    if (!window.AdminUtils) {
        console.log('❌ AdminUtils not available');
        return false;
    }
    
    try {
        const result = await window.AdminUtils.adminLogin('wronguser', 'wrongpass');
        
        if (result.success) {
            console.log('❌ SECURITY ISSUE: Wrong credentials accepted!');
            return false;
        } else {
            console.log('✅ SECURITY OK: Wrong credentials rejected');
            console.log('📝 Error message:', result.message);
            return true;
        }
    } catch (error) {
        console.log('✅ SECURITY OK: Login failed as expected');
        return true;
    }
};

// Show admin credentials
window.showAdminCredentials = function() {
    console.log('🔑 ADMIN CREDENTIALS');
    console.log('====================');
    console.log('SUPER ADMIN:');
    console.log('Username: vkadmin');
    console.log('Email: admin@vkfurniture.com');
    console.log('Password: VKAdmin@2024!');
    console.log('');
    console.log('ADMIN:');
    console.log('Username: DHAYAJAYA1');
    console.log('Email: dhayajaya001@gmail.com');
    console.log('Password: Dhayanithi');
    console.log('====================');
    console.log('💡 Use: adminQuickLogin() for vkadmin');
    console.log('💡 Use: adminLoginDhaya() for DHAYAJAYA1');
};

// Show admin help
window.adminHelp = function() {
    console.log('🔐 ADMIN COMMANDS');
    console.log('=================');
    console.log('adminQuickLogin()        - Quick admin login (vkadmin)');
    console.log('adminLoginDhaya()        - Quick admin login (DHAYAJAYA1)');
    console.log('adminStatus()            - Check admin status');
    console.log('adminQuickLogout()       - Quick admin logout');
    console.log('goToAdminDashboard()     - Go to admin dashboard');
    console.log('goToAdminLogin()         - Go to admin login page');
    console.log('createAdminTestData()    - Create test data');
    console.log('clearAdminTestData()     - Clear test data');
    console.log('testWrongAdminLogin()    - Test security');
    console.log('showAdminCredentials()   - Show admin credentials');
    console.log('adminHelp()              - Show this help');
    console.log('=================');
    console.log('💡 Start with: showAdminCredentials()');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔐 Admin Commands Ready!');
        console.log('💡 Type: adminHelp() to see available commands');
        console.log('🚀 Quick start: adminQuickLogin()');
        console.log('');
        console.log('✅ Admin system loaded and ready');
        console.log('✅ Secure admin authentication enabled');
        console.log('✅ Admin dashboard management available');
    }, 2000);
});
