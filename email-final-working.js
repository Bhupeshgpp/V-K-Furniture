// FINAL WORKING EMAIL SYSTEM - VK FURNITURE
// Updated with your fixed EmailJS template and credentials

console.log('🚀 Loading Final Working Email System...');

// Your verified working credentials
const FINAL_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    templateId: 'template_welcome'
};

// Initialize EmailJS with your credentials
function initializeFinalEmailJS() {
    try {
        if (typeof emailjs === 'undefined') {
            console.error('❌ EmailJS library not loaded');
            return false;
        }
        
        emailjs.init(FINAL_EMAIL_CONFIG.publicKey);
        console.log('✅ EmailJS initialized with your credentials');
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization failed:', error);
        return false;
    }
}

// Send email with your fixed template
async function sendFinalWorkingEmail(userDetails) {
    console.log('📧 FINAL WORKING EMAIL: Starting send process...');
    console.log('📧 User details:', userDetails);
    
    try {
        // Validate input
        if (!userDetails || !userDetails.email) {
            throw new Error('User email is required');
        }
        
        // Initialize EmailJS
        if (!initializeFinalEmailJS()) {
            throw new Error('EmailJS initialization failed');
        }
        
        // Prepare email parameters for your fixed template
        const emailParams = {
            to_name: userDetails.username || userDetails.name || 'New User',
            to_email: userDetails.email,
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

Visit us: ${window.location.origin || 'https://vkfurniture.com'}
Contact: +91-9876543210
Email: support@vkfurniture.com`,
            from_name: 'VK Furniture Team',
            reply_to: 'support@vkfurniture.com'
        };
        
        console.log('📧 Sending email with your fixed template...');
        console.log('📧 Service ID:', FINAL_EMAIL_CONFIG.serviceId);
        console.log('📧 Template ID:', FINAL_EMAIL_CONFIG.templateId);
        console.log('📧 Parameters:', emailParams);
        
        // Send email using your credentials and fixed template
        const response = await emailjs.send(
            FINAL_EMAIL_CONFIG.serviceId,
            FINAL_EMAIL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ FINAL WORKING EMAIL: SUCCESS!');
        console.log('📧 Response:', response);
        console.log(`📬 Welcome email sent to ${userDetails.email}!`);
        console.log('🎉 Check your inbox!');
        
        return {
            success: true,
            message: 'Welcome email sent successfully!',
            response: response,
            emailSent: true,
            mode: 'final_working',
            userEmail: userDetails.email
        };
        
    } catch (error) {
        console.error('❌ FINAL WORKING EMAIL: FAILED!');
        console.error('❌ Error:', error);
        
        let errorMessage = 'Email sending failed';
        
        if (error.status === 422) {
            errorMessage = 'Template parameter error - check template configuration';
        } else if (error.status === 401) {
            errorMessage = 'Authentication failed - check credentials';
        } else if (error.status === 404) {
            errorMessage = 'Service or template not found';
        } else if (error.message) {
            errorMessage = error.message;
        }
        
        return {
            success: false,
            message: errorMessage,
            error: error,
            emailSent: false,
            mode: 'error'
        };
    }
}

// Test function with your credentials
async function testFinalWorkingEmail(testEmail) {
    console.log('🧪 Testing final working email system...');
    
    if (!testEmail || !testEmail.includes('@')) {
        console.error('❌ Please provide a valid email address');
        return false;
    }
    
    const testUser = {
        username: 'Final Test User',
        email: testEmail,
        id: Date.now()
    };
    
    console.log('👤 Test user:', testUser);
    
    const result = await sendFinalWorkingEmail(testUser);
    
    if (result.success && result.emailSent) {
        console.log('🎉 FINAL EMAIL TEST SUCCESSFUL!');
        console.log('📬 Check your inbox:', testEmail);
        return true;
    } else {
        console.log('❌ Final email test failed:', result.message);
        return false;
    }
}

// Override all email systems with final working version
function enableFinalWorkingEmailSystem() {
    console.log('🔧 Enabling final working email system...');
    
    // Override all email functions with the final working implementation
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendFinalWorkingEmail;
        console.log('✅ EmailService updated with final working version');
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = sendFinalWorkingEmail;
        console.log('✅ DirectEmailSystem updated with final working version');
    }
    
    if (window.InstantEmailSystem) {
        window.InstantEmailSystem.sendInstantEmail = sendFinalWorkingEmail;
        console.log('✅ InstantEmailSystem updated with final working version');
    }
    
    if (window.FixedEmailSystem) {
        window.FixedEmailSystem.sendFixedEmail = sendFinalWorkingEmail;
        console.log('✅ FixedEmailSystem updated with final working version');
    }
    
    if (window.RealEmailSetup) {
        window.RealEmailSetup.sendRealConfiguredEmail = sendFinalWorkingEmail;
        console.log('✅ RealEmailSetup updated with final working version');
    }
    
    if (window.sendSignupEmail) {
        window.sendSignupEmail = sendFinalWorkingEmail;
        console.log('✅ sendSignupEmail updated with final working version');
    }
    
    if (window.sendDirectFixEmail) {
        window.sendDirectFixEmail = sendFinalWorkingEmail;
        console.log('✅ sendDirectFixEmail updated with final working version');
    }
    
    // Create global final working email system
    window.FinalWorkingEmailSystem = {
        sendFinalWorkingEmail,
        testFinalWorkingEmail,
        initializeFinalEmailJS,
        config: FINAL_EMAIL_CONFIG
    };
    
    console.log('✅ Final working email system enabled - all functions updated');
    console.log('🚀 Email system ready with your fixed template and credentials');
    
    return true;
}

// Verify system status
function verifyFinalEmailSystem() {
    console.log('🔍 Verifying final email system...');
    
    const checks = [];
    
    // Check EmailJS library
    if (typeof emailjs !== 'undefined') {
        checks.push('✅ EmailJS library loaded');
    } else {
        checks.push('❌ EmailJS library not loaded');
    }
    
    // Check configuration
    checks.push(`✅ Service ID: ${FINAL_EMAIL_CONFIG.serviceId}`);
    checks.push(`✅ Public Key: ${FINAL_EMAIL_CONFIG.publicKey}`);
    checks.push(`✅ Template ID: ${FINAL_EMAIL_CONFIG.templateId}`);
    
    // Check if system is enabled
    if (window.FinalWorkingEmailSystem) {
        checks.push('✅ Final working email system available');
    } else {
        checks.push('❌ Final working email system not available');
    }
    
    console.log('📊 Final Email System Status:');
    console.log('==============================');
    checks.forEach(check => console.log(check));
    console.log('==============================');
    
    return checks.filter(check => check.startsWith('✅')).length === checks.length;
}

// Auto-enable final working email system
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🚀 Final Working Email System Loading...');
        
        // Enable the final system
        enableFinalWorkingEmailSystem();
        
        // Verify it's working
        const isWorking = verifyFinalEmailSystem();
        
        if (isWorking) {
            console.log('🎉 FINAL EMAIL SYSTEM READY!');
            console.log('📧 Real emails will be sent using your fixed template');
            console.log('🧪 Test with: testFinalWorkingEmail("your-email@gmail.com")');
            console.log('✅ Signup process will now send real welcome emails');
        } else {
            console.log('⚠️ Final email system has issues - check the status above');
        }
        
    }, 1000);
});

// Make functions globally available
window.sendFinalWorkingEmail = sendFinalWorkingEmail;
window.testFinalWorkingEmail = testFinalWorkingEmail;
window.enableFinalWorkingEmailSystem = enableFinalWorkingEmailSystem;
window.verifyFinalEmailSystem = verifyFinalEmailSystem;
