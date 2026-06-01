// QUICK EMAIL TEST COMMANDS
// Simple console commands to test email functionality

// Quick test command
window.quickTest = async function(email) {
    if (!email) {
        console.log('❌ Usage: quickTest("your-email@gmail.com")');
        return;
    }
    
    console.log('🚀 Quick Email Test Starting...');
    console.log('📧 Target email:', email);
    
    try {
        const testUser = {
            username: 'Quick Test User',
            email: email,
            id: Date.now()
        };
        
        console.log('👤 Test user:', testUser);
        
        let result = null;
        
        // Try fixed email system
        if (window.FixedEmailSystem && window.FixedEmailSystem.sendFixedEmail) {
            console.log('📧 Using FixedEmailSystem...');
            result = await window.FixedEmailSystem.sendFixedEmail(testUser);
        }
        else if (window.sendFixedEmail) {
            console.log('📧 Using sendFixedEmail...');
            result = await window.sendFixedEmail(testUser);
        }
        else {
            console.log('❌ No fixed email system available');
            return false;
        }
        
        console.log('📊 Result:', result);
        
        if (result && result.success && result.emailSent) {
            console.log('✅ SUCCESS! Email sent to', email);
            console.log('📬 Check your inbox (and spam folder)');
            return true;
        } else {
            console.log('❌ Email test failed:', result ? result.message : 'Unknown error');
            return false;
        }
        
    } catch (error) {
        console.error('❌ Quick test failed:', error);
        return false;
    }
};

// Status check
window.emailStatus = function() {
    console.log('📊 EMAIL SYSTEM STATUS');
    console.log('======================');
    
    // Check EmailJS
    if (typeof emailjs !== 'undefined') {
        console.log('✅ EmailJS library: LOADED');
    } else {
        console.log('❌ EmailJS library: NOT LOADED');
    }
    
    // Check fixed email system
    if (window.FixedEmailSystem) {
        console.log('✅ Fixed Email System: AVAILABLE');
        console.log('📧 Service ID:', window.FixedEmailSystem.config?.serviceId || 'Not configured');
        console.log('🔑 Public Key:', window.FixedEmailSystem.config?.publicKey || 'Not configured');
        console.log('📝 Template ID:', window.FixedEmailSystem.config?.templateId || 'Not configured');
    } else {
        console.log('❌ Fixed Email System: NOT AVAILABLE');
    }
    
    // Check other systems
    if (window.sendFixedEmail) {
        console.log('✅ sendFixedEmail function: AVAILABLE');
    } else {
        console.log('❌ sendFixedEmail function: NOT AVAILABLE');
    }
    
    console.log('======================');
    console.log('💡 Test with: quickTest("your-email@gmail.com")');
};

// Show help
window.emailHelp = function() {
    console.log('📧 EMAIL SYSTEM COMMANDS');
    console.log('========================');
    console.log('quickTest("email@gmail.com")  - Send test email');
    console.log('emailStatus()                 - Check system status');
    console.log('emailHelp()                   - Show this help');
    console.log('========================');
    console.log('💡 Start with: quickTest("your-email@gmail.com")');
};

// Auto-show help on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🚀 Quick Email Test Commands Loaded!');
        console.log('💡 Type: emailHelp() to see available commands');
        console.log('🧪 Quick start: quickTest("your-email@gmail.com")');
    }, 2000);
});
