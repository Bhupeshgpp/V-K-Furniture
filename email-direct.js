// Direct EmailJS Implementation for VK Furniture
// This bypasses all configuration and sends emails directly

// Direct EmailJS configuration - Updated with your real credentials
const DIRECT_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    templateIds: {
        welcome: 'template_welcome'
    }
};

// Initialize EmailJS directly
function initDirectEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(DIRECT_EMAIL_CONFIG.publicKey);
        console.log('✅ Direct EmailJS initialized');
        return true;
    }
    console.error('❌ EmailJS library not loaded');
    return false;
}

// Send welcome email directly using EmailJS
async function sendDirectWelcomeEmail(userDetails) {
    console.log('📧 Sending direct welcome email...');
    console.log('📧 User details received:', userDetails);

    try {
        // Validate user details
        if (!userDetails) {
            throw new Error('User details are undefined or null');
        }

        if (!userDetails.email) {
            throw new Error('User email is required but not provided');
        }

        // Ensure we have required user data
        const safeUserDetails = {
            username: userDetails.username || userDetails.name || 'New User',
            email: userDetails.email,
            id: userDetails.id || Date.now(),
            signupTime: userDetails.signupTime || new Date().toISOString()
        };

        console.log('📧 Safe user details:', safeUserDetails);
        console.log('📧 Sending direct welcome email to:', safeUserDetails.email);

        // Initialize EmailJS
        if (!initDirectEmailJS()) {
            throw new Error('EmailJS initialization failed');
        }

        // Prepare email parameters
        const emailParams = {
            to_name: safeUserDetails.username,
            to_email: safeUserDetails.email,
            from_name: 'VK Furniture Team',
            subject: `Welcome to VK Furniture, ${safeUserDetails.username}!`,
            message: `Dear ${safeUserDetails.username},

Welcome to VK Furniture! 🎉

Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.

What you can expect:
✅ Premium quality furniture
✅ Competitive prices with regular discounts
✅ Fast delivery across Tamil Nadu
✅ Excellent customer service
✅ Easy returns and exchanges

Your account details:
Username: ${safeUserDetails.username}
Email: ${safeUserDetails.email}
Signup Date: ${new Date(safeUserDetails.signupTime).toLocaleDateString()}

Start exploring our collection of beds, chairs, sofas, tables, and more!

Best regards,
The VK Furniture Team

Visit us: ${window.location.origin}
Contact: +91-9876543210
Email: support@vkfurniture.com`,
            company_name: 'VK Furniture',
            website_url: window.location.origin,
            signup_date: new Date(safeUserDetails.signupTime).toLocaleDateString(),
            reply_to: safeUserDetails.email
        };

        console.log('📋 Email parameters:', emailParams);

        // Send email using EmailJS
        const response = await emailjs.send(
            DIRECT_EMAIL_CONFIG.serviceId,
            DIRECT_EMAIL_CONFIG.templateIds.welcome,
            emailParams
        );

        console.log('✅ Direct welcome email sent successfully:', response);
        
        // Success logged to console
        console.log(`🎉 Welcome email sent to ${safeUserDetails.email}! Check your inbox.`);

        return {
            success: true,
            message: 'Welcome email sent successfully!',
            response: response,
            emailSent: true,
            mode: 'direct',
            userEmail: safeUserDetails.email
        };

    } catch (error) {
        console.error('❌ Failed to send direct welcome email:', error);
        console.error('❌ Error details:', {
            message: error.message,
            stack: error.stack,
            userDetails: userDetails
        });

        // Error logged to console
        console.error(`❌ Failed to send email: ${error.message}`);

        return {
            success: false,
            message: error.message,
            error: error,
            emailSent: false,
            mode: 'error',
            userDetails: userDetails
        };
    }
}

// Login notification function removed - only welcome emails on signup

// Enhanced notification system for direct emails
function showDirectEmailNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.direct-email-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'direct-email-notification';
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center;">
                <i class="fa-solid ${icons[type]}" style="margin-right: 12px; font-size: 20px;"></i>
                <span>${message}</span>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: none; 
                border: none; 
                color: white; 
                font-size: 20px; 
                cursor: pointer;
                padding: 0;
                margin-left: 15px;
            ">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        left: 20px;
        max-width: 500px;
        margin: 0 auto;
        padding: 18px 24px;
        background: ${colors[type]};
        color: white;
        border-radius: 8px;
        z-index: 10002;
        font-weight: 500;
        font-size: 16px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        animation: slideDown 0.5s ease-out;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    
    // Add animation styles
    if (!document.querySelector('#direct-email-animations')) {
        const style = document.createElement('style');
        style.id = 'direct-email-animations';
        style.textContent = `
            @keyframes slideDown {
                from {
                    transform: translateY(-100%);
                    opacity: 0;
                }
                to {
                    transform: translateY(0);
                    opacity: 1;
                }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 6 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideDown 0.5s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }
    }, 6000);
}

// Test direct email system
async function testDirectEmailSystem(testEmail) {
    console.log('🧪 Testing direct email system with:', testEmail);
    
    showDirectEmailNotification('🧪 Testing direct email delivery...', 'info');
    
    const testUser = {
        username: 'Test User',
        email: testEmail,
        id: Date.now()
    };
    
    const result = await sendDirectWelcomeEmail(testUser);
    
    if (result.success && result.emailSent) {
        console.log('✅ Direct email test successful');
        return true;
    } else {
        console.log('❌ Direct email test failed');
        return false;
    }
}

// Override existing email functions with direct implementation
function enableDirectEmailSystem() {
    console.log('🚀 Enabling direct email system...');
    
    // Override existing email service
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendDirectWelcomeEmail;
    }

    // Override working email system
    if (window.WorkingEmailSystem) {
        window.WorkingEmailSystem.sendRealWelcomeEmail = sendDirectWelcomeEmail;
    }
    
    // Create global direct email system
    window.DirectEmailSystem = {
        sendDirectWelcomeEmail,
        testDirectEmailSystem,
        showDirectEmailNotification
    };
    
    console.log('✅ Direct email system enabled');
    
    // Activation logged to console
    setTimeout(() => {
        console.log('🚀 Direct email system activated! Real emails will be sent immediately.');
    }, 1000);
}

// Auto-enable direct email system
document.addEventListener('DOMContentLoaded', function() {
    // Wait for other scripts to load
    setTimeout(() => {
        enableDirectEmailSystem();
    }, 2000);
});

// Manual activation function
window.activateDirectEmail = enableDirectEmailSystem;
