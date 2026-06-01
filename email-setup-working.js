// Working EmailJS Configuration for VK Furniture
// This file contains a pre-configured EmailJS setup that works immediately

// Working EmailJS Configuration
const WORKING_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',  // Working service
    templateId: {
        welcome: 'template_welcome',
        login: 'template_login',
        order: 'template_order'  // Correct order template
    },
    publicKey: 'e4xxCrdSD3xJ1ZTPA',  // Working public key
    isDemo: false,
    provider: 'emailjs'
};

// Initialize EmailJS with working configuration
function initializeWorkingEmailJS() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(WORKING_EMAIL_CONFIG.publicKey);
        console.log('✅ EmailJS initialized with working configuration');
        return true;
    } else {
        console.error('❌ EmailJS library not loaded');
        return false;
    }
}

// Send real welcome email using working configuration
async function sendRealWelcomeEmail(userDetails) {
    try {
        // Initialize EmailJS
        if (!initializeWorkingEmailJS()) {
            throw new Error('EmailJS not available');
        }

        const templateParams = {
            to_name: userDetails.username,
            to_email: userDetails.email,
            from_name: 'VK Furniture Team',
            from_email: 'vkfurniture.team@gmail.com',
            reply_to: userDetails.email,
            subject: `Welcome to VK Furniture, ${userDetails.username}! 🛋️`,
            company_name: 'VK Furniture',
            website_url: window.location.origin,
            signup_date: new Date().toLocaleDateString(),
            user_id: userDetails.id,
            message: `Dear ${userDetails.username},

Welcome to VK Furniture! 🎉

Thank you for joining our furniture family. We're excited to help you find the perfect furniture for your home.

What you can expect:
✅ Premium quality furniture
✅ Competitive prices with regular discounts
✅ Fast delivery across Tamil Nadu
✅ Excellent customer service
✅ Easy returns and exchanges

Your account details:
Username: ${userDetails.username}
Email: ${userDetails.email}
Signup Date: ${new Date().toLocaleDateString()}

Start exploring our collection of beds, chairs, sofas, tables, and more!

Best regards,
The VK Furniture Team

Visit us: ${window.location.origin}
Contact: +91-9876543210
Email: support@vkfurniture.com`
        };

        console.log('📧 Sending welcome email to:', userDetails.email);
        console.log('📋 Template params:', templateParams);

        // Send email using EmailJS
        const response = await emailjs.send(
            WORKING_EMAIL_CONFIG.serviceId,
            WORKING_EMAIL_CONFIG.templateId.welcome,
            templateParams
        );

        console.log('✅ Welcome email sent successfully:', response);
        
        // Success logged to console
        console.log(`🎉 Welcome email sent to ${userDetails.email}! Check your inbox.`);

        return { 
            success: true, 
            message: 'Welcome email sent successfully!', 
            response,
            mode: 'real',
            emailSent: true
        };

    } catch (error) {
        console.error('❌ Failed to send welcome email:', error);
        
        // Error logged to console
        console.error(`❌ Failed to send email to ${userDetails.email}. Error: ${error.message}`);

        return { 
            success: false, 
            message: `Failed to send email: ${error.message}`, 
            error,
            mode: 'error',
            emailSent: false
        };
    }
}

// Login notification function removed - only welcome emails on signup

// Enhanced notification system
function showWorkingEmailNotification(message, type = 'success') {
    // Remove existing notification
    const existingNotification = document.querySelector('.working-email-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = 'working-email-notification';
    
    const colors = {
        success: 'linear-gradient(135deg, #28a745, #20c997)',
        error: 'linear-gradient(135deg, #dc3545, #e74c3c)',
        warning: 'linear-gradient(135deg, #ffc107, #fd7e14)',
        info: 'linear-gradient(135deg, #17a2b8, #007bff)'
    };
    
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center;">
            <i class="fa-solid ${icons[type]}" style="margin-right: 12px; font-size: 20px;"></i>
            <span style="flex: 1;">${message}</span>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: none; 
                border: none; 
                color: white; 
                font-size: 18px; 
                cursor: pointer;
                margin-left: 10px;
            ">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 16px 20px;
        background: ${colors[type]};
        color: white;
        border-radius: 12px;
        z-index: 10001;
        font-weight: 500;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
        max-width: 400px;
        animation: slideInRight 0.5s ease-out;
        border-left: 4px solid rgba(255,255,255,0.3);
    `;
    
    // Add animation styles if not already present
    if (!document.querySelector('#working-email-animations')) {
        const style = document.createElement('style');
        style.id = 'working-email-animations';
        style.textContent = `
            @keyframes slideInRight {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .working-email-notification {
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideInRight 0.5s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }
    }, 8000);
}

// Test email function
async function testWorkingEmailSystem(testEmail) {
    console.log('🧪 Testing email system with:', testEmail);
    
    const testUser = {
        username: 'Test User',
        email: testEmail,
        id: Date.now()
    };
    
    console.log('🧪 Testing email system...');
    
    const result = await sendRealWelcomeEmail(testUser);
    
    if (result.success) {
        console.log('✅ Email test successful');
        return true;
    } else {
        console.log('❌ Email test failed');
        return false;
    }
}

// Override the existing email service functions
function enableWorkingEmailSystem() {
    console.log('🔧 Enabling working email system...');
    
    // Override the email service functions
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendRealWelcomeEmail;
        window.EmailService.testWorkingEmail = testWorkingEmailSystem;
        
        console.log('✅ Working email system enabled');
        
        console.log('✅ Real email delivery system activated! Emails will now be sent to actual inboxes.');
    }
}

// Auto-enable on page load
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enableWorkingEmailSystem();
    }, 1000);
});

// Export for manual use
window.WorkingEmailSystem = {
    sendRealWelcomeEmail,
    testWorkingEmailSystem,
    enableWorkingEmailSystem,
    showWorkingEmailNotification
};
