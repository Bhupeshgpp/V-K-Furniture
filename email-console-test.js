// CONSOLE EMAIL TESTING COMMANDS
// Quick commands to test email delivery from browser console

// Quick test command
window.quickEmailTest = async function(email) {
    if (!email) {
        console.log('❌ Usage: quickEmailTest("your-email@gmail.com")');
        return;
    }
    
    console.log('🚀 Quick Email Test Starting...');
    console.log('📧 Target email:', email);
    
    try {
        // Create test user
        const testUser = {
            username: 'Console Test User',
            email: email,
            id: Date.now(),
            signupTime: new Date().toISOString()
        };
        
        console.log('👤 Test user created:', testUser);
        
        let result = null;
        
        // Try instant email system first
        if (window.InstantEmailSystem && window.InstantEmailSystem.sendInstantEmail) {
            console.log('⚡ Using Instant Email System...');
            result = await window.InstantEmailSystem.sendInstantEmail(testUser);
        }
        // Fallback to other systems
        else if (window.RealEmailSystem && window.RealEmailSystem.sendRealEmail) {
            console.log('🔧 Using Real Email System...');
            result = await window.RealEmailSystem.sendRealEmail(testUser);
        }
        else if (window.DirectEmailSystem && window.DirectEmailSystem.sendDirectWelcomeEmail) {
            console.log('📧 Using Direct Email System...');
            result = await window.DirectEmailSystem.sendDirectWelcomeEmail(testUser);
        }
        else {
            throw new Error('No email system available');
        }
        
        console.log('📊 Email result:', result);
        
        if (result && result.success && result.emailSent) {
            console.log('✅ SUCCESS! Email sent to', email);
            console.log('📬 Check your inbox (and spam folder)');
            return true;
        } else {
            console.log('⚠️ Email sent in demo mode or failed');
            console.log('💡 Message:', result?.message || 'Unknown result');
            return false;
        }
        
    } catch (error) {
        console.error('❌ Quick email test failed:', error);
        return false;
    }
};

// System status check
window.checkEmailStatus = function() {
    console.log('🔍 Email System Status Check:');
    console.log('================================');
    
    // Check EmailJS library
    if (typeof emailjs !== 'undefined') {
        console.log('✅ EmailJS library: LOADED');
    } else {
        console.log('❌ EmailJS library: NOT LOADED');
    }
    
    // Check email systems
    if (window.InstantEmailSystem) {
        console.log('✅ Instant Email System: LOADED');
    } else {
        console.log('❌ Instant Email System: NOT LOADED');
    }
    
    if (window.RealEmailSystem) {
        console.log('✅ Real Email System: LOADED');
    } else {
        console.log('❌ Real Email System: NOT LOADED');
    }
    
    if (window.DirectEmailSystem) {
        console.log('✅ Direct Email System: LOADED');
    } else {
        console.log('❌ Direct Email System: NOT LOADED');
    }
    
    if (window.EmailService) {
        console.log('✅ Email Service: LOADED');
    } else {
        console.log('❌ Email Service: NOT LOADED');
    }
    
    console.log('================================');
    console.log('💡 To test email: quickEmailTest("your-email@gmail.com")');
};

// Force email send (bypasses all checks)
window.forceEmailSend = async function(email) {
    if (!email) {
        console.log('❌ Usage: forceEmailSend("your-email@gmail.com")');
        return;
    }
    
    console.log('🚨 FORCE EMAIL SEND - Bypassing all checks...');
    
    try {
        // Initialize EmailJS directly
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not available');
        }
        
        emailjs.init('e4xxCrdSD3xJ1ZTPA');
        console.log('⚡ EmailJS force initialized');

        // Send email directly
        const params = {
            to_name: 'Force Test User',
            to_email: email,
            from_name: 'VK Furniture Force Test',
            message: `This is a FORCE EMAIL TEST from VK Furniture.

If you receive this email, the email system is working!

Test Details:
- Time: ${new Date().toLocaleString()}
- Method: Force Send
- System: VK Furniture Email System

This confirms that emails are being delivered successfully.`,
            reply_to: email,
            subject: 'VK Furniture Force Email Test - SUCCESS!'
        };

        console.log('📧 Sending force email with params:', params);

        const response = await emailjs.send('service_2ta486j', 'template_welcome', params);
        
        console.log('✅ FORCE EMAIL SUCCESS!', response);
        console.log('📬 Check your inbox for the email!');
        
        return true;
        
    } catch (error) {
        console.error('❌ FORCE EMAIL FAILED:', error);
        return false;
    }
};

// Show available commands
window.showEmailCommands = function() {
    console.log('📧 Available Email Commands:');
    console.log('============================');
    console.log('quickEmailTest("your-email@gmail.com")    - Quick email test');
    console.log('checkEmailStatus()                        - Check system status');
    console.log('forceEmailSend("your-email@gmail.com")    - Force send email');
    console.log('showEmailCommands()                       - Show this help');
    console.log('============================');
    console.log('💡 Start with: quickEmailTest("your-email@gmail.com")');
};

// Auto-show commands on load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('📧 Email Console Commands Loaded!');
        console.log('💡 Type: showEmailCommands() to see available commands');
        console.log('🚀 Quick start: quickEmailTest("your-email@gmail.com")');
    }, 3000);
});
