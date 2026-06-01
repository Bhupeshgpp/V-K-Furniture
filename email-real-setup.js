// REAL EMAILJS SETUP - STEP BY STEP SOLUTION
// This will guide you through setting up real email delivery

// Step 1: Create EmailJS Account and get real credentials
function setupRealEmailJS() {
    console.log('📧 REAL EMAILJS SETUP GUIDE');
    console.log('==========================');
    console.log('');
    console.log('🚀 Follow these steps to get real email delivery:');
    console.log('');
    console.log('1. Go to: https://www.emailjs.com/');
    console.log('2. Click "Sign Up" and create a free account');
    console.log('3. Verify your email address');
    console.log('4. Login to your EmailJS dashboard');
    console.log('');
    console.log('📧 ADD EMAIL SERVICE:');
    console.log('5. Click "Email Services" in sidebar');
    console.log('6. Click "Add New Service"');
    console.log('7. Choose "Gmail" (recommended)');
    console.log('8. Connect your Gmail account');
    console.log('9. Copy your SERVICE ID (looks like: service_abc123)');
    console.log('');
    console.log('📝 CREATE EMAIL TEMPLATE:');
    console.log('10. Click "Email Templates" in sidebar');
    console.log('11. Click "Create New Template"');
    console.log('12. Use this template:');
    console.log('');
    console.log('Subject: Welcome to VK Furniture, {{to_name}}!');
    console.log('');
    console.log('Content:');
    console.log('Dear {{to_name}},');
    console.log('');
    console.log('{{message}}');
    console.log('');
    console.log('Best regards,');
    console.log('{{from_name}}');
    console.log('');
    console.log('13. Save template and copy TEMPLATE ID');
    console.log('');
    console.log('🔑 GET PUBLIC KEY:');
    console.log('14. Click "Account" in sidebar');
    console.log('15. Copy your PUBLIC KEY');
    console.log('');
    console.log('⚙️ UPDATE CONFIGURATION:');
    console.log('16. Run: updateEmailConfig("your_service_id", "your_public_key", "your_template_id")');
    console.log('');
    console.log('🧪 TEST:');
    console.log('17. Run: testRealEmail("your-email@gmail.com")');
    console.log('');
}

// Real EmailJS configuration (updated with your credentials)
let REAL_CONFIG = {
    serviceId: "service_2ta486j",
    publicKey: "e4xxCrdSD3xJ1ZTPA",
    templateId: "template_welcome",
    isConfigured: true
};

// Update configuration with real credentials
function updateEmailConfig(serviceId, publicKey, templateId) {
    console.log('⚙️ Updating EmailJS configuration...');
    
    if (!serviceId || !publicKey || !templateId) {
        console.error('❌ All parameters required: updateEmailConfig("service_id", "public_key", "template_id")');
        return false;
    }
    
    REAL_CONFIG = {
        serviceId: serviceId,
        publicKey: publicKey,
        templateId: templateId,
        isConfigured: true
    };
    
    console.log('✅ Configuration updated:');
    console.log('- Service ID:', serviceId);
    console.log('- Public Key:', publicKey);
    console.log('- Template ID:', templateId);
    console.log('');
    console.log('🧪 Now test with: testRealEmail("your-email@gmail.com")');
    
    return true;
}

// Send real email with configured credentials
async function sendRealConfiguredEmail(userDetails) {
    console.log('📧 Sending real configured email...');
    
    try {
        // Check if configured
        if (!REAL_CONFIG.isConfigured) {
            throw new Error('EmailJS not configured. Run setupRealEmailJS() for instructions.');
        }
        
        // Validate user details
        if (!userDetails || !userDetails.email) {
            throw new Error('User email is required');
        }
        
        // Check EmailJS library
        if (typeof emailjs === 'undefined') {
            throw new Error('EmailJS library not loaded');
        }
        
        // Initialize EmailJS
        emailjs.init(REAL_CONFIG.publicKey);
        console.log('✅ EmailJS initialized with real credentials');
        
        // Prepare email parameters
        const emailParams = {
            to_name: userDetails.username || userDetails.name || 'New User',
            to_email: userDetails.email,
            from_name: 'VK Furniture Team',
            message: `Dear ${userDetails.username || 'New User'},

Welcome to VK Furniture! 🎉

Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.

What you can expect:
✅ Premium quality furniture
✅ Competitive prices with regular discounts
✅ Fast delivery across Tamil Nadu
✅ Excellent customer service
✅ Easy returns and exchanges

Your account details:
Username: ${userDetails.username || 'New User'}
Email: ${userDetails.email}
Signup Date: ${new Date().toLocaleDateString()}

Start exploring our collection of beds, chairs, sofas, tables, and more!

Best regards,
The VK Furniture Team

Visit us: ${window.location.origin}
Contact: +91-9876543210
Email: support@vkfurniture.com`,
            reply_to: userDetails.email,
            subject: `Welcome to VK Furniture, ${userDetails.username || 'New User'}!`
        };
        
        console.log('📧 Sending email with real credentials...');
        
        // Send email
        const response = await emailjs.send(
            REAL_CONFIG.serviceId,
            REAL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ REAL EMAIL SENT SUCCESSFULLY!', response);
        
        // Success logged to console
        console.log(`✅ Real email sent to ${userDetails.email}! Check your inbox.`);
        
        return {
            success: true,
            message: 'Real email sent successfully!',
            response: response,
            emailSent: true,
            mode: 'real'
        };
        
    } catch (error) {
        console.error('❌ Real email failed:', error);
        
        // Error logged to console
        console.error(`❌ Real email failed: ${error.message}`);
        
        return {
            success: false,
            message: error.message,
            error: error,
            emailSent: false,
            mode: 'error'
        };
    }
}

// Test real email system
async function testRealEmail(testEmail) {
    console.log('🧪 Testing real email system...');
    
    if (!testEmail || !testEmail.includes('@')) {
        console.error('❌ Usage: testRealEmail("your-email@gmail.com")');
        return false;
    }
    
    const testUser = {
        username: 'Real Test User',
        email: testEmail,
        id: Date.now()
    };
    
    const result = await sendRealConfiguredEmail(testUser);
    
    if (result.success && result.emailSent) {
        console.log('🎉 REAL EMAIL TEST SUCCESSFUL!');
        console.log('📬 Check your email inbox!');
        return true;
    } else {
        console.log('❌ Real email test failed:', result.message);
        return false;
    }
}

// Show notification
function showRealEmailNotification(message, type) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 20px 30px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        border-radius: 10px;
        z-index: 10002;
        font-weight: bold;
        font-size: 16px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        max-width: 90%;
        text-align: center;
    `;
    notification.innerHTML = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 8000);
}

// Check configuration status
function checkRealEmailConfig() {
    console.log('🔍 Real Email Configuration Status:');
    console.log('==================================');
    
    if (REAL_CONFIG.isConfigured) {
        console.log('✅ EmailJS configured with real credentials');
        console.log('- Service ID:', REAL_CONFIG.serviceId);
        console.log('- Public Key:', REAL_CONFIG.publicKey);
        console.log('- Template ID:', REAL_CONFIG.templateId);
        console.log('');
        console.log('🧪 Test with: testRealEmail("your-email@gmail.com")');
    } else {
        console.log('❌ EmailJS not configured');
        console.log('');
        console.log('🚀 Run setupRealEmailJS() for setup instructions');
    }
    
    console.log('==================================');
}

// Override existing email functions when configured
function enableRealEmailSystem() {
    if (!REAL_CONFIG.isConfigured) {
        console.log('⚠️ Real email system not configured yet');
        return false;
    }
    
    console.log('🔧 Enabling real email system...');
    
    // Override all email functions
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendRealConfiguredEmail;
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = sendRealConfiguredEmail;
    }
    
    if (window.InstantEmailSystem) {
        window.InstantEmailSystem.sendInstantEmail = sendRealConfiguredEmail;
    }
    
    if (window.RealEmailSystem) {
        window.RealEmailSystem.sendRealEmail = sendRealConfiguredEmail;
    }
    
    console.log('✅ Real email system enabled - all functions overridden');
    
    console.log('🚀 Real email system activated! Emails will now be sent to actual inboxes.');
    
    return true;
}

// Make functions globally available
window.setupRealEmailJS = setupRealEmailJS;
window.updateEmailConfig = updateEmailConfig;
window.testRealEmail = testRealEmail;
window.checkRealEmailConfig = checkRealEmailConfig;
window.enableRealEmailSystem = enableRealEmailSystem;

// Create global real email system
window.RealEmailSetup = {
    setupRealEmailJS,
    updateEmailConfig,
    testRealEmail,
    checkRealEmailConfig,
    enableRealEmailSystem,
    sendRealConfiguredEmail
};

// Auto-enable real email system since credentials are configured
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('📧 Real Email Setup Loaded!');

        if (REAL_CONFIG.isConfigured) {
            console.log('✅ EmailJS credentials already configured!');
            console.log('- Service ID:', REAL_CONFIG.serviceId);
            console.log('- Public Key:', REAL_CONFIG.publicKey);
            console.log('- Template ID:', REAL_CONFIG.templateId);
            console.log('');
            console.log('🚀 Enabling real email system...');
            enableRealEmailSystem();
            console.log('');
            console.log('🧪 Test with: testRealEmail("your-email@gmail.com")');
        } else {
            console.log('🚀 To get real email delivery working:');
            console.log('1. Run: setupRealEmailJS()');
            console.log('2. Follow the setup instructions');
            console.log('3. Update config with your credentials');
            console.log('4. Test with your email address');
            console.log('');
            console.log('💡 Quick start: setupRealEmailJS()');
        }
    }, 2000);
});
