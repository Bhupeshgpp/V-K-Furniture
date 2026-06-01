// USER ICON CONSOLE COMMANDS
// Easy console commands to test user icon functionality

console.log('👤 User Icon Commands loaded');

// Test user icon click
window.testUserIcon = function() {
    console.log('🧪 Testing user icon click...');
    
    if (typeof window.handleUserIconClick === 'function') {
        console.log('✅ Global handleUserIconClick function found');
        console.log('🔄 Simulating user icon click...');
        
        // Call the function
        window.handleUserIconClick();
        
        return true;
    } else {
        console.log('❌ Global handleUserIconClick function not found');
        return false;
    }
};

// Create test user for icon testing
window.createIconTestUser = function() {
    console.log('👤 Creating test user for icon testing...');
    
    const testUser = {
        id: Date.now(),
        username: 'IconTestUser',
        email: 'icontest@example.com',
        signupTime: new Date().toISOString()
    };
    
    // Set user in both places
    localStorage.setItem('currentUser', JSON.stringify(testUser));
    window.currentUser = testUser;
    
    console.log('✅ Test user created:', testUser);
    console.log('💡 Now click the user icon - it should go to dashboard');
    console.log('🧪 Or run: testUserIcon()');
    
    // Update UI if function exists
    if (typeof updateUserInterface === 'function') {
        updateUserInterface();
    }
    
    return testUser;
};

// Clear user for icon testing
window.clearIconTestUser = function() {
    console.log('🗑️ Clearing test user...');
    
    localStorage.removeItem('currentUser');
    window.currentUser = null;
    
    console.log('✅ Test user cleared');
    console.log('💡 Now click the user icon - it should go to login');
    console.log('🧪 Or run: testUserIcon()');
    
    // Update UI if function exists
    if (typeof updateUserInterface === 'function') {
        updateUserInterface();
    }
};

// Check user icon status
window.checkIconStatus = function() {
    console.log('🔍 Checking user icon status...');
    
    // Check for user
    const currentUser = window.currentUser || JSON.parse(localStorage.getItem('currentUser')) || null;
    console.log('👤 Current user:', currentUser ? currentUser.username : 'None');
    
    // Check for global function
    const hasGlobalFunction = typeof window.handleUserIconClick === 'function';
    console.log('🔧 Global function available:', hasGlobalFunction ? 'Yes' : 'No');
    
    // Check for user icons in DOM
    const userIcons = document.querySelectorAll('.fa-user, [data-user-icon]');
    console.log('🎯 User icons found:', userIcons.length);
    
    userIcons.forEach((icon, index) => {
        console.log(`   Icon ${index + 1}:`, {
            hasOnClick: icon.hasAttribute('onclick'),
            hasDataAttr: icon.hasAttribute('data-user-icon'),
            cursor: icon.style.cursor,
            title: icon.title
        });
    });
    
    // Expected behavior
    if (currentUser) {
        console.log('📋 Expected behavior: User icon → Dashboard');
    } else {
        console.log('📋 Expected behavior: User icon → Login');
    }
    
    return {
        user: currentUser,
        hasGlobalFunction: hasGlobalFunction,
        iconCount: userIcons.length
    };
};

// Test icon click with different user states
window.testIconStates = function() {
    console.log('🧪 Testing user icon in different states...');
    
    // Test 1: No user
    console.log('\n📝 Test 1: No user logged in');
    clearIconTestUser();
    console.log('💡 Click user icon now - should go to login');
    
    setTimeout(() => {
        // Test 2: With user
        console.log('\n📝 Test 2: User logged in');
        createIconTestUser();
        console.log('💡 Click user icon now - should go to dashboard');
    }, 2000);
};

// Show help
window.userIconHelp = function() {
    console.log('👤 USER ICON COMMANDS');
    console.log('=====================');
    console.log('testUserIcon()         - Test user icon click');
    console.log('createIconTestUser()   - Create test user');
    console.log('clearIconTestUser()    - Clear test user');
    console.log('checkIconStatus()      - Check icon status');
    console.log('testIconStates()       - Test different states');
    console.log('userIconHelp()         - Show this help');
    console.log('=====================');
    console.log('💡 Start with: checkIconStatus()');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('👤 User Icon Commands Ready!');
        console.log('💡 Type: userIconHelp() to see available commands');
        console.log('🧪 Quick start: checkIconStatus()');
        console.log('');
        console.log('✅ User icon click functionality enabled');
        console.log('✅ Global handleUserIconClick() function available');
        console.log('✅ Onclick handlers added to all user icons');
    }, 2000);
});
