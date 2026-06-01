// LOGIN PROTECTION SYSTEM - VK FURNITURE
// Ensures users can only login with registered emails

console.log('🔐 Loading Login Protection System...');

// Enhanced login function with email protection
async function protectedLogin(usernameOrEmail, password) {
    console.log('🔐 Starting protected login process...');
    console.log('📧 Login attempt for:', usernameOrEmail);
    
    try {
        // Determine if input is email or username
        const isEmail = usernameOrEmail.includes('@');
        let userRecord = null;
        
        if (isEmail) {
            // Login with email
            console.log('📧 Login attempt with email');
            
            // Check if email is registered
            if (window.EmailProtection && window.EmailProtection.isEmailRegistered) {
                const emailRegistered = window.EmailProtection.isEmailRegistered(usernameOrEmail);
                
                if (!emailRegistered) {
                    throw new Error('Email not registered. Please sign up first.');
                }
                
                // Find user by email
                if (window.EmailProtection.findUserByEmail) {
                    userRecord = window.EmailProtection.findUserByEmail(usernameOrEmail);
                }
            }
            
            if (!userRecord) {
                throw new Error('Account not found. Please check your email or sign up.');
            }
            
        } else {
            // Login with username
            console.log('👤 Login attempt with username');
            
            // Find user by username in users database
            if (window.EmailProtection) {
                const usersDatabase = JSON.parse(localStorage.getItem('vk_furniture_users_database') || '[]');
                userRecord = usersDatabase.find(user => user.username.toLowerCase() === usernameOrEmail.toLowerCase());
            }
            
            if (!userRecord) {
                throw new Error('Username not found. Please check your username or sign up.');
            }
        }
        
        // Validate password (in real app, this would be hashed and verified server-side)
        if (!password || password.length < 6) {
            throw new Error('Please enter a valid password (minimum 6 characters).');
        }
        
        // Create login session
        const loginUser = {
            id: userRecord.id,
            username: userRecord.username,
            email: userRecord.email,
            loginTime: new Date().toISOString(),
            lastLogin: new Date().toLocaleDateString()
        };
        
        // Set as current user
        window.currentUser = loginUser;
        localStorage.setItem('currentUser', JSON.stringify(loginUser));
        
        // Update last login in user record
        if (window.EmailProtection) {
            updateUserLastLogin(userRecord.email);
        }
        
        console.log('✅ Protected login successful!');
        console.log('👤 User logged in:', loginUser);
        
        showLoginSuccess(`Welcome back, ${loginUser.username}!`);
        
        return {
            success: true,
            message: 'Login successful!',
            user: loginUser
        };
        
    } catch (error) {
        console.error('❌ Protected login failed:', error.message);
        showLoginError(error.message);
        
        return {
            success: false,
            message: error.message,
            error: error
        };
    }
}

// Update user's last login time
function updateUserLastLogin(email) {
    try {
        const usersDatabase = JSON.parse(localStorage.getItem('vk_furniture_users_database') || '[]');
        const userIndex = usersDatabase.findIndex(user => user.email === email.toLowerCase().trim());
        
        if (userIndex !== -1) {
            usersDatabase[userIndex].lastLogin = new Date().toISOString();
            usersDatabase[userIndex].loginCount = (usersDatabase[userIndex].loginCount || 0) + 1;
            localStorage.setItem('vk_furniture_users_database', JSON.stringify(usersDatabase));
            console.log('✅ User login time updated');
        }
    } catch (error) {
        console.error('❌ Error updating login time:', error);
    }
}

// Show login error message
function showLoginError(message) {
    console.error('❌ Login Error:', message);
    
    // Create error notification
    const errorDiv = document.createElement('div');
    errorDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #dc3545;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 90%;
        text-align: center;
    `;
    errorDiv.innerHTML = `
        <i class="fa-solid fa-exclamation-triangle"></i> ${message}
    `;
    
    document.body.appendChild(errorDiv);
    
    // Remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentNode) {
            errorDiv.parentNode.removeChild(errorDiv);
        }
    }, 5000);
    
    // Highlight login fields
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');
    
    if (usernameInput) {
        usernameInput.style.borderColor = '#dc3545';
        usernameInput.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
    }
    
    if (passwordInput) {
        passwordInput.style.borderColor = '#dc3545';
        passwordInput.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
    }
    
    // Reset styling after 3 seconds
    setTimeout(() => {
        if (usernameInput) {
            usernameInput.style.borderColor = '';
            usernameInput.style.boxShadow = '';
        }
        if (passwordInput) {
            passwordInput.style.borderColor = '';
            passwordInput.style.boxShadow = '';
        }
    }, 3000);
}

// Show login success message
function showLoginSuccess(message) {
    console.log('✅ Login Success:', message);
    
    // Create success notification
    const successDiv = document.createElement('div');
    successDiv.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: #28a745;
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: bold;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 90%;
        text-align: center;
    `;
    successDiv.innerHTML = `
        <i class="fa-solid fa-check-circle"></i> ${message}
    `;
    
    document.body.appendChild(successDiv);
    
    // Remove after 3 seconds
    setTimeout(() => {
        if (successDiv.parentNode) {
            successDiv.parentNode.removeChild(successDiv);
        }
    }, 3000);
}

// Check if user exists for login
function checkUserExists(usernameOrEmail) {
    if (!usernameOrEmail) return false;
    
    const isEmail = usernameOrEmail.includes('@');
    
    if (isEmail) {
        // Check by email
        if (window.EmailProtection && window.EmailProtection.isEmailRegistered) {
            return window.EmailProtection.isEmailRegistered(usernameOrEmail);
        }
    } else {
        // Check by username
        try {
            const usersDatabase = JSON.parse(localStorage.getItem('vk_furniture_users_database') || '[]');
            return usersDatabase.some(user => user.username.toLowerCase() === usernameOrEmail.toLowerCase());
        } catch (error) {
            console.error('❌ Error checking username:', error);
            return false;
        }
    }
    
    return false;
}

// Get login statistics
function getLoginStats() {
    try {
        const usersDatabase = JSON.parse(localStorage.getItem('vk_furniture_users_database') || '[]');
        
        const stats = {
            totalUsers: usersDatabase.length,
            usersWithLogins: usersDatabase.filter(user => user.loginCount > 0).length,
            recentLogins: usersDatabase
                .filter(user => user.lastLogin)
                .sort((a, b) => new Date(b.lastLogin) - new Date(a.lastLogin))
                .slice(0, 5)
        };
        
        console.log('📊 Login Statistics:', stats);
        return stats;
        
    } catch (error) {
        console.error('❌ Error getting login stats:', error);
        return { totalUsers: 0, usersWithLogins: 0, recentLogins: [] };
    }
}

// Make functions globally available
window.LoginProtection = {
    protectedLogin,
    checkUserExists,
    showLoginError,
    showLoginSuccess,
    getLoginStats,
    updateUserLastLogin
};

// Auto-initialize
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔐 Login Protection System Ready');
        console.log('📊 Current login stats:');
        getLoginStats();
        
        // Add real-time user validation for login
        const usernameInput = document.querySelector('input[placeholder="User Name"]');
        if (usernameInput) {
            usernameInput.addEventListener('blur', function() {
                const usernameOrEmail = this.value.trim();
                if (usernameOrEmail && !checkUserExists(usernameOrEmail)) {
                    showLoginError('User not found. Please check your username/email or sign up.');
                    this.style.borderColor = '#dc3545';
                } else if (usernameOrEmail) {
                    this.style.borderColor = '#28a745';
                }
            });
        }
        
    }, 1000);
});

console.log('✅ Login Protection System loaded successfully');
