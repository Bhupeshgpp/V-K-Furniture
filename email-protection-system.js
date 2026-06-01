// EMAIL PROTECTION SYSTEM - VK FURNITURE
// Prevents duplicate signups and ensures one email = one account

console.log('🔒 Loading Email Protection System...');

// Email protection storage key
const REGISTERED_EMAILS_KEY = 'vk_furniture_registered_emails';
const USERS_DATABASE_KEY = 'vk_furniture_users_database';

// Get registered emails from localStorage
function getRegisteredEmails() {
    try {
        const emails = localStorage.getItem(REGISTERED_EMAILS_KEY);
        return emails ? JSON.parse(emails) : [];
    } catch (error) {
        console.error('❌ Error reading registered emails:', error);
        return [];
    }
}

// Get users database from localStorage
function getUsersDatabase() {
    try {
        const users = localStorage.getItem(USERS_DATABASE_KEY);
        return users ? JSON.parse(users) : [];
    } catch (error) {
        console.error('❌ Error reading users database:', error);
        return [];
    }
}

// Save registered emails to localStorage
function saveRegisteredEmails(emails) {
    try {
        localStorage.setItem(REGISTERED_EMAILS_KEY, JSON.stringify(emails));
        return true;
    } catch (error) {
        console.error('❌ Error saving registered emails:', error);
        return false;
    }
}

// Save users database to localStorage
function saveUsersDatabase(users) {
    try {
        localStorage.setItem(USERS_DATABASE_KEY, JSON.stringify(users));
        return true;
    } catch (error) {
        console.error('❌ Error saving users database:', error);
        return false;
    }
}

// Check if email is already registered
function isEmailRegistered(email) {
    if (!email) return false;
    
    const normalizedEmail = email.toLowerCase().trim();
    const registeredEmails = getRegisteredEmails();
    
    const isRegistered = registeredEmails.includes(normalizedEmail);
    
    if (isRegistered) {
        console.log('🔒 Email already registered:', normalizedEmail);
    } else {
        console.log('✅ Email available for registration:', normalizedEmail);
    }
    
    return isRegistered;
}

// Register a new email
function registerEmail(email, userDetails) {
    if (!email || !userDetails) {
        console.error('❌ Email and user details are required');
        return false;
    }
    
    const normalizedEmail = email.toLowerCase().trim();
    
    // Check if already registered
    if (isEmailRegistered(normalizedEmail)) {
        console.error('❌ Email already registered:', normalizedEmail);
        return false;
    }
    
    try {
        // Add to registered emails list
        const registeredEmails = getRegisteredEmails();
        registeredEmails.push(normalizedEmail);
        saveRegisteredEmails(registeredEmails);
        
        // Add to users database
        const usersDatabase = getUsersDatabase();
        const userRecord = {
            id: userDetails.id || Date.now(),
            username: userDetails.username,
            email: normalizedEmail,
            signupTime: userDetails.signupTime || new Date().toISOString(),
            registrationDate: new Date().toLocaleDateString(),
            status: 'active'
        };
        
        usersDatabase.push(userRecord);
        saveUsersDatabase(usersDatabase);
        
        console.log('✅ Email registered successfully:', normalizedEmail);
        console.log('👤 User record created:', userRecord);
        
        return true;
        
    } catch (error) {
        console.error('❌ Error registering email:', error);
        return false;
    }
}

// Find user by email
function findUserByEmail(email) {
    if (!email) return null;
    
    const normalizedEmail = email.toLowerCase().trim();
    const usersDatabase = getUsersDatabase();
    
    const user = usersDatabase.find(user => user.email === normalizedEmail);
    
    if (user) {
        console.log('👤 User found:', user);
    } else {
        console.log('❌ User not found for email:', normalizedEmail);
    }
    
    return user;
}

// Validate signup attempt
function validateSignupAttempt(email, username, password) {
    console.log('🔍 Validating signup attempt...');
    
    const errors = [];
    
    // Check email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
        errors.push('Invalid email format');
    }
    
    // Check if email is already registered
    if (email && isEmailRegistered(email)) {
        errors.push('Email already registered. Please use a different email or login instead.');
    }
    
    // Check username
    if (!username || username.length < 2) {
        errors.push('Username must be at least 2 characters long');
    }
    
    // Check password
    if (!password || password.length < 6) {
        errors.push('Password must be at least 6 characters long');
    }
    
    if (errors.length > 0) {
        console.error('❌ Signup validation failed:', errors);
        return {
            valid: false,
            errors: errors
        };
    }
    
    console.log('✅ Signup validation passed');
    return {
        valid: true,
        errors: []
    };
}

// Show error message to user
function showSignupError(message) {
    console.error('❌ Signup Error:', message);
    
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
    
    // Also highlight the email field
    const emailInput = document.getElementById('signup-email');
    if (emailInput) {
        emailInput.style.borderColor = '#dc3545';
        emailInput.style.boxShadow = '0 0 0 0.2rem rgba(220, 53, 69, 0.25)';
        
        // Reset styling after 3 seconds
        setTimeout(() => {
            emailInput.style.borderColor = '';
            emailInput.style.boxShadow = '';
        }, 3000);
    }
}

// Show success message to user
function showSignupSuccess(message) {
    console.log('✅ Signup Success:', message);
    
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

// Enhanced signup function with email protection
async function protectedSignup(username, email, password) {
    console.log('🔒 Starting protected signup process...');
    
    // Validate signup attempt
    const validation = validateSignupAttempt(email, username, password);
    
    if (!validation.valid) {
        const errorMessage = validation.errors.join('. ');
        showSignupError(errorMessage);
        return {
            success: false,
            message: errorMessage,
            errors: validation.errors
        };
    }
    
    try {
        // Create user object
        const user = {
            id: Date.now(),
            username: username,
            email: email.toLowerCase().trim(),
            signupTime: new Date().toISOString()
        };
        
        // Register the email
        const registrationSuccess = registerEmail(email, user);
        
        if (!registrationSuccess) {
            throw new Error('Failed to register email');
        }
        
        // Set as current user
        window.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        
        console.log('✅ Protected signup successful!');
        console.log('👤 User created:', user);
        
        showSignupSuccess('Account created successfully! Welcome to VK Furniture!');
        
        return {
            success: true,
            message: 'Account created successfully!',
            user: user
        };
        
    } catch (error) {
        console.error('❌ Protected signup failed:', error);
        showSignupError('Signup failed. Please try again.');
        
        return {
            success: false,
            message: error.message,
            error: error
        };
    }
}

// Get registration statistics
function getRegistrationStats() {
    const registeredEmails = getRegisteredEmails();
    const usersDatabase = getUsersDatabase();
    
    const stats = {
        totalRegisteredEmails: registeredEmails.length,
        totalUsers: usersDatabase.length,
        registeredEmails: registeredEmails,
        recentUsers: usersDatabase.slice(-5) // Last 5 users
    };
    
    console.log('📊 Registration Statistics:', stats);
    return stats;
}

// Clear all registration data (for testing/admin purposes)
function clearAllRegistrations() {
    localStorage.removeItem(REGISTERED_EMAILS_KEY);
    localStorage.removeItem(USERS_DATABASE_KEY);
    console.log('🗑️ All registration data cleared');
}

// Make functions globally available
window.EmailProtection = {
    isEmailRegistered,
    registerEmail,
    findUserByEmail,
    validateSignupAttempt,
    protectedSignup,
    getRegistrationStats,
    clearAllRegistrations,
    showSignupError,
    showSignupSuccess
};

// Auto-initialize
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔒 Email Protection System Ready');
        console.log('📊 Current registration stats:');
        getRegistrationStats();
        
        // Add real-time email validation
        const emailInput = document.getElementById('signup-email');
        if (emailInput) {
            emailInput.addEventListener('blur', function() {
                const email = this.value.trim();
                if (email && isEmailRegistered(email)) {
                    showSignupError('This email is already registered. Please login instead.');
                    this.style.borderColor = '#dc3545';
                } else if (email) {
                    this.style.borderColor = '#28a745';
                }
            });
        }
        
    }, 1000);
});

console.log('✅ Email Protection System loaded successfully');
