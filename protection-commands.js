// PROTECTION SYSTEM CONSOLE COMMANDS
// Easy console commands to test email protection

console.log('🔒 Protection Commands loaded');

// Quick test signup
window.testSignup = async function(username, email, password) {
    if (!username || !email || !password) {
        console.log('❌ Usage: testSignup("username", "email@example.com", "password")');
        return;
    }
    
    console.log('🧪 Testing signup protection...');
    console.log('👤 Username:', username);
    console.log('📧 Email:', email);
    console.log('🔒 Password length:', password.length);
    
    if (window.EmailProtection && window.EmailProtection.protectedSignup) {
        const result = await window.EmailProtection.protectedSignup(username, email, password);
        
        if (result.success) {
            console.log('✅ SIGNUP SUCCESS!');
            console.log('👤 User created:', result.user);
            return true;
        } else {
            console.log('❌ SIGNUP FAILED:', result.message);
            if (result.errors) {
                console.log('📝 Errors:', result.errors);
            }
            return false;
        }
    } else {
        console.log('❌ Protection system not available');
        return false;
    }
};

// Quick test login
window.testLogin = async function(usernameOrEmail, password) {
    if (!usernameOrEmail || !password) {
        console.log('❌ Usage: testLogin("username_or_email", "password")');
        return;
    }
    
    console.log('🔐 Testing login protection...');
    console.log('👤 Username/Email:', usernameOrEmail);
    console.log('🔒 Password length:', password.length);
    
    if (window.LoginProtection && window.LoginProtection.protectedLogin) {
        const result = await window.LoginProtection.protectedLogin(usernameOrEmail, password);
        
        if (result.success) {
            console.log('✅ LOGIN SUCCESS!');
            console.log('👤 User logged in:', result.user);
            return true;
        } else {
            console.log('❌ LOGIN FAILED:', result.message);
            return false;
        }
    } else {
        console.log('❌ Login protection system not available');
        return false;
    }
};

// Check if email is registered
window.checkEmail = function(email) {
    if (!email) {
        console.log('❌ Usage: checkEmail("email@example.com")');
        return;
    }
    
    console.log('📧 Checking email:', email);
    
    if (window.EmailProtection && window.EmailProtection.isEmailRegistered) {
        const isRegistered = window.EmailProtection.isEmailRegistered(email);
        
        if (isRegistered) {
            console.log('✅ Email is registered');
            
            // Find user details
            if (window.EmailProtection.findUserByEmail) {
                const user = window.EmailProtection.findUserByEmail(email);
                if (user) {
                    console.log('👤 User details:', user);
                }
            }
            
            return true;
        } else {
            console.log('❌ Email not registered - available for signup');
            return false;
        }
    } else {
        console.log('❌ Email protection system not available');
        return false;
    }
};

// Show protection stats
window.protectionStats = function() {
    console.log('📊 PROTECTION SYSTEM STATISTICS');
    console.log('================================');
    
    // Registration stats
    if (window.EmailProtection && window.EmailProtection.getRegistrationStats) {
        const regStats = window.EmailProtection.getRegistrationStats();
        console.log('📧 Registration Stats:');
        console.log('- Total Emails:', regStats.totalRegisteredEmails);
        console.log('- Total Users:', regStats.totalUsers);
        console.log('- Registered Emails:', regStats.registeredEmails);
    }
    
    // Login stats
    if (window.LoginProtection && window.LoginProtection.getLoginStats) {
        const loginStats = window.LoginProtection.getLoginStats();
        console.log('🔐 Login Stats:');
        console.log('- Total Users:', loginStats.totalUsers);
        console.log('- Users with Logins:', loginStats.usersWithLogins);
        console.log('- Recent Logins:', loginStats.recentLogins);
    }
    
    console.log('================================');
};

// Test duplicate signup prevention
window.testDuplicate = async function(email) {
    if (!email) {
        console.log('❌ Usage: testDuplicate("email@example.com")');
        return;
    }
    
    console.log('🔒 Testing duplicate signup prevention...');
    console.log('📧 Test email:', email);
    
    // First signup
    console.log('📝 First signup attempt...');
    const first = await testSignup('FirstUser', email, 'password123');
    
    // Second signup (should fail)
    console.log('📝 Second signup attempt (should fail)...');
    const second = await testSignup('SecondUser', email, 'password456');
    
    if (first && !second) {
        console.log('✅ DUPLICATE PREVENTION WORKING!');
        console.log('✅ First signup succeeded, second was blocked');
        return true;
    } else {
        console.log('❌ DUPLICATE PREVENTION FAILED!');
        console.log('❌ Both signups succeeded or first failed');
        return false;
    }
};

// Clear protection data
window.clearProtection = function() {
    console.log('🗑️ Clearing protection data...');
    
    if (window.EmailProtection && window.EmailProtection.clearAllRegistrations) {
        window.EmailProtection.clearAllRegistrations();
        console.log('✅ All registration data cleared');
        console.log('💡 You can now test fresh signups');
    } else {
        console.log('❌ Clear function not available');
    }
};

// Show help
window.protectionHelp = function() {
    console.log('🔒 PROTECTION SYSTEM COMMANDS');
    console.log('==============================');
    console.log('testSignup("user", "email@test.com", "pass") - Test signup');
    console.log('testLogin("user_or_email", "password")       - Test login');
    console.log('checkEmail("email@test.com")                 - Check if email registered');
    console.log('testDuplicate("email@test.com")              - Test duplicate prevention');
    console.log('protectionStats()                            - Show statistics');
    console.log('clearProtection()                            - Clear all data');
    console.log('protectionHelp()                             - Show this help');
    console.log('==============================');
    console.log('💡 Start with: testSignup("testuser", "test@example.com", "password123")');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔒 Protection Commands Ready!');
        console.log('💡 Type: protectionHelp() to see available commands');
        console.log('🧪 Quick start: testSignup("testuser", "test@example.com", "password123")');
        console.log('');
        console.log('✅ Email protection system active');
        console.log('✅ One email = One account policy enforced');
        console.log('✅ Duplicate signup prevention enabled');
    }, 2000);
});
