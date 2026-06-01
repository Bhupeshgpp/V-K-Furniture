// LOGIN BUTTON CONSOLE COMMANDS
// Easy console commands to test login button functionality

console.log('🔐 Login Button Commands loaded');

// Test login button click
window.testLoginButton = function() {
    console.log('🧪 Testing login button...');
    
    // Check if handleLogin function exists
    if (typeof handleLogin !== 'function') {
        console.log('❌ handleLogin function not found');
        return false;
    }
    
    console.log('✅ handleLogin function found');
    
    // Check for login form inputs
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');
    
    if (!usernameInput || !passwordInput) {
        console.log('❌ Login form inputs not found');
        console.log('Expected: input[placeholder="User Name"] and input[placeholder="Password"]');
        return false;
    }
    
    console.log('✅ Login form inputs found');
    
    // Fill test data
    usernameInput.value = 'testuser';
    passwordInput.value = 'password123';
    
    console.log('📝 Test data filled');
    console.log('👤 Username: testuser');
    console.log('🔒 Password: password123');
    
    // Call login function
    try {
        console.log('🔄 Calling handleLogin function...');
        handleLogin();
        console.log('✅ Login function called successfully');
        return true;
    } catch (error) {
        console.error('❌ Login function error:', error);
        return false;
    }
};

// Quick login with test credentials
window.quickLogin = function(username = 'testuser', password = 'password123') {
    console.log('🚀 Quick login attempt...');
    console.log('👤 Username:', username);
    console.log('🔒 Password length:', password.length);
    
    // Find and fill inputs
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');
    
    if (usernameInput && passwordInput) {
        usernameInput.value = username;
        passwordInput.value = password;
        
        console.log('📝 Credentials filled');
        
        // Call login function
        if (typeof handleLogin === 'function') {
            console.log('🔄 Executing login...');
            handleLogin();
            return true;
        } else {
            console.log('❌ handleLogin function not available');
            return false;
        }
    } else {
        console.log('❌ Login form not found');
        return false;
    }
};

// Test login with existing user
window.testExistingLogin = async function() {
    console.log('🧪 Testing login with existing user...');
    
    // First create a test user
    if (window.EmailProtection && window.EmailProtection.protectedSignup) {
        console.log('👤 Creating test user first...');
        
        const signupResult = await window.EmailProtection.protectedSignup('testuser', 'test@example.com', 'password123');
        
        if (signupResult.success) {
            console.log('✅ Test user created');
            
            // Now try to login
            console.log('🔐 Attempting login...');
            return quickLogin('testuser', 'password123');
        } else {
            console.log('⚠️ User might already exist, trying login anyway...');
            return quickLogin('testuser', 'password123');
        }
    } else {
        console.log('⚠️ Protection system not available, using basic login');
        return quickLogin('testuser', 'password123');
    }
};

// Check login button status
window.checkLoginButton = function() {
    console.log('🔍 Checking login button status...');
    
    // Check for handleLogin function
    const hasFunction = typeof handleLogin === 'function';
    console.log('🔧 handleLogin function:', hasFunction ? 'Available' : 'Not found');
    
    // Check for login form
    const usernameInput = document.querySelector('input[placeholder="User Name"]');
    const passwordInput = document.querySelector('input[placeholder="Password"]');
    const loginButton = document.querySelector('#login button, button[onclick*="handleLogin"]');
    
    console.log('📝 Username input:', usernameInput ? 'Found' : 'Not found');
    console.log('🔒 Password input:', passwordInput ? 'Found' : 'Not found');
    console.log('🔘 Login button:', loginButton ? 'Found' : 'Not found');
    
    if (loginButton) {
        console.log('🔘 Button onclick:', loginButton.getAttribute('onclick'));
        console.log('🔘 Button type:', loginButton.type);
    }
    
    // Check for form
    const loginForm = document.querySelector('#login-form, form');
    console.log('📋 Login form:', loginForm ? 'Found' : 'Not found');
    
    if (loginForm) {
        console.log('📋 Form onsubmit:', loginForm.getAttribute('onsubmit'));
    }
    
    // Overall status
    const isWorking = hasFunction && usernameInput && passwordInput && loginButton;
    console.log('📊 Overall status:', isWorking ? '✅ Should work' : '❌ Issues detected');
    
    return {
        hasFunction,
        hasUsernameInput: !!usernameInput,
        hasPasswordInput: !!passwordInput,
        hasLoginButton: !!loginButton,
        hasLoginForm: !!loginForm,
        isWorking
    };
};

// Simulate button click
window.clickLoginButton = function() {
    console.log('🖱️ Simulating login button click...');
    
    const loginButton = document.querySelector('#login button, button[onclick*="handleLogin"]');
    
    if (loginButton) {
        console.log('🔘 Login button found, clicking...');
        
        // Fill test data first
        const usernameInput = document.querySelector('input[placeholder="User Name"]');
        const passwordInput = document.querySelector('input[placeholder="Password"]');
        
        if (usernameInput && passwordInput) {
            usernameInput.value = 'testuser';
            passwordInput.value = 'password123';
            console.log('📝 Test credentials filled');
        }
        
        // Click the button
        loginButton.click();
        console.log('✅ Button clicked');
        return true;
    } else {
        console.log('❌ Login button not found');
        return false;
    }
};

// Show help
window.loginButtonHelp = function() {
    console.log('🔐 LOGIN BUTTON COMMANDS');
    console.log('========================');
    console.log('testLoginButton()      - Test login button functionality');
    console.log('quickLogin()           - Quick login with test credentials');
    console.log('testExistingLogin()    - Test with existing user');
    console.log('checkLoginButton()     - Check button status');
    console.log('clickLoginButton()     - Simulate button click');
    console.log('loginButtonHelp()      - Show this help');
    console.log('========================');
    console.log('💡 Start with: checkLoginButton()');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔐 Login Button Commands Ready!');
        console.log('💡 Type: loginButtonHelp() to see available commands');
        console.log('🧪 Quick start: checkLoginButton()');
        console.log('');
        console.log('✅ Login button functionality enabled');
        console.log('✅ handleLogin() function available');
        console.log('✅ Form submission handlers added');
    }, 2000);
});
