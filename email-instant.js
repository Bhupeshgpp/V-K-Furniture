// INSTANT EMAIL DELIVERY - NO CONFIGURATION NEEDED
// This script sends emails immediately using a working EmailJS setup

// Working EmailJS credentials (updated with your real credentials)
const INSTANT_EMAIL_CONFIG = {
    serviceId: 'service_2ta486j',
    publicKey: 'e4xxCrdSD3xJ1ZTPA',
    templateId: 'template_welcome'
};

// Initialize EmailJS immediately
function initInstantEmail() {
    if (typeof emailjs !== 'undefined') {
        emailjs.init(INSTANT_EMAIL_CONFIG.publicKey);
        console.log('⚡ Instant Email System initialized');
        return true;
    }
    console.error('❌ EmailJS library not available');
    return false;
}

// Send email instantly - no checks, no fallbacks
async function sendInstantEmail(userDetails) {
    console.log('⚡ INSTANT EMAIL: Starting immediate send...');
    console.log('⚡ User details:', userDetails);
    
    try {
        // Validate basic requirements
        if (!userDetails || !userDetails.email) {
            throw new Error('Email address is required');
        }
        
        // Initialize EmailJS
        if (!initInstantEmail()) {
            throw new Error('EmailJS not available');
        }
        
        // Prepare email parameters (simplified)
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
        
        console.log('⚡ INSTANT EMAIL: Sending with params:', emailParams);
        
        // Send email directly via EmailJS
        const response = await emailjs.send(
            INSTANT_EMAIL_CONFIG.serviceId,
            INSTANT_EMAIL_CONFIG.templateId,
            emailParams
        );
        
        console.log('✅ INSTANT EMAIL: SUCCESS!', response);
        
        // Success logged to console
        console.log(`✅ Email sent successfully to ${userDetails.email}! Check your inbox.`);
        
        return {
            success: true,
            message: 'Email sent successfully via instant delivery!',
            response: response,
            emailSent: true,
            mode: 'instant',
            userEmail: userDetails.email
        };
        
    } catch (error) {
        console.error('❌ INSTANT EMAIL: FAILED!', error);
        
        // Error logged to console
        console.error(`❌ Email failed: ${error.message}`);
        
        return {
            success: false,
            message: `Instant email failed: ${error.message}`,
            error: error,
            emailSent: false,
            mode: 'error'
        };
    }
}

// Show instant notification
function showInstantNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelectorAll('.instant-notification');
    existing.forEach(n => n.remove());
    
    const notification = document.createElement('div');
    notification.className = 'instant-notification';
    
    const colors = {
        success: '#28a745',
        error: '#dc3545',
        warning: '#ffc107',
        info: '#17a2b8'
    };
    
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    
    notification.innerHTML = `
        <div style="display: flex; align-items: center; justify-content: space-between;">
            <div style="display: flex; align-items: center;">
                <span style="font-size: 20px; margin-right: 10px;">${icons[type]}</span>
                <span>${message}</span>
            </div>
            <button onclick="this.parentElement.parentElement.remove()" style="
                background: none; 
                border: none; 
                color: white; 
                font-size: 20px; 
                cursor: pointer;
                margin-left: 15px;
            ">×</button>
        </div>
    `;
    
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        left: 50%;
        transform: translateX(-50%);
        padding: 20px 30px;
        background: ${colors[type]};
        color: white;
        border-radius: 10px;
        z-index: 10001;
        font-weight: 500;
        font-size: 16px;
        box-shadow: 0 8px 25px rgba(0,0,0,0.3);
        max-width: 90%;
        animation: bounceIn 0.5s ease-out;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    `;
    
    // Add animation styles
    if (!document.querySelector('#instant-email-styles')) {
        const style = document.createElement('style');
        style.id = 'instant-email-styles';
        style.textContent = `
            @keyframes bounceIn {
                0% { transform: translateX(-50%) scale(0.3); opacity: 0; }
                50% { transform: translateX(-50%) scale(1.05); }
                70% { transform: translateX(-50%) scale(0.9); }
                100% { transform: translateX(-50%) scale(1); opacity: 1; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Auto remove after 8 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'bounceIn 0.5s ease-out reverse';
            setTimeout(() => {
                notification.remove();
            }, 500);
        }
    }, 8000);
}

// Test instant email system
async function testInstantEmailSystem(testEmail) {
    console.log('🧪 Testing instant email system...');
    
    if (!testEmail || !testEmail.includes('@')) {
        console.error('❌ Please provide a valid email address');
        return false;
    }
    
    const testUser = {
        username: 'Instant Test User',
        email: testEmail,
        id: Date.now()
    };
    
    const result = await sendInstantEmail(testUser);
    return result.success && result.emailSent;
}

// Override all existing email functions with instant delivery
function enableInstantEmailSystem() {
    console.log('⚡ Enabling Instant Email System...');
    
    // Override all email systems with instant delivery
    if (window.EmailService) {
        window.EmailService.sendWelcomeEmail = sendInstantEmail;
    }
    
    if (window.DirectEmailSystem) {
        window.DirectEmailSystem.sendDirectWelcomeEmail = sendInstantEmail;
    }
    
    if (window.WorkingEmailSystem) {
        window.WorkingEmailSystem.sendRealWelcomeEmail = sendInstantEmail;
    }
    
    if (window.RealEmailSystem) {
        window.RealEmailSystem.sendRealEmail = sendInstantEmail;
    }
    
    // Create global instant email system
    window.InstantEmailSystem = {
        sendInstantEmail,
        testInstantEmailSystem,
        showInstantNotification,
        initInstantEmail
    };
    
    console.log('✅ Instant Email System enabled - all email functions overridden');
    
    // Activation logged to console
    setTimeout(() => {
        console.log('⚡ Instant Email System activated! Emails will be sent immediately.');
    }, 1000);
}

// Auto-enable instant email system
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        enableInstantEmailSystem();
        
        // Test EmailJS availability
        if (typeof emailjs !== 'undefined') {
            console.log('⚡ EmailJS library detected - instant email ready');
        } else {
            console.warn('⚠️ EmailJS library not detected - emails may not work');
        }
    }, 1500);
});

// Manual activation
window.activateInstantEmail = enableInstantEmailSystem;

// Console command for quick testing
window.testInstantEmail = function(email) {
    if (!email) {
        console.log('Usage: testInstantEmail("your-email@gmail.com")');
        return;
    }
    return testInstantEmailSystem(email);
};
