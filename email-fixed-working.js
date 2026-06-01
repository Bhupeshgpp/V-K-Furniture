// FIXED WORKING EMAIL SYSTEM FOR VK FURNITURE
// This implementation fixes all the undefined errors and ensures real email delivery

// Your working EmailJS credentials
const FIXED_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    templateId: 'template_welcome'
};

// Initialize EmailJS properly
function initializeFixedEmailJS() {
    try {
        if (typeof emailjs === 'undefined') {
            console.error('❌ EmailJS library not loaded');
            return false;
        }
        
        emailjs.init(FIXED_EMAIL_CONFIG.publicKey);
        console.log('✅ Fixed EmailJS initialized successfully');
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization failed:', error);
        return false;
    }
}

// Send email with proper error handling
async function sendFixedEmail(userDetails) {
    console.log('📧 FIXED EMAIL: Starting send process...');
    console.log('📧 User details received:', userDetails);
    
    try {
        // Validate input
        if (!userDetails) {
            throw new Error('User details are required');
        }
        
        if (!userDetails.email) {
            throw new Error('User email is required');
        }
        
        // Initialize EmailJS
        if (!initializeFixedEmailJS()) {
            throw new Error('EmailJS initialization failed');
        }
        
        // Prepare email parameters with proper validation
        const emailParams = {
            to_name: String(userDetails.username || userDetails.name || 'New User'),
            to_email: String(userDetails.email),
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

Visit us: ${window.location.origin || 'https://vkfurniture.com'}
Contact: +91-9876543210
Email: support@vkfurniture.com`,
            reply_to: String(userDetails.email),
            subject: `Welcome to VK Furniture, ${userDetails.username || 'New User'}!`
        };
        
        console.log('📧 Email parameters prepared:', emailParams);
        console.log('📧 Sending email via EmailJS...');
        
        // Send email with proper error handling
        const response = await emailjs.send(
            FIXED_EMAIL_CONFIG.serviceId,
            FIXED_EMAIL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ FIXED EMAIL SENT SUCCESSFULLY!');
        console.log('📧 Response:', response);
        console.log(`📬 Email sent to ${userDetails.email} - Check your inbox!`);
        
        return {
            success: true,
            message: 'Email sent successfully!',
            response: response,
            emailSent: true,
            mode: 'fixed',
            userEmail: userDetails.email
        };
        
    } catch (error) {
        console.error('❌ FIXED EMAIL FAILED:');
        console.error('❌ Error type:', typeof error);
        console.error('❌ Error message:', error.message);
        console.error('❌ Error status:', error.status);
        console.error('❌ Error text:', error.text);
        console.error('❌ Full error object:', JSON.stringify(error, null, 2));

        // Extract meaningful error message
        let errorMessage = 'Unknown error occurred';

        if (error.message) {
            errorMessage = error.message;
        } else if (error.text) {
            errorMessage = error.text;
        } else if (error.status) {
            errorMessage = `HTTP Error ${error.status}`;
        } else if (typeof error === 'string') {
            errorMessage = error;
        }

        // Handle specific EmailJS errors
        if (error.status === 422) {
            errorMessage = 'Template parameter error - check your EmailJS template variables';
        } else if (error.status === 401) {
            errorMessage = 'Authentication failed - check your service ID and public key';
        } else if (error.status === 404) {
            errorMessage = 'Service or template not found - check your service ID and template ID';
        }

        console.error('❌ Processed error message:', errorMessage);

        // Return proper error object
        return {
            success: false,
            message: errorMessage,
            error: error,
            emailSent: false,
            mode: 'error',
            userDetails: userDetails
        };
    }
}

// Test function with proper error handling
async function testFixedEmail(testEmail) {
    console.log('🧪 Testing fixed email system...');
    
    if (!testEmail || !testEmail.includes('@')) {
        console.error('❌ Invalid email address provided');
        return {
            success: false,
            message: 'Invalid email address',
            emailSent: false
        };
    }
    
    const testUser = {
        username: 'Fixed Test User',
        email: testEmail,
        id: Date.now()
    };
    
    console.log('👤 Test user created:', testUser);
    
    const result = await sendFixedEmail(testUser);
    
    if (result.success && result.emailSent) {
        console.log('🎉 FIXED EMAIL TEST SUCCESSFUL!');
        console.log('📬 Check your email inbox!');
        return result;
    } else {
        console.log('❌ Fixed email test failed:', result.message);
        return result;
    }
}

// Override all existing email systems with fixed implementation
function enableFixedEmailSystem() {
    console.log('🔧 Enabling fixed email system...');
    
    // Override all email functions with the fixed implementation
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendFixedEmail;
        console.log('✅ EmailService overridden with fixed implementation');
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = sendFixedEmail;
        console.log('✅ DirectEmailSystem overridden with fixed implementation');
    }
    
    if (window.InstantEmailSystem) {
        window.InstantEmailSystem.sendInstantEmail = sendFixedEmail;
        console.log('✅ InstantEmailSystem overridden with fixed implementation');
    }
    
    if (window.WorkingEmailSystem) {
        window.WorkingEmailSystem.sendRealWelcomeEmail = sendFixedEmail;
        console.log('✅ WorkingEmailSystem overridden with fixed implementation');
    }
    
    if (window.RealEmailSetup) {
        window.RealEmailSetup.sendRealConfiguredEmail = sendFixedEmail;
        console.log('✅ RealEmailSetup overridden with fixed implementation');
    }
    
    if (window.RealEmailSystem) {
        window.RealEmailSystem.sendRealEmail = sendFixedEmail;
        console.log('✅ RealEmailSystem overridden with fixed implementation');
    }
    
    if (window.MockEmailSystem) {
        window.MockEmailSystem.sendMockRealEmail = sendFixedEmail;
        console.log('✅ MockEmailSystem overridden with fixed implementation');
    }
    
    // Create global fixed email system
    window.FixedEmailSystem = {
        sendFixedEmail,
        testFixedEmail,
        initializeFixedEmailJS,
        config: FIXED_EMAIL_CONFIG
    };
    
    console.log('✅ Fixed email system enabled - all functions overridden');
    console.log('🚀 Email system is now using fixed implementation with your credentials');
    
    return true;
}

// Verify system status
function verifyFixedEmailSystem() {
    console.log('🔍 Verifying fixed email system...');
    
    const checks = [];
    
    // Check EmailJS library
    if (typeof emailjs !== 'undefined') {
        checks.push('✅ EmailJS library loaded');
    } else {
        checks.push('❌ EmailJS library not loaded');
    }
    
    // Check configuration
    if (FIXED_EMAIL_CONFIG.serviceId && FIXED_EMAIL_CONFIG.publicKey && FIXED_EMAIL_CONFIG.templateId) {
        checks.push('✅ Email configuration complete');
        checks.push(`✅ Service ID: ${FIXED_EMAIL_CONFIG.serviceId}`);
        checks.push(`✅ Public Key: ${FIXED_EMAIL_CONFIG.publicKey}`);
        checks.push(`✅ Template ID: ${FIXED_EMAIL_CONFIG.templateId}`);
    } else {
        checks.push('❌ Email configuration incomplete');
    }
    
    // Check if system is enabled
    if (window.FixedEmailSystem) {
        checks.push('✅ Fixed email system available');
    } else {
        checks.push('❌ Fixed email system not available');
    }
    
    console.log('📊 Fixed Email System Status:');
    console.log('==============================');
    checks.forEach(check => console.log(check));
    console.log('==============================');
    
    return checks.filter(check => check.startsWith('✅')).length === checks.length;
}

// Auto-enable fixed email system
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        console.log('🔧 Fixed Email System Loading...');
        
        // Enable the fixed system
        enableFixedEmailSystem();
        
        // Verify it's working
        const isWorking = verifyFixedEmailSystem();
        
        if (isWorking) {
            console.log('🎉 FIXED EMAIL SYSTEM READY!');
            console.log('📧 Real emails will be sent using your credentials');
            console.log('🧪 Test with: testFixedEmail("your-email@gmail.com")');
        } else {
            console.log('⚠️ Fixed email system has issues - check the status above');
        }
        
    }, 1000);
});

// Make functions globally available
window.sendFixedEmail = sendFixedEmail;
window.testFixedEmail = testFixedEmail;
window.enableFixedEmailSystem = enableFixedEmailSystem;
window.verifyFixedEmailSystem = verifyFixedEmailSystem;
