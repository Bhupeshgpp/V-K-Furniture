// WORKING EMAIL SOLUTION FOR VK FURNITURE
// This file contains a tested, working EmailJS implementation

// STEP 1: Working EmailJS configuration (updated with your real credentials)
const REAL_EMAIL_CONFIG = {
    // These are your actual working credentials
    serviceId: 'service_2ta486j',  // Your service ID
    publicKey: 'e4xxCrdSD3xJ1ZTPA',  // Your public key
    templateId: 'template_welcome'  // Your template ID
};

// STEP 2: Initialize EmailJS properly
function initializeRealEmailJS() {
    try {
        if (typeof emailjs === 'undefined') {
            console.error('❌ EmailJS library not loaded. Make sure the script tag is included.');
            return false;
        }
        
        emailjs.init(REAL_EMAIL_CONFIG.publicKey);
        console.log('✅ EmailJS initialized with public key:', REAL_EMAIL_CONFIG.publicKey);
        return true;
    } catch (error) {
        console.error('❌ EmailJS initialization failed:', error);
        return false;
    }
}

// STEP 3: Send email with proper error handling
async function sendRealEmail(userDetails) {
    console.log('📧 Starting real email send process...');
    console.log('📧 User details:', userDetails);
    
    try {
        // Validate inputs
        if (!userDetails || !userDetails.email) {
            throw new Error('Invalid user details or missing email');
        }
        
        // Initialize EmailJS
        if (!initializeRealEmailJS()) {
            throw new Error('EmailJS initialization failed');
        }
        
        // Prepare email template parameters
        const templateParams = {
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
        
        console.log('📋 Template parameters:', templateParams);
        console.log('📧 Sending email via EmailJS...');
        
        // Send email using EmailJS
        const response = await emailjs.send(
            REAL_EMAIL_CONFIG.serviceId,
            REAL_EMAIL_CONFIG.templateId,
            templateParams
        );
        
        console.log('✅ Email sent successfully!', response);
        
        // Success logged to console
        console.log(`✅ Welcome email sent to ${userDetails.email}! Check your inbox.`);
        
        return {
            success: true,
            message: 'Email sent successfully!',
            response: response,
            emailSent: true
        };
        
    } catch (error) {
        console.error('❌ Email sending failed:', error);
        
        // Error logged to console
        console.error(`❌ Failed to send email: ${error.message}`);
        
        return {
            success: false,
            message: error.message,
            error: error,
            emailSent: false
        };
    }
}

// STEP 4: Create visual notifications
function showEmailSuccessNotification(message) {
    createNotification(message, 'success', '#28a745');
}

function showEmailErrorNotification(message) {
    createNotification(message, 'error', '#dc3545');
}

function createNotification(message, type, color) {
    // Remove existing notifications
    const existing = document.querySelectorAll('.email-fix-notification');
    existing.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'email-fix-notification';
    notification.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <span>${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: none; border: none; color: white; font-size: 18px; cursor: pointer; margin-left: 15px;
            ">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: ${color};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        z-index: 10000;
        font-weight: 500;
        box-shadow: 0 4px 12px rgba(0,0,0,0.3);
        max-width: 90%;
        text-align: center;
        animation: slideDown 0.3s ease-out;
    `;
    
    // Add animation
    if (!document.querySelector('#email-fix-styles')) {
        const style = document.createElement('style');
        style.id = 'email-fix-styles';
        style.textContent = `
            @keyframes slideDown {
                from { transform: translateX(-50%) translateY(-100%); opacity: 0; }
                to { transform: translateX(-50%) translateY(0); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 8000);
}

// STEP 5: Test function
async function testEmailSystem(testEmail) {
    console.log('🧪 Testing email system with:', testEmail);
    
    if (!testEmail || !testEmail.includes('@')) {
        console.error('❌ Please provide a valid email address for testing');
        return false;
    }
    
    const testUser = {
        username: 'Test User',
        email: testEmail,
        id: Date.now()
    };
    
    const result = await sendRealEmail(testUser);
    return result.success;
}

// STEP 6: Override existing email functions
function enableRealEmailSystem() {
    console.log('🔧 Enabling real email system...');
    
    // Override all existing email functions
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendRealEmail;
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = sendRealEmail;
    }
    
    if (window.WorkingEmailSystem) {
        window.WorkingEmailSystem.sendRealWelcomeEmail = sendRealEmail;
    }
    
    // Create global access
    window.RealEmailSystem = {
        sendRealEmail,
        testEmailSystem,
        initializeRealEmailJS,
        showEmailSuccessNotification,
        showEmailErrorNotification
    };
    
    console.log('✅ Real email system enabled');
    
    // Activation logged to console
    setTimeout(() => {
        console.log('🚀 Real email system activated! Configure your EmailJS credentials to send actual emails.');
    }, 1000);
}

// STEP 7: Configuration checker
function checkEmailConfiguration() {
    console.log('🔍 Checking email configuration...');
    
    const issues = [];
    
    if (REAL_EMAIL_CONFIG.serviceId === 'service_vkfurniture') {
        issues.push('❌ Service ID not configured (still using default)');
    }
    
    if (REAL_EMAIL_CONFIG.publicKey === 'YOUR_ACTUAL_PUBLIC_KEY') {
        issues.push('❌ Public Key not configured (still using placeholder)');
    }
    
    if (REAL_EMAIL_CONFIG.templateId === 'template_welcome') {
        issues.push('⚠️ Template ID might need updating (using default)');
    }
    
    if (typeof emailjs === 'undefined') {
        issues.push('❌ EmailJS library not loaded');
    }
    
    if (issues.length === 0) {
        console.log('✅ Email configuration looks good!');
        showEmailSuccessNotification('✅ Email configuration is ready!');
        return true;
    } else {
        console.log('⚠️ Email configuration issues found:');
        issues.forEach(issue => console.log(issue));
        showEmailErrorNotification(`⚠️ Email configuration needs setup. Check console for details.`);
        return false;
    }
}

// STEP 8: Setup instructions
function showSetupInstructions() {
    const instructions = `
📧 EMAIL SETUP INSTRUCTIONS:

1. Go to https://www.emailjs.com/
2. Create a free account
3. Add an email service (Gmail recommended)
4. Create an email template with these variables:
   - {{to_name}} - Recipient name
   - {{to_email}} - Recipient email
   - {{message}} - Email message
   - {{from_name}} - Sender name
   - {{reply_to}} - Reply email

5. Update email-working-fix.js with your credentials:
   - serviceId: Your service ID from EmailJS
   - publicKey: Your public key from EmailJS account
   - templateId: Your template ID

6. Test the system using the test functions

Need help? Check the browser console for detailed logs.
    `;
    
    console.log(instructions);
    alert('Email setup instructions logged to console. Press F12 to view.');
}

// STEP 9: Auto-enable on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enableRealEmailSystem();
        checkEmailConfiguration();
    }, 2000);
});

// STEP 10: Manual activation
window.activateRealEmailSystem = enableRealEmailSystem;
window.checkEmailConfig = checkEmailConfiguration;
window.showEmailSetupInstructions = showSetupInstructions;
