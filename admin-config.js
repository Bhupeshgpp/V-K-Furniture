// ADMIN CONFIGURATION - VK FURNITURE
// Secure admin credentials and configuration

console.log('🔐 Loading Admin Configuration...');

// Admin credentials (in production, these should be server-side)
const ADMIN_CONFIG = {
    credentials: [
        {
            username: 'vkadmin',
            email: 'admin@vkfurniture.com',
            password: 'VKAdmin@2024!',
            adminKey: 'VK_FURNITURE_ADMIN_KEY_2024',
            role: 'Super Admin'
        },
        {
            username: 'DHAYAJAYA1',
            email: 'dhayajaya001@gmail.com',
            password: 'Dhayanithi',
            adminKey: 'VK_FURNITURE_ADMIN_KEY_2024',
            role: 'Admin'
        }
    ],
    permissions: {
        manageUsers: true,
        manageOrders: true,
        viewAnalytics: true,
        manageProducts: true,
        systemSettings: true
    },
    security: {
        sessionTimeout: 30 * 60 * 1000, // 30 minutes
        maxLoginAttempts: 3,
        lockoutDuration: 15 * 60 * 1000 // 15 minutes
    }
};

// Admin session management
const ADMIN_SESSION_KEY = 'vk_furniture_admin_session';
const ADMIN_LOGIN_ATTEMPTS_KEY = 'vk_furniture_admin_attempts';

// Check if user is admin
function isAdmin() {
    try {
        const adminSession = localStorage.getItem(ADMIN_SESSION_KEY);
        if (!adminSession) return false;
        
        const session = JSON.parse(adminSession);
        const now = Date.now();
        
        // Check if session is expired
        if (now > session.expiresAt) {
            localStorage.removeItem(ADMIN_SESSION_KEY);
            return false;
        }
        
        // Verify admin key
        return session.adminKey === ADMIN_CONFIG.credentials[0].adminKey;
    } catch (error) {
        console.error('❌ Admin session check failed:', error);
        return false;
    }
}

// Admin login function
async function adminLogin(username, password) {
    console.log('🔐 Admin login attempt...');
    
    try {
        // Check login attempts
        const attempts = getLoginAttempts();
        if (attempts.count >= ADMIN_CONFIG.security.maxLoginAttempts) {
            const timeLeft = attempts.lockedUntil - Date.now();
            if (timeLeft > 0) {
                throw new Error(`Too many failed attempts. Try again in ${Math.ceil(timeLeft / 60000)} minutes.`);
            } else {
                // Reset attempts after lockout period
                clearLoginAttempts();
            }
        }
        
        // Validate credentials against all admin users
        let validAdmin = null;

        for (const admin of ADMIN_CONFIG.credentials) {
            const isValidUsername = username === admin.username;
            const isValidEmail = username === admin.email;
            const isValidPassword = password === admin.password;

            if ((isValidUsername || isValidEmail) && isValidPassword) {
                validAdmin = admin;
                break;
            }
        }

        if (validAdmin) {
            // Create admin session
            const session = {
                adminId: validAdmin.username === 'vkadmin' ? 'admin_001' : 'admin_002',
                username: validAdmin.username,
                email: validAdmin.email,
                role: validAdmin.role,
                loginTime: Date.now(),
                expiresAt: Date.now() + ADMIN_CONFIG.security.sessionTimeout,
                adminKey: validAdmin.adminKey,
                permissions: ADMIN_CONFIG.permissions
            };
            
            localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
            clearLoginAttempts();
            
            console.log('✅ Admin login successful');
            return {
                success: true,
                message: 'Admin login successful',
                session: session
            };
        } else {
            // Record failed attempt
            recordFailedAttempt();
            throw new Error('Invalid admin credentials');
        }
        
    } catch (error) {
        console.error('❌ Admin login failed:', error.message);
        return {
            success: false,
            message: error.message,
            error: error
        };
    }
}

// Admin logout
function adminLogout() {
    localStorage.removeItem(ADMIN_SESSION_KEY);
    console.log('✅ Admin logged out');
    return true;
}

// Get admin session
function getAdminSession() {
    try {
        const adminSession = localStorage.getItem(ADMIN_SESSION_KEY);
        return adminSession ? JSON.parse(adminSession) : null;
    } catch (error) {
        console.error('❌ Error getting admin session:', error);
        return null;
    }
}

// Login attempts management
function getLoginAttempts() {
    try {
        const attempts = localStorage.getItem(ADMIN_LOGIN_ATTEMPTS_KEY);
        return attempts ? JSON.parse(attempts) : { count: 0, lockedUntil: 0 };
    } catch (error) {
        return { count: 0, lockedUntil: 0 };
    }
}

function recordFailedAttempt() {
    const attempts = getLoginAttempts();
    attempts.count += 1;
    
    if (attempts.count >= ADMIN_CONFIG.security.maxLoginAttempts) {
        attempts.lockedUntil = Date.now() + ADMIN_CONFIG.security.lockoutDuration;
    }
    
    localStorage.setItem(ADMIN_LOGIN_ATTEMPTS_KEY, JSON.stringify(attempts));
}

function clearLoginAttempts() {
    localStorage.removeItem(ADMIN_LOGIN_ATTEMPTS_KEY);
}

// Extend admin session
function extendAdminSession() {
    const session = getAdminSession();
    if (session) {
        session.expiresAt = Date.now() + ADMIN_CONFIG.security.sessionTimeout;
        localStorage.setItem(ADMIN_SESSION_KEY, JSON.stringify(session));
        return true;
    }
    return false;
}

// Admin access control
function requireAdmin() {
    if (!isAdmin()) {
        console.warn('🚫 Admin access required');
        window.location.href = 'admin-login.html';
        return false;
    }
    return true;
}

// Hide admin features from regular users
function hideAdminFeatures() {
    // Remove any admin-related elements from regular pages
    const adminElements = document.querySelectorAll('[data-admin-only], .admin-only');
    adminElements.forEach(element => {
        element.style.display = 'none';
    });
}

// Show admin features for admin users
function showAdminFeatures() {
    if (isAdmin()) {
        const adminElements = document.querySelectorAll('[data-admin-only], .admin-only');
        adminElements.forEach(element => {
            element.style.display = '';
        });
    }
}

// Admin utilities
const AdminUtils = {
    isAdmin,
    adminLogin,
    adminLogout,
    getAdminSession,
    extendAdminSession,
    requireAdmin,
    hideAdminFeatures,
    showAdminFeatures,
    config: ADMIN_CONFIG
};

// Make admin utilities globally available
window.AdminUtils = AdminUtils;

// Auto-hide admin features on regular pages
document.addEventListener('DOMContentLoaded', function() {
    // Only show admin features if user is admin
    if (isAdmin()) {
        showAdminFeatures();
        console.log('✅ Admin features enabled');
    } else {
        hideAdminFeatures();
    }
    
    // Auto-extend session on activity
    let lastActivity = Date.now();
    
    document.addEventListener('click', () => {
        lastActivity = Date.now();
        if (isAdmin()) {
            extendAdminSession();
        }
    });
    
    // Check session periodically
    setInterval(() => {
        if (isAdmin()) {
            const session = getAdminSession();
            const timeLeft = session.expiresAt - Date.now();
            
            // Warn if session expires soon
            if (timeLeft < 5 * 60 * 1000 && timeLeft > 4 * 60 * 1000) {
                console.warn('⚠️ Admin session expires in 5 minutes');
            }
        }
    }, 60000); // Check every minute
});

console.log('✅ Admin Configuration loaded successfully');
