// QUICK EMAIL COMMANDS FOR TESTING
// Simple console commands to test the final working email system

console.log('🚀 Quick Email Commands loaded');

// Quick test with your fixed template
window.quickEmailTest = async function(email) {
    if (!email) {
        console.log('❌ Usage: quickEmailTest("your-email@gmail.com")');
        return;
    }
    
    console.log('🧪 Quick Email Test Starting...');
    console.log('📧 Testing with your fixed template and credentials');
    console.log('📧 Target email:', email);
    
    try {
        const testUser = {
            username: 'Quick Test User',
            email: email,
            id: Date.now()
        };
        
        let result = null;
        
        // Try final working email system
        if (window.FinalWorkingEmailSystem && window.FinalWorkingEmailSystem.sendFinalWorkingEmail) {
            console.log('📧 Using FinalWorkingEmailSystem...');
            result = await window.FinalWorkingEmailSystem.sendFinalWorkingEmail(testUser);
        }
        else if (window.sendFinalWorkingEmail) {
            console.log('📧 Using sendFinalWorkingEmail...');
            result = await window.sendFinalWorkingEmail(testUser);
        }
        else {
            console.log('❌ Final working email system not available');
            return false;
        }
        
        console.log('📊 Result:', result);
        
        if (result && result.success && result.emailSent) {
            console.log('✅ SUCCESS! Email sent to', email);
            console.log('📬 Check your inbox (and spam folder)');
            console.log('🎉 Your EmailJS template is working perfectly!');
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

// Check final email system status
window.finalEmailStatus = function() {
    console.log('📊 FINAL EMAIL SYSTEM STATUS');
    console.log('=============================');
    
    // Check EmailJS
    if (typeof emailjs !== 'undefined') {
        console.log('✅ EmailJS library: LOADED');
    } else {
        console.log('❌ EmailJS library: NOT LOADED');
    }
    
    // Check final working email system
    if (window.FinalWorkingEmailSystem) {
        console.log('✅ Final Working Email System: AVAILABLE');
        console.log('📧 Service ID: service_2ta486j');
        console.log('🔑 Public Key: e4xxCrdSD3xJ1ZTPA');
        console.log('📝 Template ID: template_welcome');
    } else {
        console.log('❌ Final Working Email System: NOT AVAILABLE');
    }
    
    // Check functions
    if (window.sendFinalWorkingEmail) {
        console.log('✅ sendFinalWorkingEmail function: AVAILABLE');
    } else {
        console.log('❌ sendFinalWorkingEmail function: NOT AVAILABLE');
    }
    
    console.log('=============================');
    console.log('💡 Test with: quickEmailTest("your-email@gmail.com")');
};

// Show help
window.emailCommands = function() {
    console.log('📧 FINAL EMAIL SYSTEM COMMANDS');
    console.log('===============================');
    console.log('quickEmailTest("email@gmail.com") - Send test email');
    console.log('finalEmailStatus()             - Check system status');
    console.log('emailCommands()                - Show this help');
    console.log('===============================');
    console.log('💡 Start with: quickEmailTest("your-email@gmail.com")');
};

// Auto-show commands on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🚀 Final Email System Ready!');
        console.log('💡 Type: emailCommands() to see available commands');
        console.log('🧪 Quick start: quickEmailTest("your-email@gmail.com")');
        console.log('');
        console.log('✅ Your EmailJS template has been fixed');
        console.log('✅ Credentials configured: service_2ta486j, e4xxCrdSD3xJ1ZTPA, template_welcome');
        console.log('✅ Ready to send real emails!');
    }, 2000);
});
